import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { docIdFromEntry } from './lib/docs'

const presetDocsDir = new URL('../../unocss-preset/docs/', import.meta.url)
const cliDocsDir = new URL('../../cli/docs/', import.meta.url)

export const collections = {
  presetDocs: defineCollection({
    loader: glob({
      pattern: '**/*.md',
      base: presetDocsDir,
      generateId: ({ entry }) => docIdFromEntry(entry),
    }),
  }),
  cliDocs: defineCollection({
    loader: glob({
      pattern: '**/*.md',
      base: cliDocsDir,
      generateId: ({ entry }) => docIdFromEntry(entry),
    }),
  }),
}
