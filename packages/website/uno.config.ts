import type { Theme } from '../unocss-preset/src'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'unocss'
import { presetWemeUI } from '../unocss-preset/src'

const docsRoot = fileURLToPath(new URL('../unocss-preset/docs', import.meta.url))

export default defineConfig<Theme>({
  content: {
    filesystem: [`${docsRoot}/**/*.md`],
  },
  presets: [presetWemeUI()],
})
