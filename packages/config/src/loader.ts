import type { ThemeConfig } from '@weme-ui/utilities'
import { ProjectConfigSchema } from '@weme-ui/schema'
import createJiti from 'jiti'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path/posix'
import * as v from 'valibot'

type ProjectConfig = v.InferOutput<typeof ProjectConfigSchema>

/**
 * Loads the config from the given file.
 *
 * @param filename - The path to the config file.
 * @returns The parsed config.
 */
export function loadConfig(filename: string): ProjectConfig | undefined {
  try {
    const configPath = resolve('./', filename)
    const configContent = readFileSync(configPath, 'utf-8')
    if (!configContent) return

    const configJson = JSON.parse(configContent)
    const parsed = v.safeParse(ProjectConfigSchema, configJson)

    if (!parsed.success) return

    return parsed.output
  } catch {}
}

/**
 * Loads the themes from the given path.
 *
 * @returns The loaded themes, if no themes are found, an empty array is returned.
 */
export function loadThemes(): ThemeConfig[] {
  try {
    const themesPath = resolve('./', 'themes')

    if (!existsSync(themesPath)) {
      return []
    }

    const jiti = createJiti(themesPath)

    return readdirSync(themesPath)
      .filter((file) => file.endsWith('.theme.ts'))
      .map((file) => jiti(join(themesPath, file)).default as ThemeConfig)
      .filter(Boolean)
  } catch {
    return []
  }
}
