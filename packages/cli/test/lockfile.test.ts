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

  it('should dedupe items with the same registry and name', async () => {
    await lockfile.updateItems([
      addedItem('utils', {
        files: [
          {
            kind: 'file',
            source: 'src/utils/styles.ts',
            dest: 'src/utils/styles.ts',
          },
        ],
      }),
      addedItem('utils'),
    ])

    const updated = await lockfile.getAddedItems()

    expect(updated).toHaveLength(1)
    expect(updated[0]?.files).toHaveLength(1)
    expect(updated[0]?.files[0]).toHaveProperty('source', 'src/utils/props.ts')
  })

  it('should keep items that differ by repo or branch', async () => {
    await lockfile.updateItems([
      addedItem('utils', {
        repo: 'https://github.com/weme-ui/slim#dev',
        branch: 'dev',
      }),
      addedItem('utils', {
        repo: 'https://github.com/weme-ui/slim#next',
        branch: 'next',
      }),
      addedItem('utils', { branch: 'dev' }),
      addedItem('utils', { branch: 'next' }),
    ])

    const updated = await lockfile.getAddedItems()

    expect(updated).toHaveLength(5)
    expect(updated.filter((item) => item.repo)).toHaveLength(2)
    expect(updated.filter((item) => item.branch && !item.repo)).toHaveLength(2)
  })

  it('should dedupe items with the same repo or branch', async () => {
    await lockfile.updateItems([
      addedItem('utils', {
        registry: 'weme-ui/other',
        repo: 'https://github.com/weme-ui/slim#dev',
        files: [
          {
            kind: 'file',
            source: 'src/utils/styles.ts',
            dest: 'src/utils/styles.ts',
          },
        ],
      }),
      addedItem('utils', {
        repo: 'https://github.com/weme-ui/slim#dev',
      }),
      addedItem('button', { branch: 'dev' }),
      addedItem('button', {
        branch: 'dev',
        files: [
          {
            kind: 'file',
            source: 'src/utils/styles.ts',
            dest: 'src/utils/styles.ts',
          },
        ],
      }),
    ])

    const updated = await lockfile.getAddedItems()
    const repoItems = updated.filter((item) => item.repo === 'https://github.com/weme-ui/slim#dev')
    const branchItems = updated.filter((item) => item.name === 'button')

    expect(repoItems).toHaveLength(1)
    expect(repoItems[0]?.registry).toBe('weme-ui/slim')
    expect(repoItems[0]?.files[0]).toHaveProperty('source', 'src/utils/props.ts')
    expect(branchItems).toHaveLength(1)
    expect(branchItems[0]?.files[0]).toHaveProperty('source', 'src/utils/styles.ts')
  })
})

function addedItem(name: string, overrides: Partial<ProjectAddedItem> = {}): ProjectAddedItem {
  return {
    name,
    type: 'util',
    registry: 'weme-ui/slim',
    files: [
      {
        kind: 'file',
        source: 'src/utils/props.ts',
        dest: 'src/utils/props.ts',
      },
    ],
    ...overrides,
  }
}
