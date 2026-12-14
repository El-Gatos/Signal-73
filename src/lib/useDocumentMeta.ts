import { useEffect } from 'react'
import { site } from '../content/site'
import { notFoundMeta, type PageMeta } from './meta'

function setMeta(selector: string, attr: 'content' | 'href', value: string | undefined) {
  const el = document.head.querySelector(selector)
  if (el && value !== undefined) el.setAttribute(attr, value)
}

/** Adds, updates or removes a head element so it matches `value`. */
function syncHeadElement(selector: string, create: () => HTMLElement, attr: 'content' | 'href', value: string | undefined) {
  let el = document.head.querySelector(selector)
  if (value === undefined) {
    el?.remove()
    return
  }
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export function canonicalUrl(meta: PageMeta) {
  return `${site.url}${meta.path === '/' ? '/' : meta.path}`
}

/**
 * Keeps <title>, description, canonical, robots and social tags in step with
 * the route after client-side navigation. The prerendered HTML already
 * carries the same values for crawlers and first load.
 */
export function useDocumentMeta(meta: PageMeta) {
  useEffect(() => {
    const indexable = !meta.draft && meta !== notFoundMeta
    const url = indexable ? canonicalUrl(meta) : undefined
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    syncHeadElement(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      'href',
      url,
    )
    syncHeadElement(
      'meta[property="og:url"]',
      () => {
        const el = document.createElement('meta')
        el.setAttribute('property', 'og:url')
        return el
      },
      'content',
      url,
    )
    syncHeadElement(
      'meta[name="robots"]',
      () => Object.assign(document.createElement('meta'), { name: 'robots' }),
      'content',
      indexable ? undefined : 'noindex',
    )
  }, [meta])
}
