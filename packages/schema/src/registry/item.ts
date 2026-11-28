import * as v from 'valibot'
import { CSSVariables, NonEmptyTrimmedString } from '../shared'

// ============================================================================
// Registry Item Schema
// ============================================================================

/**
 * 注册项类型
 *
 * @category Registry
 */
export const RegistryItemTypeEnum = v.picklist([
  'component',
  'composable',
  'block',
  'layout',
  'page',
  'util',
  'theme',
])

/**
 * 注册项何时被安装，仅影响被动安装的情况
 *
 * @category Registry
 */
export const RegistryItemWhenEnum = v.picklist(['on-init', 'on-depended'])

/**
 * 注册项文件类型
 *
 * @category Registry
 */
export const RegistryItemFileKindEnum = v.picklist(['file', 'doc', 'example', 'test'])

/**
 * 注册项文件配置
 *
 * @category Registry
 */
export const RegistryItemFileSchema = v.object({
  /**
   * 注册项类型
   *
   * @default 'component'
   * @optional
   */
  type: v.optional(RegistryItemTypeEnum, 'component'),

  /**
   * 注册项文件类型
   *
   * @default 'file'
   * @optional
   */
  kind: v.optional(RegistryItemFileKindEnum, 'file'),

  /**
   * 注册项文件路径
   */
  path: NonEmptyTrimmedString,

  /**
   * 注册项文件目标路径
   *
   * @optional
   */
  target: v.optional(NonEmptyTrimmedString),
})

/**
 * 注册项配置
 *
 * @category Registry
 */
export const RegistryItemSchema = v.object({
  /**
   * 注册项名称
   */
  name: v.pipe(NonEmptyTrimmedString, v.toLowerCase()),

  /**
   * 注册项显示名称
   *
   * @optional
   */
  title: v.optional(NonEmptyTrimmedString),

  /**
   * 注册项描述
   *
   * @optional
   */
  description: v.optional(NonEmptyTrimmedString),

  /**
   * 注册项类型
   *
   * @default 'component'
   * @optional
   */
  type: v.optional(RegistryItemTypeEnum, 'component'),

  /**
   * 注册项何时被安装
   *
   * @default 'on-depended'
   * @optional
   */
  when: v.optional(RegistryItemWhenEnum, 'on-depended'),

  /**
   * 注册项文件清单
   */
  files: v.array(RegistryItemFileSchema),

  /**
   * 注册项待注入 CSS 变量，将注入至 UnoCSS Preset Options 中
   *
   * @optional
   */
  cssVars: v.optional(CSSVariables),

  /**
   * 注册项 NPM 依赖项
   *
   * @optional
   */
  dependencies: v.optional(v.array(v.pipe(NonEmptyTrimmedString, v.toLowerCase()))),

  /**
   * 注册项 NPM 开发依赖项
   *
   * @optional
   */
  devDependencies: v.optional(v.array(v.pipe(NonEmptyTrimmedString, v.toLowerCase()))),

  /**
   * 注册项依赖的注册项
   *
   * @optional
   */
  registryDependencies: v.optional(v.array(v.pipe(NonEmptyTrimmedString, v.toLowerCase()))),

  /**
   * 注册项元数据
   *
   * @optional
   */
  meta: v.optional(v.record(NonEmptyTrimmedString, NonEmptyTrimmedString)),
})
