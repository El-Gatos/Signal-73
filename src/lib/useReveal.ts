import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Marks [data-reveal] elements visible as they enter the viewport. Runs again
 * on every route change. Elements already on screen are revealed at once, and
 * without IntersectionObserver everything is simply shown.
 */
export function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'))
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}
