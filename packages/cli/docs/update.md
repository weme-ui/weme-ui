# update

`update` 把 lockfile 里已安装的条目和 registry 当前源码比较。有差异的文件会打印 diff，并按文件询问是否覆盖本地。

## 使用场景

- registry 发布了组件修复，要把本地源码跟上。
- 只更新某一个已安装条目。
- CI 或脚本里用 `-y` 接受全部差异。

## 命令

```bash
pnpm dlx @weme-ui/weme-ui update
pnpm dlx @weme-ui/weme-ui update button
pnpm dlx @weme-ui/weme-ui update weme-ui/slim/button weme-ui/slim/icon
pnpm dlx @weme-ui/weme-ui update --cwd ./my-app -y
pnpm dlx @weme-ui/weme-ui update --json
```

| 参数 | 作用 |
| --- | --- |
| `[items...]` | 要检查的已安装条目。省略则检查 lockfile 中的全部条目 |
| `--cwd` | 项目根目录，默认当前目录 |
| `--json` | 用 JSON 行输出过程信息 |
| `-y` | 全部确认更新 |

项目必须已经初始化，否则报 `Weme UI is not initialized`。

传入条目名时，解析规则与 `add` 相同：`button` 表示默认 registry `weme-ui/slim` 下的 `button`。名字必须已经出现在 lockfile 中，否则这一项会被跳过。`update` 不会安装新条目。

## 比较与确认

对每个待检查条目，CLI 用 lockfile 里记录的 `registry`、`repo`、`branch` 重新读取 registry，再按文件比较本地 `dest` 与 registry 源码的哈希。

有差异时会输出源路径和 diff，并询问 `Do you want to update?`。默认回答是否。确认后，用 registry 当前内容覆盖该文件的 `dest`。

没有差异的文件不会询问，本地内容保持不变。一个条目里只要有至少一个文件被确认更新，CLI 就会写回该条目，并安装这次 registry 条目上声明的 `dependencies`、`devDependencies`。`cssVars` 会写进 `weme.config.json` 的 `unocss.cssVars`，同名键会被新值覆盖。

无论有没有文件被更新，命令结束前都会刷新 lockfile，并在项目存在 `format` script 时尝试执行 `format`。成功时输出 `Updated successfully`。

## 和 add 的差别

对已经安装的名字，`add` 也会进入同样的 diff 确认。`update` 专门做这件事，并且可以不带参数，一次检查全部已装条目。`add` 在名字尚未安装时负责首次落盘；`update` 遇到未安装的名字会直接跳过。

`add` 合并 `cssVars` 时保留已有键。`update` 写回条目时，同名 CSS 变量以 registry 当前值为准。

## 注意事项

- 比较范围是 lockfile 里已经记录的文件。当初用 `--kinds file` 安装的条目，之后即使用 `update`，也不会自动补装 `doc`、`example`、`test`。要补这些文件，需要再执行带对应 `--kinds` 的安装流程；当前 `add` 在条目已存在时走的是更新，不会按新的 `--kinds` 追加文件。
- `-y` 会接受所有有差异的文件，包括你在本地改过的源码。
- `--json` 下仍会询问，除非同时加了 `-y`。

## 相关页面

- [add](./add.md)
- [项目配置](./configuration.md)
- [注册表](./registries.md)
