// Generates favicons, the web manifest icons and the Open Graph image from
// the Signal 73 mark, rendered in a real browser with the brand fonts.
//   node scripts/make-brand-assets.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')
const fonts = join(root, 'node_modules')
const font = (p) => `url(data:font/woff2;base64,${readFileSync(join(fonts, p)).toString('base64')})`

// 7 on top, 3 below: dash dash dot dot dot / dot dot dot dash dash
const els = [[0,0,3],[4,0,3],[8,0,1],[10,0,1],[12,0,1],[0,2,1],[2,2,1],[4,2,1],[6,2,3],[10,2,3]]
const mark = (fill, accent) =>
  els.map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="1" rx="0.5" fill="${accent && i < 5 ? accent : fill}"/>`).join('')

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#121413"/><g transform="translate(4.5 11.5) scale(1.77)">${mark('#f3f0ea', '#ea4a1f')}</g></svg>\n`
writeFileSync(join(pub, 'favicon.svg'), favicon)

const browser = await chromium.launch()
const page = await browser.newPage()

for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await page.setViewportSize({ width: size, height: size })
  const padded = file === 'favicon-32.png' ? favicon : favicon.replace('rx="7"', 'rx="0"')
  await page.setContent(`<style>html,body{margin:0}svg{width:${size}px;height:${size}px;display:block}</style>${padded}`)
  await page.screenshot({ path: join(pub, file), omitBackground: true })
}

await page.setViewportSize({ width: 1200, height: 630 })
await page.setContent(`<!doctype html><style>
@font-face{font-family:S;src:${font('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2')};font-weight:400 900}
@font-face{font-family:I;font-style:italic;src:${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')}}
html,body{margin:0;width:1200px;height:630px;background:#f3f0ea;color:#121413;font-family:S}
.w{position:absolute;inset:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:22px;font-weight:640;font-size:40px;letter-spacing:-.02em}
h1{margin:0;font-weight:580;font-size:92px;line-height:.98;letter-spacing:-.035em;max-width:15ch}
h1 i{font-family:I;font-weight:400;font-size:1.08em}
.line{position:absolute;left:80px;right:80px;bottom:74px;height:2px;background:#121413}
.dot{position:absolute;right:74px;bottom:69px;width:12px;height:12px;border-radius:50%;background:#ea4a1f}
</style><div class="w"><div class="top"><svg viewBox="0 0 13 3" width="104">${mark('#121413')}</svg>Signal 73</div>
<h1>Websites that come through <i>loud and clear.</i></h1><div></div></div><div class="line"></div><div class="dot"></div>`)
await page.evaluate(async () => { await document.fonts.load('580 92px S'); await document.fonts.load('italic 92px I'); await document.fonts.ready })
await page.screenshot({ path: join(pub, 'og-image.png') })
await browser.close()

writeFileSync(join(pub, 'site.webmanifest'), JSON.stringify({
  name: 'Signal 73', short_name: 'Signal 73', start_url: '/', display: 'browser',
  background_color: '#f3f0ea', theme_color: '#f3f0ea',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n')
console.log('brand assets written')
