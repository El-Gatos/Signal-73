// Renders every route to static HTML after `vite build`, so each page ships
// with its content, title, description and social tags for crawlers and a
// fast first paint. The client then hydrates.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const { render, allPages, indexablePages, notFoundMeta, site } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
// Preload the one font every page needs above the fold.
const primaryFont = readdirSync(join(dist, 'assets')).find((f) => /^schibsted-grotesk-latin-wght-normal-.*\.woff2$/.test(f))
const template = readFileSync(join(dist, 'index.html'), 'utf8').replace(
  '<!--head-extra-->',
  `${primaryFont ? `<link rel="preload" href="/assets/${primaryFont}" as="font" type="font/woff2" crossorigin />\n    ` : ''}<!--head-extra-->`,
)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Structured data limited to facts the site itself states: the studio's name,
// what it does, its address on the web, its logo and (when configured) its
// public email. No street address, ratings or founding details are claimed.
function structuredData(meta) {
  const organization = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: 'Signal 73',
    url: `${site.url}/`,
    logo: `${site.url}/icon-512.png`,
    description: meta.description,
    ...(site.email && { email: site.email }),
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: 'Signal 73',
    url: `${site.url}/`,
    publisher: { '@id': `${site.url}/#organization` },
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website] }).replace(/</g, '\\u003c')
}

function page(meta, html, { noindex = false } = {}) {
  const hidden = noindex || meta.draft
  const url = `${site.url}${meta.path === '/' ? '/' : meta.path}`
  const image = `${site.url}/og-image.png`
  const extra = [
    !hidden && `<link rel="canonical" href="${url}" />`,
    !hidden && `<meta property="og:url" content="${url}" />`,
    hidden && '<meta name="robots" content="noindex" />',
    meta.path === '/' && `<script type="application/ld+json">${structuredData(meta)}</script>`,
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
    .replace(/(<meta name="twitter:image" content=")[^"]*/, `$1${esc(image)}`)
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

const urls = indexablePages
  .map((p) => `  <url><loc>${site.url}${p.path === '/' ? '/' : p.path}</loc>${p.updated ? `<lastmod>${p.updated}</lastmod>` : ''}</url>`)
  .join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`)
console.log(`sitemap.xml: ${indexablePages.length} URLs on ${site.url}`)
rmSync(ssrDir, { recursive: true, force: true })
