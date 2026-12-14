// Photographs the three portfolio builds and writes responsive WebP files to
// public/work/<project>/. Every case-study image is a real screenshot.
//
//   npm run screenshots
//
// Expects each project's production build (dist/) next to this repo. Override
// with PIVOT_DIST, HARLAN_DIST and GOOD_NEIGHBOR_DIST.
import { mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { serve } from './serve-static.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const docs = resolve(root, '..')
const WIDTHS = { desktop: [720, 1440, 2400], mobile: [390, 780] }

const sites = [
  {
    dir: 'good-neighbor',
    dist: process.env.GOOD_NEIGHBOR_DIST ?? join(docs, 'Good-Neighbors/dist'),
    shots: [
      { name: 'home-hero', path: '/' },
      { name: 'home-intro', path: '/', y: 900 },
      { name: 'services', path: '/services' },
      { name: 'areas', path: '/service-areas', y: 700 },
      { name: 'request', path: '/request-service' },
      { name: 'mobile-home', path: '/', mobile: true },
      { name: 'mobile-request', path: '/request-service', mobile: true, y: 844 },
    ],
  },
  {
    dir: 'harlan',
    dist: process.env.HARLAN_DIST ?? join(docs, 'harlan-steel/dist'),
    shots: [
      { name: 'home-hero', path: '/' },
      { name: 'home-work', path: '/', y: 900 },
      { name: 'home-specifier', path: '/', selector: '#specifier' },
      { name: 'projects', path: '/projects' },
      { name: 'contact', path: '/contact' },
      { name: 'mobile-home', path: '/', mobile: true },
      { name: 'mobile-projects', path: '/projects', mobile: true },
    ],
  },
  {
    dir: 'pivot',
    dist: process.env.PIVOT_DIST ?? join(docs, 'Pivot/dist'),
    shots: [
      { name: 'home-hero', path: '/', wait: 5000 },
      { name: 'home-practice', path: '/', y: 1800, wait: 5000 },
      { name: 'home-work', path: '/', y: 3600, wait: 5000 },
      { name: 'project', path: '/work/refraction-field', wait: 4000 },
      { name: 'about', path: '/about' },
      { name: 'mobile-home', path: '/', mobile: true, wait: 5000 },
      { name: 'mobile-work', path: '/', mobile: true, y: 3376, wait: 5000 },
    ],
  },
]

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
let port = 5201
for (const site of sites) {
  const server = await serve(site.dist, port)
  const origin = `http://127.0.0.1:${port++}`
  const out = join(root, 'public/work', site.dir)
  mkdirSync(out, { recursive: true })
  for (const shot of site.shots) {
    const viewport = shot.mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }
    const page = await browser.newPage({ viewport, deviceScaleFactor: 2, isMobile: !!shot.mobile, hasTouch: !!shot.mobile })
    await page.goto(origin + shot.path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    if (shot.selector) {
      await page.evaluate((s) => {
        const el = document.querySelector(s)
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70)
      }, shot.selector)
    } else if (shot.y) {
      // Step down gradually so scroll-driven scenes and reveals settle.
      for (let y = 0; y <= shot.y; y += 300) {
        await page.evaluate((v) => window.scrollTo(0, v), Math.min(y, shot.y))
        await page.waitForTimeout(120)
      }
      await page.evaluate((v) => window.scrollTo(0, v), shot.y)
    }
    await page.waitForTimeout(shot.wait ?? 2200)
    const png = await page.screenshot({ timeout: 90000 })
    await page.close()
    for (const w of WIDTHS[shot.mobile ? 'mobile' : 'desktop']) {
      await sharp(png).resize({ width: w }).webp({ quality: 80 }).toFile(join(out, `${shot.name}-${w}.webp`))
    }
    console.log(`${site.dir}/${shot.name}`)
  }
  server.close()
}
await browser.close()
