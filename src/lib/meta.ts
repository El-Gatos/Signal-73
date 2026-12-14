import { projects } from '../content/projects'

export interface PageMeta {
  path: string
  title: string
  description: string
  /** Path to a social image in /public. */
  image?: string
}

const BRAND = 'Signal 73'

export const staticPages: PageMeta[] = [
  {
    path: '/',
    title: `${BRAND} — Web design & development studio`,
    description:
      'Signal 73 is an independent studio designing and building distinctive, fast websites for businesses, from HVAC, plumbing and roofing companies to creative studios.',
  },
  {
    path: '/work',
    title: `Work — ${BRAND}`,
    description:
      'Three self-initiated concept projects by Signal 73: an experimental 3D studio, an industrial steel fabricator and a heritage residential plumbing brand.',
  },
  {
    path: '/services',
    title: `Services — ${BRAND}`,
    description:
      'Custom website design, frontend development, redesigns, responsive builds, performance and usability work, and interactive experiences.',
  },
  {
    path: '/about',
    title: `About — ${BRAND}`,
    description:
      'Why a web studio is named after an amateur radio sign-off, and how Signal 73 works: clearly, carefully and person to person.',
  },
  {
    path: '/contact',
    title: `Start a project — ${BRAND}`,
    description: 'Tell Signal 73 about your business and your website. A short form, a plain-language reply.',
  },
]

export const projectPages: PageMeta[] = projects.map((p) => ({
  path: `/work/${p.slug}`,
  title: `${p.name} case study — ${BRAND}`,
  description: p.metaDescription,
  image: p.cover.src,
}))

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `No signal — ${BRAND}`,
  description: 'This page could not be found.',
}

export const allPages = [...staticPages, ...projectPages]

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return allPages.find((page) => page.path === clean) ?? notFoundMeta
}
