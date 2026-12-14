export interface Service {
  id: string
  title: string
  short: string
  body: string
  includes: string[]
  /** Case studies that show this service in practice. */
  seeAlso?: { label: string; to: string }
}

export const services: Service[] = [
  {
    id: 'design',
    title: 'Custom website design',
    short: 'An identity on screen that belongs to your business and nobody else’s.',
    body:
      'We start with the questions customers ask on the phone. Those shape the pages. Your signs, your work and the way you talk to customers help shape the look and voice.',
    includes: ['Site structure and page planning', 'Visual direction: type, colour, layout', 'Design for phone, tablet and desktop', 'Content guidance and copy editing'],
    seeAlso: { label: 'Good Neighbor Plumbing', to: '/work/good-neighbor-plumbing' },
  },
  {
    id: 'development',
    title: 'Frontend development',
    short: 'Fast pages, readable on a phone and easy to navigate by keyboard.',
    body:
      'We build the details behind a good visit, from images sized for the screen to a quote form that tells someone exactly what to fix and keeps the answers they’ve typed.',
    includes: ['React and TypeScript builds', 'Accessible, semantic markup', 'Search-friendly page structure', 'Forms and integrations'],
    seeAlso: { label: 'Harlan Steel', to: '/work/harlan-steel' },
  },
  {
    id: 'redesign',
    title: 'Website redesigns',
    short: 'For a site that no longer reflects the business you’ve become.',
    body:
      'We start with what you already have: what works, what customers struggle with, and what’s worth keeping. Then we rebuild the parts that hold you back, without losing what people already know you for.',
    includes: ['Review of your current site', 'Content and structure clean-up', 'New design and build', 'Careful launch and redirects'],
  },
  {
    id: 'responsive',
    title: 'Responsive experiences',
    short: 'A site that works as well on a phone in a driveway as on a desk.',
    body:
      'Most people meet a local business on their phone. We design for small screens first, with tap targets, call buttons and forms that work for thumbs, then let the layout open up on larger screens.',
    includes: ['Phone-first layouts', 'Touch-friendly forms and navigation', 'Testing across screen sizes', 'Responsive images'],
  },
  {
    id: 'performance',
    title: 'Performance & usability',
    short: 'Lighter pages and fewer steps between finding a service and making contact.',
    body:
      'Slow pages and confusing forms quietly lose customers. We find what is slowing your site down or getting in people’s way, then fix it, with accessibility checks along the way.',
    includes: ['Speed and loading review', 'Image and code optimisation', 'Accessibility review and fixes', 'Form and navigation clean-up'],
  },
  {
    id: 'interactive',
    title: 'Interactive digital experiences',
    short: 'When the brief calls for something people remember: 3D, motion and interaction.',
    body:
      'For brands that want to stand apart, we design and build interactive work: WebGL and 3D, considered motion, and experiences that react to the visitor. Always with fallbacks, so nobody is left out.',
    includes: ['WebGL and 3D on the web', 'Motion and interaction design', 'Reduced-motion and low-power fallbacks', 'Prototypes and experiments'],
    seeAlso: { label: 'PIVOT', to: '/work/pivot' },
  },
]

export const trades = ['HVAC', 'Plumbing', 'Roofing', 'Electrical', 'Landscaping', 'Remodeling', 'Pest control', 'Garage doors']

export const process = [
  {
    title: 'Listen',
    body: 'We learn how your business works, who your customers are and what isn’t working today. A conversation, not a questionnaire.',
  },
  {
    title: 'Shape',
    body: 'We plan the pages and the content, then set the visual direction. You see real designs early and often.',
  },
  {
    title: 'Build',
    body: 'We build the site by hand, test it on real phones and browsers, and check it for speed and accessibility.',
  },
  {
    title: 'Launch',
    body: 'We put it live carefully, make sure search engines can find it, and walk you through everything you need to know.',
  },
]
