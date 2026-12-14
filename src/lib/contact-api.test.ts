import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import handler from '../../api/contact'
import { emptyInquiry } from './fields'

const valid = {
  ...emptyInquiry, name: 'Pat', email: 'pat@example.org', projectType: 'New website',
  timeline: 'As soon as possible', message: '<b>Roofing</b>', organization: 'Roofers',
}
const provider = vi.fn()
let address = 0
function post(data: unknown, ip = String(++address), origin: string | null = 'https://studio.test') {
  return handler.fetch(new Request('https://studio.test/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-vercel-forwarded-for': ip, ...(origin ? { Origin: origin } : {}) },
    body: JSON.stringify(data),
  }))
}
beforeEach(() => {
  vi.stubEnv('CONTACT_TO', 'studio@example.org')
  vi.stubEnv('CONTACT_FROM', 'sender@example.org')
  vi.stubEnv('RESEND_API_KEY', 'test')
  vi.stubGlobal('fetch', provider.mockReset())
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

it('sends text and HTML to the configured recipient with a stable retry key', async () => {
  provider.mockImplementation(async () => Response.json({ id: 'receipt' }))
  for (let i = 0; i < 2; i++) expect(await (await post({ ...valid, to: 'ignored' })).json()).toEqual({sent:true})
  const first = provider.mock.calls[0]![1]
  expect(first.headers['Idempotency-Key']).toMatch(/^[a-f0-9]{64}$/)
  expect(first.headers).toEqual(provider.mock.calls[1]![1].headers)
  const body = JSON.parse(first.body)
  expect(body.to).toEqual(['studio@example.org'])
  expect(body.from).toBe('sender@example.org')
  expect(body.reply_to).toBe(valid.email)
  expect(body.subject).toBe('New project inquiry: Pat, Roofers')
  for (const value of Object.values(valid)) expect(body.text).toContain(value)
  for (const value of [valid.name, valid.email, valid.organization, valid.projectType, valid.timeline]) expect(body.html).toContain(value)
  // Visitor input is escaped, never rendered as markup.
  expect(body.html).toContain('&lt;b&gt;Roofing&lt;/b&gt;')
  expect(body.html).not.toContain('<b>Roofing</b>')
})

it('keeps line breaks and escapes quotes in the HTML copy', async () => {
  provider.mockImplementation(async () => Response.json({ id: 'receipt' }))
  await post({ ...valid, name: 'Pat "O\'Neil"', message: 'Line one\nLine <two>' })
  const { html } = JSON.parse(provider.mock.calls[0]![1].body)
  expect(html).toContain('Line one<br>Line &lt;two&gt;')
  expect(html).toContain('Pat &quot;O&#39;Neil&quot;')
})

it('rejects posts without a same-origin Origin header', async () => {
  expect((await post(valid, undefined, null)).status).toBe(403)
  expect((await post(valid, undefined, 'https://elsewhere.test')).status).toBe(403)
  expect(provider).not.toHaveBeenCalled()
})

it.each([{}, {email:'a@b'}, {email:'a@example.org\nBcc: x'}, {projectType:'x'}, {timeline:[]},
  {website:'spam'}, {message:' '}, {message:'a'.repeat(4001)}])('rejects invalid input', async patch => {
  expect((await post(Object.keys(patch).length ? {...valid,...patch} : {})).status).toBeGreaterThanOrEqual(400)
  expect(provider).not.toHaveBeenCalled()
})

it('limits streaming bytes and repeated attempts', async () => {
  expect((await post('a'.repeat(33000))).status).toBe(413)
  for (let i=0; i<5; i++) await post({}, 'repeat')
  expect((await post(valid, 'repeat')).status).toBe(429)
  expect(provider).not.toHaveBeenCalled()
})

it('fails closed on missing configuration, provider errors and missing receipts', async () => {
  provider.mockResolvedValueOnce(new Response('', {status: 403})).mockResolvedValueOnce(Response.json({})).mockRejectedValueOnce(Error())
  for (const code of [502,502,504]) expect((await post(valid)).status).toBe(code)
  vi.stubEnv('RESEND_API_KEY', '')
  expect((await post(valid)).status).toBe(503)
})
