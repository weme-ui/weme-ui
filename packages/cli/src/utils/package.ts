import type { PackageJson as PackageJsonType } from 'pkg-types'
import { join } from 'node:path/posix'
import { addDependency, runScript } from 'nypm'
import { existsFile, readFile } from './utilities'

class PackageJson {
  /**
   * The root directory of the project.
   */
  private root: string

  constructor(root: string) {
    this.root = root
  }

  /**
   * Check if the package.json file exists.
   *
   * @returns Whether the package.json file exists.
   */
  async exists(): Promise<boolean> {
    return await existsFile(join(this.root, 'package.json'))
  }

  /**
   * Check if the package.json file has a dependency.
   *
   * @param dependency The dependency to check.
   * @param isDev Whether the dependency is a development dependency.
   * @returns Whether the package.json file has the dependency.
   */
  async hasDependency(dependency: string, isDev: boolean = false): Promise<boolean> {
    const packageJson = await this.schema()
    if (packageJson === null) {
      return false
    }

    const dependenciesKey = isDev ? 'devDependencies' : 'dependencies'

    return Object.keys(packageJson[dependenciesKey] ?? {}).includes(dependency)
  }

  /**
   * Diff the dependencies with the package.json file.
   *
   * @param dependencies The dependencies to diff with the package.json file.
   * @returns The dependencies that are not in the package.json file.
   */
  async diffDependencies(dependencies: string[]): Promise<string[]> {
    const packageJson = await this.schema()
    if (packageJson === null) {
      return []
    }

    const keys = new Set([
      ...Object.keys(packageJson.dependencies ?? {}),
      ...Object.keys(packageJson.devDependencies ?? {}),
    ])

    return dependencies.filter((dependency) => !keys.has(dependency))
  }

  /**
   * Add dependencies to the package.json file.
   *
   * @param dependencies The dependencies to add.
   * @returns The result of the addition.
   */
  async addDependencies(dependencies: string[]) {
    await addDependency(dependencies, {
      cwd: this.root,
      silent: true,
    })
  }

  /**
   * Add development dependencies to the package.json file.
   *
   * @param dependencies The development dependencies to add.
   * @returns The result of the addition.
   */
  async addDevDependencies(dependencies: string[]) {
    await addDependency(dependencies, {
      cwd: this.root,
      silent: true,
      dev: true,
    })
  }

  /**
   * Run a script defined in the package.json file.
   *
   * @param name The name of the script to run.
   * @param options The options to pass to the script.
   * @returns The result of the script.
   */
  async runScript(name: string, options: { args?: string[] } = {}) {
    const packageJson = await this.schema()

    if (
      packageJson === null ||
      !(packageJson !== null && Object.keys(packageJson.scripts ?? {}).includes(name))
    ) {
      return
    }

    await runScript(name, {
      cwd: this.root,
      silent: true,
      args: options.args,
    })
  }

  /**
   * Parse the package.json file content.
   *
   * @param force Whether to force load the package.json file.
   * @returns The package.json file content. If the package.json file does not exist or is invalid, it will return `null`.
   */
  private async schema(force: boolean = false): Promise<PackageJsonType | null> {
    try {
      if (!force && (await this.exists())) {
        const content = await readFile(join(this.root, 'package.json'))
        if (content === null) {
          return null
        }

        return JSON.parse(content) as unknown as PackageJsonType
      }
    } catch {
      return null
    }

    return null
  }
}

export type { PackageJson }

/**
 * Create a package.json instance.
 *
 * @param root The root directory of the project.
 * @returns The package.json instance.
 */
export function usePackageJson(root: string): PackageJson {
  return new PackageJson(root)
}
