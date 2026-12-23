# add

`add` 把 registry 条目装进已经初始化的项目。默认安装源码文件；条目若已在 lockfile 中，则改走更新流程，按文件展示 diff 并询问是否覆盖。

`--registry` 是另一种模式：只把 registry 登记进 `weme.config.json`，不安装条目。

## 使用场景

- 初始化之后安装 `button`、`icon` 这类组件。
- 同时装上文档、示例或测试文件。
- 项目要接入第二个 registry。
- 再次执行同一条 `add`，查看本地文件和 registry 源码的差异。

## 命令

```bash
pnpm dlx @weme-ui/weme-ui add button
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/button weme-ui/slim/icon
pnpm dlx @weme-ui/weme-ui add button --kinds file,doc
pnpm dlx @weme-ui/weme-ui add button --kinds file,doc,example,test
pnpm dlx @weme-ui/weme-ui add --registry weme-ui/acme
pnpm dlx @weme-ui/weme-ui add button --cwd ./my-app -y
pnpm dlx @weme-ui/weme-ui add button --json
```

| 参数 | 作用 |
| --- | --- |
| `<items...>` | 要添加的条目或 registry，至少一项 |
| `--cwd` | 项目根目录，默认当前目录 |
| `--kinds` | 要安装的文件种类，默认 `file`。可用值：`file`、`doc`、`example`、`test`，逗号分隔 |
| `--registry` | 把参数当作 registry 名称，写入项目配置 |
| `--json` | 用 JSON 行输出过程信息 |
| `-y` | 更新已安装文件时全部确认 |

项目必须已经初始化，否则报 `Weme UI is not initialized`。没有传入任何名字时，报 `No items to add`。

## 条目名

单段名字使用默认 registry `weme-ui/slim`。完整写法是 `owner/repo/item`。分支可以写在 `#` 后面，也可以用 GitHub URL。细则见 [注册表](./registries.md)。

```bash
pnpm dlx @weme-ui/weme-ui add button
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/button
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/button#dev
```

CLI 读取 `https://raw.githubusercontent.com/<owner>/<repo>/refs/heads/<branch>/registry.json`，再按条目的 `files[].path` 拉取源码。条目的 `registryDependencies` 会先装依赖项，再装当前项。registry 的 `exclude` 列表中的名字会被跳过。

## 新条目如何落盘

对尚未写入 lockfile 的条目，CLI 只安装 `--kinds` 里列出的文件。

- `component`：写到 `paths.component/<prefix>/<name>/<filename>`。registry 没有 `prefix` 时，中间那一层省略，变成 `paths.component/<name>/<filename>`。
- 其它类型：写到该类型对应的 `paths` 目录，文件名取源路径最后一段。

默认 `paths.component` 是 `~/components`，`~` 是 `src`。因此没有 prefix 时，`button` 的源码会进 `src/components/button/`。

同时会：

- 安装条目声明的 `dependencies` 和 `devDependencies`
- 把条目的 `cssVars` 合并进 `weme.config.json` 的 `unocss.cssVars`，已有键保持原值
- 把条目和文件的 `source`、`dest` 写入 `.weme/weme.lock.json`

同一 registry 下如果一次传入多个名字，其中一部分已经安装、一部分还没有，当前实现只会处理已经安装的那些名字，去做 diff 确认。尚未安装的名字需要再执行一次 `add`。

## 已安装条目

名字已经在 lockfile 中时，`add` 会拉取 registry 当前源码，按文件比较哈希。有差异就打印 diff，并询问 `Do you want to update?`。确认后覆盖 `dest` 指向的本地文件，并更新 lockfile。`-y` 会跳过询问，全部覆盖。

没有内容差异的文件仍会留在这次更新记录里，但不会改写本地内容。

## 登记 registry

```bash
pnpm dlx @weme-ui/weme-ui add --registry weme-ui/acme
pnpm dlx @weme-ui/weme-ui add --registry weme-ui/acme#dev
```

这会解析名称，把尚未出现过的 registry 追加到 `weme.config.json` 的 `registries`。已经登记过的同名 registry 不会重复写入。这一步不安装任何条目，也不改 lockfile。

登记之后，就可以用 `owner/repo/item` 从该 registry 安装条目。组件目录要不要加前缀，取决于该 registry 在配置里有没有 `prefix`，需要的话手动改 `weme.config.json`。

## 注意事项

- `--kinds` 按逗号切开，不会去掉空格。写成 `file,doc`，不要写成 `file, doc`。
- 默认只装 `file`。`init` 安装 `on-init` 条目时用的是 `file` 和 `doc`，和 `add` 的默认值不同。
- 文件目标路径由 CLI 按类型和条目名计算，文件名取源路径最后一段。
- 项目有 `format` script 时，确认更新并写回文件后会尝试执行 `format`。只添加新条目、没有进入更新分支时，这次 `add` 不会跑 `format`。
- `--json` 下确认询问仍会在 `-y` 未开启时出现；diff 框不会打印。

## 相关页面

- [快速开始](./getting-started.md)
- [update](./update.md)
- [项目配置](./configuration.md)
- [注册表](./registries.md)
