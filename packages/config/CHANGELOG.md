# @weme-ui/config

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
