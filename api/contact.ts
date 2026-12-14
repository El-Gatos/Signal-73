/// <reference types="node" />
import { createHash } from 'node:crypto'
import { emptyInquiry, validateInquiry, type InquiryFields } from '../src/lib/fields.ts'
import { inquiryEmail } from './_lib/email.ts'

const limit = 32 * 1024
const attempts = new Map<string, number>()

// Best effort per warm function. Apply a shared limit at the hosting edge too.
function allowed(ip: string) {
  const now = Date.now()
  if (attempts.size >= 4096) {
    for (const [key, expiry] of attempts) if (expiry <= now) attempts.delete(key)
    if (attempts.size >= 4096) return false
  }
  const next = Math.max(now, attempts.get(ip) ?? 0) + 60_000
  if (next > now + 5 * 60_000) return false
  attempts.set(ip, next)
  return true
}

function reply(status: number) {
  return Response.json({ sent: status === 200 }, { status, headers: { 'Cache-Control': 'no-store' } })
}

async function readFields(request: Request): Promise<InquiryFields | Response> {
  const reader = request.body?.getReader()
  if (!reader) return reply(400)
  const chunks: Uint8Array[] = []
  let size = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > limit) {
      await reader.cancel()
      return reply(413)
    }
    chunks.push(value)
  }
  const data = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400)
  const fields = { ...emptyInquiry }
  for (const key of Object.keys(fields) as (keyof InquiryFields)[]) {
    const value = data[key] ?? ''
    if (typeof value !== 'string' || value.includes('\0')) return reply(400)
    fields[key] = value
  }
  if (fields.website || Object.keys(validateInquiry(fields)).length) return reply(422)
  return fields
}

export default {
  async fetch(request: Request) {
    if (request.method !== 'POST') return reply(405)
    const headers = request.headers
    if (!/^application\/json(?:;|$)/i.test(headers.get('content-type') ?? '')) return reply(415)
    // Browsers always send Origin on a cross-document POST; anything else is a script.
    if (headers.get('origin') !== new URL(request.url).origin) return reply(403)
    if (Number(headers.get('content-length')) > limit) return reply(413)
    if (!allowed(headers.get('x-vercel-forwarded-for') ?? 'unknown')) return reply(429)
    const fields = await readFields(request).catch(() => reply(400))
    if (fields instanceof Response) return fields

    const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env
    if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return reply(503)
    const { subject, text, html } = inquiryEmail(fields)
    // The visitor is only ever the Reply-To. From stays on the verified studio domain.
    const body = JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      subject,
      reply_to: fields.email.trim(),
      text,
      html,
    })
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(10_000),
        headers: {
          Authorization: 'Bearer ' + RESEND_API_KEY,
          'Content-Type': 'application/json',
          'Idempotency-Key': createHash('sha256').update(body).digest('hex'),
        },
        body,
      })
      if (!response.ok) return reply(502)
      const receipt = await response.json()
      return reply(typeof receipt?.id === 'string' && receipt.id.trim() ? 200 : 502)
    } catch {
      return reply(504)
    }
  },
}
