import handler from '../../api/contact'
import { site } from '../content/site'
import { vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import Contact from './Contact'

function setup() {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>,
  )
  return user
}

describe('Contact form', () => {
  it('labels every field', () => {
    setup()
    for (const name of ['Your name', 'Email', /Business or organization/, 'Tell us about the project']) {
      expect(screen.getByLabelText(name)).toBeInTheDocument()
    }
    expect(screen.getByRole('group', { name: 'What do you need?' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Timeline' })).toBeInTheDocument()
  })

  it('shows a focused error summary and marks invalid fields on empty submit', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Send inquiry' }))
    const summary = await screen.findByRole('alert')
    expect(summary).toHaveTextContent('5 things need fixing')
    expect(summary).toHaveFocus()
    const name = screen.getByLabelText('Your name')
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveAccessibleDescription(/tell us your name/i)
  })

  it('validates a field when it loses focus', async () => {
    const user = setup()
    await user.type(screen.getByLabelText('Email'), 'nope')
    await user.tab()
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(/doesn’t look complete/)
  })

  it('says plainly that nothing was sent when no endpoint is configured', async () => {
    const user = setup()
    await user.type(screen.getByLabelText('Your name'), 'Dana Rivera')
    await user.type(screen.getByLabelText('Email'), 'dana@riverahvac.com')
    await user.click(screen.getByRole('radio', { name: 'New website' }))
    await user.click(screen.getByRole('radio', { name: 'Within 1–3 months' }))
    await user.type(screen.getByLabelText('Tell us about the project'), 'We need a new website for our HVAC company.')
    await user.click(screen.getByRole('button', { name: 'Send inquiry' }))
    const result = await screen.findByRole('alert')
    expect(result).toHaveTextContent('Your message has not been sent.')
    expect(screen.queryByText(/Message received/)).not.toBeInTheDocument()
    // Answers are kept.
    expect(screen.getByLabelText('Your name')).toHaveValue('Dana Rivera')
  })
})

it('keeps the letter through failure, locks duplicate sends and confirms only a receipt', async () => {
  const original = site.formEndpoint
  Object.assign(site, {formEndpoint:'/api/contact'})
  let resolve!: (value: Response) => void
  const pending = new Promise<Response>(done => { resolve = done })
  vi.stubEnv('CONTACT_TO', 'test@example.org')
  vi.stubEnv('CONTACT_FROM', 'studio@example.org')
  vi.stubEnv('RESEND_API_KEY', 'test')
  const provider = vi.fn().mockReturnValueOnce(pending).mockResolvedValueOnce(Response.json({id:'receipt'}))
  const send = vi.fn((url: string, options: RequestInit) => {
    if (url === '/api/contact') return handler.fetch(new Request('https://studio.test' + url, { ...options, headers: { ...(options.headers as Record<string, string>), Origin: 'https://studio.test' } }))
    if (url === 'https://api.resend.com/emails') return provider()
    throw Error('Unexpected destination')
  })
  vi.stubGlobal('fetch', send)
  try {
    const user = setup()
    await user.type(screen.getByLabelText('Your name'), 'Pat')
    await user.type(screen.getByLabelText('Email'), 'pat@example.org')
    await user.type(screen.getByLabelText(/Business or organization/), 'Metal')
    await user.click(screen.getByLabelText('New website'))
    await user.click(screen.getByLabelText('As soon as possible'))
    await user.type(screen.getByLabelText('Tell us about the project'), 'Quote form')
    for (const letter of Array.from(document.querySelectorAll('.preview__sheet'))) {
      expect(letter).toHaveTextContent(/Pat, Metal.*New website.*Quote form.*73,Pat/)
    }
    const button = screen.getByRole('button', {name:'Send inquiry'})
    button.focus()
    await user.keyboard('{Enter}')
    expect(button).toBeDisabled()
    await user.click(button)
    expect(provider).toHaveBeenCalledTimes(1)
    resolve(new Response('', {status:500}))
    expect(await screen.findByRole('alert')).toHaveTextContent('not sent')
    expect(screen.getByLabelText('Tell us about the project')).toHaveValue('Quote form')
    await user.click(screen.getByRole('button',{name:'Try again'}))
    expect(await screen.findByText('Inquiry sent')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveFocus()
  } finally {
    Object.assign(site, {formEndpoint:original})
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  }
})

describe('Consultation booking section', () => {
  it('follows the form with the booking copy and a direct fallback link', () => {
    setup()
    const heading = screen.getByRole('heading', { level: 2, name: 'Prefer to talk it through?' })
    const section = heading.closest('section')!
    expect(section).toHaveTextContent(
      'Schedule a free 20-minute consultation to discuss your business, website, and what you’re looking to build.',
    )
    const form = document.querySelector('form.inquiry')!
    expect(form.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    const link = screen.getByRole('link', { name: /Open booking calendar/ })
    expect(link).toHaveAttribute('href', 'https://cal.com/signal73/consultation')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('requests nothing from Cal.com until the section nears the viewport', () => {
    setup()
    expect(document.querySelector('script[src*="cal.com"]')).toBeNull()
    expect(window.Cal).toBeUndefined()
  })
})
