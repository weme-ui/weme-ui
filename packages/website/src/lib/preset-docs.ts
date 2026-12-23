import {
  PRESET_DOC_COLLECTION,
  docPath,
  titleForDoc as titleFromMap,
  titlesFromNav,
  type DocGroup,
  type DocLink,
} from './docs'

export type PresetDocLink = DocLink
export type PresetDocGroup = DocGroup

export { docIdFromEntry, docIdFromRelative } from './docs'

/** 与 `packages/unocss-preset/docs/index.md` 的目录一致。 */
export const PRESET_DOCS_NAV: PresetDocGroup[] = [
  {
    label: '入门',
    items: [
      { id: 'index', title: '概览' },
      { id: 'getting-started', title: '快速开始' },
    ],
  },
  {
    label: '主题与变量',
    items: [
      { id: 'preset-and-theme', title: '主题' },
      { id: 'radix-colors', title: '颜色' },
      { id: 'css-variables', title: 'CSS 变量' },
    ],
  },
  {
    label: '规则、变体、快捷方式',
    items: [
      { id: 'rules', title: 'Rules' },
      { id: 'variants', title: 'Variants' },
      { id: 'shortcuts', title: 'Shortcuts' },
    ],
  },
  {
    label: '预检与后处理',
    items: [{ id: 'preflights-and-postprocess', title: 'Preflights' }],
  },
  {
    label: '最佳实践',
    items: [{ id: 'recipes', title: '组合' }],
  },
  {
    label: '扩展开发',
    items: [{ id: 'extending', title: '新增规则' }],
  },
]

const titles = titlesFromNav(PRESET_DOCS_NAV)

/** 站点根相对路径，不含 `base`。 */
export function presetDocPath(id: string) {
  return docPath(PRESET_DOC_COLLECTION.basePath, id)
}

export function titleForDoc(id: string) {
  return titleFromMap(titles, id)
}
