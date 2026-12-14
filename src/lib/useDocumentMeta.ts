import { useEffect } from 'react'
import { site } from '../content/site'
import type { PageMeta } from './meta'

function setMeta(selector: string, attr: 'content' | 'href', value: string | undefined) {
  const el = document.head.querySelector(selector)
  if (el && value !== undefined) el.setAttribute(attr, value)
}

/**
 * Keeps <title>, description, canonical and Open Graph tags in step with the
 * route after client-side navigation. The prerendered HTML already carries
 * the same values for crawlers and first load.
 */
export function useDocumentMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    if (site.url) {
      setMeta('link[rel="canonical"]', 'href', `${site.url}${meta.path === '/' ? '/' : meta.path}`)
      setMeta('meta[property="og:url"]', 'content', `${site.url}${meta.path === '/' ? '/' : meta.path}`)
    }
  }, [meta])
}
