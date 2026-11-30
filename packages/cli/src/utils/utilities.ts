import type { ParsedRegistryItemName, GroupedRegistryItemName, ProjectPaths } from '../types'
import { defu } from 'defu'
import makeFetch from 'make-fetch-happen'
import { existsSync, mkdirSync } from 'node:fs'
import { readFile as readFileAsync, writeFile as writeFileAsync } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve } from 'node:path/posix'
import { join } from 'node:path/posix'
import { cwd } from 'node:process'
import { parseURL } from 'ufo'
import {
  CLI_TMP_DIR,
  DEFAULT_PATHS,
  DEFAULT_REGISTRY_BRANCH,
  DEFAULT_REGISTRY_NAME,
} from '../constants'

const fetch = makeFetch.defaults({
  cachePath: join(CLI_TMP_DIR, 'cache'),
  noProxy: ['raw.githubusercontent.com'],
})

/**
 * Fetch a URL.
 *
 * @param url The URL to fetch.
 * @returns The text response.
 */
export async function fetchURL(url: string) {
  const res = await fetch(url)
  return res.text()
}

/**
 * Fetch a JSON file.
 *
 * @param url The URL to fetch.
 * @returns The JSON response.
 */
export async function fetchJSON<T>(url: string) {
  const res = await fetch(url)
  return res.json() as Promise<T>
}

/**
 * Parse the registry item name from the input.
 *
 * - `item` => `{ registry: DEFAULT_REGISTRY_NAME, item: 'item' }`
 * - `owner/registry` => `{ registry: 'owner/registry' }`
 * - `owner/registry/item` => `{ registry: 'owner/registry', item: 'item' }`
 * - `owner/registry#branch` => `{ registry: 'owner/registry', repo: 'https://github.com/owner/registry#branch', branch: 'branch' }`
 * - `owner/registry/item#branch` => `{ registry: 'owner/registry', repo: 'https://github.com/owner/registry#branch', branch: 'branch', item: 'item' }`
 * - `https://github.com/owner/registry` => `{ registry: 'owner/registry' }`
 * - `https://github.com/owner/registry#branch` => `{ registry: 'owner/registry', repo: 'https://github.com/owner/registry#branch', branch: 'branch' }`
 *
 * @param input The input to parse the registry item name from.
 * @returns The parsed registry item name.
 */
export function parseRegistryItemName(input?: string): ParsedRegistryItemName {
  const value = input?.trim() ?? ''

  if (!value) {
    return { registry: DEFAULT_REGISTRY_NAME }
  }

  const isURL =
    value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('@') ||
    value.includes('#') ||
    value.includes('/tree/')

  if (isURL) {
    let url = value
    if ((!url.startsWith('http') || url.startsWith('@')) && url.includes('/')) {
      url = `https://github.com/${trimLeadingSlash(url)}`
    }

    const { host, pathname, hash } = parseURL(url)
    if ((host && host !== 'github.com') || !pathname) {
      throw new Error(`Invalid registry URL: ${url}`)
    }

    let branch = hash ? hash.replace(/^#/, '') : undefined
    let path = trimLeadingSlash(pathname)

    if (path.includes('/tree/')) {
      const [repoPath, treeBranch] = path.split('/tree/')
      path = repoPath
      branch = treeBranch
    }

    const parts = path.split('/').filter(Boolean)
    const registry = parts.slice(0, 2).join('/').replace(/^@/, '')
    const item = parts.length > 2 ? parts.slice(2).join('/') : undefined

    const result: ParsedRegistryItemName = { registry }

    if (item) {
      result.item = item
    }

    if (branch && branch !== DEFAULT_REGISTRY_BRANCH) {
      result.branch = branch
      result.repo = `https://github.com/${registry}#${branch}`
    }

    return result
  }

  const item = trimTrailingSlash(value)
  const parts = item.split('/').filter(Boolean)

  if (parts.length === 0) {
    return { registry: DEFAULT_REGISTRY_NAME }
  }

  if (parts.length === 1) {
    return { registry: DEFAULT_REGISTRY_NAME, item: parts[0] }
  }

  if (parts.length === 2) {
    return { registry: parts.join('/') }
  }

  return {
    registry: parts.slice(0, 2).join('/'),
    item: parts.slice(2).join('/'),
  }
}

/**
 * Parse the registry item names from the inputs.
 *
 * @param inputs The inputs to parse the registry item names from.
 * @returns The parsed registry item names.
 */
export function parseRegistryItemNames(inputs: string[]): GroupedRegistryItemName[] {
  return inputs.reduce((acc, current) => {
    const parsed = parseRegistryItemName(current)

    const index = acc.findIndex((item) => {
      if (parsed.repo) return item.repo === parsed.repo
      if (parsed.branch) return item.registry === parsed.registry && item.branch === parsed.branch
      return parsed.registry === item.registry
    })

    if (index === -1) {
      acc.push({
        registry: parsed.registry,
        repo: parsed.repo,
        branch: parsed.branch,
        items: parsed.item ? [parsed.item] : [],
      })
    } else {
      if (parsed.item && !acc[index].items?.includes(parsed.item)) {
        acc[index].items?.push(parsed.item)
      }
    }

    return acc
  }, [] as GroupedRegistryItemName[])
}

/**
 * Resolve the project paths.
 *
 * @param paths The paths from project config.
 * @returns The resolved project paths.
 */
export function resolveProjectPaths(paths?: Partial<ProjectPaths> | null): ProjectPaths {
  const merged = defu(paths ?? {}, DEFAULT_PATHS)
  const alias = relativePath(cwd(), merged['~'])

  return Object.fromEntries(
    Object.entries(merged).map(([key, value]) => [
      key,
      key === '~' ? alias : expandTildeAlias(alias, value),
    ]),
  ) as ProjectPaths
}

/**
 * Convert a path to a relative path.
 *
 * @param root The root directory.
 * @param path The path to convert to a relative path.
 * @returns The relative path.
 */
export function relativePath(root: string, path: string) {
  const resolved = isAbsolute(path) ? resolve(path) : resolve(root, path)

  if (resolved === root || resolved.startsWith(`${root}/`)) {
    return relative(root, resolved) || '.'
  }

  return resolved
}

/**
 * Expand a tilde alias.
 *
 * - If the value is `~`, it will return the alias.
 * - If the value starts with `~/`, it will return the alias joined with the rest of the value.
 * - Otherwise, it will return the value.
 *
 * @param alias The alias to expand.
 * @param value The value to expand.
 * @returns The expanded value.
 */
export function expandTildeAlias(alias: string, value: string) {
  if (value === '~') {
    return alias
  }

  if (value.startsWith('~/')) {
    const rest = value.slice(2)
    return rest ? join(alias, rest) : alias
  }

  return value
}

/**
 * Trim the leading slash from a path.
 *
 * @param path The path to remove the leading slash from.
 * @returns The path without the leading slash.
 */
export function trimLeadingSlash(path: string) {
  return path.replace(/^\//, '')
}

/**
 * Trim the trailing slash from a path.
 *
 * @param path The path to remove the trailing slash from.
 * @returns The path without the trailing slash.
 */
export function trimTrailingSlash(path: string) {
  return path.replace(/\/$/, '')
}

/**
 * Ensure the working directory.
 *
 * @param path The working directory to ensure.
 * @returns The ensured working directory. If the directory does not exist, it will be created.
 */
export function ensureDir(path: string) {
  if (path === cwd()) {
    return path
  }

  const resolved = resolve(path)

  if (!existsSync(resolved)) {
    mkdirSync(resolved, { recursive: true })
  }

  return resolved
}

/**
 * Check if a file exists.
 *
 * @param filepath The path to the file.
 * @returns Whether the file exists.
 */
export async function existsFile(filepath: string) {
  const exists = existsSync(filepath)
  if (!exists) return false

  const content = await readFileAsync(filepath, 'utf-8')
  return exists && content !== null && content.trim() !== ''
}

/**
 * Read a file.
 *
 * @param filepath The path to the file.
 * @returns The content of the file. If the file does not exist, it will return `null`.
 */
export async function readFile(filepath: string) {
  try {
    if (!(await existsFile(filepath))) return null
    ensureDir(dirname(filepath))

    const content = await readFileAsync(filepath, 'utf-8')
    if (!content) return null

    return content.trim()
  } catch {
    return null
  }
}

/**
 * Write a file.
 *
 * @param filepath The path to the file.
 * @param content The content of the file.
 * @returns Whether the file was written successfully.
 */
export async function writeFile(filepath: string, content: string) {
  try {
    ensureDir(dirname(filepath))
    await writeFileAsync(filepath, `${content.trim()}\n`, { encoding: 'utf-8', flag: 'w' })
  } catch {
    return false
  }

  return true
}
