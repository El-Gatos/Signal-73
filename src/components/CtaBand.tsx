import { Link } from 'react-router'
import './CtaBand.css'

interface CtaBandProps {
  title?: string
  body?: string
}

/** The closing invitation that sits above the footer on most pages. */
export function CtaBand({
  title = 'Let’s make your business easier to find, trust and call.',
  body = 'Tell us what you do and what isn’t working. We’ll reply in plain language with how we can help.',
}: CtaBandProps) {
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="wrap cta-band__inner" data-reveal>
        <h2 id="cta-band-title" className="display cta-band__title">
          {title}
        </h2>
        <div className="cta-band__side">
          <p className="cta-band__body">{body}</p>
          <div className="cta-band__actions">
            <Link to="/contact" className="button" viewTransition>
              Start a project
            </Link>
            <Link to="/work" className="button button--ghost" viewTransition>
              See the work
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
