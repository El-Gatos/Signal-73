// Renders every route to static HTML after `vite build`, so each page ships
// with its content, title, description and social tags for crawlers and a
// fast first paint. The client then hydrates.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const { render, allPages, notFoundMeta, site } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
// Preload the one font every page needs above the fold.
const primaryFont = readdirSync(join(dist, 'assets')).find((f) => /^schibsted-grotesk-latin-wght-normal-.*\.woff2$/.test(f))
const template = readFileSync(join(dist, 'index.html'), 'utf8').replace(
  '<!--head-extra-->',
  `${primaryFont ? `<link rel="preload" href="/assets/${primaryFont}" as="font" type="font/woff2" crossorigin />\n    ` : ''}<!--head-extra-->`,
)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function page(meta, html, { noindex = false } = {}) {
  const url = site.url ? `${site.url}${meta.path === '/' ? '/' : meta.path}` : undefined
  const image = `${site.url ?? ''}/og-image.png`
  const extra = [
    url && !noindex && `<link rel="canonical" href="${url}" />`,
    url && !noindex && `<meta property="og:url" content="${url}" />`,
    noindex && '<meta name="robots" content="noindex" />',
    meta.path === '/' &&
      `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Signal 73',
        description: meta.description,
        ...(site.url && { url: `${site.url}/` }),
        ...(site.email && { email: site.email }),
        ...(site.location && { areaServed: site.location }),
        serviceType: ['Web design', 'Frontend development', 'Website redesign'],
      }).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
  return template
    .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(meta.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(meta.description)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(meta.title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(meta.description)}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${esc(image)}`)
    .replace('<!--head-extra-->', extra)
    .replace('<!--app-->', html)
}

for (const meta of allPages) {
  const file = meta.path === '/' ? join(dist, 'index.html') : join(dist, meta.path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(meta, render(meta.path)))
  console.log(`prerendered ${meta.path}`)
}
writeFileSync(join(dist, '404.html'), page(notFoundMeta, render('/__not-found__'), { noindex: true }))
console.log('prerendered 404.html')

if (site.url) {
  const urls = allPages.map((p) => `  <url><loc>${site.url}${p.path === '/' ? '/' : p.path}</loc></url>`).join('\n')
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
} else {
  writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n')
  console.warn('VITE_SITE_URL is not set: canonical URLs and sitemap.xml were skipped.')
}
rmSync(ssrDir, { recursive: true, force: true })
