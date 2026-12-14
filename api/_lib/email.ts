// Server-only. The leading underscore keeps Vercel from routing this folder as a function.
import { inquiryAsText, type InquiryFields } from '../../src/lib/fields.ts'

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const ink = '#121413'
const paper = '#f3f0ea'
const signal = '#b8350f' // AA-safe vermilion for text on paper
const muted = '#5b5e5c'
const mono = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
const sans = "'Schibsted Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
const serif = "'Instrument Serif', Georgia, 'Times New Roman', serif"

export interface InquiryEmail {
  subject: string
  text: string
  html: string
}

/** Builds the studio's copy of an inquiry. Every field must already be validated. */
export function inquiryEmail(fields: InquiryFields): InquiryEmail {
  const name = fields.name.trim()
  const email = fields.email.trim()
  const organization = fields.organization.trim()
  const message = fields.message.trim()
  const subject = `New project inquiry: ${name}${organization ? `, ${organization}` : ''}`.slice(0, 200)

  const rows: [string, string][] = [
    ['Name', escape(name)],
    ['Email', `<a href="mailto:${escape(email)}" style="color:${signal};text-decoration:underline;">${escape(email)}</a>`],
    ...(organization ? [['Business', escape(organization)] as [string, string]] : []),
    ['Project type', escape(fields.projectType)],
    ['Timeline', escape(fields.timeline)],
  ]
  const detailRows = rows
    .map(
      ([label, value]) => `<tr>
<td style="padding:10px 16px 10px 0;border-top:1px solid #d9d4ca;font-family:${mono};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${muted};vertical-align:top;white-space:nowrap;width:120px;">${label}</td>
<td style="padding:10px 0;border-top:1px solid #d9d4ca;font-family:${sans};font-size:15px;line-height:1.5;color:${ink};vertical-align:top;">${value}</td>
</tr>`,
    )
    .join('\n')
  const body = escape(message).replace(/\r\n?/g, '\n').replace(/\n/g, '<br>')

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${escape(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${paper};">
<div style="display:none;max-height:0;overflow:hidden;">${escape(fields.projectType)} · ${escape(fields.timeline)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${paper};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
<tr><td style="padding:0 0 20px 0;font-family:${mono};font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${ink};">
<span style="color:${signal};">&#9632;</span>&nbsp; Signal 73 &middot; New project inquiry
</td></tr>
<tr><td style="background:#ffffff;border:1px solid #d9d4ca;padding:28px 28px 24px 28px;">
<h1 style="margin:0 0 20px 0;font-family:${sans};font-size:24px;line-height:1.25;font-weight:600;color:${ink};">${escape(name)}${organization ? ` <span style="font-family:${serif};font-style:italic;font-weight:400;">of ${escape(organization)}</span>` : ''}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${detailRows}
</table>
<p style="margin:24px 0 8px 0;font-family:${mono};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${muted};">About the project</p>
<div style="font-family:${sans};font-size:15px;line-height:1.6;color:${ink};word-break:break-word;">${body}</div>
<p style="margin:24px 0 0 0;font-family:${serif};font-style:italic;font-size:20px;color:${ink};">73,<br>${escape(name)}</p>
</td></tr>
<tr><td style="padding:16px 0 0 0;font-family:${sans};font-size:12px;line-height:1.5;color:${muted};">
Sent from the signal73.com contact form. Reply to this email to answer ${escape(name)} directly.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

  return { subject, text: inquiryAsText(fields), html }
}
