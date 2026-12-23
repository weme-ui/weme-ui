# 快速开始

这一页只解决三件事：初始化项目、装上一个组件、确认源码落到了仓库里。命令入口与落地页一致，使用 `pnpm dlx @weme-ui/weme-ui`。

## 使用场景

- 空目录里要起一个带 UnoCSS 的 Weme UI 项目。
- 已有前端仓库，要把 `weme-ui/slim` 的组件源码拷进来改。
- 需要确认默认 registry、默认路径，以及 `add` 默认只装 `file`。

## 环境

`package.json` 要求 Node `>=22.14.0`，Bun `>=1.3.12`。`init` 在目录里还没有 `package.json` 时会执行 `git clone`，本机需要能访问 GitHub。

```bash
pnpm dlx @weme-ui/weme-ui init
```

空目录执行后，CLI 会克隆 `https://github.com/weme-ui/vite-starter.git`，写入项目文件，再安装依赖。已有 `package.json` 的仓库会跳过克隆，只补配置和依赖。

初始化完成后，项目根目录应同时具备这四个文件：

- `package.json`
- `weme.config.json`
- `uno.config.ts`
- `.weme/weme.lock.json`

缺其中任意一个，后续的 `add` 和 `update` 会报 `Weme UI is not initialized`。

## 添加组件

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/button
```

`button` 这种单段名字会落到默认 registry `weme-ui/slim`，所以上面这条也可以写成：

```bash
pnpm dlx @weme-ui/weme-ui add button
```

`add` 的 `--kinds` 默认是 `file`。组件文件会写到 `src/components/button/`，文件名取 registry 源路径的最后一段。`button` 若声明了 `registryDependencies`，这些依赖项会一起装上。条目上的 `dependencies` 和 `devDependencies` 会写入当前项目的 `package.json`。

装完后可以在 `.weme/weme.lock.json` 里看到 `button` 的 `source` 与 `dest`。之后 registry 源码有变化，用 `update` 按文件确认是否覆盖本地。

```bash
pnpm dlx @weme-ui/weme-ui update button
```

## 注意事项

- 已经初始化过的目录再跑 `init` 会失败，错误信息是 `Weme UI is already initialized`。
- `add` 默认不装 `doc`、`example`、`test`。需要这些文件时加上 `--kinds file,doc`。
- `init` 安装 `when` 为 `on-init` 的条目时，文件种类是 `file` 和 `doc`。
- 项目 `package.json` 里如果有 `format` script，`init`、`add`、`update` 结束前会尝试执行它。

## 相关页面

- [init](./init.md)
- [add](./add.md)
- [项目配置](./configuration.md)
