import { site } from '../content/site'
import type { InquiryFields } from './fields'
export * from './fields'

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'not-configured' }
  | { status: 'error'; message: string }

export async function submitInquiry(
  fields: InquiryFields,
  { endpoint = site.formEndpoint, fetchImpl = globalThis.fetch, timeoutMs = 15000 } = {},
): Promise<SubmitResult> {
  if (fields.website.trim()) return { status: 'error', message: 'Your message was not sent. Check your autofill settings.' }
  if (!endpoint) return { status: 'not-configured' }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields),
      signal: controller.signal,
      redirect: 'error',
    })
    if (response.ok && (await response.json())?.sent === true) return { status: 'sent' }
    return { status: 'error', message: failureMessage(response.status) }
  } catch {
    return { status: 'error', message: 'We couldn’t confirm sending. Check your connection and retry with the same details.' }
  } finally {
    clearTimeout(timer)
  }
}

function failureMessage(status: number) {
  switch (status) {
    case 429:
      return 'Your message was not sent. Please wait a few minutes before retrying.'
    case 413:
    case 422:
      return 'Your message was not sent. Check each field and try again.'
    case 503:
      return 'Your message was not sent. Online sending is unavailable right now.'
    case 504:
      return 'We couldn’t confirm sending. Retry with the same details. An identical repeat is only delivered once.'
    default:
      return 'Your message was not sent. Please try again.'
  }
}
