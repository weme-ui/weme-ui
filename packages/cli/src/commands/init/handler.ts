import { CONFIG_SCHEMA_URL, ProjectConfigSchema } from '@weme-ui/schema'
import { existsSync } from 'node:fs'
import { copyFile } from 'node:fs/promises'
import { dirname, join } from 'node:path/posix'
import { x } from 'tinyexec'
import { glob } from 'tinyglobby'
import * as v from 'valibot'
import { CLI_TMP_DIR, DEFAULT_PATHS, PROJECT_CONFIG_FILENAME } from '../../constants'
import { ensureDir, existsFile, parseRegistryItemName, writeFile } from '../../utils'

// #region Clone template repository

/**
 * Clone the template repository.
 *
 * @param cwd The current working directory.
 * @throws If the clone operation fails.
 */
export async function cloneTemplateRepository(cwd: string) {
  const repositoryPath = join(cwd, CLI_TMP_DIR, 'repository')

  await cleanDownloadedTemplate(cwd)

  const result = await x('git', [
    'clone',
    '--depth',
    '1',
    'https://github.com/weme-ui/vite-starter.git',
    repositoryPath,
  ])

  if (result.exitCode !== 0) {
    throw new Error(`Failed to clone template repository: ${result.stderr}`)
  }
}

/**
 * Initialize the project structure.
 *
 * @param cwd The current working directory.
 * @throws If the template repository is not found.
 * @throws If no files are found in the template repository.
 */
export async function initializeProjectStructure(cwd: string) {
  const repositoryPath = join(cwd, CLI_TMP_DIR, 'repository')
  if (!existsSync(repositoryPath)) {
    throw new Error('Template repository not found')
  }

  const files = await glob('**', { cwd: repositoryPath, onlyFiles: true })

  if (files.length === 0) {
    throw new Error('No files found in template repository')
  }

  await Promise.all(
    files.map(async (file) => {
      const filePath = join(cwd, file)
      const fileDir = dirname(filePath)

      if (!existsSync(fileDir)) {
        ensureDir(fileDir)
      }

      if (!(await existsFile(filePath))) {
        await copyFile(join(repositoryPath, file), filePath)
      }
    }),
  )

  await cleanDownloadedTemplate(cwd)
}

/**
 * Clean the downloaded template.
 *
 * @param cwd The current working directory.
 */
async function cleanDownloadedTemplate(cwd: string) {
  const repositoryPath = join(cwd, CLI_TMP_DIR, 'repository')

  if (existsSync(repositoryPath)) {
    await x('rm', ['-rf', repositoryPath])
  }
}

// #endregion

// #region Generate project config file

/**
 * Generate the project config file.
 *
 * @param cwd The current working directory.
 * @param registry The registry to use.
 * @returns Whether the project config file was generated successfully.
 * @throws If the project config file fails to generate.
 */
export async function generateProjectConfigFile(cwd: string, registry?: string) {
  const parsed = parseRegistryItemName(registry)
  const schema = v.safeParse(ProjectConfigSchema, {
    $schema: CONFIG_SCHEMA_URL,
    registries: [
      {
        registry: parsed.registry,
        repo: parsed.repo,
        branch: parsed.branch,
        default: true,
      },
    ],
    paths: DEFAULT_PATHS,
  })

  if (!schema.success) {
    throw new Error('Failed to generate project config file')
  }

  return await writeFile(join(cwd, PROJECT_CONFIG_FILENAME), JSON.stringify(schema.output, null, 2))
}

// #endregion

// #region Generate UnoCSS config file

/**
 * Generate the default UnoCSS config file.
 *
 * @param root The root directory of the project.
 * @returns Whether the UnoCSS config file was generated successfully.
 * @throws If the UnoCSS config file fails to generate.
 */
export async function generateDefaultUnoCSSConfigs(root: string) {
  const unoConfig = `import type { Theme } from '@weme-ui/unocss-preset'
import { defineConfig } from 'unocss'
import { presetWemeUI } from '@weme-ui/unocss-preset'

export default defineConfig<Theme>({
  presets: [
    presetWemeUI(),
  ],

  content: {
    pipeline: {
      include: [
        /\\.(vue|svelte|[jt]sx|vine.ts|style.[jt]s|mdx?|astro|elm|php|phtml|marko|html)($|\\?)/,
      ],
    },
  },
})
`

  return await writeFile(join(root, 'uno.config.ts'), unoConfig.trim())
}

// #endregion
