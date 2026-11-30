import type {
  ProjectAddedItemFileSchema,
  ProjectAddedItemSchema,
  ProjectAddedRegistrySchema,
  ProjectConfigSchema,
  ProjectLockFileSchema,
  RegistryConfigSchema,
  RegistryItemFileKindEnum,
  RegistryItemFileSchema,
  RegistryItemSchema,
  RegistryItemTypeEnum,
} from '@weme-ui/schema'
import type * as v from 'valibot'

export type CssVariables = Record<string, Record<string, string>>

export type Prettify<T> = { [K in keyof T]: T[K] } & {}

export type ProjectConfig = v.InferOutput<typeof ProjectConfigSchema>
export type ProjectAddedRegistry = v.InferOutput<typeof ProjectAddedRegistrySchema>
export type ProjectPaths = Record<'~' | v.InferOutput<typeof RegistryItemTypeEnum>, string>

export type ProjectLockFile = v.InferOutput<typeof ProjectLockFileSchema>
export type ProjectAddedItem = v.InferOutput<typeof ProjectAddedItemSchema>
export type ProjectAddedItemFile = v.InferOutput<typeof ProjectAddedItemFileSchema>

export type RegistryConfig = v.InferOutput<typeof RegistryConfigSchema>
export type RegistryItem = v.InferOutput<typeof RegistryItemSchema>
export type RegistryItemFile = v.InferOutput<typeof RegistryItemFileSchema>
export type RegistryItemType = v.InferOutput<typeof RegistryItemTypeEnum>
export type RegistryItemFileKind = v.InferOutput<typeof RegistryItemFileKindEnum>

export interface HashableContent {
  content: string
  hash: string
}

export type HashableProjectAddedItemFile = Prettify<ProjectAddedItemFile & HashableContent>
export type HashableProjectAddedItem = Prettify<
  Omit<ProjectAddedItem, 'files'> & {
    files: HashableProjectAddedItemFile[]
  }
>

export type HashableRegistryItemFile = Prettify<RegistryItemFile & HashableContent>
export type HashableRegistryItem = Prettify<
  Omit<RegistryItem, 'files'> & {
    files: HashableRegistryItemFile[]
  }
>

export type ChangedProjectAddedItem = Prettify<
  Omit<HashableProjectAddedItem, 'files'> & {
    files: Prettify<HashableProjectAddedItemFile & { diff: string | false }>[]
  } & Pick<RegistryItem, 'dependencies' | 'devDependencies' | 'cssVars'>
>

export interface ParsedRegistryItemName {
  registry: string
  repo?: string
  branch?: string
  item?: string
}

export type GroupedRegistryItemName = Prettify<
  Omit<ParsedRegistryItemName, 'item'> & {
    items?: string[]
  }
>

export interface DiffItemFile {
  file: HashableProjectAddedItemFile
  diff: string | false
}
