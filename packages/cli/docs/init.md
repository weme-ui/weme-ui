# init

`init` 把当前目录变成可安装 registry 条目的 Weme UI 项目。它会准备模板或沿用已有 `package.json`，写入 `weme.config.json` 和 `uno.config.ts`，安装依赖，再把 registry 里 `when` 为 `on-init` 的条目装进仓库。

## 使用场景

- 空目录要一份可运行的起步项目。
- 已有仓库，只缺 Weme UI 的配置、UnoCSS preset 和默认条目。
- 要用非默认 registry，或指定 GitHub 分支初始化。

## 命令

工作目录是位置参数，默认是当前目录。

```bash
pnpm dlx @weme-ui/weme-ui init
pnpm dlx @weme-ui/weme-ui init ./my-app
pnpm dlx @weme-ui/weme-ui init --registry weme-ui/slim
pnpm dlx @weme-ui/weme-ui init --registry weme-ui/slim#dev
pnpm dlx @weme-ui/weme-ui init --json
```

| 参数 | 作用 |
| --- | --- |
| `[cwd]` | 项目根目录，默认当前目录 |
| `--registry` | 初始化使用的 registry，默认 `weme-ui/slim` |
| `--json` | 用 JSON 行输出过程信息 |

`--registry` 接受与条目名相同的写法，例如 `weme-ui/slim`、`https://github.com/weme-ui/slim`、`weme-ui/slim#dev`。解析规则见 [注册表](./registries.md)。

## 执行顺序

1. 若项目已初始化，直接失败。已初始化的判定是同时存在非空的 `uno.config.ts`、`weme.config.json`、`.weme/weme.lock.json`、`package.json`。
2. 若没有 `package.json`，浅克隆 `https://github.com/weme-ui/vite-starter.git` 到 `.weme/repository`，把尚不存在的文件拷到项目根目录，然后删掉这份临时克隆。已存在的文件不会被覆盖。
3. 若没有 `weme.config.json`，按 `--registry` 生成一份。默认内容如下。`repo` 和 `branch` 只有在指定了非 `main` 分支时才会写入。

```json
{
  "$schema": "https://weme-ui.github.io/weme-ui/config.schema.json",
  "registries": [
    {
      "registry": "weme-ui/slim",
      "default": true
    }
  ],
  "paths": {
    "~": "src",
    "component": "~/components",
    "composable": "~/composables",
    "block": "~/blocks",
    "layout": "~/layouts",
    "page": "~/pages",
    "util": "~/utils",
    "theme": "~/themes"
  }
}
```

4. 只要已经有 `weme.config.json`，就写入 `uno.config.ts`。这份文件会覆盖同名旧文件。生成内容使用 `@weme-ui/unocss-preset` 的 `presetWemeUI()`。
5. 安装当前项目依赖。
6. 读取 registry 的 `registry.json`，安装其中的 `dependencies`、`devDependencies`，以及 `when` 为 `on-init` 的条目。这些条目会带上它们的 `registryDependencies`。安装的文件种类是 `file` 和 `doc`。
7. 若此时项目已满足初始化条件，并且 `package.json` 里有 `format` script，就执行 `format`。

成功时输出 `Project initialized successfully`。

## 落盘结果

`on-init` 条目按 [项目配置](./configuration.md) 里的路径规则写入。组件进入 `src/components/<name>/`。lockfile 写在 `.weme/weme.lock.json`，`$schema` 是 `https://weme-ui.github.io/weme-ui/lockfile.schema.json`。

registry 条目上的 `cssVars` 会合并进 `weme.config.json` 的 `unocss.cssVars`。合并时已有键保持原值。

## 注意事项

- 目录里已有 `package.json` 时不会克隆模板，也不会补齐模板里的其它文件。
- 已有 `weme.config.json` 时不会改写其中的 `registries` 或 `paths`。
- `uno.config.ts` 在 `weme.config.json` 存在时总会重写。
- 依赖安装没有真正跑起来时，后续读取 registry、安装 `on-init` 条目会跳过。lockfile 若因此没有生成，项目仍不算初始化完成。
- 远程 registry 从 GitHub raw 读取，地址形态是 `https://raw.githubusercontent.com/<owner>/<repo>/refs/heads/<branch>/registry.json`。

## 相关页面

- [快速开始](./getting-started.md)
- [add](./add.md)
- [项目配置](./configuration.md)
- [注册表](./registries.md)
