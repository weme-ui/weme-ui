import type {
  HashableContent,
  HashableRegistryItem,
  RegistryConfig,
  RegistryItem,
  RegistryItemFile,
} from '../types'
import { RegistryConfigSchema, RegistryPathsRecord } from '@weme-ui/schema'
import { defu } from 'defu'
import { hash } from 'hasha'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path/posix'
import pMap from 'p-map'
import * as v from 'valibot'
import { DEFAULT_PATHS, DEFAULT_REGISTRY_BRANCH } from '../constants'
import { sortItems } from './sort'
import { fetchJSON, fetchURL, parseRegistryItemName } from './utilities'

interface RegistryStore {
  config: RegistryConfig
  index: ReadonlyMap<string, RegistryItem>
}

interface RegistryMetadata {
  name: RegistryConfig['name']
  description: RegistryConfig['description']
  version: RegistryConfig['version']
  homepage: RegistryConfig['homepage']
  repository: RegistryConfig['repository']
  issues: RegistryConfig['issues']
  contributors: RegistryConfig['contributors']
  access: RegistryConfig['access']
}

interface RegistryInitContext {
  registry: string
  repo: string
  items: HashableRegistryItem[]
  dependencies: string[]
  devDependencies: string[]
}

class Registry {
  /**
   * The name of the registry.
   */
  private name: string
  /**
   * The branch of the registry.
   */
  private branch: string
  /**
   * The repository of the registry.
   */
  private repo: string

  /**
   * The registry store.
   */
  private store: RegistryStore | null = null

  constructor(name: string) {
    const parsed = parseRegistryItemName(name)

    this.name = parsed.registry
    this.branch = parsed.branch ?? DEFAULT_REGISTRY_BRANCH
    this.repo =
      parsed.repo ??
      `https://github.com/${parsed.registry}${parsed.branch ? `#${parsed.branch}` : ''}`
  }

  /**
   * Get the registry metadata.
   *
   * @returns The registry metadata.
   */
  async metadata(): Promise<RegistryMetadata> {
    const { config } = await this.schema()

    return {
      name: config.name,
      description: config.description,
      version: config.version,
      homepage: config.homepage,
      repository: config.repository,
      issues: config.issues,
      contributors: config.contributors,
      access: config.access,
    }
  }

  /**
   * Get the registry init context.
   *
   * The init context is used to initialize the registry.
   * It includes the items that are needed to be installed on the first run.
   * It also includes the dependencies and devDependencies that are needed to be installed.
   *
   * @returns The init context.
   */
  async getInitContext(): Promise<RegistryInitContext> {
    const { config } = await this.schema()

    const items = await this.getItems((item) => item.when === 'on-init')
    const dependencies = config.dependencies ?? []
    const devDependencies = config.devDependencies ?? []

    return {
      registry: config.name,
      repo: this.repo,
      items,
      dependencies,
      devDependencies,
    }
  }

  /**
   * Get the items from the registry.
   *
   * @param filterFn The filter function.
   * @returns The items that match the filter.
   */
  async getItems(filterFn?: (item: RegistryItem) => boolean): Promise<HashableRegistryItem[]> {
    const { config, index } = await this.schema()

    if (index.size === 0) {
      return []
    }

    const items: RegistryItem[] = []
    const visited = new Set<string>()

    const visit = (item: RegistryItem) => {
      if (visited.has(item.name)) return
      visited.add(item.name)

      for (const name of item.registryDependencies ?? []) {
        const dep = index.get(name)
        if (!dep) {
          continue
        }
        visit(dep)
      }
      items.push(item)
    }

    ;(filterFn ? config.items.filter(filterFn) : config.items).forEach(visit)

    const result: HashableRegistryItem[] = []

    // Hash the files
    await Promise.all(
      items
        .filter((item) => {
          // Exclude the items that are in the exclude list
          if (config.exclude) {
            return !config.exclude.includes(item.name)
          }

          // Exclude the items that are already added to the result
          return result.every((i) => i.name !== item.name)
        })
        .map(async (item) => {
          const files = await pMap(
            item.files,
            async (file) => {
              const content = await this.getItemFileContent(file.path)
              return {
                ...file,
                ...content,
              }
            },
            { concurrency: 5 },
          )

          result.push({
            ...item,
            files,
          })
        }),
    )

    return result
  }

  /**
   * Get the content of a registry item file.
   *
   * @param source The source of the registry item file.
   * @returns The content of the registry item file.
   */
  private async getItemFileContent(source: string): Promise<HashableContent> {
    const url = this.joinURL(source)
    const raw = await fetchURL(url)

    if (!raw) {
      throw new Error(`Failed to fetch registry item file content from ${url}`)
    }

    const hashStr = await hash(raw.trim())

    return {
      content: raw.trim(),
      hash: hashStr,
    }
  }

  /**
   * Join the registry URL with the path.
   *
   * @param path The path to join.
   * @returns The joined registry URL.
   */
  private joinURL(path: string): string {
    return `https://raw.githubusercontent.com/${this.name}/refs/heads/${this.branch}/${path}`
  }

  /**
   * Fetch the registry store.
   *
   * @param force Whether to force load the registry store.
   * @throws If the registry store fails to fetch.
   * @returns The registry store.
   */
  private async schema(force: boolean = false): Promise<RegistryStore> {
    if (!force && this.store !== null) {
      return this.store
    }

    const fetch = async () => {
      const url = this.joinURL('registry.json')
      const raw = await fetchJSON<unknown>(url)

      if (!raw) {
        throw new Error(`Failed to fetch registry config from ${url}`)
      }

      const parsed = v.safeParse(RegistryConfigSchema, raw)

      if (!parsed.success) {
        throw new Error('Failed to parse registry config', { cause: parsed.issues })
      }

      const config = parsed.output
      const index = new Map<string, RegistryItem>(config.items.map((item) => [item.name, item]))

      return { config, index }
    }

    this.store = await fetch().catch((err) => {
      this.store = null
      throw err
    })

    return this.store
  }
}

export type { Registry }

/**
 * Create a registry instance.
 *
 * @param name The name of the registry.
 * @param branch The branch of the registry.
 * @returns The registry instance.
 */
export function useRegistry(name: string): Registry {
  return new Registry(name)
}

/**
 * Load the registry configuration from the registry JSON file.
 *
 * @param cwd The working directory.
 * @throws If the registry JSON file is not found or is empty.
 * @throws If the registry JSON file is invalid.
 * @returns The registry configuration.
 */
export function loadRegistryJson(cwd: string): RegistryConfig {
  const registryJsonPath = join(cwd, 'registry.json')

  if (!existsSync(registryJsonPath)) {
    throw new Error(`Registry JSON file not found at ${registryJsonPath}`)
  }

  const registryJsonContent = readFileSync(registryJsonPath, 'utf-8')
  if (!registryJsonContent.trim()) {
    throw new Error(`Registry JSON file is empty at ${registryJsonPath}`)
  }

  try {
    const registryJson = JSON.parse(registryJsonContent.trim())
    const parsed = v.safeParse(RegistryConfigSchema, registryJson)
    if (!parsed.success) {
      throw new Error(`Invalid JSON format in registry.json at ${registryJsonPath}`)
    }

    return parsed.output
  } catch {
    throw new Error(`Invalid JSON format in registry.json at ${registryJsonPath}`)
  }
}

/**
 * Write the registry configuration to the registry JSON file.
 *
 * @param cwd The working directory.
 * @param registryConfig The registry configuration.
 * @throws If the registry configuration is invalid.
 * @throws If the registry JSON file fails to write.
 */
export function writeRegistryJson(cwd: string, registryConfig: RegistryConfig) {
  registryConfig.items = sortItems(registryConfig.items) as RegistryItem[]
  registryConfig.dependencies = registryConfig.dependencies?.toSorted((a, b) => a.localeCompare(b))
  registryConfig.devDependencies = registryConfig.devDependencies?.toSorted((a, b) =>
    a.localeCompare(b),
  )

  const parsed = v.safeParse(RegistryConfigSchema, registryConfig)
  if (!parsed.success) {
    throw new Error('Invalid registry config')
  }

  writeFileSync(
    join(cwd, 'registry.json'),
    JSON.stringify(parsed.output, null, 2).trim() + '\n',
    'utf-8',
  )
}

type RegistryPaths = v.InferOutput<typeof RegistryPathsRecord>

/**
 * The resolved registry paths are used to scan the registry items.
 *
 * @param cwd The working directory.
 * @param registryConfig The registry configuration.
 * @returns The resolved registry paths.
 */
export function resolveRegistryPaths(cwd: string, registryConfig: RegistryConfig): RegistryPaths {
  const merged = defu({}, registryConfig.defaultPaths ?? {}, DEFAULT_PATHS)
  const root = join(cwd, merged['~'])

  return Object.entries(merged).reduce((acc, [key, value]) => {
    const path = key === '~' ? root : value.replace('~', root)
    acc[key as keyof RegistryPaths] = existsSync(path) ? path : undefined
    return acc
  }, {} as RegistryPaths)
}

interface ScannedFile {
  kind: 'file' | 'test' | 'example' | 'doc'
  filename: string
  path: string
}

interface ScannedResult {
  [name: string]: ScannedFile[]
}

/**
 * Scan the path for registry items.
 *
 * @param path The path to scan.
 * @returns The scanned result.
 */
export function scanPath(path: string): ScannedResult {
  const files = readdirSync(path, { withFileTypes: true, recursive: true }).filter((i) =>
    i.isFile(),
  )

  return files.reduce<ScannedResult>((acc, item) => {
    const name = basename(item.parentPath)

    const type =
      name === 'examples'
        ? 'example'
        : item.name.endsWith('.test.ts')
          ? 'test'
          : item.name.endsWith('.md')
            ? 'doc'
            : 'file'

    let group =
      name !== 'composables'
        ? name === 'examples'
          ? basename(dirname(item.parentPath))
          : name
        : (item.name.split('.').shift() ?? item.name)

    if (group === 'themes') {
      group = `theme-${item.name.split('.').shift() ?? group}`
    } else if (group === 'layouts') {
      group = `layout-${item.name.split('.').shift() ?? group}`
    }

    acc[group] ??= []
    acc[group].push({
      kind: type,
      filename: item.name,
      path: join(item.parentPath, item.name),
    })

    return acc
  }, {} as ScannedResult)
}

/**
 * Check if the registry item files and scanned files have differences.
 *
 * @param registryItemFiles The registry item files.
 * @param scannedFiles The scanned files.
 * @returns Whether the registry item files and scanned files have differences.
 */
export function hasDiffFiles(
  registryItemFiles: RegistryItemFile[],
  scannedFiles: ScannedFile[],
): boolean {
  const registryItemFilesSet = new Set(registryItemFiles.map((f) => f.path))
  const scannedFilesSet = new Set(scannedFiles.map((f) => f.path))

  if (registryItemFilesSet.size !== scannedFilesSet.size) {
    return true
  }

  for (const file of scannedFilesSet) {
    if (!registryItemFilesSet.has(file)) {
      return true
    }
  }

  return false
}
