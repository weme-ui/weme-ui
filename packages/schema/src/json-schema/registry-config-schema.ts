import * as v from 'valibot'
import { REGISTRY_SCHEMA_URL } from '../constants'
import {
  RegistryItemFileSchema as RegistryItemFileDefine,
  RegistryItemSchema as RegistryItemDefine,
  RegistryConfigSchema as RegistryConfigSchemaDefine,
} from '../registry'

// ============================================================================
// Registry Item Schema
// ============================================================================

/**
 * 注册项文件配置
 */
export const RegistryItemFileSchema = v.pipe(
  v.object({
    /**
     * 注册项类型
     */
    type: v.pipe(
      RegistryItemFileDefine.entries.type,
      v.metadata({
        title: '注册项类型',
        description:
          'registry item 的分类。决定如何归类该 item，以及解析文件时使用哪条默认安装路径。',
        examples: ['component', 'composable', 'block', 'layout', 'page', 'util', 'theme'],
      }),
    ),

    /**
     * 注册项文件类型
     */
    kind: v.pipe(
      RegistryItemFileDefine.entries.kind,
      v.metadata({
        title: '文件种类',
        description:
          '文件在 registry item 中的角色。"file" 为主源码；"doc"、"example"、"test" 分别标记配套文档、示例与测试。',
        examples: ['file', 'doc', 'example', 'test'],
      }),
    ),

    /**
     * 注册项文件路径
     */
    path: v.pipe(
      RegistryItemFileDefine.entries.path,
      v.metadata({
        title: '源路径',
        description: '文件在 registry 包内的路径，相对于 registry 根目录。',
        examples: ['components/button/button.vue', 'composables/use-toggle.ts'],
      }),
    ),

    /**
     * 注册项文件目标路径
     */
    target: v.pipe(
      RegistryItemFileDefine.entries.target,
      v.metadata({
        title: '目标路径',
        description:
          '安装该 item 时文件应写入的目标路径。省略时根据 registry 默认路径与 item type 推导。',
        examples: ['components/ui/button/button.vue'],
      }),
    ),
  }),
  v.metadata({
    title: 'Registry item 文件',
    description: '描述属于某个 registry item 的单个文件，包括源路径、可选安装目标、type 与 kind。',
  }),
)

/**
 * 注册项配置
 */
export const RegistryItemSchema = v.pipe(
  v.object({
    /**
     * 注册项名称
     */
    name: v.pipe(
      RegistryItemDefine.entries.name,
      v.metadata({
        title: '名称',
        description: 'registry item 在所属 registry 内的唯一标识，必须为小写。',
        examples: ['button', 'use-toggle'],
      }),
    ),

    /**
     * 注册项显示名称
     */
    title: v.pipe(
      RegistryItemDefine.entries.title,
      v.metadata({
        title: '显示名称',
        description: '用于界面与文档展示的友好名称；省略时回退为 name。',
        examples: ['Button', 'Use Toggle'],
      }),
    ),

    /**
     * 注册项描述
     */
    description: v.pipe(
      RegistryItemDefine.entries.description,
      v.metadata({
        title: '描述',
        description: '对该 registry item 能力的简短说明，便于发现与文档展示。',
        examples: ['支持多种变体的通用按钮 component。'],
      }),
    ),

    /**
     * 注册项类型
     */
    type: v.pipe(
      RegistryItemDefine.entries.type,
      v.metadata({
        title: '类型',
        description:
          '该 registry item 的分类。省略时默认为 "component"。用于归类，并选择对应的默认安装路径。',
        examples: ['component', 'composable', 'block', 'layout', 'page', 'util', 'theme'],
      }),
    ),

    /**
     * 注册项何时被安装
     */
    when: v.pipe(
      RegistryItemDefine.entries.when,
      v.metadata({
        title: '安装时机',
        description:
          '控制被动（自动）安装时该 item 何时被安装。"on-init" 表示 registry 初始化后立即安装；"on-depended" 表示仅在其他 item 依赖它时才安装。显式安装不受影响。',
        examples: ['on-init', 'on-depended'],
      }),
    ),

    /**
     * 注册项文件清单
     */
    files: v.pipe(
      v.array(RegistryItemFileSchema),
      v.metadata({
        title: '文件',
        description: '构成该 registry item 的文件列表。至少应列出主要源文件。',
        examples: [{ path: 'components/button/button.vue' }],
      }),
    ),

    /**
     * 注册项待注入 CSS 变量，将注入至 UnoCSS Preset Options 中
     */
    cssVars: v.optional(
      v.pipe(
        RegistryItemDefine.entries.cssVars,
        v.metadata({
          title: 'CSS 变量',
          description:
            '安装该 item 时注入的 CSS 自定义属性。取值会合并进 UnoCSS preset options，嵌套结构为 theme-key → variable-name → value。',
          examples: [{ card: { 'bg-color': 'oklch(0.55 0.2 250)' } }],
        }),
      ),
    ),

    /**
     * 注册项 NPM 依赖项
     */
    dependencies: v.pipe(
      RegistryItemDefine.entries.dependencies,
      v.metadata({
        title: '依赖',
        description:
          '该 item 运行时所需的 NPM 包。条目可带版本范围或 tag，例如 "vue^3.0.0" 或 "lodash@latest"。',
        examples: ['vue^3.4.0', 'class-variance-authority@latest'],
      }),
    ),

    /**
     * 注册项 NPM 开发依赖项
     */
    devDependencies: v.pipe(
      RegistryItemDefine.entries.devDependencies,
      v.metadata({
        title: '开发依赖',
        description: '仅用于开发或测试该 item 的 NPM 包，生产环境不需要。',
        examples: ['vitest^2.0.0', '@vue/test-utils@latest'],
      }),
    ),

    /**
     * 注册项依赖的注册项
     */
    registryDependencies: v.pipe(
      RegistryItemDefine.entries.registryDependencies,
      v.metadata({
        title: 'Registry 依赖',
        description:
          '必须与该 item 一并安装的其他 registry item。按同一或已解析 registry 内的 item 名称引用。',
        examples: ['button', 'utils'],
      }),
    ),

    /**
     * 注册项元数据
     */
    meta: v.pipe(
      RegistryItemDefine.entries.meta,
      v.metadata({
        title: '元数据',
        description:
          '供工具链与文档使用的任意键值元数据。文档展示字段使用 "docs.*" 命名空间，例如 "docs.category" 与 "docs.categoryLabel"。',
        examples: [
          {
            'docs.category': 'actions',
            'docs.categoryLabel': 'Actions',
          },
        ],
      }),
    ),
  }),
  v.metadata({
    title: 'Registry item',
    description:
      'registry 中的一个可安装单元。描述标识、类型、文件、CSS 变量，以及 NPM 与 registry 级依赖。',
    examples: [
      {
        name: 'button',
        title: 'Button',
        description: '支持多种变体的通用按钮 component。',
        type: 'component',
        files: [{ path: 'components/button/button.vue' }],
        registryDependencies: ['utils'],
        meta: {
          'docs.category': 'actions',
          'docs.categoryLabel': 'Actions',
        },
      },
    ],
  }),
)

// ============================================================================
// Registry Config Schema
// ============================================================================

/**
 * 注册中心配置
 *
 * @category Registry
 */
export const RegistryConfigSchema = v.pipe(
  v.object({
    /**
     * 注册中心配置 JSON Schema
     */
    $schema: v.pipe(
      RegistryConfigSchemaDefine.entries.$schema,
      v.metadata({
        title: 'Schema',
        description:
          '用于校验该 registry 配置的 JSON Schema URL。编辑器与工具链据此提供补全与校验。',
        examples: [REGISTRY_SCHEMA_URL],
      }),
    ),

    /**
     * 名称
     */
    name: v.pipe(
      RegistryConfigSchemaDefine.entries.name,
      v.metadata({
        title: 'Registry 名称',
        description:
          'registry 的唯一名称，形式为 "owner/registry"。用于在生态中标识并解析该 registry。',
        examples: ['weme-ui/core', 'weme-ui/slim'],
      }),
    ),

    /**
     * 描述
     */
    description: v.pipe(
      RegistryConfigSchemaDefine.entries.description,
      v.metadata({
        title: '描述',
        description: '对该 registry 内容与用途的简短说明。',
        examples: ['Weme UI 的 slim registry'],
      }),
    ),

    /**
     * 版本
     */
    version: v.pipe(
      RegistryConfigSchemaDefine.entries.version,
      v.metadata({
        title: '版本',
        description: '该 registry 的版本。建议使用兼容 semver 的字符串，便于消费方判断升级。',
        examples: ['1.0.0', '2.1.3'],
      }),
    ),

    /**
     * 官网地址
     */
    homepage: v.pipe(
      RegistryConfigSchemaDefine.entries.homepage,
      v.metadata({
        title: '主页',
        description: '该 registry 所属项目的主页 URL。',
        examples: ['https://weme-ui.github.io/slim'],
      }),
    ),

    /**
     * 仓库地址
     */
    repository: v.pipe(
      RegistryConfigSchemaDefine.entries.repository,
      v.metadata({
        title: '仓库',
        description: '该 registry 源代码仓库的 URL。',
        examples: ['https://github.com/weme-ui/slim'],
      }),
    ),

    /**
     * 问题追踪地址
     */
    issues: v.pipe(
      RegistryConfigSchemaDefine.entries.issues,
      v.metadata({
        title: 'Issues',
        description: '用于反馈该 registry 问题的 issue 跟踪地址。',
        examples: ['https://github.com/weme-ui/slim/issues'],
      }),
    ),

    /**
     * 贡献者
     */
    contributors: v.pipe(
      RegistryConfigSchemaDefine.entries.contributors,
      v.metadata({
        title: '贡献者',
        description: '参与该 registry 的贡献者列表。通常为姓名，可选附带邮箱。',
        examples: ['Luo Yi <luoyi@mouji.com>'],
      }),
    ),

    /**
     * 访问权限
     */
    access: v.pipe(
      RegistryConfigSchemaDefine.entries.access,
      v.metadata({
        title: '访问权限',
        description: '控制谁可以访问该 registry。"public" 对所有人开放；"private" 需要授权。',
        examples: ['public', 'private'],
      }),
    ),

    /**
     * 默认 NPM 依赖项，以当前 registry 初始化项目时，会自动安装这些依赖项
     */
    dependencies: v.pipe(
      RegistryConfigSchemaDefine.entries.dependencies,
      v.metadata({
        title: '依赖',
        description:
          '以该 registry 初始化消费方项目时默认安装的运行时 NPM 包。与 item 级依赖不同，这些依赖对整个 registry 只应用一次。条目可带版本范围或 tag，例如 "vue^3.4.0" 或 "lodash@latest"。',
        examples: ['vue^3.4.0', 'class-variance-authority@latest'],
      }),
    ),

    /**
     * 默认 NPM 开发依赖项，以当前 registry 初始化项目时，会自动安装这些依赖项
     */
    devDependencies: v.pipe(
      RegistryConfigSchemaDefine.entries.devDependencies,
      v.metadata({
        title: '开发依赖',
        description:
          '以该 registry 初始化消费方项目时默认安装的开发用 NPM 包。适用于 registry 共享的工具链（例如测试辅助），而非应用运行时所需的包。条目可带版本范围或 tag。',
        examples: ['vitest^2.0.0', '@vue/test-utils@latest'],
      }),
    ),

    /**
     * 注册项清单
     */
    items: v.pipe(
      v.array(RegistryItemSchema),
      v.metadata({
        title: 'Items',
        description:
          '该 registry 发布的 item 目录。每个 item 描述一个可安装单元，例如 component、block 或工具。',
        examples: [{ name: 'button', title: 'Button', description: '按钮 component' }],
      }),
    ),

    /**
     * 排除的注册项
     */
    exclude: v.pipe(
      RegistryConfigSchemaDefine.entries.exclude,
      v.metadata({
        title: '排除',
        description:
          '在解析或安装时忽略的 registry item 名称列表。适合临时隐藏未完成或已弃用的 item。',
        examples: ['button', 'legacy-card'],
      }),
    ),

    /**
     * 默认路径映射
     */
    defaultPaths: v.pipe(
      RegistryConfigSchemaDefine.entries.defaultPaths,
      v.metadata({
        title: '默认路径映射',
        description:
          '将 registry item 类型映射到安装目标路径。用 "~" 作为根路径别名。路径可使用别名，例如 "~/components"。',
        examples: [{ '~': 'src', component: '~/components' }],
      }),
    ),
  }),
  v.metadata({
    title: 'Registry 配置',
    description:
      'Weme UI registry 的配置。声明标识、访问权限、默认安装路径，以及对外暴露的 items。',
    examples: [
      {
        name: 'weme-ui/slim',
        access: 'public',
        defaultPaths: { component: '~/components' },
        items: [
          { name: 'button', title: 'Button', files: [{ path: 'components/button/button.vue' }] },
        ],
      },
    ],
  }),
)
