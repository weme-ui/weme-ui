import type { RegistryItem } from '../../../types'
import { defineCommand } from 'citty'
import { resolve } from 'node:path/posix'
import { cwd, exit } from 'node:process'
import pMap from 'p-map'
import {
  hasDiffFiles,
  loadRegistryJson,
  resolveRegistryPaths,
  scanPath,
  useOutput,
  usePackageJson,
  writeRegistryJson,
} from '../../../utils'

/**
 * 同步注册表项目
 */
export default defineCommand({
  meta: {
    name: 'sync',
    description: 'Sync registry items from structured registry files',
  },

  args: {
    cwd: {
      type: 'positional',
      description: 'Change working directory to the project root.',
      default: cwd(),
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
      output.start('Syncing registry items...')

      const registryConfig = loadRegistryJson(cwd)
      const paths = resolveRegistryPaths(cwd, registryConfig)

      const items: RegistryItem[] = []
      const newItems: RegistryItem[] = []
      const changedItems: RegistryItem[] = []

      await pMap(
        Object.entries(paths),
        async ([_type, path]) => {
          if (_type !== '~' && path) {
            const scannedItems = scanPath(path)
            const type = _type as RegistryItem['type']

            await pMap(
              Object.entries(scannedItems),
              async ([name, files]) => {
                output.spinner().step(`Checking ${name}...`)

                const registryItem = registryConfig.items?.find((item) => item.name === name)

                if (registryItem) {
                  const hasDiff = hasDiffFiles(
                    registryItem.files,
                    files.map((f) => ({ ...f, path: f.path.replace(cwd + '/', '') })),
                  )

                  if (hasDiff) {
                    changedItems.push(registryItem)
                  }

                  items.push(registryItem)
                } else {
                  if (type !== 'component') {
                    files.forEach((file) => {
                      const newItem: RegistryItem = {
                        name,
                        type,
                        when: 'on-depended',
                        files: [
                          {
                            type,
                            kind: file.kind,
                            path: file.path.replace(cwd + '/', ''),
                          },
                        ],
                      }

                      newItems.push(newItem)
                      items.push(newItem)
                    })
                  } else {
                    const newItem: RegistryItem = {
                      name,
                      type,
                      when: 'on-depended',
                      files: files.map((file) => ({
                        type,
                        kind: file.kind,
                        path: file.path.replace(cwd + '/', ''),
                      })),
                    }

                    newItems.push(newItem)
                    items.push(newItem)
                  }
                }
              },
              { concurrency: 10 },
            )
          }
        },
        { concurrency: 5 },
      )

      if (newItems.length) {
        registryConfig.items = [...registryConfig.items, ...newItems]
      }

      writeRegistryJson(cwd, registryConfig)

      const pkg = usePackageJson(cwd)
      await pkg.runScript('format')

      output.done(
        `${newItems.length} new items, ${changedItems.length} changed items, ${items.length} total items`,
      )
    } catch (err) {
      output.error(err)
      exit(1)
    }
  },
})
