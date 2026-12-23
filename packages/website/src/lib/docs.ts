export interface DocLink {
  id: string
  title: string
}

export interface DocGroup {
  label: string
  items: DocLink[]
}

export interface DocCollection {
  mark: string
  basePath: string
}

export const PRESET_DOC_COLLECTION: DocCollection = {
  mark: '/unocss-preset/docs/',
  basePath: '/docs/unocss-preset/',
}

export const CLI_DOC_COLLECTION: DocCollection = {
  mark: '/cli/docs/',
  basePath: '/docs/cli/',
}

export const DOC_COLLECTIONS = [PRESET_DOC_COLLECTION, CLI_DOC_COLLECTION] as const

/** `getting-started.md` 或 `index.md` → collection id。 */
export function docIdFromEntry(entry: string) {
  const normalized = entry.replace(/\\/g, '/').replace(/^\.\//, '')
  return docIdFromRelative(normalized)
}

export function docIdFromRelative(relativePath: string) {
  const withoutExt = relativePath.replace(/\.md$/, '')
  const slug = withoutExt.replace(/\/index$/, '').replace(/^index$/, '')
  return slug || 'index'
}

/** 站点根相对路径，不含 `base`。 */
export function docPath(basePath: string, id: string) {
  const root = basePath.endsWith('/') ? basePath : `${basePath}/`
  if (id === 'index') return root
  return `${root}${id}/`
}

export function titlesFromNav(nav: DocGroup[]) {
  return new Map(nav.flatMap((group) => group.items.map((item) => [item.id, item.title] as const)))
}

export function titleForDoc(titles: Map<string, string>, id: string) {
  return titles.get(id) ?? id
}

export function findDocCollection(filePath: string) {
  const normalized = filePath.replace(/\\/g, '/')

  for (const collection of DOC_COLLECTIONS) {
    const mark = normalized.indexOf(collection.mark)
    if (mark === -1) continue

    return {
      collection,
      docsRoot: normalized.slice(0, mark + collection.mark.length - 1),
    }
  }
}
