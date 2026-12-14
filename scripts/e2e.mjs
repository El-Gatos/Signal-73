// End-to-end checks against the production build (run `npm run build` first).
// Desktop and phone, every route: console errors, broken images and links,
// horizontal overflow, axe-core accessibility rules, the mobile menu, the
// inquiry form, reduced motion and rendering without JavaScript.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { serve } from './serve-static.mjs'

const require = createRequire(import.meta.url)
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const PORT = 5402
const origin = `http://127.0.0.1:${PORT}`
const routes = ['/', '/work', '/work/good-neighbor-plumbing', '/work/harlan-steel', '/work/pivot', '/services', '/about', '/contact', '/privacy', '/terms', '/missing-page']
const failures = []
const fail = (msg) => {
  failures.push(msg)
  console.log(`  ✗ ${msg}`)
}
const pass = (msg) => console.log(`  ✓ ${msg}`)

const server = await serve('dist', PORT, { notFound: true })
const browser = await chromium.launch()

for (const device of [
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
  { name: 'tablet', viewport: { width: 820, height: 1180 }, hasTouch: true },
  { name: 'phone', viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true },
]) {
  console.log(`\n${device.name}`)
  const context = await browser.newContext(device)
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  const links = new Set()

  for (const route of routes) {
    errors.length = 0
    const res = await page.goto(origin + route, { waitUntil: 'networkidle' })
    const expected = route === '/missing-page' ? 404 : 200
    if (res.status() !== expected) fail(`${route}: HTTP ${res.status()}, expected ${expected}`)
    // Scroll through so lazy images load and reveals run.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 30))
      }
    })
    await page.waitForTimeout(600)
    const report = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      hidden: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity === '0').length,
      links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')),
    }))
    report.links.forEach((l) => links.add(l.split('#')[0]))
    if (report.h1 !== 1) fail(`${route}: ${report.h1} h1 elements`)
    if (report.overflow > 0) fail(`${route}: horizontal overflow of ${report.overflow}px`)
    if (report.broken.length) fail(`${route}: broken images ${report.broken.join(', ')}`)
    if (report.hidden) fail(`${route}: ${report.hidden} reveal elements never became visible`)
    const consoleErrors = errors.filter((e) => !(route === '/missing-page' && e.includes('404')))
    if (consoleErrors.length) fail(`${route}: console errors: ${consoleErrors.join(' | ')}`)

    // Audit from the top: wherever the scroll loop stops, the sticky header can
    // sit over a footer link and register as an obscured target.
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.addScriptTag({ content: axeSource })
    const axe = await page.evaluate(async () => {
      const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] })
      return r.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')}`)
    })
    if (axe.length) fail(`${route}: axe ${axe.join('; ')}`)
    else pass(`${route} — "${report.title}"`)
  }

  for (const link of links) {
    const r = await page.request.get(origin + link)
    if (r.status() !== 200) fail(`link ${link} returns ${r.status()}`)
  }
  pass(`${links.size} internal links resolve`)

  if (device.name === 'tablet') {
    await context.close()
    continue
  }
  if (device.name === 'phone') {
    await page.goto(origin + '/')
    const toggle = page.getByRole('button', { name: 'Menu' })
    await toggle.click()
    const menu = page.getByRole('navigation', { name: 'Menu' })
    if (!(await menu.isVisible())) fail('mobile menu does not open')
    if (!(await page.evaluate(() => document.activeElement?.textContent === 'Home'))) fail('menu does not focus its first link')
    await page.keyboard.press('Escape')
    if (await menu.isVisible()) fail('Escape does not close the menu')
    if ((await page.evaluate(() => document.activeElement?.getAttribute('aria-expanded'))) !== 'false') fail('focus does not return to the menu button')
    await toggle.click()
    await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Services' }).click()
    await page.waitForURL('**/services')
    await page.waitForTimeout(600)
    if (await page.getByRole('navigation', { name: 'Menu' }).isVisible()) fail('menu stays open after navigating')
    if ((await page.locator('h1').textContent())?.includes('Everything')) pass('mobile menu: opens, focuses, closes on Escape and navigation')
  } else {
    // Keyboard: skip link, then client-side navigation moves focus to main.
    await page.goto(origin + '/')
    await page.keyboard.press('Tab')
    if ((await page.evaluate(() => document.activeElement?.textContent)) !== 'Skip to content') fail('skip link is not first in tab order')
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' }).click()
    await page.waitForURL('**/work')
    await page.waitForTimeout(300)
    if ((await page.evaluate(() => document.activeElement?.id)) !== 'main') fail('focus does not move to main after navigation')
    if ((await page.title()) !== 'Work — Signal 73') fail(`title not updated after navigation: ${await page.title()}`)
    if ((await page.evaluate(() => window.scrollY)) !== 0) fail('navigation does not reset scroll')
    pass('skip link, focus management and title updates on navigation')

    // Inquiry form.
    await page.goto(origin + '/contact')
    await page.getByRole('button', { name: 'Send inquiry' }).click()
    const summary = page.getByRole('alert')
    if (!(await summary.textContent())?.includes('5 things need fixing')) fail('error summary missing')
    await summary.getByRole('link', { name: /^Email/ }).click()
    if ((await page.evaluate(() => document.activeElement?.id)) !== 'field-email') fail('summary link does not focus the field')
    await page.getByLabel('Your name').fill('Dana Rivera')
    await page.getByLabel('Email').fill('dana@riverahvac.com')
    await page.getByRole('radio', { name: 'New website' }).check()
    await page.getByRole('radio', { name: 'Flexible / just exploring' }).check()
    await page.getByLabel('Tell us about the project').fill('Residential HVAC company, our current site is slow and dated.')
    if (!(await page.locator('.preview').first().textContent())?.includes('Dana Rivera')) fail('preview does not update')
    await page.getByRole('button', { name: 'Send inquiry' }).click()
    const outcome = page.getByRole('alert')
    const text = await outcome.textContent()
    if (!text?.includes('has not been sent')) fail(`unconfigured form outcome: ${text}`)
    else pass('form: summary, field focus, live preview, honest not-sent state')
  }
  await context.close()
}

// Reduced motion: the carrier stays a still drawing.
{
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(origin + '/')
  await page.waitForTimeout(500)
  const live = await page.evaluate(() => document.querySelector('.carrier')?.classList.contains('is-live'))
  if (live) fail('carrier animates despite reduced motion')
  else pass('\nreduced motion: carrier shows the still version')
  await context.close()
}

// Without JavaScript every page still has its content.
{
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  for (const route of routes.slice(0, -1)) {
    await page.goto(origin + route)
    const ok = await page.evaluate(() => document.querySelector('h1')?.textContent && document.querySelector('main')?.textContent.length > 300)
    if (!ok) fail(`${route}: empty without JavaScript`)
  }
  pass('every route renders its content without JavaScript')
  await context.close()
}

await browser.close()
server.close()
console.log(failures.length ? `\n${failures.length} failure(s)` : '\nAll end-to-end checks passed.')
process.exit(failures.length ? 1 : 0)
