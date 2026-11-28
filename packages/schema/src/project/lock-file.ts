import * as v from 'valibot'
import { LOCKFILE_SCHEMA_URL } from '../constants'
import { RegistryItemFileSchema, RegistryItemTypeEnum } from '../registry'
import { NonEmptyTrimmedString, TrimmedURLString } from '../shared'
import { ProjectAddedRegistrySchema } from './schema'

// ============================================================================
// Project Lock File Schema
// ============================================================================

/**
 * 已添加的注册项文件
 *
 * @category Project
 */
export const ProjectAddedItemFileSchema = v.object({
  /**
   * 注册项文件类型
   */
  kind: RegistryItemFileSchema.entries.kind,

  /**
   * 注册项文件源路径
   */
  source: RegistryItemFileSchema.entries.path,

  /**
   * 注册项文件目标路径
   */
  dest: NonEmptyTrimmedString,
})

/**
 * 已添加的注册项目
 *
 * @category Project
 */
export const ProjectAddedItemSchema = v.object({
  /**
   * 已添加的注册项目名称
   */
  name: NonEmptyTrimmedString,

  /**
   * 注册项类型
   *
   * @default 'component'
   * @optional
   */
  type: v.optional(RegistryItemTypeEnum, 'component'),

  /**
   * 已添加的注册中心名称
   */
  registry: ProjectAddedRegistrySchema.entries.registry,

  /**
   * 已添加的注册项目文件列表
   */
  files: v.array(ProjectAddedItemFileSchema),

  /**
   * 注册中心仓库地址
   *
   * @optional
   */
  repo: ProjectAddedRegistrySchema.entries.repo,

  /**
   * 仓库分支
   *
   * @optional
   */
  branch: ProjectAddedRegistrySchema.entries.branch,

  /**
   * 注册项目安装前缀，用于区分不同注册项目
   *
   * @optional
   */
  prefix: ProjectAddedRegistrySchema.entries.prefix,
})

/**
 * 项目锁定文件
 *
 * @category Project
 */
export const ProjectLockFileSchema = v.object({
  /**
   * 项目锁定文件 JSON Schema
   *
   * @default LOCKFILE_SCHEMA_URL
   */
  $schema: v.optional(TrimmedURLString, LOCKFILE_SCHEMA_URL),

  /**
   * 已添加的注册项目列表
   */
  items: v.array(ProjectAddedItemSchema),
})
