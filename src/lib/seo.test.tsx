import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { site } from '../content/site'
import { allPages, indexablePages, metaFor } from './meta'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

const head = (selector: string, attr = 'content') => document.head.querySelector(selector)?.getAttribute(attr) ?? null

function seedHead() {
  document.head.innerHTML = `
    <meta name="description" content="" />
    <meta property="og:title" content="" />
    <meta property="og:description" content="" />
    <meta name="twitter:title" content="" />
    <meta name="twitter:description" content="" />`
}

describe('page metadata', () => {
  it('gives every page a unique title and description of a sensible length', () => {
    const titles = allPages.map((p) => p.title)
    const descriptions = allPages.map((p) => p.description)
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
    for (const page of allPages) {
      expect(page.title.length, page.path).toBeLessThanOrEqual(60)
      expect(page.description.length, page.path).toBeGreaterThanOrEqual(70)
      expect(page.description.length, page.path).toBeLessThanOrEqual(160)
    }
  })

  it('uses the production domain for canonical URLs', () => {
    expect(site.url).toMatch(/^https:\/\/[^/]+[^/]$/)
  })

  it('keeps draft legal pages out of the sitemap until approved', () => {
    expect(metaFor('/privacy').draft).toBe(true)
    expect(metaFor('/terms').draft).toBe(true)
    expect(indexablePages.map((p) => p.path)).not.toContain('/privacy')
    expect(indexablePages.map((p) => p.path)).toContain('/work/pivot')
  })

  it('updates canonical, social and robots tags on client-side navigation', async () => {
    seedHead()
    const user = userEvent.setup()
    renderAt('/work')
    expect(document.title).toBe('Work — Signal 73')
    expect(head('link[rel="canonical"]', 'href')).toBe(`${site.url}/work`)
    expect(head('meta[property="og:url"]')).toBe(`${site.url}/work`)
    expect(head('meta[name="robots"]')).toBeNull()

    // A draft legal page is noindex and has no canonical.
    await user.click(within(screen.getByRole('navigation', { name: 'Legal' })).getByRole('link', { name: 'Privacy policy' }))
    expect(document.title).toBe('Privacy policy — Signal 73')
    expect(head('meta[name="robots"]')).toBe('noindex')
    expect(head('link[rel="canonical"]', 'href')).toBeNull()
    expect(head('meta[name="twitter:description"]')).toBe(metaFor('/privacy').description)

    // Back to an indexable page: robots removed, canonical restored.
    await user.click(within(screen.getByRole('navigation', { name: 'Footer' })).getByRole('link', { name: 'About' }))
    expect(head('meta[name="robots"]')).toBeNull()
    expect(head('link[rel="canonical"]', 'href')).toBe(`${site.url}/about`)
  })
})

describe('legal pages', () => {
  it.each(['/privacy', '/terms'])('%s is clearly labelled as a draft with open questions', (path) => {
    renderAt(path)
    expect(screen.getByRole('heading', { name: /awaiting the owner’s approval/ })).toBeInTheDocument()
    expect(screen.getByText(/Draft · Not yet in effect/)).toBeInTheDocument()
    expect(screen.getAllByText('To confirm:').length).toBeGreaterThan(1)
    const index = screen.getByRole('navigation', { name: 'On this page' })
    for (const link of within(index).getAllByRole('link')) {
      expect(document.getElementById(link.getAttribute('href')!.slice(1))).not.toBeNull()
    }
  })

  it.each(['/privacy', '/terms'])('%s cannot be published with unconfirmed details', (path) => {
    renderAt(path)
    const meta = metaFor(path)
    if (!meta.draft) {
      expect(screen.queryAllByText('To confirm:')).toHaveLength(0)
      expect(meta.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it.each(['/privacy', '/terms'])('%s names the sole proprietor rather than implying a separate company', (path) => {
    renderAt(path)
    expect(screen.getAllByText(/Jacob Wainwright, operating as Signal 73/).length).toBeGreaterThan(0)
    expect(screen.getByText(/not a separate company/)).toBeInTheDocument()
  })

  it('says the terms do not govern client projects and discloses the concept portfolio', () => {
    renderAt('/terms')
    expect(screen.getByText(/They do not cover client work\./)).toBeInTheDocument()
    expect(screen.getByText(/the businesses are fictional/)).toBeInTheDocument()
    expect(screen.getByText(/Good Neighbor Plumbing Co\., Harlan Steel and PIVOT/)).toBeInTheDocument()
  })

  it('links both legal pages from the footer on every page', () => {
    renderAt('/')
    const legal = screen.getByRole('navigation', { name: 'Legal' })
    expect(within(legal).getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/privacy')
    expect(within(legal).getByRole('link', { name: 'Terms of use' })).toHaveAttribute('href', '/terms')
  })
})
