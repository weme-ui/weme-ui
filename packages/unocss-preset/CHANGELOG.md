# @weme-ui/unocss-preset

6.0.0 起与仓库其余公开包使用同一个版本。新的变更记录见仓库根目录 [CHANGELOG.md](../../CHANGELOG.md)，并同步到本文件顶部。

## v6.3.8

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.7...v6.3.8)

### 🩹 Fixes

- **utilities:** Add color-mix() support to isRawColor ([b20dfaba](https://github.com/weme-ui/weme-ui/commit/b20dfaba))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.7

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.6...v6.3.7)

### 🩹 Fixes

- **config:** Handle missing theme configuration gracefully in vite plugin ([dd1fd6fb](https://github.com/weme-ui/weme-ui/commit/dd1fd6fb))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.6

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.5...v6.3.6)

### 🚀 Enhancements

- **config:** Add theme loading support to virtual config plugin ([aeecbf59](https://github.com/weme-ui/weme-ui/commit/aeecbf59))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.5

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.4...v6.3.5)

### 🚀 Enhancements

- **unocss-preset:** Add timeline support rule to theme ([c8a4a908](https://github.com/weme-ui/weme-ui/commit/c8a4a908))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.4

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.3...v6.3.4)

### 🩹 Fixes

- **cli:** Change default kinds to 'file' in add command ([c26ede82](https://github.com/weme-ui/weme-ui/commit/c26ede82))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.3

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.2...v6.3.3)

### 🩹 Fixes

- **schema:** Update colors schema to make 'colors' field optional and improve metadata structure ([0c4c32f5](https://github.com/weme-ui/weme-ui/commit/0c4c32f5))
- **cli:** Correct item handling logic in add command to ensure new items are added properly ([2dcd6ca7](https://github.com/weme-ui/weme-ui/commit/2dcd6ca7))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.2

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.1...v6.3.2)

### 🚀 Enhancements

- **cli:** Add formatting step after item updates in add and update commands ([d9cd3d57](https://github.com/weme-ui/weme-ui/commit/d9cd3d57))
- **cli:** Update prefix handling for non-component items and add refreshItems method ([b6bee81f](https://github.com/weme-ui/weme-ui/commit/b6bee81f))
- **cli:** Refactor lockfile item matching logic and add refreshItems method ([ea415905](https://github.com/weme-ui/weme-ui/commit/ea415905))
- **cli:** Ensure items are refreshed and formatted after updates ([2efdbd6e](https://github.com/weme-ui/weme-ui/commit/2efdbd6e))
- **cli:** Enhance lockfile tests for item deduplication and differentiation by repo/branch ([bb7cada2](https://github.com/weme-ui/weme-ui/commit/bb7cada2))

### 🩹 Fixes

- **cli:** Rename binary from 'weme-ui' to 'weme-cli' ([243a681f](https://github.com/weme-ui/weme-ui/commit/243a681f))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.3.1

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.3.0...v6.3.1)

## v6.3.0

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.7...v6.3.0)

### 🚀 Enhancements

- **schema:** Add new schemas for paths and registries configuration ([3efb77aa](https://github.com/weme-ui/weme-ui/commit/3efb77aa))
- **cli:** Enhance project initialization and registry management commands ([14799b8f](https://github.com/weme-ui/weme-ui/commit/14799b8f))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.7

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.6...v6.2.7)

### 💅 Refactors

- **config:** Remove colorPalettes from TypeScript declarations and VitePlugin return values ([64952d8d](https://github.com/weme-ui/weme-ui/commit/64952d8d))
- **schema:** Remove colorPalettes from ProjectThemeSchema definition ([69b204b6](https://github.com/weme-ui/weme-ui/commit/69b204b6))
- **config:** Remove colorPalettes handling from loadCustomThemeColors function ([9808f89b](https://github.com/weme-ui/weme-ui/commit/9808f89b))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.6

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.5...v6.2.6)

### 🚀 Enhancements

- **config:** Add TypeScript declaration file for theme color configuration ([26711eb7](https://github.com/weme-ui/weme-ui/commit/26711eb7))
- **config:** Specify main entry point in package.json ([c7acfefb](https://github.com/weme-ui/weme-ui/commit/c7acfefb))

### 🩹 Fixes

- **config:** Update export syntax for color arrays in VitePlugin ([8f87448a](https://github.com/weme-ui/weme-ui/commit/8f87448a))
- **config:** Replace fileURLToPath with resolve for improved path handling in loadConfig function ([0ffb51c2](https://github.com/weme-ui/weme-ui/commit/0ffb51c2))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.5

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.4...v6.2.5)

### 🩹 Fixes

- **config:** Update virtual module name and enhance resolve/load handling in VitePlugin ([ef1e60ee](https://github.com/weme-ui/weme-ui/commit/ef1e60ee))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.4

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.3...v6.2.4)

### 🩹 Fixes

- **config:** Handle optional options parameter in VitePlugin function ([8c2ca39e](https://github.com/weme-ui/weme-ui/commit/8c2ca39e))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.3

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.2...v6.2.3)

## v6.2.2

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.1...v6.2.2)

### 🚀 Enhancements

- **config:** Add initial configuration package with loader, types, and Vite plugin integration ([50810a72](https://github.com/weme-ui/weme-ui/commit/50810a72))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.1

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.2.0...v6.2.1)

### 💅 Refactors

- **unocss-preset:** Streamline theme color handling and update preflight integration ([79d5ce2e](https://github.com/weme-ui/weme-ui/commit/79d5ce2e))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.2.0

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.8...v6.2.0)

### 🚀 Enhancements

- **unocss-preset:** Add functions to load custom theme colors and integrate into safelist ([ea139295](https://github.com/weme-ui/weme-ui/commit/ea139295))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.8

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.7...v6.1.8)

### 🚀 Enhancements

- **schema:** Add theme configuration schema with accent colors, neutral colors, and color palettes ([88506c8b](https://github.com/weme-ui/weme-ui/commit/88506c8b))

### 💅 Refactors

- **docs:** Update docs ([8ee847c4](https://github.com/weme-ui/weme-ui/commit/8ee847c4))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.7

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.6...v6.1.7)

### 🩹 Fixes

- **cli:** Remove unused configuration file reference from project utility ([b07e0d89](https://github.com/weme-ui/weme-ui/commit/b07e0d89))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.6

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.5...v6.1.6)

### 🩹 Fixes

- **utilities:** Update color functions to handle color values with opacity support ([77865972](https://github.com/weme-ui/weme-ui/commit/77865972))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.5

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.4...v6.1.5)

### 🩹 Fixes

- **unocss-preset:** Improve merging logic for user-defined shortcuts ([da20a51f](https://github.com/weme-ui/weme-ui/commit/da20a51f))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.4

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.3...v6.1.4)

### 🩹 Fixes

- **unocss-preset:** Ensure proper merging of user-defined shortcuts and animations ([e02a0ddc](https://github.com/weme-ui/weme-ui/commit/e02a0ddc))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.3

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.2...v6.1.3)

### 🩹 Fixes

- **utilities:** Allow 'neutral' as a valid theme neutral color ([1d5d751d](https://github.com/weme-ui/weme-ui/commit/1d5d751d))
- **unocss-preset:** Ensure animation property defaults to an empty object when not provided ([c99e9e8c](https://github.com/weme-ui/weme-ui/commit/c99e9e8c))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.2

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.1...v6.1.2)

### 🩹 Fixes

- **unocss-preset:** Remove unnecessary check for unocss in Weme UI configuration loading ([13625fc3](https://github.com/weme-ui/weme-ui/commit/13625fc3))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.1

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.1.0...v6.1.1)

### 🚀 Enhancements

- **utilities:** Add color parsing functions for theme and neutral colors ([4f9673fb](https://github.com/weme-ui/weme-ui/commit/4f9673fb))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.1.0

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.0.1...v6.1.0)

### 🚀 Enhancements

- **unocss-preset:** Update UnoCSS configuration to include content pipeline ([18bd46e9](https://github.com/weme-ui/weme-ui/commit/18bd46e9))
- **unocss:** Add UnoCSS core dependency and extend configuration types ([6df33305](https://github.com/weme-ui/weme-ui/commit/6df33305))
- **unocss-preset:** Enhance theme and configuration loading with user-defined extensions ([71a94696](https://github.com/weme-ui/weme-ui/commit/71a94696))

### 🩹 Fixes

- **cli:** Update cache path to include 'cache' directory ([e360adaf](https://github.com/weme-ui/weme-ui/commit/e360adaf))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.0.1

[compare changes](https://github.com/weme-ui/weme-ui/compare/v6.0.0...v6.0.1)

### 🚀 Enhancements

- **unocss-preset:** Integrate Weme UI configuration loading for weme.config.json ([0c6d30a3](https://github.com/weme-ui/weme-ui/commit/0c6d30a3))

### 🩹 Fixes

- **unocss-preset:** Enhance Weme UI configuration loading with defu for merging options ([8d4f3e16](https://github.com/weme-ui/weme-ui/commit/8d4f3e16))
- **unocss-preset:** Ensure themes are properly defined when loading Weme UI configuration ([298c880d](https://github.com/weme-ui/weme-ui/commit/298c880d))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## v6.0.0

[compare changes](https://github.com/weme-ui/weme-ui/compare/@weme-ui/unocss-preset@0.8.2...v6.0.0)

### 🩹 Fixes

- **cli:** Trim whitespace in writtenContent function ([1fe62b53](https://github.com/weme-ui/weme-ui/commit/1fe62b53))
- **unocss-preset:** Handle undefined cssVars in size rule parsing ([9565e4a8](https://github.com/weme-ui/weme-ui/commit/9565e4a8))
- **utilities:** Add check for empty data in isCustomCssVariable function ([ff3e6660](https://github.com/weme-ui/weme-ui/commit/ff3e6660))

### ❤️ Contributors

- Yubai ([@xiaoshop](https://github.com/xiaoshop))

## 0.8.2

### Patch Changes

- Updated dependencies [[`24d564b`](https://github.com/weme-ui/weme-ui/commit/24d564b882818244f89a98a8ba0048451902d5ff)]:
  - @weme-ui/utilities@0.1.1

## 0.8.1

### Patch Changes

- Updated dependencies [[`d537c04`](https://github.com/weme-ui/weme-ui/commit/d537c041f6650c49fb38f04731c3e0c76596d584)]:
  - @weme-ui/utilities@0.1.0

## 0.8.0

### Minor Changes

- `defineUnoConfig` 改为异步，并接受扫描选项：默认扫描 `src` 下的 `*.uno.ts` 并合并进配置，`includeStyle` 控制是否纳入 `*.style.ts`。同时导出 `loadComponentUnoConfigs` 和 `loadCustomThemes`。

## 0.7.1

### Patch Changes

- 主题、属性和颜色别名的追踪改为按当前 theme 隔离。自定义 CSS 变量在没有更具体的映射时回退到 token 本身。`space-*` 的非末子选择器会保留 `peer` / `group` 等变体前缀。`weme.config.json` 改为同步读取并按 JSON 解析。

## 0.7.0

### Minor Changes

- 导出 `defineUnoConfig`，扫描内容时包含 `*.style.ts` 和 `*.uno.ts`。`presetWemeUI` 新增 `wemeConfig`，默认读取项目里的 `weme.config.json`，并把其中的 `unocss.colors` 与 `unocss.cssVars` 合并进预设。

### Patch Changes

- 修正 `isCustomCSSVar`：token 同时匹配同名变量和以该 token 加 `-` 开头的变量。

## 0.6.1

### Patch Changes

- 修正 `isCustomCSSVar`：不含 `-` 的 token 只匹配带连字符的前缀，避免把无效主题键当成自定义 CSS 变量。

## 0.6.0

### Minor Changes

- `themes` 改为接受 `DefineThemeOptions`，可部分覆盖默认主题；未传入主题时仍使用默认主题。同时导出 `DefineThemeOptions`。

### Patch Changes

- 修正主题 token 映射：`bg` 的档位由 `subtle` 改为 `elevated`，并按当前变量名解析作用域内的 token。

## 0.5.1

### Patch Changes

- 从包入口导出 `CustomThemeTokens`，以及 `isColorAlias`、`isRawColor`、`isCustomCSSVar`、`isThemeScopeToken`、`isThemeToken`。

## 0.5.0

### Minor Changes

- 从包入口导出 `defineTheme` 和 `CustomTheme` 等主题类型，并去掉 `Theme` 上仅供内部索引的 `custom` 字段。

## 0.4.0

### Minor Changes

- 将 preset 收成单一入口，去掉 `./types`、`./colors`、`./tokens` 子路径导出。颜色生成改由 `@weme-ui/colors` 提供。

## 0.3.2

### Patch Changes

- [`3c83500`](https://github.com/weme-ui/weme-ui/commit/3c83500f06723b464c6afac2f9c0ea4baa46abd0) Thanks [@moujinet](https://github.com/moujinet)! - 用 oxfmt / oxlint 统一源码格式，不改变运行时行为。

## 0.3.1

### Patch Changes

- [`a316e5b`](https://github.com/weme-ui/weme-ui/commit/a316e5b353ff2d8555b3694146f73e4bc55adabb) Thanks [@moujinet](https://github.com/moujinet)! - 自定义 CSS 变量遇到尺寸值时原样输出，不再包成颜色别名变量。

## 0.3.0

### Minor Changes

- [`a67ecc7`](https://github.com/weme-ui/weme-ui/commit/a67ecc75490cd06527048e15b7f5642915d85bcd) Thanks [@moujinet](https://github.com/moujinet)! - 移除 `animate-carousel` 动画。

## 0.2.3

### Patch Changes

- [`898b2a9`](https://github.com/weme-ui/weme-ui/commit/898b2a980ca26fd2142dd078ac6a20446acf2f0c) Thanks [@moujinet](https://github.com/moujinet)! - 新增 `animate-carousel` 动画，并为 `stroke-dashoffset` 补上带单位的 CSS 属性解析。

## 0.2.2

### Patch Changes

- [`8b371c1`](https://github.com/weme-ui/weme-ui/commit/8b371c1f2ca05f85c66afea405e2d69074798c0f) Thanks [@moujinet](https://github.com/moujinet)! - 解析 `accent-9` 等颜色别名时追踪实际色板，并在仅有颜色变量时仍生成 theme CSS。

## 0.2.1

### Patch Changes

- 发布到 npm 时把 `catalog:` 依赖解析成真实版本，修复安装失败。

## 0.2.0

### Minor Changes

- 在 weme-ui monorepo 中重写并独立发版。运行时依赖会随包装入，不再只靠 peer 解析 `colorjs.io` / `bezier-easing` 等包。
