import type { Theme } from '../unocss-preset/src'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'unocss'
import { presetWemeUI } from '../unocss-preset/src'

const presetDocsRoot = fileURLToPath(new URL('../unocss-preset/docs', import.meta.url))
const cliDocsRoot = fileURLToPath(new URL('../cli/docs', import.meta.url))

export default defineConfig<Theme>({
  content: {
    filesystem: [`${presetDocsRoot}/**/*.md`, `${cliDocsRoot}/**/*.md`],
  },
  presets: [presetWemeUI()],
})
