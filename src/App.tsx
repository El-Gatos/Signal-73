import { useEffect, useRef, type RefObject } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { metaFor } from './lib/meta'
import { useDocumentMeta } from './lib/useDocumentMeta'
import { useReveal } from './lib/useReveal'
import About from './pages/About'
import CaseStudy from './pages/CaseStudy'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import Services from './pages/Services'
import Terms from './pages/Terms'
import Work from './pages/Work'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Work />} />
      <Route path="/work/:slug" element={<CaseStudy />} />
      <Route path="/services" element={<Services />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

/**
 * On client-side navigation: scroll to the top (or to a #hash), move focus to
 * the new page's main region, and announce the new title.
 */
function useRouteFocus(announcerRef: RefObject<HTMLParagraphElement | null>) {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
    const main = document.getElementById('main')
    main?.focus({ preventScroll: true })
    if (announcerRef.current) announcerRef.current.textContent = document.title
  }, [pathname, hash, announcerRef])
}

export function App() {
  const { pathname } = useLocation()
  const announcerRef = useRef<HTMLParagraphElement>(null)
  useDocumentMeta(metaFor(pathname))
  useReveal()
  useRouteFocus(announcerRef)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <AppRoutes />
      </main>
      <Footer />
      <p ref={announcerRef} className="visually-hidden" aria-live="polite" aria-atomic="true" />
    </>
  )
}
