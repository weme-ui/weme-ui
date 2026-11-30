import path from 'node:path/posix'
import { describe, it, expect } from 'vitest'
import { usePackageJson } from '../src/utils'

const fixtures = path.join(__dirname, '__fixtures')

describe('package', () => {
  const packageJson = usePackageJson(fixtures)

  it('should create a package', () => {
    expect(packageJson).toBeDefined()
  })

  it('should exists package.json', async () => {
    expect(await packageJson.exists()).toBe(true)
  })

  it('should has dependency', async () => {
    expect(await packageJson.hasDependency('tinyglobby')).toBe(true)
    expect(await packageJson.hasDependency('tsdown', true)).toBe(true)
  })

  it('should diff dependencies', async () => {
    expect(await packageJson.diffDependencies(['tinyglobby', 'tsdown', 'abc'])).toEqual(['abc'])
  })
})
