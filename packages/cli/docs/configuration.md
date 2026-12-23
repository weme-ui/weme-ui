# 项目配置

Weme UI 项目靠三份文件协作：`weme.config.json` 描述路径和 registry，`.weme/weme.lock.json` 记录已安装条目，`uno.config.ts` 接入 `@weme-ui/unocss-preset`。`init` 会生成这三份文件；之后 `add` 和 `update` 按这里的路径落盘。

## 使用场景

- 要把组件放到 `src/components` 以外的目录。
- 多个 registry 的组件需要不同安装前缀。
- 需要核对 lockfile 里的 `source` 和 `dest`。
- 要改 `init` 生成的 UnoCSS 配置。

## 初始化判定

CLI 认为项目已经初始化，当且仅当下面四个路径都存在且内容非空：

- `package.json`
- `weme.config.json`
- `uno.config.ts`
- `.weme/weme.lock.json`

`add` 和 `update` 在判定失败时退出。`init` 在判定成功时退出。

## weme.config.json

`$schema` 指向 `https://weme-ui.github.io/weme-ui/config.schema.json`。`init` 写入的默认配置见 [init](./init.md)。

### paths

`paths` 决定各类文件的安装目录。缺省值是：

| 键 | 默认值 | 展开后 |
| --- | --- | --- |
| `~` | `src` | `src` |
| `component` | `~/components` | `src/components` |
| `composable` | `~/composables` | `src/composables` |
| `block` | `~/blocks` | `src/blocks` |
| `layout` | `~/layouts` | `src/layouts` |
| `page` | `~/pages` | `src/pages` |
| `util` | `~/utils` | `src/utils` |
| `theme` | `~/themes` | `src/themes` |

`~/` 开头的值会接到 `~` 后面。配置里没写的键用上表默认值补齐。

### registries

每一项至少有 `registry`，值为 `owner/repo`。还可以写：

| 字段 | 作用 |
| --- | --- |
| `repo` | 带分支的仓库地址，形态为 `https://github.com/owner/repo#branch` |
| `branch` | 非默认分支名 |
| `prefix` | 组件安装前缀 |
| `default` | 是否为默认 registry |

`init` 会把传入的 `--registry` 写成 `default: true`。默认 `weme-ui/slim` 且分支为 `main` 时，通常只有 `registry` 和 `default`。

`add --registry` 只追加新的 registry 记录，不会自动填写 `prefix`。

### prefix 与落盘路径

安装组件时，CLI 用条目的 `registry`、`repo`、`branch` 在 `registries` 里查找 `prefix`。

- 有 `prefix`：`src/components/<prefix>/<item>/<filename>`
- 没有 `prefix`：`src/components/<item>/<filename>`

非组件文件不使用 `prefix`，直接落到对应类型目录，文件名取 registry 源路径的最后一段。例如 composable 的 `src/composables/use-toggle.ts` 会写成项目里的 `src/composables/use-toggle.ts`。

lockfile 里，只有 `component` 类型会记下当时的 `prefix`。

### unocss

`unocss.colors` 和 `unocss.cssVars` 可以写在项目配置里。CLI 在安装或更新条目时，会把条目的 `cssVars` 合并进 `unocss.cssVars`。`theme.accentColors` 和 `theme.neutralColors` 属于配置 schema，当前命令不会读写它们。

## lockfile

路径是 `.weme/weme.lock.json`。`$schema` 指向 `https://weme-ui.github.io/weme-ui/lockfile.schema.json`。`items` 里每一项记录：

- `name`、`type`、`registry`
- 可选的 `repo`、`branch`、`prefix`
- `files[]`：`kind`、`source`、`dest`

`source` 是 registry 仓库内的路径。`dest` 是项目内的安装路径。`update` 用 `dest` 读本地文件，用 `source` 对齐 registry 文件。

同一 `name` 可以因为 `registry`、`repo`、`branch` 不同而并存。查找已安装条目时：有 `repo` 就按 `repo` 加 `name`；否则有 `branch` 就按 `registry`、`branch`、`name`；否则按 `registry` 加 `name`。

远程读取的缓存放在 `.weme/cache`。

## uno.config.ts

`init` 生成的配置把 `presetWemeUI()` 放进 UnoCSS `presets`，并声明常见源码后缀的扫描范围。preset 的用法见 [快速开始](../../unocss-preset/docs/getting-started.md)。

已有项目再次满足「存在 `weme.config.json`」时，`init` 仍会重写这份 `uno.config.ts`。

## 注意事项

- 改 `paths` 只影响之后的安装。已经写进 lockfile 的 `dest` 不会自动搬家。
- 改 `prefix` 同样只影响之后安装的组件。
- 空文件会被当成不存在。初始化判定和读取配置都走这一规则。
- `.weme` 是 CLI 的工作目录，lockfile 和缓存都在这里。

## 相关页面

- [init](./init.md)
- [add](./add.md)
- [update](./update.md)
- [注册表](./registries.md)
