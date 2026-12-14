export const projectTypes = [
  'New website',
  'Website redesign',
  'Frontend development',
  'Interactive or experimental experience',
  'Performance & usability improvements',
  'Not sure yet',
] as const

export const timelines = [
  'As soon as possible',
  'Within 1–3 months',
  'Within 3–6 months',
  'Flexible / just exploring',
] as const

export interface InquiryFields {
  name: string
  email: string
  organization: string
  projectType: string
  timeline: string
  message: string
  /** Honeypot: real people never see or fill this. */
  website: string
}


export type FieldName = Exclude<keyof InquiryFields, 'website'>
export type InquiryErrors = Partial<Record<FieldName, string>>

export const emptyInquiry: InquiryFields = {
  name: '',
  email: '',
  organization: '',
  projectType: '',
  timeline: '',
  message: '',
  website: '',
}

export const fieldOrder: FieldName[] = ['name', 'email', 'organization', 'projectType', 'timeline', 'message']

export const MESSAGE_MAX = 4000

const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i

export function validateField(name: FieldName, raw: string): string | undefined {
  const value = raw.trim()
  if (name !== 'message' && /[\r\n]/.test(raw)) return 'Please use a single line.'
  switch (name) {
    case 'name':
      if (!value) return 'Please tell us your name.'
      if (value.length > 120) return 'That name is a little long. Please shorten it to 120 characters.'
      return
    case 'email':
      if (!value) return 'We need an email address to reply to you.'
      if (value.length > 254 || value.indexOf('@') > 64 || /^\.|\.\.|\.@/.test(value) || !EMAIL.test(value)) return 'That email address doesn’t look complete. Check for a missing @ or domain, like name@business.com.'
      return
    case 'organization':
      if (value.length > 160) return 'Please shorten this to 160 characters.'
      return
    case 'projectType':
      if (!projectTypes.some(t => t === value)) return 'Choose the option closest to what you need. “Not sure yet” is fine.'
      return
    case 'timeline':
      if (!timelines.some(t => t === value)) return 'Choose a timeline. “Flexible” is a perfectly good answer.'
      return
    case 'message':
      if (!value) return 'Tell us a little about the project.'
      if (value.length > MESSAGE_MAX) return `Please keep this under ${MESSAGE_MAX} characters. We can go into detail on a call.`
      return
  }
}

export function validateInquiry(fields: InquiryFields): InquiryErrors {
  const errors: InquiryErrors = {}
  for (const name of fieldOrder) {
    const error = validateField(name, fields[name])
    if (error) errors[name] = error
  }
  return errors
}

/** Plain-text version of the inquiry, for copying or a mailto fallback. */
export function inquiryAsText(fields: InquiryFields): string {
  const header: [string, string][] = [
    ['Name', fields.name.trim()],
    ['Email', fields.email.trim()],
    ['Business', fields.organization.trim()],
    ['Project type', fields.projectType],
    ['Timeline', fields.timeline],
  ]
  const lines = header.filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`)
  return [...lines, '', fields.message.trim()].join('\n')
}
