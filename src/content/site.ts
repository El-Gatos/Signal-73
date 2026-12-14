/**
 * Studio facts. Contact details are never hard-coded: each one only appears
 * once it has been confirmed and set at build time (see .env.example).
 */
const clean = (value: string | undefined) => value?.trim() || undefined

export const site = {
  name: 'Signal 73',
  descriptor: 'Independent web design & development studio',
  /**
   * Canonical origin without a trailing slash. Defaults to the production
   * domain so canonical URLs, social tags and the sitemap never depend on a
   * build variable being present; VITE_SITE_URL can still override it.
   */
  url: (clean(import.meta.env.VITE_SITE_URL) ?? 'https://signal73.com').replace(/\/$/, ''),
  email: clean(import.meta.env.VITE_CONTACT_EMAIL),
  location: clean(import.meta.env.VITE_STUDIO_LOCATION),
  /** Form backend that accepts a JSON POST. */
  formEndpoint: clean(import.meta.env.VITE_CONTACT_ENDPOINT),
} as const

export const primaryNav = [
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
] as const
