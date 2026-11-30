import type {
  ChangedProjectAddedItem,
  DiffItemFile,
  HashableProjectAddedItem,
  HashableProjectAddedItemFile,
  HashableRegistryItem,
  HashableRegistryItemFile,
} from '../types'
import chalk from 'chalk'
import { createPatch } from 'diff'
import pMap from 'p-map'

/**
 * Check if any items have changed
 *
 * @param addedItems The local items to check
 * @param registryItems The registry items to check
 * @returns The items that have changed
 */
export async function checkItemsChanged(
  addedItems: HashableProjectAddedItem[],
  registryItems: HashableRegistryItem[],
): Promise<ChangedProjectAddedItem[]> {
  const changedItems: ChangedProjectAddedItem[] = []

  await pMap(addedItems, async (addedItem) => {
    if (changedItems.some((item) => item.name === addedItem.name)) return

    const registryItem = registryItems.find((ri) => ri.name === addedItem.name)
    if (!registryItem) return

    const diffs = await diffItemFiles(addedItem.files, registryItem.files)

    if (diffs.length > 0) {
      const files = diffs.map((file) =>
        Object.assign({}, file.file, {
          diff: file.diff,
        }),
      )

      changedItems.push({
        ...addedItem,
        files,
        dependencies: registryItem.dependencies,
        devDependencies: registryItem.devDependencies,
        cssVars: registryItem.cssVars,
      })
    }
  })

  return changedItems
}

/**
 * Diff two item files
 *
 * @param addedItemFiles The local item files to diff
 * @param registryItemFiles The registry item files to diff
 * @returns The diff of the two item files, if the files are different, otherwise false
 */
export async function diffItemFiles(
  addedItemFiles: HashableProjectAddedItemFile[],
  registryItemFiles: HashableRegistryItemFile[],
): Promise<DiffItemFile[]> {
  return pMap(
    addedItemFiles,
    async (addedFile) => {
      const registryFile = registryItemFiles.find((ri) => ri.path === addedFile.source)

      let diff: string | false = false
      if (registryFile) {
        diff = diffItemFile(addedFile, registryFile)
      }

      return {
        file: {
          ...addedFile,
          content: registryFile!.content,
        },
        diff,
      }
    },
    { concurrency: 2 },
  )
}

/**
 * Diff two item files
 *
 * @param addedItemFile The local item file to diff
 * @param registryItemFile The registry item file to diff
 * @returns The diff of the two item files, if the files are different, otherwise false
 */
export function diffItemFile(
  addedItemFile: HashableProjectAddedItemFile,
  registryItemFile: HashableRegistryItemFile,
  contextLines = 3,
) {
  if (addedItemFile.hash !== registryItemFile.hash) {
    const patch = createPatch(addedItemFile.source, addedItemFile.content, registryItemFile.content)

    type DiffLine = { type: 'add' | 'del' | 'ctx'; text: string }
    const parsed: DiffLine[] = []

    const isBlank = (text: string) => {
      const body = text.length > 0 && '+- '.includes(text[0]) ? text.slice(1) : text
      return body.trim().length === 0
    }

    for (const line of patch.split('\n')) {
      if (
        line.startsWith('---') ||
        line.startsWith('+++') ||
        line.startsWith('Index: ') ||
        line.startsWith('@@') ||
        line.startsWith('====')
      ) {
        continue
      }

      if (line.startsWith('+')) parsed.push({ type: 'add', text: line })
      else if (line.startsWith('-')) parsed.push({ type: 'del', text: line })
      else parsed.push({ type: 'ctx', text: line })
    }

    const keep = Array.from({ length: parsed.length }, () => false)

    for (let i = 0; i < parsed.length; i++) {
      if (parsed[i].type === 'ctx') continue
      keep[i] = true

      let count = 0
      let j = i - 1
      while (j >= 0 && count < contextLines) {
        if (parsed[j].type === 'ctx' && isBlank(parsed[j].text)) {
          j--
          continue
        }
        keep[j] = true
        count++
        j--
      }

      count = 0
      j = i + 1
      while (j < parsed.length && count < contextLines) {
        if (parsed[j].type === 'ctx' && isBlank(parsed[j].text)) {
          j++
          continue
        }
        keep[j] = true
        count++
        j++
      }
    }

    const keptIdx: number[] = []
    for (let i = 0; i < parsed.length; i++) if (keep[i]) keptIdx.push(i)

    for (let k = 0; k < keptIdx.length - 1; k++) {
      const a = keptIdx[k]
      const b = keptIdx[k + 1]
      if (b - a - 1 > contextLines) continue

      let allBlank = true
      for (let j = a + 1; j < b; j++) {
        if (!isBlank(parsed[j].text)) {
          allBlank = false
          break
        }
      }
      if (!allBlank) continue

      for (let j = a + 1; j < b; j++) keep[j] = true
    }

    const diffs: string[] = []
    let inEllipsis = false

    for (let i = 0; i < parsed.length; i++) {
      if (!keep[i]) {
        if (!inEllipsis) {
          diffs.push(chalk.gray('...'))
          inEllipsis = true
        }
        continue
      }

      inEllipsis = false
      const { type, text } = parsed[i]
      if (type === 'add') diffs.push(chalk.bgGreen(text))
      else if (type === 'del') diffs.push(chalk.bgRed(text))
      else diffs.push(chalk.gray(text))
    }

    if (diffs.length > 0 && diffs[diffs.length - 1] === chalk.gray('...')) diffs.pop()

    return diffs.join('\n')
  }

  return false
}
