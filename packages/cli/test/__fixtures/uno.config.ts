import { presetWemeUI } from '@weme-ui/unocss-preset'
import { presetIcons, defineConfig } from 'unocss'

export default defineConfig({
  presets: [presetIcons(), presetWemeUI()],
})
