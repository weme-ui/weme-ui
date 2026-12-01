import type {
  HashableContent,
  HashableProjectAddedItem,
  HashableProjectAddedItemFile,
  ProjectAddedItem,
  ProjectLockFile,
} from '../types'
import { LOCKFILE_SCHEMA_URL, ProjectLockFileSchema } from '@weme-ui/schema'
import { hash } from 'hasha'
import { join } from 'node:path/posix'
import pMap from 'p-map'
import * as v from 'valibot'
import { CLI_TMP_DIR, PROJECT_LOCKFILE_FILENAME } from '../constants'
import { sortItems } from './sort'
import { existsFile, readFile, writeFile, parseRegistryItemName } from './utilities'

/**
 * Whether a lockfile item matches an added-item query.
 *
 * This is the identity used by `hasAddedItem`:
 * - `repo` matches `repo` + `name`
 * - otherwise `branch` matches `registry` + `branch` + `name`
 * - otherwise `registry` + `name`
 */
function matchesAddedItem(
  item: Pick<ProjectAddedItem, 'name' | 'registry' | 'repo' | 'branch'>,
  name: string,
  registry?: string,
  repo?: string,
  branch?: string,
): boolean {
  if (repo) return item.repo === repo && item.name === name
  if (branch) return item.registry === registry && item.branch === branch && item.name === name
  return item.registry === registry && item.name === name
}

/**
 * Whether two added items are the same item.
 *
 * Both query directions must match, so items that differ by `repo` or `branch` stay distinct.
 */
function isSameAddedItem(
  left: Pick<ProjectAddedItem, 'name' | 'registry' | 'repo' | 'branch'>,
  right: Pick<ProjectAddedItem, 'name' | 'registry' | 'repo' | 'branch'>,
): boolean {
  return (
    matchesAddedItem(left, right.name, right.registry, right.repo, right.branch) &&
    matchesAddedItem(right, left.name, left.registry, left.repo, left.branch)
  )
}

class Lockfile {
  /**
   * The root directory of the project.
   */
  private root: string
  /**
   * The temporary directory of the project.
   */
  private tmp: string
  /**
   * The lockfile content.
   */
  private lockfile: ProjectLockFile | null = null

  constructor(root: string) {
    this.root = root
    this.tmp = join(root, CLI_TMP_DIR)
  }

  /**
   * Check if the lockfile exists.
   *
   * @returns Whether the lockfile exists.
   */
  async exists() {
    return existsFile(join(this.tmp, PROJECT_LOCKFILE_FILENAME))
  }

  /**
   * Check if an item was added to the project.
   *
   * @param name - The name of the item to check.
   * @param registry - The registry of the item to check.
   * @param repo - The repository of the item to check.
   * @param branch - The branch of the item to check.
   * @returns Whether the item was added. If the lockfile does not exist or is invalid, it will return `false`.
   */
  async hasAddedItem(
    name: string,
    registry?: string,
    repo?: string,
    branch?: string,
  ): Promise<boolean> {
    const lockfile = await this.schema()

    if (lockfile === null) {
      return false
    }

    const parsed = parseRegistryItemName(name)

    name = parsed.item ?? name
    registry ??= parsed.registry
    repo ??= parsed.repo
    branch ??= parsed.branch

    return lockfile.items.some((item) => matchesAddedItem(item, name, registry, repo, branch))
  }

  /**
   * Get all added items in the project.
   *
   * @returns The added items. If the lockfile does not exist or is invalid, it will return an empty array.
   */
  async getAddedItems(): Promise<HashableProjectAddedItem[]> {
    const lockfile = await this.schema()

    if (lockfile === null) {
      return []
    }

    return (await pMap(
      lockfile.items,
      async (item) => {
        const files: HashableProjectAddedItemFile[] = await pMap(
          item.files,
          async (file) => {
            const content = await this.getAddedItemFileContent(file.dest)

            return {
              ...file,
              content: content.content,
              hash: content.hash,
            }
          },
          { concurrency: 5 },
        )

        return {
          ...item,
          files,
        } as HashableProjectAddedItem
      },
      { concurrency: 5 },
    )) as HashableProjectAddedItem[]
  }

  /**
   * Get an added item by name and registry.
   *
   * @param name - The name of the item to get.
   * @param registry - The registry of the item to get.
   * @param repo - The repository of the item to get.
   * @param branch - The branch of the item to get.
   * @returns The added item. If the item is not found or the lockfile does not exist or is invalid, it will return `null`.
   */
  async getAddedItem(
    name: string,
    registry?: string,
    repo?: string,
    branch?: string,
  ): Promise<HashableProjectAddedItem | null> {
    const lockfile = await this.schema()

    if (lockfile === null || lockfile.items.length === 0) {
      return null
    }

    const parsed = parseRegistryItemName(name)

    name = parsed.item ?? name
    registry ??= parsed.registry
    repo ??= parsed.repo
    branch ??= parsed.branch

    const item = lockfile.items.find((item) => matchesAddedItem(item, name, registry, repo, branch))

    if (!item) {
      return null
    }

    const files: HashableProjectAddedItemFile[] = await pMap(
      item.files,
      async (file) => {
        const content = await this.getAddedItemFileContent(file.dest)

        return {
          ...file,
          content: content.content,
          hash: content.hash,
        }
      },
      { concurrency: 5 },
    )

    return {
      name: item.name,
      registry: item.registry,
      type: item.type,
      repo: item.repo,
      prefix: item.prefix,
      files,
    }
  }

  /**
   * Update items in the lockfile.
   *
   * @param items - The items to update.
   * @returns Whether the items were updated.
   */
  async updateItems(items: ProjectAddedItem[]): Promise<boolean> {
    const lockfile = (await this.schema(true)) ?? {
      $schema: LOCKFILE_SCHEMA_URL,
      items: [],
    }

    const updatedItems: ProjectAddedItem[] = []

    for (const item of [...lockfile.items, ...items]) {
      const index = updatedItems.findIndex((existing) => isSameAddedItem(existing, item))

      if (index !== -1) {
        updatedItems[index] = item
      } else {
        updatedItems.push(item)
      }
    }

    lockfile.items = sortItems(updatedItems) as ProjectAddedItem[]
    this.lockfile = lockfile

    return this.setItems(lockfile.items)
  }

  /**
   * Refresh the items in the lockfile.
   *
   * @returns Whether the items were refreshed.
   */
  async refreshItems(): Promise<boolean> {
    const lockfile = await this.schema()

    if (lockfile === null) {
      return false
    }

    return this.updateItems(lockfile.items)
  }

  /**
   * Set the items in the lockfile.
   *
   * @param items - The items to set.
   * @returns Whether the items were set.
   */
  async setItems(items: ProjectAddedItem[]): Promise<boolean> {
    this.lockfile = {
      $schema: LOCKFILE_SCHEMA_URL,
      items: sortItems(items) as ProjectAddedItem[],
    }

    return await writeFile(
      join(this.tmp, PROJECT_LOCKFILE_FILENAME),
      JSON.stringify(this.lockfile, null, 2),
    )
  }

  /**
   * Get the content of an added item file by filepath.
   *
   * @param filepath - The filepath of the file.
   * @returns The content and hash of the file.
   * @throws If the file is not found in the project.
   */
  private async getAddedItemFileContent(filepath: string): Promise<HashableContent> {
    const content = await readFile(join(this.root, filepath))

    if (!content) {
      throw new Error(`File ${filepath} not found in the project`)
    }

    const contentHash = await hash(content)

    return {
      content,
      hash: contentHash,
    }
  }

  /**
   * Parse the lockfile with the schema.
   *
   * @param force Whether to force load the lockfile.
   * @returns The lockfile content. If the lockfile does not exist or is invalid, it will return `null`.
   */
  private async schema(force: boolean = false): Promise<ProjectLockFile | null> {
    if (!(await this.exists())) {
      return null
    }

    if (this.lockfile && !force) {
      return this.lockfile
    }

    const lockfile = await readFile(join(this.tmp, PROJECT_LOCKFILE_FILENAME))
    if (lockfile === null) {
      return null
    }

    try {
      const lockfileJson = JSON.parse(lockfile)
      if (!lockfileJson) {
        return null
      }

      const parsed = v.safeParse(ProjectLockFileSchema, lockfileJson)
      if (!parsed.success) {
        return null
      }
      this.lockfile = parsed.output

      return this.lockfile
    } catch {
      return null
    }
  }
}

export type { Lockfile }

/**
 * Create a lockfile instance.
 *
 * @param root The root directory of the project.
 * @returns The lockfile instance.
 */
export function useLockfile(root: string): Lockfile {
  return new Lockfile(root)
}
