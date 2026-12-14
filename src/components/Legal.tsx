import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { site } from '../content/site'
import { metaFor } from '../lib/meta'
import { PageHead } from './PageHead'
import './Legal.css'

export interface LegalSection {
  id: string
  title: string
  body: ReactNode
}

interface LegalPageProps {
  /** Route path. Its `draft` flag in lib/meta.ts controls the review banner, noindex and the sitemap. */
  path: string
  label: string
  title: ReactNode
  lead: ReactNode
  /** Questions the owner must answer before the text can be published. */
  questions?: ReactNode[]
  sections: LegalSection[]
}

/**
 * Shared layout for the privacy policy and terms: page head, an "on this
 * page" index and numbered sections. While a page is a draft it carries a
 * visible banner, and every unresolved detail is marked inline with <Confirm>.
 */
export function LegalPage({ path, label, title, lead, questions = [], sections }: LegalPageProps) {
  const draft = Boolean(metaFor(path).draft)
  return (
    <>
      <PageHead label={draft ? `${label} · Draft` : label} title={title}>
        {lead}
      </PageHead>

      <div className="legal wrap">
        {draft && (
          <aside className="legal-draft" aria-labelledby="legal-draft-title">
            <p className="label legal-draft__label">Draft · Not yet in effect</p>
            <h2 id="legal-draft-title" className="legal-draft__title">
              This text is awaiting the owner’s approval.
            </h2>
            <p>
              It describes how the website works today, but it has not been reviewed or approved. Details marked{' '}
              <Confirm>like this</Confirm> still need to be confirmed.
            </p>
            {questions.length > 0 && (
              <details className="legal-draft__questions">
                <summary>Open questions ({questions.length})</summary>
                <ol>
                  {questions.map((question, i) => (
                    <li key={i}>{question}</li>
                  ))}
                </ol>
              </details>
            )}
          </aside>
        )}

        <nav className="legal__index" aria-label="On this page">
          <p className="label muted">On this page</p>
          <ol>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal__body">
          {sections.map((section, i) => (
            <section key={section.id} id={section.id} className="legal__section" aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className="legal__title">
                <span className="label legal__number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {section.title}
              </h2>
              <div className="prose legal__prose">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

/** Marks a detail the owner has not confirmed yet. The visible label carries the meaning. */
export function Confirm({ children }: { children: ReactNode }) {
  return (
    <mark className="legal-confirm">
      <span className="legal-confirm__label">To confirm:</span> {children}
    </mark>
  )
}

/** The studio's contact route: its public email when configured, otherwise the inquiry form. */
export function ContactRoute() {
  return site.email ? (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  ) : (
    <>
      our <Link to="/contact">project inquiry form</Link>
    </>
  )
}
