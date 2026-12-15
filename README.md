# Signal 73

Website for Signal 73, an independent web design and development studio.
React 19, TypeScript, React Router and Vite. Every route is prerendered to static HTML at build time, then hydrated.

```sh
npm install
npm run dev          # local development
npm run typecheck    # tsc
npm test             # unit and component tests (Vitest + Testing Library)
npm run build        # typecheck, client + SSR build, prerender every route into dist/
npm run test:e2e     # end-to-end checks against dist/ (Playwright + axe-core)
npm run preview      # serve dist/
```

## Identity in brief

- **Mark:** "73" in Morse code on two lines (`— — · · ·` over `· · · — —`). Turned 180° it is unchanged: the same message from either end. Built on a 1-unit grid in `src/components/SignalMark.tsx`.
- **Colour:** warm paper and ink carry the site. Signal vermilion (`--signal`) is the only transmitted colour: the mark, primary actions, focus and the carrier pulse. Small text never uses it on paper; `--signal-text` is the AA-safe variant. Tokens are in `src/styles/tokens.css`.
- **Type:** Schibsted Grotesk (the technical voice), Instrument Serif italic (the human voice, used sparingly), IBM Plex Mono (labels). All self-hosted through Fontsource.
- **Carrier:** the homepage line between "You" and "Your customers" starts as noise, settles, and carries 73 in Morse along it (`src/components/Carrier.tsx`). It pauses off-screen, reacts to the pointer, and is a still drawing for reduced motion and without JavaScript.
- **Sign-off:** every page ends with a large "73." and "Best regards."

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/work` | Work index |
| `/work/good-neighbor-plumbing`, `/work/harlan-steel`, `/work/pivot` | Case studies |
| `/services` | Services, trades, process, FAQ |
| `/about` | The name, the mark, how we work |
| `/contact` | Start a project (inquiry form) |
| anything else | "No signal" 404, served as `404.html` with a 404 status where the host supports it |

Content lives in `src/content/` (`projects.ts`, `services.ts`, `site.ts`); per-page titles and descriptions in `src/lib/meta.ts`.

## Configuration

Copy .env.example to .env.local for development. All VITE_ values are public and baked in at build time. Canonical links, social metadata, structured data, robots.txt and sitemap.xml use https://signal73.com unless VITE_SITE_URL overrides it. VITE_STUDIO_LOCATION and VITE_CONTACT_EMAIL (public fallback) are optional.

## SEO

Every route is prerendered with its own title, description, canonical URL, Open Graph and X card tags (`public/og-image.png`, 1200×630), so crawlers get complete metadata without running JavaScript. `src/lib/useDocumentMeta.ts` keeps the same tags in step during client-side navigation. The home page carries Organization and WebSite structured data, limited to facts the site states. The 404 page and draft pages are `noindex`, have no canonical link, and are left out of the sitemap. `robots.txt` disallows `/api/`.

## Legal pages

`/privacy` and `/terms` were published by the owner's decision without attorney review. They make no claim of legal review or of compliance with any particular law. The terms leave out a disclaimer and limitation of liability rather than publish unreviewed clauses, and name California law without a venue clause. The terms cover use of the website only; client projects use a separate agreement.

Each page's date is the `updated` field in `src/lib/meta.ts`. It is shown as "Last updated" and used as the sitemap's lastmod. To revise a page, set `draft: true` while editing: the page then shows a review banner, is served `noindex`, and is left out of the sitemap. Mark open details with `<Confirm>` from `src/components/Legal.tsx`. The tests fail if a page without `draft` still has a `<Confirm>` or has no `updated` date.

## Contact launch checklist

This repo had no confirmed host. The included deployment target is a [Vercel Node function](https://vercel.com/docs/functions/runtimes/node-js) and [Resend](https://resend.com/docs/api-reference/emails/send-email). Vite dev and preview only serve the frontend.

1. Verify signal73.com in Resend, including the DNS records it supplies. Create a sending-only key restricted to that domain. In Vercel set these private function variables (never as VITE_ variables, never logged):

   | Variable | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the sending-only key (mark it Sensitive) |
   | `CONTACT_FROM` | `Signal 73 <inquiries@signal73.com>` |
   | `CONTACT_TO` | `hello@signal73.com` |

   The visitor's address is only ever sent as Reply-To. Each inquiry goes out as a branded HTML email (`api/_lib/email.ts`, all visitor input escaped) with a plain-text alternative.
2. Deploy the repository with the Vite preset, build command `npm run build`, output `dist`, and root `api/contact.ts`. Leave VITE_CONTACT_ENDPOINT empty on the public site. Protect previews. If the provider variables are absent the API fails closed. Before launch add a shared edge limit for POST /api/contact (start at five requests per IP per minute, block with 429). The bounded in-memory limiter is per warm instance and resets on cold starts.
3. Test the deployed function before enabling the public form. In a controlled environment with ORIGIN set to the deployment origin and REPLY set to a real test mailbox, run the following with jq and curl. Include preview authentication if required.

```sh
jq -n --arg email "$REPLY" '{name:"Delivery test",email:$email,organization:"Signal 73",projectType:"New website",timeline:"As soon as possible",message:"Please verify delivery and Reply-To.",website:""}' |
curl -i "$ORIGIN/api/contact" -H 'Content-Type: application/json' -H "Origin: $ORIGIN" --data-binary @-
```

4. Require HTTP 200 with `{"sent":true}`, verify the actual inbox, details and Reply-To, then repeat unchanged and check for a single message. A provider receipt confirms acceptance only. Check provider bounce events and spam folders. Use a different message for each new test. Set VITE_CONTACT_ENDPOINT=/api/contact in a protected preview, rebuild, test the full form and confirm inbox receipt again. Only then enable the endpoint in production and redeploy. Repeat the smoke test on production. To restore the offline warning, clear the endpoint and rebuild.
5. Review provider retention and privacy disclosures before collecting inquiries. The function sends only plain text, rejects oversized bodies (32 KiB), requires a same-origin Origin header, validates the honeypot and fields, and logs no payload. Resend deduplicates identical email payloads for 24 hours using a stable SHA-256 key. A timeout can leave acceptance uncertain. Retry with unchanged fields.

## Interaction sources

The service index and preselection preview uses Good-Neighbors/src/content/services.ts and the service query parameter in RequestService. The Harlan filter uses harlan-steel/src/data/projects.ts and its 400px images. Refresh src/components/demos/excerpts.json when those change. The on-demand PIVOT sketch is adapted from Pivot/src/components/demos/ProjectSketches.tsx and canvasLoop.ts, with ambient drift disabled. These excerpts are separate from the screenshot generator. Confirm all live origins before publishing outbound links. Good Neighbor’s local build uses a placeholder canonical domain, so set its own VITE_SITE_URL before deploying.

## Portfolio screenshots

Every case-study image is a real screenshot of the corresponding project's production build, captured by `npm run screenshots` (`scripts/capture-portfolio.mjs`). It serves the sibling projects' `dist/` folders (`../Pivot/dist`, `../harlan-steel/dist`, `../Good-Neighbors/dist`, or `PIVOT_DIST`, `HARLAN_DIST`, `GOOD_NEIGHBOR_DIST`) and writes WebP at several widths into `public/work/`. Re-run it after rebuilding a project. Which views are captured is listed at the top of the script; the matching alt text and captions are in `src/content/projects.ts`.

All three projects are presented as self-initiated concepts: no clients, results, metrics or testimonials are claimed.

Brand assets (favicons, app icons, `og-image.png`, `site.webmanifest`) come from `node scripts/make-brand-assets.mjs`.

## Deployment

For static-only hosting upload `dist/` and keep the form offline unless a compatible API is deployed separately. Every route has its own `index.html`, so no rewrite rules are needed. Configure the host to serve `404.html` for unknown paths (Netlify, Vercel, Cloudflare Pages and GitHub Pages pick it up automatically; nginx: `error_page 404 /404.html;`). Cache `/assets/*` immutably; they are content-hashed.

## Accessibility & motion

- Skip link, visible focus everywhere, focus moved to the page and the new title announced after client-side navigation.
- Mobile menu traps focus, closes on Escape, route change and resize.
- Form: labels, hints and errors linked with `aria-describedby`, an error summary that takes focus and links to each field, status announcements.
- `prefers-reduced-motion` turns off reveals, view transitions, hero entrance and the carrier animation.
- Content is in the prerendered HTML, so pages are complete without JavaScript (only the form needs it).
- `npm run test:e2e` runs axe-core (WCAG 2.2 AA plus best practices) on every route at desktop, tablet and phone sizes, and fails on contrast, labelling or structure problems, console errors, broken images or links and horizontal overflow.
