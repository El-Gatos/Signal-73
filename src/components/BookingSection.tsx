import { useEffect, useRef, useState } from 'react'
import { mountCalInline } from '../lib/calEmbed'
import './BookingSection.css'

const BOOKING_URL = 'https://cal.com/signal73/consultation'
const CAL_LINK = 'signal73/consultation'

type State = 'waiting' | 'loading' | 'ready' | 'failed'

/**
 * A free consultation booker. Nothing is requested from Cal.com until the
 * section is about to scroll into view; the direct link always works.
 */
export function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const calRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<State>('waiting')

  // Start loading shortly before the section reaches the viewport.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (!('IntersectionObserver' in window)) {
      setState('loading')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect()
          setState('loading')
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const started = state !== 'waiting'
  useEffect(() => {
    const element = calRef.current
    if (!started || !element) return
    const stop = mountCalInline({
      namespace: 'consultation',
      calLink: CAL_LINK,
      element,
      onEvent: (event) => setState(event === 'linkReady' ? 'ready' : 'failed'),
    })
    // If the booker never reports in, stop implying it is on its way.
    const timeout = window.setTimeout(() => setState((s) => (s === 'loading' ? 'failed' : s)), 20000)
    return () => {
      stop()
      window.clearTimeout(timeout)
    }
  }, [started])

  return (
    <section ref={sectionRef} className="booking wrap" aria-labelledby="booking-title">
      <div className="booking__inner rule-top">
        <div className="booking__intro">
          <p className="label booking__label">Book a call</p>
          <h2 id="booking-title" className="display booking__title">
            Prefer to <span className="booking__keep">talk it</span> <span className="serif">through?</span>
          </h2>
          <p className="booking__text">
            Schedule a free 20-minute consultation to discuss your business, website, and what you’re looking to build.
          </p>
          <a className="button button--ghost booking__link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Open booking calendar
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>

        <div className={`booking__frame is-${state}`} aria-busy={state === 'loading'}>
          {state !== 'ready' && (
            <p className="booking__status muted" aria-live="polite">
              {state === 'failed'
                ? 'The calendar couldn’t load here. Use “Open booking calendar” to book on Cal.com instead.'
                : 'Loading available times…'}
            </p>
          )}
          {/* Cal.com renders its iframe inside this element; React leaves it empty. */}
          <div ref={calRef} className="booking__cal" />
        </div>
      </div>
    </section>
  )
}
