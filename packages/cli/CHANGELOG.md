# @weme-ui/weme-ui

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

## 0.2.15

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.8.2

## 0.2.14

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.8.1

## 0.2.13

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.8.0

## 0.2.12

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.7.1

## 0.2.11

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.7.0

## 0.2.10

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.6.1

## 0.2.9

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.6.0

## 0.2.8

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.5.1

## 0.2.7

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.5.0

## 0.2.6

### Patch Changes

- Updated dependencies []:
  - @weme-ui/unocss-preset@0.4.0

## 0.2.5

### Patch Changes

- [`3c83500`](https://github.com/weme-ui/weme-ui/commit/3c83500f06723b464c6afac2f9c0ea4baa46abd0) Thanks [@moujinet](https://github.com/moujinet)! - 用 oxfmt / oxlint 统一源码格式，不改变运行时行为。
- Updated dependencies [[`3c83500`](https://github.com/weme-ui/weme-ui/commit/3c83500f06723b464c6afac2f9c0ea4baa46abd0)]:
  - @weme-ui/schema@5.0.1
  - @weme-ui/unocss-preset@0.3.2

## 0.2.4

### Patch Changes

- Updated dependencies [[`a316e5b`](https://github.com/weme-ui/weme-ui/commit/a316e5b353ff2d8555b3694146f73e4bc55adabb)]:
  - @weme-ui/unocss-preset@0.3.1

## 0.2.3

### Patch Changes

- Updated dependencies [[`a67ecc7`](https://github.com/weme-ui/weme-ui/commit/a67ecc75490cd06527048e15b7f5642915d85bcd)]:
  - @weme-ui/unocss-preset@0.3.0

## 0.2.2

### Patch Changes

- Updated dependencies [[`898b2a9`](https://github.com/weme-ui/weme-ui/commit/898b2a980ca26fd2142dd078ac6a20446acf2f0c)]:
  - @weme-ui/unocss-preset@0.2.3

## 0.2.1

### Patch Changes

- 发布到 npm 时把 `workspace:*` 依赖解析成真实版本，修复安装失败。

## 0.2.0

### Minor Changes

- [`b64df64`](https://github.com/weme-ui/weme-ui/commit/b64df6466c7e51212ec15cff0728a117ec6c831a) Thanks [@moujinet](https://github.com/moujinet)! - 在 monorepo 中重写 CLI：`init` 初始化项目，`add` 从 registry 安装 item，并支持按 file / doc 等 kinds 过滤。
