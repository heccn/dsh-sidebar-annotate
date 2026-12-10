/** Host half: serves image bytes for the annotator, looked up by absolute path. */
import { readFileSync, statSync } from 'node:fs'
import { extname, isAbsolute } from 'node:path'

const ROUTE = '/chat-image-actions'
const MAX_BYTES = 80 * 1024 * 1024

const TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
}

export const inject = ['webServer']

export function apply(ctx) {
  /** @param request - Fetch request carrying the absolute path as a query parameter. */
  const resource = (request) => {
    const url = new URL(request.url)
    const path = url.searchParams.get('path') || ''
    const fail = (status, message) => new Response(message, {
      status,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
    })

    if (!path || !isAbsolute(path)) return fail(400, '需要绝对路径')
    const type = TYPES[extname(path).toLowerCase()]
    if (!type) return fail(415, '不是支持的图片格式')

    try {
      const info = statSync(path)
      if (!info.isFile()) return fail(400, '不是文件')
      if (info.size > MAX_BYTES) return fail(413, '图片太大')
      const bytes = readFileSync(path)
      return new Response(bytes, {
        status: 200,
        headers: {
          'content-type': type,
          'cache-control': 'no-store',
          'content-length': String(bytes.length),
        },
      })
    } catch (error) {
      return fail(404, '读不到这个文件')
    }
  }

  ctx.effect(() => ctx.webServer.register({ path: ROUTE, kind: 'exact', resource }))
}
