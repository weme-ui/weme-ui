import type { ChangedProjectAddedItem } from '../../types'
import chalk from 'chalk'
import { defineCommand } from 'citty'
import { resolve } from 'node:path/posix'
import { cwd, exit } from 'node:process'
import pMap from 'p-map'
import { parseRegistryItemNames, useOutput, useProject, useRegistry } from '../../utils'
import { checkItemsChanged } from '../../utils/diff'

/**
 * 更新项目组件、文档、示例、测试等
 */
export default defineCommand({
  meta: {
    name: 'update',
    description: 'Update items in the Weme UI project',
  },

  args: {
    cwd: {
      type: 'string',
      description: 'Change working directory to the project root.',
      default: cwd(),
    },
    registry: {
      type: 'string',
      description: 'The registry of the items to update.',
    },
    json: {
      type: 'boolean',
      description: 'Output the result as JSON.',
      default: false,
    },
    y: {
      type: 'boolean',
      description: 'Automatically answer yes to all questions.',
      default: false,
    },
  },

  async run({ args }) {
    const cwd = resolve(args.cwd)
    const output = useOutput({ json: args.json, y: args.y })

    try {
      const project = useProject(cwd)

      if (!(await project.isInitialized())) {
        throw new Error('Weme UI is not initialized')
      }

      output.start(`Updating items in Weme UI project...`)

      // 1️⃣ Check for changes in items
      const changedItems = await output.when(await project.isInitialized(), async () => {
        const items = args._.length > 0 ? parseRegistryItemNames(args._) : undefined
        const addedItems = items
          ? (
              await pMap(items, async (item) => {
                return item.items
                  ? await project.getAddedItems(
                      item.items ?? [],
                      item.registry,
                      item.repo,
                      item.branch,
                    )
                  : undefined
              })
            )
              .flat()
              .filter((item) => item !== undefined)
          : await project.getAddedItems()

        return (
          await pMap(
            addedItems,
            async (item) => {
              output.spinner().step(`Checking for changes in ${item.registry}/${item.name}...`)

              const registry = useRegistry(item.repo ?? item.registry)
              const registryItems = await registry.getItems((ri) => ri.name === item.name)

              return await checkItemsChanged([item], registryItems)
            },
            { concurrency: 5 },
          )
        ).flat()
      })

      // 2️⃣️ Prompt for changes
      await output.when(changedItems !== undefined, async () => {
        if (changedItems!.length > 0) {
          const confirmed: ChangedProjectAddedItem[] = []

          for (const change of changedItems!) {
            output.spinner().step(`Updating changes in ${change.registry}/${change.name}...`)

            const confirmedItem: ChangedProjectAddedItem = Object.assign({}, change, {
              files: [],
            })

            for (const file of change.files) {
              if (file.diff !== false) {
                output.log(`\n\n ✨ ${chalk.blue(file.source)}`, 'info')
                output.box(file.diff)

                // oxlint-disable-next-line no-await-in-loop
                const answer = await output.confirm(`Do you want to update?`)
                if (answer) {
                  confirmedItem.files.push(file)
                }
              } else {
                confirmedItem.files.push(file)
              }
            }

            if (
              confirmed.every((c) => c.name !== confirmedItem.name) &&
              confirmedItem.files.filter((file) => file.diff !== false).length > 0
            ) {
              confirmed.push(confirmedItem)
            }
          }

          if (confirmed.length > 0) {
            await project.updateItems(confirmed)
          }
        }
      })

      await project.refreshItems()
      await project.tryFormat()

      output.done(`Updated successfully`)
    } catch (err) {
      output.error(err)
      exit(1)
    }
  },
})
