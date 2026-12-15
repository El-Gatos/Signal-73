import { projects } from '../content/projects'

export interface PageMeta {
  path: string
  title: string
  description: string
  /**
   * Draft pages (legal text awaiting the owner's approval) are served with
   * noindex, without a canonical link, and are left out of the sitemap.
   */
  draft?: boolean
  /**
   * ISO date (YYYY-MM-DD) a legal page took effect. Set it to the deployment
   * date when the page is published; it is shown on the page and used as the
   * sitemap's lastmod.
   */
  updated?: string
}

const BRAND = 'Signal 73'

export const staticPages: PageMeta[] = [
  {
    path: '/',
    title: `${BRAND} — Web design & development studio`,
    description:
      'Signal 73 is an independent studio designing and building distinctive, fast websites for businesses, from HVAC and plumbing companies to creative studios.',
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
  {
    path: '/privacy',
    title: `Privacy policy — ${BRAND}`,
    description: 'What Signal 73 collects when you use this website or send a project inquiry, why, who processes it, and how to ask about your data.',
    updated: '2026-12-15',
  },
  {
    path: '/terms',
    title: `Website terms of use — ${BRAND}`,
    description: 'The terms for using the Signal 73 website, including intellectual property, concept portfolio projects, external links and disclaimers.',
    updated: '2026-12-15',
  },
]

export const projectPages: PageMeta[] = projects.map((p) => ({
  path: `/work/${p.slug}`,
  title: `${p.name} case study — ${BRAND}`,
  description: p.metaDescription,
}))

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `No signal — ${BRAND}`,
  description: 'This page could not be found.',
}

export const allPages = [...staticPages, ...projectPages]

/** Pages that belong in the sitemap and carry a canonical URL. */
export const indexablePages = allPages.filter((page) => !page.draft)

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return allPages.find((page) => page.path === clean) ?? notFoundMeta
}
