import * as v from 'valibot'
import { CONFIG_SCHEMA_URL } from '../constants'
import {
  ProjectAddedRegistrySchema as ProjectAddedRegistryDefine,
  ProjectConfigSchema as ProjectConfigDefine,
  ProjectThemeSchema as ProjectThemeDefine,
} from '../project'
import { CSSVariables, ThemeColorAliasMap } from '../shared'

// ============================================================================
// Project Config Schema
// ============================================================================

/**
 * 注册项目配置
 */
export const ProjectAddedRegistrySchema = v.pipe(
  v.object({
    /**
     * 注册中心名称
     */
    registry: v.pipe(
      ProjectAddedRegistryDefine.entries.registry,
      v.metadata({
        title: 'Registry',
        description: '向本项目注册的 registry，形式为 "owner/registry"。',
        examples: ['weme-ui/slim'],
      }),
    ),

    /**
     * 注册中心仓库地址
     */
    repo: v.pipe(
      ProjectAddedRegistryDefine.entries.repo,
      v.metadata({
        title: '仓库',
        description: '托管该 registry 的源仓库。当 registry 本地尚不可用时，用于解析并拉取内容。',
        examples: ['https://github.com/weme-ui/slim', 'https://github.com/weme-ui/slim#v2'],
      }),
    ),

    /**
     * 仓库分支
     */
    branch: v.pipe(
      ProjectAddedRegistryDefine.entries.branch,
      v.metadata({
        title: '分支',
        description: '要拉取的仓库分支。',
        examples: ['v2'],
      }),
    ),

    /**
     * 注册项目安装前缀，用于区分不同注册项目
     */
    prefix: v.pipe(
      ProjectAddedRegistryDefine.entries.prefix,
      v.metadata({
        title: '前缀',
        description:
          '可选的安装前缀，用于为该 registry 的 items 做命名空间隔离，避免同一项目注册多个 registry 时发生冲突。',
        examples: ['ui'],
      }),
    ),

    /**
     * 是否为默认注册中心
     */
    default: v.pipe(
      ProjectAddedRegistryDefine.entries.default,
      v.metadata({
        title: '默认',
        description: '是否将该 registry 设置为默认 registry。',
        examples: [true],
      }),
    ),
  }),
  v.metadata({
    title: '已注册的 Registry',
    description: '已向项目注册的 registry。指明使用哪个 registry，以及可选的拉取来源与安装前缀。',
    examples: [
      {
        repo: 'https://github.com/weme-ui/slim',
        registry: 'weme-ui/slim',
        prefix: 'ui',
        default: true,
      },
    ],
  }),
)

/**
 * 扩展 UnoCSS 配置
 */
export const ProjectUnoCSSConfigSchema = v.pipe(
  v.object({
    /**
     * 自定义颜色
     */
    colors: v.optional(
      v.pipe(
        v.object({
          /**
           * 主色调
           *
           * @optional
           */
          accent: v.optional(
            v.pipe(
              ThemeColorAliasMap,
              v.metadata({
                title: '主色调',
                description:
                  '项目主题的主色调 token。键为 token 名，值为 CSS 颜色字符串，通常使用 oklch。',
                examples: [{ brand: 'oklch(0.55 0.2 250)', secondary: 'oklch(0.7 0.15 40)' }],
              }),
            ),
          ),

          /**
           * 中性色
           *
           * @optional
           */
          neutral: v.optional(
            v.pipe(
              ThemeColorAliasMap,
              v.metadata({
                title: '中性色',
                description:
                  '项目主题的中性（灰阶）色 token。键为 token 名，值为 CSS 颜色字符串，通常使用 oklch。',
                examples: [{ stone: 'oklch(0.2 0 0)' }],
              }),
            ),
          ),
        }),
        v.metadata({
          title: '自定义颜色',
          description: '项目自定义的颜色 token。',
          examples: [
            {
              brand: 'oklch(0.55 0.2 250)',
              secondary: 'oklch(0.7 0.15 40)',
              stone: 'oklch(0.2 0 0)',
            },
          ],
        }),
      ),
    ),

    /**
     * CSS 变量
     *
     * @optional
     */
    cssVars: v.optional(
      v.pipe(
        CSSVariables,
        v.metadata({
          title: 'CSS 变量',
          description:
            '项目主题的额外 CSS 自定义属性。取值会合并进 UnoCSS preset options，嵌套结构为 theme-key → variable-name → value。',
          examples: [{ card: { radius: '0.75rem' } }],
        }),
      ),
    ),
  }),
  v.metadata({
    title: 'UnoCSS 扩展',
    description: '项目级 UnoCSS 主题扩展。用于自定义强调色、中性色。',
  }),
)

/**
 * 项目主题配置
 */
export const ProjectThemeSchema = v.pipe(
  v.object({
    /**
     * 主题色
     *
     * @optional
     */
    accentColors: v.optional(
      v.pipe(
        ProjectThemeDefine.entries.accentColors,
        v.metadata({
          title: '主题色',
          description: '项目启用的主题色列表，用于构建主题变量。',
          examples: ['clay', 'forest'],
        }),
      ),
    ),

    /**
     * 中性色
     *
     * @optional
     */
    neutralColors: v.optional(
      v.pipe(
        ProjectThemeDefine.entries.neutralColors,
        v.metadata({
          title: '中性色',
          description: '项目启用的中性色列表，用于构建主题变量。',
          examples: ['stone', 'slate'],
        }),
      ),
    ),
  }),
  v.metadata({
    title: '主题配置',
    description: '项目主题配置。声明启用的主题色、中性色，用于构建主题变量。',
    examples: [
      {
        accentColors: ['clay', 'forest'],
        neutralColors: ['stone', 'slate'],
      },
    ],
  }),
)

/**
 * 项目配置
 *
 * @category Project
 */
export const ProjectConfigSchema = v.pipe(
  v.object({
    /**
     * 项目配置 JSON Schema
     */
    $schema: v.pipe(
      ProjectConfigDefine.entries.$schema,
      v.metadata({
        title: 'Schema',
        description: '用于校验该项目配置的 JSON Schema URL。编辑器与工具链据此提供补全与校验。',
        examples: [CONFIG_SCHEMA_URL],
      }),
    ),

    /**
     * 路径配置
     */
    paths: v.pipe(
      ProjectConfigDefine.entries.paths,
      v.metadata({
        title: '路径配置',
        description:
          '项目路径配置。将 registry item 类型映射到安装目标路径。用 "~" 作为根路径别名。路径可使用别名，例如 "~/components"。',
        examples: [{ '~': 'src', component: '~/components' }],
      }),
    ),

    /**
     * 注册项目配置
     */
    registries: v.pipe(
      v.array(ProjectAddedRegistrySchema),
      v.metadata({
        title: 'Registries',
        description:
          '已向本项目注册的 registries。每项选择一个 registry，并可指定仓库来源与安装前缀。',
        examples: [
          {
            repo: 'https://github.com/weme-ui/slim',
            registry: 'weme-ui/slim',
            prefix: 'ui',
          },
        ],
      }),
    ),

    /**
     * 主题配置
     */
    theme: v.optional(ProjectThemeSchema),

    /**
     * 扩展 UnoCSS 配置
     */
    unocss: v.optional(ProjectUnoCSSConfigSchema),
  }),
  v.metadata({
    title: '项目配置',
    description:
      'Weme UI 项目配置。声明安装路径、已注册的 registries，以及可选的 UnoCSS 主题扩展。',
    examples: [
      {
        paths: { component: '~/components', ui: '~/components/ui' },
        registries: [{ registry: 'weme-ui/slim', prefix: 'ui' }],
      },
    ],
  }),
)
