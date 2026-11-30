import type { ProjectAddedItem } from '../src/types'
import path from 'node:path/posix'
import { describe, it, expect, beforeEach } from 'vitest'
import { useLockfile } from '../src/utils/lockfile'

const fixtures = path.join(__dirname, '__fixtures')
const items: ProjectAddedItem[] = [
  {
    name: 'utils',
    type: 'util',
    registry: 'weme-ui/slim',
    files: [
      {
        kind: 'file',
        source: 'src/utils/props.ts',
        dest: 'src/utils/props.ts',
      },
      {
        kind: 'file',
        source: 'src/utils/styles.ts',
        dest: 'src/utils/styles.ts',
      },
    ],
  },
]

describe('lockfile', () => {
  const lockfile = useLockfile(fixtures)

  beforeEach(async () => {
    await lockfile.setItems(items)
  })

  it('should create a lockfile', () => {
    expect(lockfile).toBeDefined()
  })

  it('should exists lockfile', async () => {
    expect(await lockfile.exists()).toBe(true)
  })

  it('should has added item', async () => {
    expect(await lockfile.hasAddedItem('utils')).toBe(true)
  })

  it('should get added item', async () => {
    const item = await lockfile.getAddedItem('utils')
    expect(item).toHaveProperty('name', 'utils')
    expect(item).toHaveProperty('registry', 'weme-ui/slim')
    expect(item).toHaveProperty('type', 'util')
    expect(item).toHaveProperty('repo', undefined)
    expect(item).toHaveProperty('prefix', undefined)
    expect(item?.files).toHaveLength(2)
  })

  it('should get added items', async () => {
    const items = await lockfile.getAddedItems()
    expect(items.length).toEqual(1)
  })

  it('should update added items', async () => {
    await lockfile.updateItems([
      {
        name: 'utils',
        type: 'util',
        registry: 'weme-ui/slim',
        files: [
          {
            kind: 'file',
            source: 'src/utils/props.ts',
            dest: 'src/utils/props.ts',
          },
        ],
      },
      {
        name: 'test',
        type: 'component',
        registry: 'weme-ui/slim',
        files: [
          {
            kind: 'file',
            source: 'src/test/test.ts',
            dest: 'src/test/test.ts',
          },
        ],
      },
    ])

    const item = await lockfile.getAddedItem('utils')
    expect(item).toHaveProperty('name', 'utils')
    expect(item).toHaveProperty('registry', 'weme-ui/slim')
    expect(item).toHaveProperty('type', 'util')
    expect(item).toHaveProperty('repo', undefined)
    expect(item).toHaveProperty('prefix', undefined)
    expect(item?.files).toHaveLength(1)
  })
})
