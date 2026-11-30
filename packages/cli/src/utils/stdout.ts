import type { Ora } from 'ora'
import { confirm } from '@inquirer/prompts'
import boxen from 'boxen'
import ora from 'ora'
import stripAnsi from 'strip-ansi'

class Output {
  private json: boolean
  private y: boolean
  private _spinner: OutputSpinner | null = null

  constructor(options: Options = {}) {
    this.json = options.json ?? false
    this.y = options.y ?? false
  }

  /**
   * Call a function when a condition is met.
   *
   * @example
   * ```ts
   * await output.when(condition, async () => {
   *   console.log('Hello, world!')
   * })
   * ```
   *
   * @param condition The condition to check.
   * @param fn The function to call.
   * @param finalizer The finalizer to call.
   */
  async when<T>(condition: boolean, fn: () => Promise<T>, finalizer?: () => Promise<void>) {
    if (condition) {
      try {
        return await fn()
      } catch (e) {
        this.error(e)
      } finally {
        if (finalizer) {
          await finalizer()
        }
      }
    }
  }

  async confirm(message: string) {
    if (this.y) {
      return true
    }

    return await confirm({
      message,
      default: false,
    })
  }

  box(message: string) {
    if (!this.json) {
      this.log(boxen(message, { padding: 1, borderStyle: 'round' }))
    }
  }

  log(message: string, type: 'info' | 'log' | 'error' = 'log') {
    if (this.json) {
      console.log(JSON.stringify({ [type]: stripAnsi(message) }))
    } else {
      switch (type) {
        case 'info':
          console.info(message)
          break
        case 'error':
          console.error(message)
          break
        default:
          console.log(message)
      }
    }
  }

  error(error: unknown) {
    this.log(error instanceof Error ? error.message : 'Unknown error', 'error')
  }

  start(text: string): OutputSpinner {
    if (!this._spinner) this._spinner = new OutputSpinner(!this.json, text)
    return this._spinner
  }

  spinner(): OutputSpinner {
    if (!this._spinner) throw new Error('Spinner not started')
    return this._spinner
  }

  done(text?: string) {
    if (this.json) {
      this.log(text ?? 'Done', 'info')
      return
    }

    if (this._spinner) this._spinner.succeed(text)
    else this.log(text ?? 'Done', 'info')
  }
}

const COLORS = [
  'black',
  'red',
  'green',
  'yellow',
  'blue',
  'magenta',
  'cyan',
  'white',
  'gray',
] as const

class OutputSpinner {
  private ora: Ora | null = null
  private count: number = 0

  constructor(enabled: boolean, text?: string) {
    if (enabled) this.ora = ora({ text }).start()
  }

  step(text: string) {
    if (this.ora) {
      this.ora.text = text
      this.randomColor()
      this.count++
    }
  }

  succeed(text?: string) {
    if (this.ora) {
      this.ora.succeed(text)
    }
  }

  fail(text?: string) {
    if (this.ora) {
      this.ora.fail(text)
    }
  }

  private randomColor() {
    if (this.ora) {
      if (this.count > COLORS.length) this.count = 0
      this.ora.color = COLORS[this.count]
    }
  }
}

export type { Output }

interface Options {
  json?: boolean
  y?: boolean
}

export function useOutput(options: Options = {}): Output {
  return new Output(options)
}
