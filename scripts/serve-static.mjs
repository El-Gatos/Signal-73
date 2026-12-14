// Minimal static server with single-page fallback. Used to photograph the
// portfolio builds and to run end-to-end checks against Signal 73's own dist.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json', '.glb': 'model/gltf-binary',
}

export function serve(root, port, { notFound = false } = {}) {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    const safe = normalize(path).replace(/^(\.\.[/\\])+/, '')
    const candidates = [join(root, safe), join(root, safe, 'index.html')]
    for (const file of candidates) {
      try {
        if ((await stat(file)).isFile()) {
          res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' })
          return res.end(await readFile(file))
        }
      } catch {}
    }
    // Prerendered sites serve 404.html; plain SPAs fall back to index.html.
    const fallback = notFound ? join(root, '404.html') : join(root, 'index.html')
    res.writeHead(notFound ? 404 : 200, { 'content-type': 'text/html; charset=utf-8' })
    res.end(await readFile(fallback))
  })
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)))
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [root, port = '4173'] = process.argv.slice(2)
  await serve(root, Number(port), { notFound: true })
  console.log(`Serving ${root} on http://127.0.0.1:${port}`)
}
