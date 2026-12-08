import type {
  ChangedProjectAddedItem,
  GroupedRegistryItemName,
  RegistryItemFileKind,
} from '../../types'
import chalk from 'chalk'
import { defineCommand } from 'citty'
import { resolve } from 'node:path/posix'
import { cwd, exit } from 'node:process'
import pFilter from 'p-filter'
import pMap from 'p-map'
import { DEFAULT_ITEM_FILE_KINDS } from '../../constants'
import { parseRegistryItemNames, useOutput, useProject, useRegistry } from '../../utils'
import { checkItemsChanged } from '../../utils/diff'

/**
 * 添加项目组件、文档、示例、测试等
 */
export default defineCommand({
  meta: {
    name: 'add',
    description: 'Add a new item to the Weme UI project',
  },

  args: {
    cwd: {
      type: 'string',
      description: 'Change working directory to the project root.',
      default: cwd(),
    },
    kinds: {
      type: 'string',
      description: 'The kinds of items to add. Available values: file, doc, example, test',
      default: 'file,doc',
    },
    registry: {
      type: 'boolean',
      description: 'Add registries to the project.',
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
    if (args._.length === 0) {
      throw new Error('No items to add')
    }

    const cwd = resolve(args.cwd)
    const output = useOutput({ json: args.json, y: args.y })
    const mode = args.registry ? 'registry' : 'items'

    try {
      const project = useProject(cwd)

      if (!(await project.isInitialized())) {
        throw new Error('Weme UI is not initialized')
      }

      output.start(`Adding ${mode} to Weme UI project...`)

      if (mode === 'registry') {
        await project.addRegistry(args._)
      } else {
        const items = parseRegistryItemNames(args._)
        const kinds = (args.kinds.split(',') as RegistryItemFileKind[]) || DEFAULT_ITEM_FILE_KINDS

        // 0️⃣ Check if items are already added
        const prepared = await output.when(items.length > 0, async () => {
          output.spinner().step('Checking if items are already added...')

          const newItems: GroupedRegistryItemName[] = []
          const updateItems: GroupedRegistryItemName[] = []

          await pMap(
            items,
            async (item) => {
              const cloneItem = Object.assign({}, item)

              if (cloneItem.items && cloneItem.items.length > 0) {
                const existsItems = await pFilter(
                  cloneItem.items,
                  async (name) => {
                    return await project.hasAddedItem(
                      name,
                      cloneItem.registry,
                      cloneItem.repo,
                      cloneItem.branch,
                    )
                  },
                  { concurrency: 2 },
                )

                if (existsItems.length > 0) {
                  updateItems.push({
                    ...cloneItem,
                    items: cloneItem.items.filter((name) => existsItems.includes(name)),
                  })
                } else {
                  newItems.push({
                    ...cloneItem,
                    items: cloneItem.items.filter((name) => !existsItems.includes(name)),
                  })
                }
              }
            },
            { concurrency: 2 },
          )

          return { newItems, updateItems }
        })

        // 1️⃣ Add new items
        await output.when(prepared !== undefined, async () => {
          if (prepared!.newItems.length > 0) {
            await pMap(
              prepared!.newItems.filter((item) => item.items && item.items.length > 0),
              async (item) => {
                output.spinner().step(`Adding items from ${item.registry}...`)

                const registry = useRegistry(item.repo ?? item.registry)
                const registryItems = await registry.getItems((ri) => item.items!.includes(ri.name))

                await project.addItems(registryItems, kinds, item.registry, item.repo, item.branch)
              },
              { concurrency: 2 },
            )
          }
        })

        // 2️⃣ Check for changes in items
        const changedItems = await output.when(prepared !== undefined, async () => {
          if (prepared!.updateItems.length > 0) {
            return (
              await pMap(
                prepared!.updateItems.filter((item) => item.items && item.items.length > 0),
                async (item) => {
                  output.spinner().step(`Checking for changes in items from ${item.registry}...`)

                  const addedItems = await project.getAddedItems(
                    item.items!,
                    item.registry,
                    item.repo,
                    item.branch,
                  )

                  const registry = useRegistry(item.repo ?? item.registry)
                  const registryItems = await registry.getItems((ri) =>
                    item.items!.includes(ri.name),
                  )

                  return await checkItemsChanged(addedItems, registryItems)
                },
                { concurrency: 2 },
              )
            ).flat()
          }
        })

        // 3️⃣ Prompt for changes
        await output.when(changedItems !== undefined, async () => {
          if (changedItems!.length > 0) {
            const confirmed: ChangedProjectAddedItem[] = []

            await pMap(changedItems!, async (change) => {
              output.spinner().step(`Updating changes in ${change.name}...`)

              const confirmedItem: ChangedProjectAddedItem = Object.assign({}, change, {
                files: [],
              })

              await pMap(change.files, async (file) => {
                if (file.diff !== false) {
                  output.log(`\n\n ✨ ${chalk.blue(file.source)}`, 'info')
                  output.box(file.diff)

                  const answer = await output.confirm(`Do you want to update?`)
                  if (answer) {
                    confirmedItem.files.push(file)
                  }
                } else {
                  confirmedItem.files.push(file)
                }
              })

              if (confirmedItem.files.filter((file) => file.diff !== false).length > 0) {
                confirmed.push(confirmedItem)
              }
            })

            if (confirmed.length > 0) {
              await project.updateItems(confirmed)
              await project.tryFormat()
            }
          }
        })
      }

      output.done(`Added successfully`)
    } catch (err) {
      output.error(err)
      exit(1)
    }
  },
})
