import { describe, expect, it, vi } from 'vitest'
import { emptyInquiry, inquiryAsText, submitInquiry, validateInquiry, type InquiryFields } from './inquiry'

const valid: InquiryFields = {
  ...emptyInquiry,
  name: 'Dana Rivera',
  email: 'dana@riverahvac.com',
  organization: 'Rivera Heating & Air',
  projectType: 'New website',
  timeline: 'Within 1–3 months',
  message: 'We need a new website for our HVAC company in town.',
}

describe('validateInquiry', () => {
  it('accepts a complete inquiry', () => {
    expect(validateInquiry(valid)).toEqual({})
  })

  it('reports every missing required field', () => {
    expect(Object.keys(validateInquiry(emptyInquiry)).sort()).toEqual(['email', 'message', 'name', 'projectType', 'timeline'])
  })

  it('rejects malformed email and blank messages', () => {
    const errors = validateInquiry({ ...valid, email: 'dana@', message: ' ' })
    expect(errors.email).toMatch(/doesn’t look complete/)
    expect(errors.message).toMatch(/little about/)
  })

  it('ignores surrounding whitespace', () => {
    expect(validateInquiry({ ...valid, name: '   ' }).name).toBeDefined()
  })
})

describe('submitInquiry', () => {
  it('never pretends to send without an endpoint', async () => {
    const fetchImpl = vi.fn()
    await expect(submitInquiry(valid, { endpoint: undefined, fetchImpl })).resolves.toEqual({ status: 'not-configured' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('POSTs JSON to the configured endpoint', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({sent:true}), { status: 200 }))
    await expect(submitInquiry(valid, { endpoint: 'https://forms.test/x', fetchImpl })).resolves.toEqual({ status: 'sent' })
    const [url, init] = fetchImpl.mock.calls[0]!
    expect(url).toBe('https://forms.test/x')
    const body = JSON.parse(init.body)
    expect(body).toMatchObject({ name: 'Dana Rivera', email: 'dana@riverahvac.com', projectType: 'New website' })
    expect(body).toHaveProperty('website', '')
  })

  it('reports server errors as not sent', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response('', { status: 500 }))
    const result = await submitInquiry(valid, { endpoint: 'https://forms.test/x', fetchImpl })
    expect(result).toMatchObject({ status: 'error' })
    expect(result.status === 'error' && result.message).toMatch(/not sent/)
  })

  it('reports network failures as not sent', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('offline'))
    expect(await submitInquiry(valid, { endpoint: 'https://forms.test/x', fetchImpl })).toMatchObject({ status: 'error' })
  })

  it('drops honeypot submissions without calling the endpoint', async () => {
    const fetchImpl = vi.fn()
    expect(await submitInquiry({ ...valid, website: 'spam.biz' }, { endpoint: 'https://forms.test/x', fetchImpl })).toMatchObject({ status: 'error' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})

describe('inquiryAsText', () => {
  it('omits empty optional lines', () => {
    const text = inquiryAsText(valid)
    expect(text).toContain('Business: Rivera Heating & Air')
    expect(text).not.toContain('Budget:')
  })
})

it('never treats a static fallback page or an empty receipt as confirmation', async () => {
  for (const body of ['<html>offline</html>', '{}', '{"sent":false}']) {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(body))
    expect((await submitInquiry(valid, {endpoint:'/api/contact',fetchImpl})).status).toBe('error')
  }
})
