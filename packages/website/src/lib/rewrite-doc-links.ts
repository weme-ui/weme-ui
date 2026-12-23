import { posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { docIdFromRelative, docPath, findDocCollection } from './docs'
import { SITE_BASE } from './site'

interface DocLink {
  url: string
}

interface RewriteContext {
  fileURL: URL | undefined
  setProperty: (node: DocLink, key: 'url', value: string) => void
}

/**
 * 把包内文档里的相对 `.md` 链接改成站点路径。源文件保持不动。
 * 插件形状对齐 Sätteri 的 mdast visitor。
 */
export function rewriteDocLinks() {
  return {
    name: 'rewrite-doc-links',
    link(node: DocLink, ctx: RewriteContext) {
      const next = rewriteDocHref(node.url, ctx.fileURL)
      if (next) ctx.setProperty(node, 'url', next)
    },
    definition(node: DocLink, ctx: RewriteContext) {
      const next = rewriteDocHref(node.url, ctx.fileURL)
      if (next) ctx.setProperty(node, 'url', next)
    },
  }
}

export function rewritePresetDocLinks() {
  return rewriteDocLinks()
}

export function rewriteDocHref(url: string, fileURL?: URL) {
  if (!fileURL) return

  const filePath = fileURLToPath(fileURL).replace(/\\/g, '/')
  if (!findDocCollection(filePath)) return

  const hashAt = url.indexOf('#')
  const pathPart = hashAt === -1 ? url : url.slice(0, hashAt)
  const hash = hashAt === -1 ? '' : url.slice(hashAt)

  if (!pathPart.endsWith('.md')) return
  if (/^[a-z][a-z0-9+.-]*:/i.test(pathPart) || pathPart.startsWith('//')) return

  const absolute = posix.normalize(posix.join(posix.dirname(filePath), pathPart))
  const target = findDocCollection(absolute)
  if (!target) return

  const rootPrefix = `${target.docsRoot}/`
  if (!absolute.startsWith(rootPrefix) && absolute !== target.docsRoot) return

  const relative = absolute.startsWith(rootPrefix) ? absolute.slice(rootPrefix.length) : 'index.md'
  const id = docIdFromRelative(relative)
  return `${SITE_BASE}${docPath(target.collection.basePath, id)}${hash}`
}
