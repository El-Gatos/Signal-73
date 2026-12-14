import { Preview } from '../components/demos/Preview'
import type { CSSProperties, ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { Shot } from '../components/Shot'
import { projectBySlug, projects } from '../content/projects'
import NotFound from './NotFound'
import './CaseStudy.css'

function Chapter({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section className="chapter" aria-labelledby={id}>
      <div className="wrap chapter__grid" data-reveal>
        <h2 id={id} className="label chapter__label">
          {label}
        </h2>
        <div className="chapter__body">{children}</div>
      </div>
    </section>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projectBySlug(slug)
  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]!
  const [first, ...rest] = project.gallery

  return (
    <article className="case" style={{ '--tone': project.tone } as CSSProperties}>
      <header className="case__head">
        <div className="wrap">
          <Link to="/work" className="case__back label" viewTransition>
            All work
          </Link>
          <p className="label case__kicker">
            <span className="case__tone" aria-hidden="true" />
            Case study · Self-initiated concept
          </p>
          <h1 className="display case__title">{project.name}</h1>
          <p className="lead case__summary">{project.summary}</p>

          <dl className="case__meta">
            <div>
              <dt className="label">Sector</dt>
              <dd>{project.sector}</dd>
            </div>
            <div>
              <dt className="label">Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="label">Scope</dt>
              <dd>{project.disciplines.join(', ')}</dd>
            </div>
            <div>
              <dt className="label">Built with</dt>
              <dd>{project.stack.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="case__cover">
        <div className="wrap">
          <Shot shot={project.cover} sizes="(min-width: 1440px) 1360px, 94vw" priority />
        </div>
      </div>

      <Chapter id="concept" label="The concept">
        <div className="prose case__lede">
          {project.concept.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Chapter>

      <Chapter id="preview" label="Interaction preview">
        <Preview slug={project.slug} />
      </Chapter>

      <Chapter id="direction" label="Creative direction">
        <div className="prose">
          {project.direction.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="specimen">
          <div>
            <h3 className="label muted specimen__title">Palette</h3>
            <ul className="swatches">
              {project.palette.map((c) => (
                <li key={c.hex}>
                  <span className="swatch" style={{ background: c.hex }} aria-hidden="true" />
                  <span className="swatch__name">{c.name}</span>
                  <span className="swatch__hex label">{c.hex}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label muted specimen__title">Typefaces</h3>
            <ul className="typefaces">
              {project.typefaces.map((t) => (
                <li key={t.family}>
                  <span className="label muted">{t.role}</span>
                  <span>{t.family}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Chapter>

      {first && (
        <div className="case__wide">
          <div className="wrap">
            <Shot shot={first} sizes="(min-width: 1440px) 1360px, 94vw" caption />
          </div>
        </div>
      )}

      <Chapter id="decisions" label="Design & development decisions">
        <ol className="decisions">
          {project.decisions.map((d) => (
            <li key={d.title}>
              <h3 className="decisions__title">{d.title}</h3>
              <p className="muted">{d.body}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <section className="case__gallery on-ink" aria-label={`${project.name} screenshots`}>
        <div className="wrap gallery">
          {rest.map((shot) => (
            <div key={shot.src} className={`gallery__item gallery__item--${shot.device ?? 'desktop'}`} data-reveal>
              <Shot shot={shot} sizes={shot.device === 'mobile' ? '340px' : '(min-width: 1000px) 60vw, 94vw'} caption />
            </div>
          ))}
        </div>
      </section>

      <Chapter id="result" label="The result">
        <div className="prose case__lede">
          {project.result.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Chapter>

      <nav className="case__next" aria-label="Next case study">
        <div className="wrap">
          <Link to={`/work/${next.slug}`} className="case__next-link" viewTransition>
            <span className="label muted">Next case study</span>
            <span className="display case__next-name">{next.name}</span>
            <span className="case__next-summary muted">{next.summary}</span>
          </Link>
        </div>
      </nav>

      <CtaBand title="Want a site that’s this considered?" />
    </article>
  )
}
