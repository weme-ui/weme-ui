import { describe, it, expect } from 'vitest'
import { useRegistry } from '../src/utils'

describe('registry', () => {
  const registry = useRegistry('weme-ui/slim')

  it('should create a registry', () => {
    expect(registry).toBeDefined()
  })

  it('should get registry metadata', async () => {
    const metadata = await registry.metadata()
    expect(metadata).toMatchInlineSnapshot(`
      {
        "access": "public",
        "contributors": [
          "Luo Yi <luoyi@mouji.com>",
        ],
        "description": "The slim registry of Weme UI",
        "homepage": "https://github.com/weme-ui/slim",
        "issues": "https://github.com/weme-ui/slim/issues",
        "name": "weme-ui/slim",
        "repository": "https://github.com/weme-ui/slim.git",
        "version": "1.0.0",
      }
    `)
  })

  it('should get init context', async () => {
    const initContext = await registry.getInitContext()
    expect(initContext.dependencies).toEqual([])
    expect(initContext.devDependencies).toContain('@weme-ui/unocss-preset')
    expect(initContext.devDependencies).toContain('@weme-ui/utilities')
    expect(initContext.items.map((item) => item.name)).toContain('utils')
    expect(initContext.items.map((item) => item.name)).toContain('common')
    expect(initContext.items.map((item) => item.name)).toContain('theme-slim')
    expect(initContext.repo).toBe('https://github.com/weme-ui/slim')
  })

  it('should get registry items', async () => {
    const items = await registry.getItems((item) => item.name === 'button')

    expect(items.map((item) => item.name).toSorted()).toMatchInlineSnapshot(`
      [
        "button",
        "icon",
      ]
    `)
    expect(items.flatMap((item) => item.files.map((file) => file.hash))).toBeDefined()
  })
})
