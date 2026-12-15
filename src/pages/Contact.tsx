import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { BookingSection } from '../components/BookingSection'
import { PageHead } from '../components/PageHead'
import { site } from '../content/site'
import {
  emptyInquiry,
  fieldOrder,
  inquiryAsText,
  MESSAGE_MAX,
  projectTypes,
  submitInquiry,
  timelines,
  validateField,
  validateInquiry,
  type FieldName,
  type InquiryErrors,
  type InquiryFields,
} from '../lib/inquiry'
import './Contact.css'

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; name: string; email: string }
  | { kind: 'not-configured' }
  | { kind: 'error'; message: string }

const labels: Record<FieldName, string> = {
  name: 'Your name',
  email: 'Email',
  organization: 'Business or organization',
  projectType: 'What do you need?',
  timeline: 'Timeline',
  message: 'Tell us about the project',
}

export default function Contact() {
  // Keep prerendered forms inert until React can handle confidential input.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [fields, setFields] = useState<InquiryFields>(emptyInquiry)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [showSummary, setShowSummary] = useState(false)
  const [copied, setCopied] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  const update = (name: keyof InquiryFields, value: string) => {
    setFields((f) => ({ ...f, [name]: value }))
    if (name !== 'website' && (touched[name] || errors[name])) {
      setErrors((e) => ({ ...e, [name]: validateField(name, value) }))
    }
    if (status.kind === 'error' || status.kind === 'not-configured') setStatus({ kind: 'idle' })
  }

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(event.target.name as keyof InquiryFields, event.target.value)

  const onBlur = (name: FieldName) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((e) => ({ ...e, [name]: validateField(name, fields[name]) }))
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (status.kind === 'submitting') return
    const found = validateInquiry(fields)
    setErrors(found)
    setTouched(Object.fromEntries(fieldOrder.map((n) => [n, true])))
    if (Object.keys(found).length > 0) {
      setShowSummary(true)
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setShowSummary(false)
    setStatus({ kind: 'submitting' })
    const result = await submitInquiry(fields)
    switch (result.status) {
      case 'sent':
        setStatus({ kind: 'sent', name: fields.name.trim(), email: fields.email.trim() })
        setFields(emptyInquiry)
        setTouched({})
        break
      case 'not-configured':
        setStatus({ kind: 'not-configured' })
        break
      case 'error':
        setStatus({ kind: 'error', message: result.message })
        break
    }
  }

  // Move focus to the outcome so screen-reader and keyboard users hear it.
  useEffect(() => {
    if (status.kind === 'sent' || status.kind === 'not-configured' || status.kind === 'error') {
      resultRef.current?.focus()
    }
  }, [status.kind])

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(inquiryAsText(fields))
      setCopied(true)
      setTimeout(() => setCopied(false), 4000)
    } catch {
      setCopied(false)
    }
  }

  const errorList = fieldOrder.filter((n) => errors[n])
  const mailto = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry from ${fields.name.trim() || 'website visitor'}`)}&body=${encodeURIComponent(inquiryAsText(fields))}`
    : undefined

  return (
    <>
      <PageHead label="Start a project" title={<>Tell us what you’re <span className="serif">working on.</span></>}>
        <p>
          What do you do, and what would you like your website to help with? A sentence or two is plenty.
        </p>
      </PageHead>

      <section className="contact wrap" aria-label="Project inquiry">
        <aside className="contact__aside">
          <div className="contact__next">
            <h2 className="label muted">What happens next</h2>
            <ol>
              <li>Your note goes straight to the person who’ll build your site.</li>
              <li>We reply by email, in plain language, with any questions and a suggested next step.</li>
              <li>If it’s a good fit, we set up a call to talk it through. No obligation, no pressure.</li>
            </ol>
          </div>
          {site.email && (
            <div className="contact__direct">
              <h2 className="label muted">Prefer email?</h2>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          )}
          {site.location && (
            <div className="contact__direct">
              <h2 className="label muted">Based in</h2>
              <p>{site.location}</p>
            </div>
          )}
          <Preview fields={fields} />
        </aside>

        <div className="contact__main">
          {status.kind === 'sent' ? (
            <div ref={resultRef} tabIndex={-1} className="form-result form-result--sent on-ink" role="status">
              <p className="label">Inquiry sent</p>
              <h2 className="display form-result__title">
                Thanks{status.name ? `, ${status.name.split(' ')[0]}` : ''}. <span className="serif">73.</span>
              </h2>
              <p>
                Your message was sent to Signal 73. We’ll reply to <strong>{status.email}</strong>. If you don’t see anything, check your
                spam folder.
              </p>
              <button type="button" className="button button--ghost" onClick={() => setStatus({ kind: 'idle' })}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <form method="post" className="inquiry" noValidate onSubmit={onSubmit} aria-describedby={!site.formEndpoint ? 'form-offline-note' : undefined}>
              {!site.formEndpoint && (
                <p id="form-offline-note" className="notice">
                  <strong>Heads up:</strong> online sending isn’t switched on for this form yet. When you
                  submit, nothing is sent and we’ll show you{site.email ? ' how to email it to us instead' : ' how to copy your message'}.
                </p>
              )}

              {showSummary && errorList.length > 0 && (
                <div ref={summaryRef} tabIndex={-1} className="error-summary" role="alert" aria-labelledby="error-summary-title">
                  <h2 id="error-summary-title">
                    {errorList.length === 1 ? 'One thing needs fixing' : `${errorList.length} things need fixing`} before we can send this.
                  </h2>
                  <ul>
                    {errorList.map((n) => (
                      <li key={n}>
                        <a
                          href={`#field-${n}`}
                          onClick={(e) => {
                            e.preventDefault()
                            const target = document.getElementById(`field-${n}`) ?? document.querySelector<HTMLElement>(`[name="${n}"]`)
                            target?.focus()
                            target?.scrollIntoView({ block: 'center' })
                          }}
                        >
                          {labels[n]}: {errors[n]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <noscript>Please enable JavaScript to use the inquiry form.</noscript>
              <fieldset className="inquiry inquiry__fields" disabled={!ready || status.kind === 'submitting'}>
                <div className="inquiry__row">
                  <TextField name="name" label={labels.name} value={fields.name} error={touched.name ? errors.name : undefined} onChange={onChange} onBlur={onBlur} autoComplete="name" required />
                  <TextField name="email" label={labels.email} type="email" value={fields.email} error={touched.email ? errors.email : undefined} onChange={onChange} onBlur={onBlur} autoComplete="email" required inputMode="email" />
                </div>
                <TextField
                  name="organization"
                  label={labels.organization}
                  value={fields.organization}
                  error={touched.organization ? errors.organization : undefined}
                  onChange={onChange}
                  onBlur={onBlur}
                  autoComplete="organization"
                  hint="And what it does, e.g. “Rivera Heating & Air, residential HVAC”."
                />

                <ChoiceGroup name="projectType" legend={labels.projectType} options={projectTypes} value={fields.projectType} error={touched.projectType ? errors.projectType : undefined} onChange={update} required />
                <ChoiceGroup name="timeline" legend={labels.timeline} options={timelines} value={fields.timeline} error={touched.timeline ? errors.timeline : undefined} onChange={update} required />

                <TextField
                  name="message"
                  label={labels.message}
                  multiline
                  value={fields.message}
                  error={touched.message ? errors.message : undefined}
                  onChange={onChange}
                  onBlur={onBlur}
                  required
                  hint="For example, “We repair furnaces and want people to request a visit from their phone.”"
                  counter={`${fields.message.length} / ${MESSAGE_MAX}`}
                />

                {/* Honeypot: hidden from people and assistive technology. */}
                <div className="hp" aria-hidden="true">
                  <label htmlFor="field-website">Leave this empty</label>
                  <input id="field-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={onChange} />
                </div>
              </fieldset>
              <details className="mobile-letter">
                <summary>Preview your letter</summary>
                <Preview fields={fields} />
              </details>

              {status.kind === 'not-configured' && (
                <div ref={resultRef} tabIndex={-1} className="form-result form-result--offline" role="alert">
                  <h2 className="form-result__heading">Your message has not been sent.</h2>
                  <p>
                    This form isn’t connected to our inbox yet, so nothing left your browser. Your answers are still here.
                    {site.email ? ' You can send them by email instead:' : ' Copy your message to keep it:'}
                  </p>
                  <div className="form-result__actions">
                    {mailto && (
                      <a className="button" href={mailto}>
                        Email it to {site.email}
                      </a>
                    )}
                    <button type="button" className={`button ${mailto ? 'button--ghost' : ''}`} onClick={copyMessage}>
                      {copied ? 'Copied to clipboard' : 'Copy your message'}
                    </button>
                  </div>
                  <p className="visually-hidden" aria-live="polite">
                    {copied ? 'Message copied to clipboard.' : ''}
                  </p>
                </div>
              )}

              {status.kind === 'error' && (
                <div ref={resultRef} tabIndex={-1} className="form-result form-result--error" role="alert">
                  <h2 className="form-result__heading">Your message has not been sent.</h2>
                  <p>{status.message} Your answers are still here.</p>
                  <div className="form-result__actions">
                    {mailto && <a className="button" href={mailto}>Send by email</a>}
                    <button type="button" className="button button--ghost" onClick={copyMessage}>
                      {copied ? 'Copied to clipboard' : 'Copy your message'}
                    </button>
                  </div>
                </div>
              )}

              <div className="inquiry__submit">
                <button type="submit" className="button" disabled={!ready || status.kind === 'submitting'}>
                  {status.kind === 'submitting' ? 'Sending…' : status.kind === 'error' ? 'Try again' : 'Send inquiry'}
                </button>
                <p className="inquiry__privacy muted">
                  We only use these details to reply to you. They are never sold or added to a mailing list.{' '}
                  <Link to="/privacy">How we handle your inquiry</Link>.
                </p>
              </div>
              <p className="visually-hidden" role="status">
                {status.kind === 'submitting' ? 'Sending your inquiry…' : ''}
              </p>
            </form>
          )}
        </div>
      </section>

      <BookingSection />
    </>
  )
}

/* ------------------------------------------------------------------ */

interface FieldShellProps {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  counter?: string
  children: (describedBy: string | undefined) => ReactNode
}

function FieldShell({ id, label, required, hint, error, counter, children }: FieldShellProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <div className="field__top">
        <label htmlFor={id} className="field__label">
          {label}
          {!required && <span className="field__optional"> (optional)</span>}
        </label>
        {counter && (
          <span className="field__counter label" aria-hidden="true">
            {counter}
          </span>
        )}
      </div>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {children(describedBy)}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

interface TextFieldProps {
  name: FieldName
  label: string
  value: string
  error?: string
  hint?: string
  type?: string
  multiline?: boolean
  required?: boolean
  autoComplete?: string
  inputMode?: 'email' | 'text'
  counter?: string
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onBlur: (name: FieldName) => void
}

function TextField({ name, label, value, error, hint, type = 'text', multiline, required, autoComplete, inputMode, counter, onChange, onBlur }: TextFieldProps) {
  const id = `field-${name}`
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} counter={counter}>
      {(describedBy) =>
        multiline ? (
          <textarea
            id={id}
            name={name}
            rows={7}
            value={value}
            onChange={onChange}
            onBlur={() => onBlur(name)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            aria-required={required}
            maxLength={MESSAGE_MAX + 200}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            onBlur={() => onBlur(name)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            aria-required={required}
            autoComplete={autoComplete}
            inputMode={inputMode}
            spellCheck={type === 'email' ? false : undefined}
          />
        )
      }
    </FieldShell>
  )
}

interface ChoiceGroupProps {
  name: FieldName
  legend: string
  options: readonly string[]
  value: string
  error?: string
  hint?: string
  required?: boolean
  onChange: (name: FieldName, value: string) => void
}

function ChoiceGroup({ name, legend, options, value, error, hint, required, onChange }: ChoiceGroupProps) {
  const base = useId()
  const hintId = hint ? `${base}-hint` : undefined
  const errorId = error ? `${base}-error` : undefined
  return (
    <fieldset className={`field choices${error ? ' has-error' : ''}`} aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}>
      <legend className="field__label">
        {legend}
        {!required && <span className="field__optional"> (optional)</span>}
      </legend>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      <div className="choices__options">
        {options.map((option, i) => (
          <label key={option} className="choice">
            <input
              type="radio"
              name={name}
              id={i === 0 ? `field-${name}` : undefined}
              value={option}
              checked={value === option}
              onChange={() => onChange(name, option)}
              aria-invalid={error ? true : undefined}
              required={required}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </fieldset>
  )
}

/** A live, letter-like preview of what the studio will receive. Decorative. */
function Preview({ fields }: { fields: InquiryFields }) {
  const name = fields.name.trim()
  const hasAnything = fieldOrder.some((n) => fields[n].trim())
  return (
    <div className="preview">
      <p className="label preview__label">Your letter · Preview</p>
      <div className={`preview__sheet${hasAnything ? ' is-active' : ''}`}>
        <dl className="preview__head">
          <div>
            <dt>To</dt>
            <dd>Signal 73</dd>
          </div>
          <div>
            <dt>From</dt>
            <dd>{name || <span className="preview__blank">your name</span>}{fields.organization.trim() && `, ${fields.organization.trim()}`}</dd>
          </div>
          <div>
            <dt>Re</dt>
            <dd>{fields.projectType || <span className="preview__blank">your project</span>}</dd>
          </div>
        </dl>
        <p className="preview__body">
          {fields.message.trim() ? (
            fields.message.trim().length > 280 ? `${fields.message.trim().slice(0, 280)}…` : fields.message.trim()
          ) : (
            <span className="preview__blank">Your project description appears here as you write it.</span>
          )}
        </p>
        <p className="preview__sign serif">
          73,
          <br />
          {name || '—'}
        </p>
      </div>
    </div>
  )
}
