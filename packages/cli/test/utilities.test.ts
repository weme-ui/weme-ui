import type { ParsedRegistryItemName } from '../src/types'
import { describe, it, expect } from 'vitest'
import { DEFAULT_REGISTRY_NAME } from '../src/constants'
import { parseRegistryItemName, parseRegistryItemNames } from '../src/utils'

describe('utilities', () => {
  it('should parse registry from URL', () => {
    const cases: [string, ParsedRegistryItemName][] = [
      ['item', { registry: DEFAULT_REGISTRY_NAME, item: 'item' }],
      ['user/repo', { registry: 'user/repo' }],
      ['user/repo/item', { registry: 'user/repo', item: 'item' }],
      [
        'user/repo#branch',
        { registry: 'user/repo', repo: 'https://github.com/user/repo#branch', branch: 'branch' },
      ],
      [
        'user/repo/item#branch',
        {
          registry: 'user/repo',
          item: 'item',
          repo: 'https://github.com/user/repo#branch',
          branch: 'branch',
        },
      ],
      ['/user/repo', { registry: 'user/repo' }],
      [
        '/user/repo#branch',
        { registry: 'user/repo', repo: 'https://github.com/user/repo#branch', branch: 'branch' },
      ],
      [
        'user/repo/tree/branch',
        { registry: 'user/repo', repo: 'https://github.com/user/repo#branch', branch: 'branch' },
      ],
      ['@user/repo', { registry: 'user/repo' }],
      [
        '@user/repo#branch',
        { registry: 'user/repo', repo: 'https://github.com/user/repo#branch', branch: 'branch' },
      ],
      ['https://github.com/user/repo', { registry: 'user/repo' }],
      [
        'https://github.com/user/repo#branch',
        { registry: 'user/repo', repo: 'https://github.com/user/repo#branch', branch: 'branch' },
      ],
      [
        'https://github.com/user/repo/tree/branch',
        { registry: 'user/repo', repo: 'https://github.com/user/repo#branch', branch: 'branch' },
      ],
    ]

    for (const [url, result] of cases) {
      expect(parseRegistryItemName(url)).toEqual(result)
    }
  })

  it('should parse registry item names', () => {
    const names: string[] = [
      'button',
      'weme-ui/slim/button',
      'weme-ui/slim/icon',
      'weme-ui/acme/icon',
      'weme-ui/slim/button#branch',
    ]

    expect(parseRegistryItemNames(names)).toMatchInlineSnapshot(`
      [
        {
          "branch": undefined,
          "items": [
            "button",
            "icon",
          ],
          "registry": "weme-ui/slim",
          "repo": undefined,
        },
        {
          "branch": undefined,
          "items": [
            "icon",
          ],
          "registry": "weme-ui/acme",
          "repo": undefined,
        },
        {
          "branch": "branch",
          "items": [
            "button",
          ],
          "registry": "weme-ui/slim",
          "repo": "https://github.com/weme-ui/slim#branch",
        },
      ]
    `)
  })
})
