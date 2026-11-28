import * as v from 'valibot'
import { CONFIG_SCHEMA_URL } from '../constants'
import { RegistryNameString, RegistryPathsRecord } from '../registry'
import {
  CSSVariables,
  NonEmptyTrimmedString,
  ThemeColorAliasMap,
  TrimmedURLString,
} from '../shared'

// ============================================================================
// Project Config Schema
// ============================================================================

/**
 * 注册项目配置
 *
 * @category Project
 */
export const ProjectAddedRegistrySchema = v.object({
  /**
   * 注册中心名称
   */
  registry: RegistryNameString,

  /**
   * 注册中心仓库地址
   *
   * @optional
   */
  repo: v.optional(NonEmptyTrimmedString),

  /**
   * 仓库分支
   *
   * @optional
   */
  branch: v.optional(NonEmptyTrimmedString),

  /**
   * 注册项目安装前缀，用于区分不同注册项目
   *
   * @optional
   */
  prefix: v.optional(NonEmptyTrimmedString),

  /**
   * 是否为默认注册中心
   *
   * @optional
   */
  default: v.optional(v.boolean()),
})

/**
 * 扩展 UnoCSS 配置
 *
 * @category Project
 */
export const ProjectUnoCSSConfigSchema = v.object({
  /**
   * 自定义颜色
   *
   * @optional
   */
  colors: v.optional(
    v.object({
      /**
       * 主色调
       *
       * @optional
       */
      accent: v.optional(ThemeColorAliasMap),

      /**
       * 中性色
       *
       * @optional
       */
      neutral: v.optional(ThemeColorAliasMap),
    }),
  ),

  /**
   * CSS 变量
   *
   * @optional
   */
  cssVars: v.optional(CSSVariables),
})

/**
 * 项目主题配置
 *
 * @category Project
 */
export const ProjectThemeSchema = v.object({
  /**
   * 主题色
   *
   * @optional
   */
  accentColors: v.optional(v.array(NonEmptyTrimmedString)),

  /**
   * 中性色
   *
   * @optional
   */
  neutralColors: v.optional(v.array(NonEmptyTrimmedString)),
})

/**
 * 项目配置
 *
 * @category Project
 */
export const ProjectConfigSchema = v.object({
  /**
   * 项目配置 JSON Schema
   *
   * @default CONFIG_SCHEMA_URL
   */
  $schema: v.optional(TrimmedURLString, CONFIG_SCHEMA_URL),

  /**
   * 路径配置
   *
   * @optional
   */
  paths: v.optional(RegistryPathsRecord),

  /**
   * 注册项目配置
   *
   * @optional
   */
  registries: v.optional(v.array(ProjectAddedRegistrySchema)),

  /**
   * 主题配置
   *
   * @optional
   */
  theme: v.optional(ProjectThemeSchema),

  /**
   * 扩展 UnoCSS 配置
   *
   * @optional
   */
  unocss: v.optional(ProjectUnoCSSConfigSchema),
})
