import path from 'node:path/posix'
import { describe, it, expect } from 'vitest'
import { useProject } from '../src/utils'

const fixtures = path.join(__dirname, '__fixtures')

describe('project', () => {
  const project = useProject(fixtures)

  it('should create a package', () => {
    expect(project).toBeDefined()
  })

  it('should get project info', async () => {
    const info = await project.info()

    expect(info.root).toBe(fixtures)
    expect(info.paths['~']).toBe('src')
    expect(info.registries[0].registry).toBe('weme-ui/slim')
    expect(info.defaultRegistry.registry).toBe('weme-ui/slim')
  })

  it('should is initialized', async () => {
    expect(await project.isInitialized()).toBe(true)
  })

  it('should get registry prefix', async () => {
    const prefix = await project.getRegistryPrefix('weme-ui/slim')

    expect(prefix).toBe('ui')
  })
})
