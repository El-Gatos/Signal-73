import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { PageHead } from '../components/PageHead'
import { process, services, trades } from '../content/services'
import './Services.css'

const faqs = [
  {
    q: 'Do you use templates or page builders?',
    a: 'No. Every site is designed for one business and built by hand. That is what lets it look like you and load quickly.',
  },
  {
    q: 'How long does a website take?',
    a: 'It depends on the size of the site and how ready the content is. After a first conversation we’ll give you a realistic timeline in writing, before any work starts.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Every project is quoted individually once we understand what you need. We’ll spell out what’s included, what it costs and what can wait.',
  },
  {
    q: 'I already have a website. Do I have to start over?',
    a: 'Not necessarily. Sometimes a focused redesign, a speed and usability pass, or a rebuild of a few key pages is the better investment. We’ll tell you honestly which we’d recommend.',
  },
  {
    q: 'What do you need from me?',
    a: 'Time for a few conversations, and knowledge of your business: your services, your area and your customers. We help shape the words and pull everything together.',
  },
]

export default function Services() {
  return (
    <>
      <PageHead label="Services" title={<>Everything your website needs to <span className="serif">get through.</span></>}>
        <p>
          Opening a business, adding a service or losing patience with a slow site? We can build from scratch or work on the pages your customers rely on most.
        </p>
      </PageHead>

      <nav className="wrap service-index" aria-label="Services on this page">
        <ul>
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="services" aria-label="Services">
        {services.map((s) => (
          <article key={s.id} id={s.id} className="service rule-top" aria-labelledby={`${s.id}-title`}>
            <div className="wrap service__grid" data-reveal>
              <div>
                <h2 id={`${s.id}-title`} className="display service__title">
                  {s.title}
                </h2>
                <p className="service__short">{s.short}</p>
              </div>
              <div className="service__detail">
                <p className="service__body">{s.body}</p>
                <h3 className="label muted service__includes-title">Typically includes</h3>
                <ul className="service__includes">
                  {s.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {s.seeAlso && (
                  <p className="service__see">
                    <Link to={s.seeAlso.to} className="text-link" viewTransition>
                      See it in {s.seeAlso.label}
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="section on-ink" aria-labelledby="trades-services-title">
        <div className="wrap trade-pack">
          <div data-reveal>
            <p className="label muted">For trades &amp; service businesses</p>
            <h2 id="trades-services-title" className="display trade-pack__title">
              What a service business website has to get right.
            </h2>
            <ul className="trade-pack__trades" aria-label="Trades we design for">
              {trades.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <ul className="trade-pack__list" data-reveal>
            <li>
              <h3>A phone number that’s never out of reach</h3>
              <p className="muted">Call and request buttons placed where thumbs expect them, on every page, on every screen.</p>
            </li>
            <li>
              <h3>Service and area pages written for people</h3>
              <p className="muted">Clear pages for what you do and where you do it, structured so search engines understand them too.</p>
            </li>
            <li>
              <h3>A short path to a request</h3>
              <p className="muted">Short, forgiving forms with clear errors, so a customer can ask for help without writing a detailed brief.</p>
            </li>
            <li>
              <h3>A look that earns trust before the first call</h3>
              <p className="muted">An identity that makes a local company look as established and careful as it really is.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title-services">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <p className="label muted">Process</p>
            <h2 id="process-title-services" className="display">
              Four stages, no surprises.
            </h2>
          </div>
          <ol className="steps">
            {process.map((step) => (
              <li key={step.title} data-reveal>
                <h3 className="steps__title">{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="faq-title">
        <div className="wrap faq">
          <div data-reveal>
            <p className="label muted">Questions</p>
            <h2 id="faq-title" className="display faq__title">
              Good questions to ask any studio.
            </h2>
          </div>
          <div className="faq__list" data-reveal>
            {faqs.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
