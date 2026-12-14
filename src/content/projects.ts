/**
 * Case studies. All three are self-initiated concept projects: the businesses
 * are fictional, nothing here is a paid engagement, and no results, metrics or
 * testimonials are claimed. Every image is a real screenshot of the built site,
 * captured with `npm run screenshots` (scripts/capture-portfolio.mjs).
 */

export interface Shot {
  /** Base path without extension or width, e.g. /work/pivot/home-hero */
  src: string
  alt: string
  /** Intrinsic aspect, width / height. */
  width: number
  height: number
  /** Phone screenshots are shown in a narrower frame. */
  device?: 'desktop' | 'mobile'
  caption?: string
}

export interface Decision {
  title: string
  body: string
}

export interface Project {
  slug: string
  name: string
  /** One line for cards. */
  summary: string
  metaDescription: string
  sector: string
  year: string
  disciplines: string[]
  stack: string[]
  /** Colours taken from the project's own design tokens. */
  palette: { name: string; hex: string }[]
  typefaces: { role: string; family: string }[]
  /** Project's own signature colour, used sparingly on its card. */
  tone: string
  cover: Shot
  concept: string[]
  direction: string[]
  decisions: Decision[]
  result: string[]
  gallery: Shot[]
}

export const projects: Project[] = [
  {
    slug: 'good-neighbor-plumbing',
    name: 'Good Neighbor Plumbing Co.',
    summary: 'An illustrated neighbourhood, six plumbing services and a direct route from a leaking pipe to a service request.',
    metaDescription:
      'Case study: Good Neighbor Plumbing Co., a concept brand and website for a residential plumber, with original illustration, plain-language service pages and an accessible service request form.',
    sector: 'Residential plumbing',
    year: '2026',
    disciplines: ['Brand concept', 'Illustration', 'Web design', 'Frontend development'],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'React Router 7'],
    palette: [
      { name: 'Cream', hex: '#F5EBD8' },
      { name: 'Brick', hex: '#B74132' },
      { name: 'Navy', hex: '#203C50' },
      { name: 'Mustard', hex: '#E6B75B' },
      { name: 'Forest', hex: '#385D4A' },
    ],
    typefaces: [
      { role: 'Display', family: 'Fraunces' },
      { role: 'Text', family: 'DM Sans' },
      { role: 'Labels', family: 'Barlow Condensed' },
    ],
    tone: '#B74132',
    cover: {
      src: '/work/good-neighbor/home-hero',
      alt: 'Good Neighbor Plumbing home page: an illustrated dusk street of houses behind the headline “Good work. Good people. Right at home.”',
      width: 1440,
      height: 900,
    },
    concept: ['A homeowner with a wet kitchen needs to recognise the problem, check the service area and ask for help. Good Neighbor pairs the warmth of a hand-painted shop sign with a six-part service index that fits two across on a phone.'],
    direction: [
      'A warm heritage palette of cream, brick, navy and mustard, set in Fraunces, a soft old-style serif with real personality, against the clean working text of DM Sans. Condensed Barlow labels recall shop signage.',
      'Instead of stock photography, every service has an original illustrated scene: a dusk street, a water heater, a porch, a van parked at the kerb. The illustrations carry the neighbourhood story and make the brand unmistakable.',
    ],
    decisions: [
      {
        title: 'Illustration as the photography plan',
        body: 'Ten original vector scenes cover every service page and the hero. They load as inline SVG, stay crisp at any size and keep the brand consistent until real photography exists. The media component already accepts a photo per service when it does.',
      },
      {
        title: 'A hero that respects the visitor',
        body: 'The hero is built to hold a looping video, but it mounts after first paint, only fades in once it is actually playing, and is skipped entirely for reduced motion or Save-Data. Until footage is supplied it shows the illustrated street and never requests a missing file.',
      },
      {
        title: 'Plain language, organised by worry',
        body: 'Six service pages each explain the approach, the warning signs and what a homeowner can safely do themselves. The FAQ is searchable and grouped by topic, so people can find their actual question.',
      },
      {
        title: 'A request form that tells the truth',
        body: 'The service request form validates accessibly and preselects a service from the page you came from. Without a configured endpoint it runs in a clearly labelled demo mode: nothing is sent, and the site says so.',
      },
    ],
    result: ['The service request starts with the job already selected. The homeowner can spend their time describing what happened. The demonstration form sends nothing.'],
    gallery: [
      { src: '/work/good-neighbor/home-intro', alt: 'Philosophy section: “A little more care goes a long way” set in a large serif on cream paper.', width: 1440, height: 900, caption: 'Editorial introduction on the home page.' },
      { src: '/work/good-neighbor/services', alt: 'Services overview page headed “Residential plumbing, done with care,” with an index of the six services.', width: 1440, height: 900, caption: 'The services overview. Each service has its own illustrated page.' },
      { src: '/work/good-neighbor/mobile-home', alt: 'Good Neighbor home page on a phone, with the headline and Request Service button.', width: 390, height: 844, device: 'mobile', caption: 'Home on a phone.' },
      { src: '/work/good-neighbor/request', alt: 'Request service form with fields for name, contact details, service and description.', width: 1440, height: 900, caption: 'The service request form, in its labelled demo mode.' },
      { src: '/work/good-neighbor/mobile-request', alt: 'Service request form on a phone.', width: 390, height: 844, device: 'mobile', caption: 'The request form on a phone.' },
      { src: '/work/good-neighbor/areas', alt: 'Illustrated map of a fictional demonstration region with a list of neighbourhoods.', width: 1440, height: 900, caption: 'Service areas, drawn as a map of a demonstration region.' },
    ],
  },
  {
    slug: 'harlan-steel',
    name: 'Harlan Steel',
    summary: 'A rugged, specification-driven identity for an architectural steel fabricator, with drawings and 3D models beside the work.',
    metaDescription:
      'Case study: Harlan Steel, a concept website for an architectural metal fabricator, with switchable site imagery, shop elevations and interactive 3D assemblies.',
    sector: 'Industrial fabrication',
    year: '2026',
    disciplines: ['Visual identity', 'Web design', 'Frontend development', 'Interactive 3D'],
    stack: ['React 19', 'TypeScript', 'Vite', 'Three.js', 'React Router 7'],
    palette: [
      { name: 'Mill scale', hex: '#141514' },
      { name: 'Plate', hex: '#232522' },
      { name: 'Chalk', hex: '#EBE9E1' },
      { name: 'Brass', hex: '#C5A572' },
      { name: 'Corten', hex: '#7C4529' },
    ],
    typefaces: [
      { role: 'Display', family: 'Barlow Semi Condensed' },
      { role: 'Text', family: 'Inter' },
      { role: 'Data', family: 'JetBrains Mono' },
    ],
    tone: '#C5A572',
    cover: {
      src: '/work/harlan/home-hero',
      alt: 'Harlan Steel home page: dark interface with the headline “Custom metalwork, built to architectural tolerance” beside a project image and view-mode controls.',
      width: 1440,
      height: 900,
    },
    concept: ['An architect looking at a staircase needs more than a photograph. Harlan puts the alloy, finish and construction details within reach of the image, with the same project filters on desktop and mobile.'],
    direction: [
      'A dark mill-scale palette with chalk-white type and a single brass accent. Barlow Semi Condensed gives headlines the weight of stamped steel; JetBrains Mono sets specifications, tolerances and drawing labels.',
      'Layouts are editorial and asymmetric, like a monograph of built work, with specification tables and drawing frames treated as part of the visual language rather than an afterthought.',
    ],
    decisions: [
      {
        title: 'Three ways to see one project',
        body: 'The hero showcase switches between site imagery, an SVG shop elevation and a live 3D assembly. The same project is read as a picture, as a drawing and as an object, which is how fabricators actually think about it.',
      },
      {
        title: '3D that waits its turn',
        body: 'The Three.js viewer and the drawings are lazy-loaded only when someone asks for them, so the first view stays light. Each assembly can be orbited and re-rendered in different alloys.',
      },
      {
        title: 'An interactive specifier',
        body: 'A plate, alloy and assembly specifier lets a visitor try materials and finishes, then carries those choices into the estimate request so the conversation starts with real detail.',
      },
      {
        title: 'Details beside the work',
        body: 'Each project opens into a detail view with the challenge, the fabrication solution and the key specifications. The projects page filters by type with accessible toggle buttons.',
      },
    ],
    result: ['A visitor can take a finish from the specifier into a sample or estimate request. The form demonstrates the handoff without sending a quote request.'],
    gallery: [
      { src: '/work/harlan/home-work', alt: 'Selected work section with a large editorial project spread and a specification list.', width: 1440, height: 900, caption: 'Selected work, laid out like a monograph spread.' },
      { src: '/work/harlan/home-specifier', alt: 'Plate, alloy and assembly specifier with options for assembly type, alloy and gauge beside a perforated weathering-steel panel preview.', width: 1440, height: 900, caption: 'The interactive alloy specifier.' },
      { src: '/work/harlan/mobile-home', alt: 'Harlan Steel home page on a phone.', width: 390, height: 844, device: 'mobile', caption: 'Home on a phone.' },
      { src: '/work/harlan/projects', alt: 'Projects page with filter buttons for staircases, screens, railings and canopies.', width: 1440, height: 900, caption: 'Projects, filtered by type.' },
      { src: '/work/harlan/mobile-projects', alt: 'Projects page on a phone.', width: 390, height: 844, device: 'mobile', caption: 'Projects on a phone.' },
      { src: '/work/harlan/contact', alt: 'Estimate request form on a dark background.', width: 1440, height: 900, caption: 'Estimate and sample request.' },
    ],
  },
  {
    slug: 'pivot',
    name: 'PIVOT',
    summary: 'An experimental studio site built as a spatial experience: a chrome wordmark, a 3D helix and a gallery you travel through.',
    metaDescription:
      'Case study: PIVOT, a concept website for an experimental motion and 3D studio, built with React Three Fiber, custom shaders and a depth-scrolling gallery with accessible fallbacks.',
    sector: 'Creative studio',
    year: '2026',
    disciplines: ['Art direction', 'Web design', 'WebGL & 3D', 'Motion'],
    stack: ['React 19', 'TypeScript', 'Vite', 'Three.js', 'React Three Fiber', 'GSAP', 'Tailwind CSS v4'],
    palette: [
      { name: 'Indigo Ink', hex: '#27187E' },
      { name: 'Cornflower', hex: '#758BFD' },
      { name: 'Periwinkle', hex: '#AEB8FE' },
      { name: 'Platinum', hex: '#F1F2F6' },
      { name: 'Princeton Orange', hex: '#FF8600' },
    ],
    typefaces: [
      { role: 'Display', family: 'Cormorant Garamond' },
      { role: 'Text', family: 'Inter' },
    ],
    tone: '#758BFD',
    cover: {
      src: '/work/pivot/home-hero',
      alt: 'PIVOT home page: a large rendered chrome serif wordmark on a deep indigo background.',
      width: 1440,
      height: 900,
    },
    concept: ['For a motion studio, the first page is part of the portfolio. A prospective client moves from a chrome wordmark to a helix of disciplines, then through a gallery where each study takes over the room.'],
    direction: [
      'A saturated Indigo Ink world with one hot accent, Princeton Orange, used only for focus and selection. Practice opens into a bright Platinum room with a circular wipe; work sits in a deep night space where each project brings its own colours.',
      'A fine Cormorant Garamond display face keeps the 3D from feeling like a tech demo: it reads as a studio with taste, not a showcase of effects.',
    ],
    decisions: [
      {
        title: 'A wordmark you can touch',
        body: 'The hero is a 3D chrome wordmark lit by a custom studio environment. Moving the cursor reveals a different material underneath through a shader, a small discovery that rewards curiosity without blocking anything.',
      },
      {
        title: 'Practice as an object',
        body: 'The studio’s four disciplines live on a helix built from procedural geometry. Each strand is a selectable region with hover, tap and keyboard support, mirrored by an accessible list beside it.',
      },
      {
        title: 'A gallery you travel through',
        body: 'Scrolling moves the camera forward through clusters of framed work, slowing to a near-stop at each project. Every project carries its own palette, so the space changes colour as you arrive.',
      },
      {
        title: 'Fallbacks as first-class designs',
        body: 'Smaller screens and reduced-motion preferences get a composed collage instead of the spatial gallery. If WebGL is unavailable or the context is lost, an error boundary swaps in a static wordmark. The navigation stays available outside the canvas.',
      },
    ],
    result: ['A visitor can explore the gallery in depth or browse the compact layout on a phone. Both lead to the same project studies and their interactive sketches.'],
    gallery: [
      { src: '/work/pivot/home-practice', alt: 'Practice section: a glossy indigo 3D helix with four labelled strands beside the heading “Four habits.”', width: 1440, height: 900, caption: 'The practice helix. Each strand is a discipline.' },
      { src: '/work/pivot/home-work', alt: 'Work gallery: framed renders of glass prisms floating in a dark space, with the project title Refraction Field.', width: 1440, height: 900, caption: 'Travelling through the work gallery.' },
      { src: '/work/pivot/mobile-home', alt: 'PIVOT home page on a phone.', width: 390, height: 844, device: 'mobile', caption: 'Home on a phone.' },
      { src: '/work/pivot/project', alt: 'The Refraction Field project page: the title set in a fine serif beside a render of glass prisms on a deep green background.', width: 1440, height: 900, caption: 'A project page. Each study brings its own palette.' },
      { src: '/work/pivot/mobile-work', alt: 'The PIVOT work gallery on a phone, showing the Refraction Field project.', width: 390, height: 844, device: 'mobile', caption: 'The work gallery, recomposed for a phone.' },
      { src: '/work/pivot/about', alt: 'PIVOT about page: “A studio for things that only exist on screens” set in a fine serif on indigo.', width: 1440, height: 900, caption: 'The about page.' },
    ],
  },
]

export function projectBySlug(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}
