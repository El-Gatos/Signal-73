import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { Carrier } from '../components/Carrier'
import { CtaBand } from '../components/CtaBand'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../content/projects'
import { process, services, trades } from '../content/services'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="label hero__eyebrow">Independent web design &amp; development studio</p>
          <h1 id="hero-title" className="display hero__title">
            Websites that come through <span className="serif">loud and clear.</span>
          </h1>
          <div className="hero__foot">
            <p className="lead hero__lead">
              Signal 73 builds fast, distinctive websites for small businesses. We make it easy to see what you do, where you work and how to book a visit or ask for a quote.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="button" viewTransition>
                Start a project
              </Link>
              <Link to="/work" className="button button--ghost" viewTransition>
                See the work
              </Link>
            </div>
          </div>
          <Carrier />
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="trades-title">
        <div className="wrap trades">
          <div className="trades__head" data-reveal>
            <p className="label muted">Who we help</p>
            <h2 id="trades-title" className="display trades__title">
              Built for the businesses people call.
            </h2>
          </div>
          <div className="trades__body" data-reveal>
            <p className="trades__scene serif">
              Your next customer is standing in a flooded basement with one bar of signal.
            </p>
            <div className="prose">
              <p>
                They need to know, in seconds, that you do the work, that you serve their area, and how to reach you. Then they need
                the call button to actually work. Everything we design starts there.
              </p>
              <p className="muted">
                We focus on home and trade services, and we bring the same care to studios, manufacturers and anyone else with
                something worth saying.
              </p>
            </div>
            <ul className="trades__list" aria-label="Trades we design for">
              {trades.map((t) => (
                <li key={t}>{t}</li>
              ))}
              <li className="trades__more">and more</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section on-ink home-work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <p className="label muted">Selected work</p>
            <div>
              <h2 id="work-title" className="display">
                Three identities, three very different signals.
              </h2>
              <p className="home-work__note muted">
                Self-initiated concept projects: the businesses are fictional, the design and code are real.
              </p>
            </div>
          </div>
          <div className="home-work__list">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <p className="label muted">What we do</p>
            <h2 id="services-title" className="display">
              Design and code, from first sketch to launch.
            </h2>
          </div>
          <ul className="service-grid">
            {services.map((s, i) => (
              <li key={s.id} className="service-grid__item" data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` } as CSSProperties}>
                <h3 className="service-grid__title">{s.title}</h3>
                <p className="muted">{s.short}</p>
              </li>
            ))}
          </ul>
          <p className="service-grid__more" data-reveal>
            <Link to="/services" className="text-link" viewTransition>
              Explore our services
            </Link>
          </p>
        </div>
      </section>

      <section className="section principles-section rule-top" aria-labelledby="why-title">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <p className="label muted">Why Signal 73</p>
            <h2 id="why-title" className="display">
              Less noise. More signal.
            </h2>
          </div>
          <dl className="principles">
            <div data-reveal>
              <dt>Made for you, not from a template.</dt>
              <dd className="muted">
                Every site is designed around one business. Your customers should recognise you, not a theme they’ve seen before.
              </dd>
            </div>
            <div data-reveal style={{ '--reveal-delay': '80ms' } as CSSProperties}>
              <dt>Clarity before cleverness.</dt>
              <dd className="muted">
                What you do, where you do it and how to reach you: every page answers those first. The distinctive part comes from
                how it’s said, never from hiding it.
              </dd>
            </div>
            <div data-reveal>
              <dt>Fast on the phone in their hand.</dt>
              <dd className="muted">
                We design for small screens and weak connections first, keep pages light, and test on real devices before launch.
              </dd>
            </div>
            <div data-reveal style={{ '--reveal-delay': '80ms' } as CSSProperties}>
              <dt>Person to person.</dt>
              <dd className="muted">
                You talk directly with the person designing and building your site, in plain language, from first call to launch.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section on-ink" aria-labelledby="process-title">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <p className="label muted">How it works</p>
            <h2 id="process-title" className="display">
              A clear process, start to finish.
            </h2>
          </div>
          <ol className="process">
            {process.map((step, i) => (
              <li key={step.title} className="process__step" data-reveal style={{ '--reveal-delay': `${i * 90}ms` } as CSSProperties}>
                <span className="process__pip" aria-hidden="true" />
                <h3 className="process__title">{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
