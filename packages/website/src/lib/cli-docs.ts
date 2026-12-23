import {
  CLI_DOC_COLLECTION,
  docPath,
  titleForDoc as titleFromMap,
  titlesFromNav,
  type DocGroup,
  type DocLink,
} from './docs'

export type CliDocLink = DocLink
export type CliDocGroup = DocGroup

/** 与 `packages/cli/docs/index.md` 的目录一致。 */
export const CLI_DOCS_NAV: CliDocGroup[] = [
  {
    label: '入门',
    items: [
      { id: 'index', title: '概览' },
      { id: 'getting-started', title: '快速开始' },
    ],
  },
  {
    label: '命令',
    items: [
      { id: 'init', title: 'init' },
      { id: 'add', title: 'add' },
      { id: 'update', title: 'update' },
    ],
  },
  {
    label: '项目与注册表',
    items: [
      { id: 'configuration', title: '项目配置' },
      { id: 'registries', title: '注册表' },
    ],
  },
]

const titles = titlesFromNav(CLI_DOCS_NAV)

/** 站点根相对路径，不含 `base`。 */
export function cliDocPath(id: string) {
  return docPath(CLI_DOC_COLLECTION.basePath, id)
}

export function titleForDoc(id: string) {
  return titleFromMap(titles, id)
}
