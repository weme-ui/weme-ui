import * as v from 'valibot'
import { REGISTRY_SCHEMA_URL } from '../constants'
import { NonEmptyTrimmedString, TrimmedURLString } from '../shared'
import { RegistryItemSchema, RegistryItemTypeEnum } from './item'

// ============================================================================
// Registry Config Schema
// ============================================================================

/**
 * 注册中心名称
 *
 * @category Registry
 */
export const RegistryNameString = v.pipe(
  v.string(),
  v.trim(),
  v.toLowerCase(),
  v.nonEmpty(),
  v.regex(/^[^/]+\/[^/]+$/),
)

/**
 * 注册中心访问权限
 *
 * @category Registry
 */
export const RegistryAccessEnum = v.picklist(['public', 'private'])

/**
 * 注册中心路径映射
 *
 * @category Registry
 */
export const RegistryPathsRecord = v.record(
  v.union([v.literal('~'), RegistryItemTypeEnum]),
  NonEmptyTrimmedString,
)

/**
 * 注册中心配置
 *
 * @category Registry
 */
export const RegistryConfigSchema = v.object({
  /**
   * 注册中心配置 JSON Schema
   *
   * @default REGISTRY_SCHEMA_URL
   */
  $schema: v.optional(TrimmedURLString, REGISTRY_SCHEMA_URL),

  /**
   * 名称
   */
  name: RegistryNameString,

  /**
   * 描述
   *
   * @optional
   */
  description: v.optional(NonEmptyTrimmedString),

  /**
   * 版本
   *
   * @optional
   */
  version: v.optional(NonEmptyTrimmedString),

  /**
   * 官网地址
   *
   * @optional
   */
  homepage: v.optional(NonEmptyTrimmedString),

  /**
   * 仓库地址
   *
   * @optional
   */
  repository: v.optional(NonEmptyTrimmedString),

  /**
   * 问题追踪地址
   *
   * @optional
   */
  issues: v.optional(NonEmptyTrimmedString),

  /**
   * 贡献者
   *
   * @optional
   */
  contributors: v.optional(v.array(NonEmptyTrimmedString)),

  /**
   * 访问权限
   *
   * @default 'public'
   * @optional
   */
  access: v.optional(RegistryAccessEnum, 'public'),

  /**
   * 默认 NPM 依赖项，以当前 registry 初始化项目时，会自动安装这些依赖项
   *
   * @optional
   */
  dependencies: v.optional(v.array(v.pipe(NonEmptyTrimmedString, v.toLowerCase()))),

  /**
   * 默认 NPM 开发依赖项，以当前 registry 初始化项目时，会自动安装这些依赖项
   *
   * @optional
   */
  devDependencies: v.optional(v.array(v.pipe(NonEmptyTrimmedString, v.toLowerCase()))),

  /**
   * 注册项清单
   */
  items: v.array(RegistryItemSchema),

  /**
   * 排除的注册项
   *
   * @optional
   */
  exclude: v.optional(v.array(NonEmptyTrimmedString)),

  /**
   * 默认路径映射
   *
   * @optional
   */
  defaultPaths: v.optional(RegistryPathsRecord),
})
