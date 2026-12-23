# 注册表

CLI 把 registry 看成 GitHub 上的 `owner/repo`。仓库默认分支是 `main`，根目录需要有 `registry.json`。消费侧用 `init`、`add`、`update` 读取远程 registry；作者侧用 `registry sync` 根据本地目录补全新的 `registry.json` 条目。

## 使用场景

- 安装默认 `weme-ui/slim` 之外的 registry。
- 指定分支或 GitHub URL。
- 维护自己的 registry 仓库，把新组件扫进 `registry.json`。

## registry 是什么

registry 是一份可被 CLI 读取的组件源码目录。它用 GitHub 仓库承载，名字写成 `owner/repo`。CLI 根据这个名字去读仓库根目录的 `registry.json`，再按条目里的 `files[].path` 拉取源码，写进当前项目。

`registry.json` 描述这个 registry 自己：`name`、`description`、`version`、初始化时要装的 `devDependencies`，以及 `items` 清单。每个条目有 `name`、`type`、`when` 和文件列表。`when` 为 `on-init` 的条目会在 `init` 时装上；`on-depended` 的条目要等 `add`，或被其它条目的 `registryDependencies` 带到。

当前公开的官方 registry 有两个。

### weme-ui/slim

仓库：[https://github.com/weme-ui/slim](https://github.com/weme-ui/slim)

`weme-ui/slim` 是 CLI 的默认 registry。`registry.json` 里的描述是 `The slim registry of Weme UI`，版本 `1.0.0`，`access` 为 `public`。当前 `main` 分支有 71 个条目：60 个 `component`，8 个 `composable`，以及 `utils`、`theme-slim`、`layout-blank`。

`init` 默认使用它。`when` 为 `on-init` 的条目是 `utils`、`common`、`theme-slim`。registry 级 `devDependencies` 包括 `@weme-ui/unocss-preset`、`@weme-ui/utilities`、`reka-ui`、`unocss` 等。

不写 registry 前缀时，单段名字会落到这里：

```bash
pnpm dlx @weme-ui/weme-ui init
pnpm dlx @weme-ui/weme-ui add button
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/button
```

### weme-ui/mini

仓库：[https://github.com/weme-ui/mini](https://github.com/weme-ui/mini)

`weme-ui/mini` 是另一份官方 registry。`registry.json` 里的描述是 `The mini registry of Weme UI`，版本 `1.0.0`，`access` 为 `public`。当前 `main` 分支有 2 个条目：`utils`（`util`，`on-init`）和 `theme-mini`（`theme`，`on-depended`）。registry 级 `devDependencies` 与 slim 当前清单相同。

要用 mini 初始化，或在已初始化项目里安装它的条目：

```bash
pnpm dlx @weme-ui/weme-ui init --registry weme-ui/mini
pnpm dlx @weme-ui/weme-ui add --registry weme-ui/mini
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/utils
pnpm dlx @weme-ui/weme-ui add weme-ui/mini/theme-mini
```

`add --registry` 只把 `weme-ui/mini` 写进 `weme.config.json`。真正装文件要用带条目名的 `add`。

## 名称写法

解析结果决定去哪个 GitHub 仓库、哪个分支、哪个条目。常见输入如下。

| 输入 | registry | 条目 | 分支 |
| --- | --- | --- | --- |
| `button` | `weme-ui/slim` | `button` | `main` |
| `weme-ui/slim` | `weme-ui/slim` | 无 | `main` |
| `weme-ui/slim/button` | `weme-ui/slim` | `button` | `main` |
| `weme-ui/slim#dev` | `weme-ui/slim` | 无 | `dev` |
| `weme-ui/slim/button#dev` | `weme-ui/slim` | `button` | `dev` |
| `https://github.com/weme-ui/slim` | `weme-ui/slim` | 无 | `main` |
| `https://github.com/weme-ui/slim/tree/dev` | `weme-ui/slim` | 无 | `dev` |
| `@weme-ui/slim` | `weme-ui/slim` | 无 | `main` |

只有 GitHub 地址会被接受。主机名不是 `github.com` 时，解析失败，错误信息以 `Invalid registry URL:` 开头。分支写成 `main` 时，结果里不会单独留下 `branch` 和 `repo`，读取时仍使用 `main`。

`add` 和 `update` 会把多个名字按 registry、repo、branch 分组。`button` 和 `weme-ui/slim/icon` 会进同一组。

## 远程读取

CLI 用 registry 名和分支拼 raw 地址：

```text
https://raw.githubusercontent.com/<owner>/<repo>/refs/heads/<branch>/registry.json
https://raw.githubusercontent.com/<owner>/<repo>/refs/heads/<branch>/<file-path>
```

`registry.json` 必须能通过 registry schema。`$schema` 是 `https://weme-ui.github.io/weme-ui/registry.schema.json`。条目至少包含 `name` 和 `files`。`files[].kind` 缺省为 `file`，`type` 缺省为 `component`。`when` 缺省为 `on-depended`；`init` 只主动安装 `on-init`。

读取结果缓存在项目的 `.weme/cache`。

## 在项目里登记

默认项目在 `init` 时已经登记 `weme-ui/slim`。要增加其它 registry：

```bash
pnpm dlx @weme-ui/weme-ui add --registry owner/repo
pnpm dlx @weme-ui/weme-ui add owner/repo/button
```

第一条只改 `weme.config.json`。第二条安装条目；查找组件 `prefix` 时，会用配置里已登记的 registry 记录。

## registry sync

`registry sync` 在 registry 仓库本地运行，读取当前目录的 `registry.json`，按路径扫描源码，把还没有的条目补进去。

```bash
pnpm dlx @weme-ui/weme-ui registry sync
pnpm dlx @weme-ui/weme-ui registry sync ./packages/ui
pnpm dlx @weme-ui/weme-ui registry sync --json
```

| 参数 | 作用 |
| --- | --- |
| `[cwd]` | registry 根目录，默认当前目录 |
| `--json` | 用 JSON 行输出过程信息 |

扫描路径来自 `registry.json` 的 `defaultPaths`，缺省时使用与项目相同的默认路径。某个类型对应的目录不存在时，这一类会被跳过。`~` 本身不扫描。

扫描规则：

- 组件目录：上一级目录名作为条目名，目录里的文件归入同一条目。`examples` 目录里的文件记为 `example`，并归到再上一层的组件名。
- `composables`：文件名去掉扩展名后的第一段作为条目名。
- `themes`、`layouts`：条目名分别加上 `theme-`、`layout-` 前缀。
- 文件种类：位于 `examples` 下为 `example`，`.test.ts` 结尾为 `test`，`.md` 结尾为 `doc`，其余为 `file`。

`registry.json` 里还没有的名字会作为新条目追加。新条目的 `when` 是 `on-depended`。组件条目把扫到的文件放进同一个 `files` 数组；非组件条目按文件各写一条，因此同名非组件可能被写成多条。

已经存在的条目不会改写 `files`。扫描结果和现有 `files[].path` 不一致时，只计入 changed 数量。命令结束时会排序 `items`、`dependencies`、`devDependencies`，写回 `registry.json`，并在有 `format` script 时执行 `format`。成功信息形如：

```text
2 new items, 1 changed items, 10 total items
```

`registry.json` 不存在、为空或无法通过 schema 时，命令失败。

## 注意事项

- 消费侧命令按 GitHub `owner/repo` 读取，不会去读本地路径里的 registry。
- `add --registry` 不会检查远程 `registry.json` 是否存在。
- `registry sync` 不要求项目已经 `init`，它只处理当前目录的 `registry.json`。
- 已有条目的文件清单需要手工改 `registry.json`，或在确认差异后自行更新。`sync` 只报告 changed，不改这些条目。

## 相关页面

- [init](./init.md)
- [add](./add.md)
- [项目配置](./configuration.md)
