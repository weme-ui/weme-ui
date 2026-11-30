import type { ProjectAddedItem, RegistryItem, RegistryItemFile } from '../types'

const WHEN_ORDER = {
  'on-init': 0,
  'on-depended': 1,
} as const satisfies Record<RegistryItem['when'], number>

const TYPE_ORDER = {
  util: 0,
  component: 1,
  composable: 2,
  layout: 3,
  theme: 4,
  block: 5,
  page: 6,
} as const satisfies Record<RegistryItem['type'], number>

const FILE_KIND_ORDER = {
  file: 0,
  test: 1,
  example: 2,
  doc: 3,
} as const satisfies Record<RegistryItemFile['kind'], number>

const FILE_EXT_ORDER = {
  vue: 0,
  ts: 1,
}

/**
 * Sort the items by when, type, and name. Files are sorted by kind, extension, and path.
 *
 * @param items The items to sort.
 * @returns The sorted items.
 */
export function sortItems(
  items: RegistryItem[] | ProjectAddedItem[],
): RegistryItem[] | ProjectAddedItem[] {
  return items
    .map((item) => ({
      ...item,
      files: item.files.toSorted((a, b) => {
        const kindDiff = FILE_KIND_ORDER[a.kind] - FILE_KIND_ORDER[b.kind]
        if (kindDiff !== 0) {
          return kindDiff
        }

        const maybePathA = 'path' in a ? a.path : a.source
        const maybePathB = 'path' in b ? b.path : b.source
        const extDiff =
          FILE_EXT_ORDER[maybePathA.split('.').pop() as keyof typeof FILE_EXT_ORDER] -
          FILE_EXT_ORDER[maybePathB.split('.').pop() as keyof typeof FILE_EXT_ORDER]

        if (extDiff !== 0) {
          return extDiff
        }

        return 0
      }),
    }))
    .toSorted((a, b) => {
      if ('when' in a && 'when' in b) {
        const whenDiff = WHEN_ORDER[a.when] - WHEN_ORDER[b.when]
        if (whenDiff !== 0) {
          return whenDiff
        }
      }

      const typeDiff = TYPE_ORDER[a.type] - TYPE_ORDER[b.type]
      if (typeDiff !== 0) {
        return typeDiff
      }

      return a.name.localeCompare(b.name)
    }) as RegistryItem[] | ProjectAddedItem[]
}
