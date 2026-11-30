import { defineCommand } from 'citty'
import { resolve } from 'node:path/posix'
import { cwd, exit } from 'node:process'
import { installDependencies } from 'nypm'
import { DEFAULT_ITEM_FILE_KINDS } from '../../constants'
import { parseRegistryItemName, useOutput, useProject, useRegistry } from '../../utils'
import {
  cloneTemplateRepository,
  generateDefaultUnoCSSConfigs,
  generateProjectConfigFile,
  initializeProjectStructure,
} from './handler'

/**
 * 初始化项目
 */
export default defineCommand({
  meta: {
    name: 'init',
    description: 'Initialize a new Weme UI project',
  },

  args: {
    cwd: {
      type: 'positional',
      description: 'Change working directory to the project root.',
      default: cwd(),
    },
    registry: {
      type: 'string',
      description: 'Specify the registry of the project.',
      valueHint: 'weme-ui/slim',
      default: 'weme-ui/slim',
    },
    json: {
      type: 'boolean',
      description: 'Output the result as JSON.',
      default: false,
    },
  },

  async run({ args }) {
    const cwd = resolve(args.cwd)
    const output = useOutput({ json: args.json })

    try {
      const project = useProject(cwd)

      if (await project.isInitialized()) {
        throw new Error('Weme UI is already initialized')
      }

      output.start('Initializing Weme UI project...')

      // 1️⃣ Clone template repository
      await output.when(!(await project.hasPackageJson()), async () => {
        output.spinner().step('Cloning Weme UI template repository...')
        await cloneTemplateRepository(cwd)

        output.spinner().step('Initializing Weme UI project structure...')
        await initializeProjectStructure(cwd)
      })

      // 2️⃣ Generate the default project config file
      await output.when(!(await project.hasProjectConfig()), async () => {
        output.spinner().step('Generating project config file...')
        await generateProjectConfigFile(cwd, args.registry)
      })

      // 3️⃣ Generate the default UnoCSS config file
      await output.when(await project.hasProjectConfig(), async () => {
        output.spinner().step('Generating UnoCSS config file...')
        await generateDefaultUnoCSSConfigs(cwd)
      })

      // 4️⃣ Install package dependencies
      const installed = await output.when(await project.hasPackageJson(), async () => {
        output.spinner().step('Installing package dependencies...')

        const result = await installDependencies({
          cwd,
          silent: true,
        })

        return result.exec !== undefined
      })

      // 5️⃣ Prepare init context
      const context = await output.when(!!installed, async () => {
        output.spinner().step('Preparing init context...')
        return await useRegistry(args.registry).getInitContext()
      })

      // 6️⃣ Install registry package dependencies
      await output.when(context !== undefined, async () => {
        if (context !== undefined) {
          output.spinner().step('Installing registry NPM package dependencies...')

          if (context.dependencies.length > 0) {
            await project.addDependencies(context.dependencies)
          }
          if (context.devDependencies.length > 0) {
            await project.addDevDependencies(context.devDependencies)
          }
        }
      })

      // 7️⃣ Add default items to the project
      await output.when(context !== undefined, async () => {
        if (context !== undefined) {
          const parsed = parseRegistryItemName(args.registry)

          await project.addItems(
            context.items,
            DEFAULT_ITEM_FILE_KINDS,
            parsed.registry,
            parsed.repo,
            parsed.branch,
          )
        }
      })

      // 8️⃣ After init tasks
      await output.when(await project.isInitialized(), async () => {
        output.spinner().step('Running after init tasks...')
        await project.tryFormat()
      })

      output.done('Project initialized successfully')
    } catch (err) {
      output.error(err)
      exit(1)
    }
  },
})
