import type {
  ChangedProjectAddedItem,
  CssVariables,
  HashableProjectAddedItem,
  HashableRegistryItem,
  HashableRegistryItemFile,
  ProjectAddedItem,
  ProjectAddedItemFile,
  ProjectAddedRegistry,
  ProjectConfig,
  ProjectPaths,
  RegistryItemFileKind,
} from '../types'
import type { Lockfile } from './lockfile'
import type { PackageJson } from './package'
import { ProjectConfigSchema } from '@weme-ui/schema'
import { defu } from 'defu'
import { basename, join } from 'node:path/posix'
import pMap from 'p-map'
import * as v from 'valibot'
import {
  CLI_TMP_DIR,
  DEFAULT_REGISTRY_NAME,
  PROJECT_CONFIG_FILENAME,
  PROJECT_LOCKFILE_FILENAME,
} from '../constants'
import { useLockfile } from './lockfile'
import { usePackageJson } from './package'
import {
  existsFile,
  parseRegistryItemName,
  readFile,
  resolveProjectPaths,
  trimLeadingSlash,
  writeFile,
} from './utilities'

interface ProjectInfo {
  root: string
  paths: ProjectPaths
  registries: NonNullable<ProjectConfig['registries']>
  defaultRegistry: ProjectAddedRegistry
}

class Project {
  /**
   * The root directory of the project.
   */
  private root: string
  /**
   * The project config file content.
   */
  private config: ProjectConfig | null = null
  /**
   * The package.json instance.
   */
  private packageJson: PackageJson
  /**
   * The lockfile instance.
   */
  private lockfile: Lockfile

  constructor(root: string) {
    this.root = root

    this.packageJson = usePackageJson(root)
    this.lockfile = useLockfile(root)
  }

  /**
   * Check if an item was added to the project.
   *
   * @param name The name of the item to check.
   * @param registry The registry of the item to check.
   * @param repo The repository of the item to check.
   * @param branch The branch of the item to check.
   * @returns Whether the item was added.
   */
  async hasAddedItem(
    name: string,
    registry: string,
    repo?: string,
    branch?: string,
  ): Promise<boolean> {
    return await this.lockfile.hasAddedItem(name, registry, repo, branch)
  }

  /**
   * Get the added items from the lockfile.
   *
   * @param items The items to get.
   * @param registry The registry of the items.
   * @param repo The repository of the items.
   * @param branch The branch of the items.
   * @returns The added items. If the items are not found or the lockfile does not exist or is invalid, it will return `null`.
   */
  async getAddedItems(
    items?: string[],
    registry?: string,
    repo?: string,
    branch?: string,
  ): Promise<HashableProjectAddedItem[]> {
    if (items && items.length > 0) {
      return (
        await Promise.all(
          items.map(async (item) => await this.lockfile.getAddedItem(item, registry, repo, branch)),
        )
      ).filter((item) => item !== null)
    }

    return await this.lockfile.getAddedItems()
  }

  /**
   * Add items to the project.
   *
   * @param items The items to add.
   * @param kinds The kinds of files to add.
   * @param registry The registry of the items.
   * @param repo The repository of the items.
   * @param branch The branch of the items.
   * @param prefix The prefix of the items.
   * @returns Whether the items were added.
   */
  async addItems(
    items: HashableRegistryItem[],
    kinds: RegistryItemFileKind[] = ['file'],
    registry: string,
    repo?: string,
    branch?: string,
  ): Promise<boolean> {
    const { paths } = await this.info()
    const prefix = await this.getRegistryPrefix(registry, repo, branch)

    const newItems: ProjectAddedItem[] = await pMap(
      items,
      async (item) => {
        const files = await this.addItemFiles(item.name, item.files, paths, kinds, prefix)

        return {
          name: item.name,
          type: item.type,
          registry,
          repo,
          branch,
          prefix: item.type === 'component' ? prefix : undefined,
          files,
        }
      },
      { concurrency: 2 },
    )

    // Add dependencies
    const dependencies = items.flatMap((item) => item.dependencies ?? [])
    if (dependencies.length > 0) {
      await this.addDependencies(dependencies)
    }
    const devDependencies = items.flatMap((item) => item.devDependencies ?? [])
    if (devDependencies.length > 0) {
      await this.addDevDependencies(devDependencies)
    }

    // Add CSS variables
    const cssVariables = items
      .map((item) => item.cssVars ?? {})
      .reduce((acc, curr) => defu(acc, curr), {})

    if (Object.keys(cssVariables).length > 0) {
      await this.addCssVariables(cssVariables)
    }

    return await this.lockfile.updateItems(newItems)
  }

  /**
   * Add files to an item.
   *
   * @param itemName The name of the item.
   * @param files The files to add.
   * @param kinds The kinds of files to add.
   * @param prefix The prefix of the item.
   * @returns The added files.
   */
  async addItemFiles(
    itemName: string,
    files: HashableRegistryItemFile[],
    paths: ProjectPaths,
    kinds: RegistryItemFileKind[] = ['file'],
    prefix?: string,
  ): Promise<ProjectAddedItemFile[]> {
    return await pMap(
      files.filter((file) => kinds.includes(file.kind)),
      async (file) => {
        const fileName = basename(file.path)

        let basePath = paths[file.type] ?? paths['~']

        if (file.type === 'component') {
          basePath = prefix ? join(basePath, prefix, itemName) : join(basePath, itemName)
        }

        await writeFile(this.joinPath(basePath, fileName), file.content)

        return {
          kind: file.kind,
          source: file.path,
          dest: join(basePath, fileName),
        }
      },
      { concurrency: 5 },
    )
  }

  /**
   * Update items in the project.
   *
   * @param changedItems The changed items to update.
   * @returns Whether the items were updated.
   */
  async updateItems(changedItems: ChangedProjectAddedItem[]) {
    const updatedItems: ProjectAddedItem[] = await pMap(
      changedItems,
      async (item) => {
        const files = await this.updateItemFiles(item)

        return {
          name: item.name,
          type: item.type,
          registry: item.registry,
          repo: item.repo,
          branch: item.branch,
          prefix: item.type === 'component' ? item.prefix : undefined,
          files,
        }
      },
      { concurrency: 2 },
    )

    // Add dependencies
    const dependencies = changedItems.flatMap((item) => item.dependencies ?? [])
    if (dependencies.length > 0) {
      await this.addDependencies(dependencies)
    }
    const devDependencies = changedItems.flatMap((item) => item.devDependencies ?? [])
    if (devDependencies.length > 0) {
      await this.addDevDependencies(devDependencies)
    }

    // Update CSS variables
    const cssVariables = changedItems
      .map((item) => item.cssVars ?? {})
      .reduce((acc, curr) => defu(acc, curr), {})

    if (Object.keys(cssVariables).length > 0) {
      await this.updateCssVariables(cssVariables)
    }

    return await this.lockfile.updateItems(updatedItems)
  }

  /**
   * Update files of an item.
   *
   * @param item The item to update.
   * @returns The updated files.
   */
  async updateItemFiles(item: ChangedProjectAddedItem) {
    return await pMap(
      item.files,
      async (file) => {
        if (file.diff !== false) {
          await writeFile(this.joinPath(file.dest), file.content)
        }

        return {
          kind: file.kind,
          source: file.source,
          dest: file.dest,
        }
      },
      { concurrency: 5 },
    )
  }

  /**
   * Refresh the items in the project.
   *
   * @returns Whether the items were refreshed.
   */
  async refreshItems() {
    return await this.lockfile.refreshItems()
  }

  /**
   * Get the prefix of a registry.
   *
   * @param registry The registry to get the prefix of.
   * @param repo The repository to get the prefix of.
   * @param branch The branch to get the prefix of.
   * @returns The prefix of the registry.
   */
  async getRegistryPrefix(
    registry: string,
    repo?: string,
    branch?: string,
  ): Promise<string | undefined> {
    const { registries } = await this.info()

    const index = registries.findIndex((r) => {
      if (repo) return r.repo === repo
      if (branch) return r.branch === branch && r.registry === registry

      return r.registry === registry
    })

    if (index === -1) return

    return registries[index].prefix
  }

  /**
   * Add a registry to the project.
   *
   * @param name The name of the registry to add.
   * @throws If no registry name is provided.
   * @throws If the project config is not found.
   * @throws If the project config is not writable.
   */
  async addRegistry(name: string | string[]) {
    const arr = Array.isArray(name) ? name : [name]
    if (arr.length === 0) {
      throw new Error('No registry name provided')
    }

    const config = await this.schema(true)
    if (!config) {
      throw new Error('Project config not found')
    }

    const registries: ProjectAddedRegistry[] = arr
      .map((n) => {
        const parsed = parseRegistryItemName(n)
        return {
          registry: parsed.registry,
          repo: parsed.repo,
          branch: parsed.branch,
        }
      })
      .filter((r) =>
        config.registries?.every((c) => {
          // 仓库是唯一的
          if (c.repo) return r.repo !== c.repo
          // 注册中心允许存在多个分支
          if (c.branch) return r.branch !== c.branch && r.registry !== c.registry

          return r.registry !== c.registry
        }),
      )

    config.registries = config.registries ?? []
    config.registries.push(...registries)

    await writeFile(join(this.root, PROJECT_CONFIG_FILENAME), JSON.stringify(config, null, 2))
  }

  /**
   * Add CSS variables to the project.
   *
   * @param cssVariables The CSS variables to add.
   * @throws If the project config is not found.
   * @throws If the project config is not writable.
   */
  async addCssVariables(cssVariables: CssVariables) {
    const config = await this.schema()

    if (!config) {
      throw new Error('Project config not found')
    }

    config.unocss = config.unocss ?? {}
    config.unocss.cssVars = defu(config.unocss.cssVars ?? {}, cssVariables)

    await writeFile(join(this.root, PROJECT_CONFIG_FILENAME), JSON.stringify(config, null, 2))
  }

  /**
   * Update CSS variables in the project.
   *
   * @param cssVariables The CSS variables to update.
   * @throws If the project config is not found.
   * @throws If the project config is not writable.
   */
  async updateCssVariables(cssVariables: CssVariables) {
    const config = await this.schema()

    if (!config) {
      throw new Error('Project config not found')
    }

    config.unocss = config.unocss ?? {}
    config.unocss.cssVars = Object.assign({}, config.unocss.cssVars ?? {}, cssVariables)

    await writeFile(join(this.root, PROJECT_CONFIG_FILENAME), JSON.stringify(config, null, 2))
  }

  /**
   * Add dependencies to the project.
   *
   * @param dependencies The dependencies to add.
   * @returns The result of the addition.
   */
  async addDependencies(dependencies: string[]) {
    await this.packageJson.addDependencies(dependencies)
  }

  /**
   * Add development dependencies to the project.
   *
   * @param dependencies The development dependencies to add.
   * @returns The result of the addition.
   */
  async addDevDependencies(dependencies: string[]) {
    await this.packageJson.addDevDependencies(dependencies)
  }

  /**
   * Try to format the project.
   */
  async tryFormat() {
    await this.packageJson.runScript('format')
  }

  /**
   * Get the project info.
   *
   * @returns The project info.
   */
  async info(): Promise<ProjectInfo> {
    const config = (await this.hasProjectConfig()) ? await this.schema() : null

    const defaultRegistry: ProjectAddedRegistry = {
      registry: DEFAULT_REGISTRY_NAME,
      default: true,
    }

    return {
      root: this.root,
      paths: resolveProjectPaths(config?.paths),
      registries: config?.registries ?? [defaultRegistry],
      defaultRegistry: config?.registries?.find((r) => r.default === true) ?? defaultRegistry,
    }
  }

  /**
   * Check if the project is initialized.
   *
   * @returns Whether the project exists.
   */
  async isInitialized(): Promise<boolean> {
    const checkList = [
      this.joinPath('uno.config.ts'),
      this.joinPath(PROJECT_CONFIG_FILENAME),
      this.joinPath(CLI_TMP_DIR, PROJECT_LOCKFILE_FILENAME),
      this.joinPath('package.json'),
    ]

    const tasks = await pMap(checkList, async (path) => await existsFile(path), { concurrency: 2 })
    return tasks.every(Boolean)
  }

  /**
   * Check if the project has a project config file.
   *
   * @returns Whether the project has a project config file.
   */
  async hasProjectConfig(): Promise<boolean> {
    return await existsFile(this.joinPath(PROJECT_CONFIG_FILENAME))
  }

  /**
   * Check if the project has a package.json file.
   *
   * @returns Whether the project has a package.json file.
   */
  async hasPackageJson(): Promise<boolean> {
    return await this.packageJson.exists()
  }

  /**
   * Join a path to the project root directory.
   *
   * @param paths The paths to join.
   * @returns The joined path.
   */
  private joinPath(...paths: string[]) {
    return join(this.root, ...paths.map(trimLeadingSlash))
  }

  /**
   * Parse the project config file with the schema.
   *
   * @param force Whether to force load the project config file.
   * @returns The project config file content. If the project config file does not exist or is invalid, it will return `null`.
   */
  private async schema(force: boolean = false): Promise<ProjectConfig | null> {
    if (!(await this.hasProjectConfig())) {
      return null
    }

    if (this.config !== null && !force) {
      return this.config
    }

    const content = await readFile(this.joinPath(PROJECT_CONFIG_FILENAME))
    if (content === null) {
      return null
    }

    try {
      const configJson = JSON.parse(content)
      if (!configJson) {
        return null
      }

      const parsed = v.safeParse(ProjectConfigSchema, configJson)
      if (!parsed.success) {
        return null
      }
      this.config = parsed.output

      return this.config
    } catch {
      return null
    }
  }
}

/**
 * Create a new project instance.
 *
 * @param root The root directory of the project.
 * @returns The project instance.
 */
export function useProject(root: string): Project {
  return new Project(root)
}
