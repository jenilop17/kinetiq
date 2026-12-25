# KINETIQ — Creative Growth Studio website

A cinematic, multi-page marketing-agency website built to turn attention into booked calls. Dark editorial design, a real-time WebGL centerpiece, pinned scrollytelling, an animated product slideshow inside every case study, a full insights journal and a two-step lead-capture flow on every page.

> **Live site:** https://jenilop17.github.io/kinetiq/
>
> **Note:** KINETIQ, its clients (AURELIA, RITUAL, TILT, HALO), metrics, testimonials, pricing, team, articles, email address and social links are placeholders invented for this template. Replace them with your real brand and results before going live.

---

## Pages

| Route | What it does |
| --- | --- |
| `/` | Conversion landing page — 3D hero, pinned "Growth Engine" scrollytelling, selected work, stats, services, testimonials, pricing, FAQ and CTA |
| `/work` | Case-study index with category filters and animated campaign posters |
| `/work/:id` | Case study (`aurelia`, `ritual`, `tilt`, `halo`) with a 4-slide **product film** (autoplay, prev/next, thumbnails, keyboard + swipe, pause/play), metrics, approach, quote and next-case link |
| `/services` | Service engine, five capability rows with deliverables + timelines, anchored links (`#service-01` … `#service-05`) |
| `/about` | Story, milestones, values, team cards, four-step engagement process |
| `/pricing` | Three engagement tiers, process, promise and FAQ |
| `/insights` | Journal index with category filters and a featured article |
| `/insights/:slug` | Full article with rich content blocks, table of contents, share links, author, related posts |
| `/contact` | Contact page with an inline two-step brief form, next steps, email/booking cards |
| `/privacy`, `/terms` | Legal pages with sticky table of contents (template copy — have a lawyer review) |
| `*` | Styled 404 page with helpful links (served from `404.html` on GitHub Pages) |

## What's inside

- **Real-time 3D centerpiece** — a liquid-chrome blob with orbital rings, shards, swirling particles and a halo, rendered with `three.js` via `@react-three/fiber` and custom GLSL only. It reacts to pointer movement and re-stages itself behind the home page's pinned scrollytelling (ATTENTION → DESIRE → CONVERSION) and behind every inner-page hero.
- **Product film on every case study** — each project opens with four bespoke animated SVG slides (`src/components/ProductSlides.tsx`) presented in an accessible carousel (`ProductShowcase.tsx`): auto-advance, hover/focus pause, Play/Pause, arrows, counter, captions, progress bar, thumbnails, arrow/Home/End keys and touch swipe.
- **Bespoke SVG artwork everywhere** — campaign posters (`WorkArt.tsx`), editorial covers (`EditorialArt.tsx`) and product scenes are all inline SVG: no raster images, no external asset requests. Swap them for real photography/video when ready.
- **Two-step lead flow** — goal/revenue/budget qualifiers then contact details, inline validation, summary screen, copy-to-clipboard brief, `localStorage` backup, optional POST to your form backend, optional Cal.com/Calendly booking link and a `mailto:` fallback. Opens as a modal from any CTA, and runs inline on `/contact`.
- **Attribution** — first-touch UTM/referrer data is captured and included with every lead.
- **SEO built in** — per-route titles, descriptions, canonicals, Open Graph/Twitter tags and JSON-LD (Organization, WebSite, Article/BlogPosting). A post-build script writes static HTML for every route plus `404.html`, `sitemap.xml` and `robots.txt`, so deep links return real HTML with the right metadata.
- **Smooth scrolling** with Lenis, disabled automatically for `prefers-reduced-motion`.
- **Accessible foundations** — skip link, keyboard-operable menus/modals with focus trap, semantic landmarks, visible focus rings, ARIA labels, reduced-motion support.
- **Self-hosted assets** — fonts are bundled through Fontsource; there are no runtime requests to third-party CDNs.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript |
| Routing | React Router 7 (`BrowserRouter`, basename = `VITE_BASE`) |
| Build | Vite 8 |
| 3D | three.js + @react-three/fiber (custom GLSL shaders) |
| Scroll | Lenis + IntersectionObserver reveals |
| Styling | Hand-written CSS (custom properties, no UI framework) |
| Fonts | Anton, Instrument Serif, Space Grotesk, JetBrains Mono (Fontsource) |
| SEO | Route metadata in `src/data/seo.json` + `scripts/prerender-meta.mjs` |

## Getting started

Requires Node 20.19+ (Node 22 recommended).

```bash
npm install
npm run dev       # http://localhost:5173 (dev always runs from /)
npm run build     # type-check + production build + static route HTML/sitemap → dist/
npm run preview   # preview the production build
```

## Make it yours

### 1. Brand, contact + integrations — `src/config.ts`

```ts
export const site = {
  name: 'KINETIQ',
  legalName: 'KINETIQ Studio Ltd',
  email: 'hello@kinetiq.studio',
  locations: 'London · New York · Everywhere',
  availability: 'Now onboarding new partners',
  url: 'https://jenilop17.github.io/kinetiq', // or VITE_SITE_URL
  bookingUrl: '',            // Cal.com / Calendly / SavvyCal link, or VITE_BOOKING_URL
  leadEndpoint: '',          // optional form backend, or VITE_LEAD_ENDPOINT
  web3formsKey: '',          // optional Web3Forms key, or VITE_WEB3FORMS_KEY
  socials: [ /* replace with your real profiles */ ],
};
```

- **`bookingUrl`** — when set, the lead form success screen and "Book" CTAs offer your real scheduling link.
- **`email`** — used in the footer, contact page, FAQ, legal pages and `mailto:` fallbacks.
- **`socials`** — footer links. Currently point to the platform homepages; replace with your profiles.
- **`url`** — the public origin + base path, with no trailing slash. Used for canonical links, Open Graph, sitemap and structured data. Set `VITE_SITE_URL` when you move domains.

Env vars live in `.env.example`; copy it to `.env.local` for local overrides.

```bash
VITE_BASE=/kinetiq/                         # production base path; use / for root domains, Vercel, Netlify
VITE_SITE_URL=https://jenilop17.github.io/kinetiq
VITE_BOOKING_URL=
VITE_LEAD_ENDPOINT=
VITE_WEB3FORMS_KEY=
VITE_PLAUSIBLE_DOMAIN=
```

### 2. Copy + data

| File | Contents |
| --- | --- |
| `src/data/content.ts` | Navigation, work index + case studies (metrics, approach, facts, quote), stats, services, testimonials, pricing tiers, FAQs, lead-form options |
| `src/data/company.ts` | About story, milestones, values, team, engagement steps, contact steps |
| `src/data/insights.ts` | Journal posts (typed content blocks: paragraph, heading, list, quote, stats) |
| `src/data/legal.ts` | Privacy + Terms sections |
| `src/data/seo.json` | Title, description, type, sitemap priority/frequency and optional `article` metadata for every route |

> **Important:** replace all placeholder names, logos, metrics, quotes, prices, team members and articles with your own. If you keep example metrics in a template, label them as illustrative.

### 3. Colours, type and spacing — `src/styles/`

Design tokens sit at the top of `base.css` (`:root`):

```css
--bg: #050505;      /* near-black canvas */
--ink: #F4F1EA;     /* warm ivory text */
--ivory: #EFECE4;   /* light section background */
--lime: #D7FF3F;    /* acid accent */
--violet: #7C4DFF;
```

- `base.css` — tokens, reset, typography, buttons, nav, footer, preloader
- `sections.css` — home page sections, work cards, states and utility sections
- `modal.css` — lead modal + form, case-study blocks (reused on case pages)
- `pages.css` — inner pages: page heroes, work index, services, about, pricing, insights, articles, contact, legal, 404, showcase and product-scene animations
- `responsive.css` — global breakpoints, loaded last

### 4. The 3D scene — `src/components/SceneCanvas.tsx` + `src/three/shaders.ts`

- Scene staging per section (position/scale for desktop and mobile) is in the `TARGETS` object.
- Colours and animation speed for the three story stages live alongside it.
- GLSL for the chrome blob, halo and particles is in `src/three/shaders.ts`.
- The fixed canvas sits behind home sections and inner-page heroes. It pauses rendering (`frameloop="never"`) when no section needs it and falls back to CSS gradients when WebGL is unavailable or reduced motion is requested.

### 5. Artwork + product films

- **`src/components/WorkArt.tsx`** — four inline SVG campaign posters (`AureliaArt`, `RitualArt`, `TiltArt`, `HaloArt`) used on work cards.
- **`src/components/ProductSlides.tsx`** — four animated SVG slides per case study (`productSlides[variant]`) with a `label` + `caption` each, rendered by `ProductShowcase.tsx`. To use real imagery, return an `<img>`/`<video>` from a slide's `render()` or replace the slide with your own component.
- **`src/components/EditorialArt.tsx`** — SVG covers for each article variant (`testing`, `attention`, `landing`, `brand`, `creators`).

## Connecting the lead form

Out of the box, forms work without a backend (demo mode):

1. Validates both steps client-side.
2. Stores the last 25 leads in the visitor's browser (`localStorage`, key `kinetiq_leads_v1`).
3. Shows a success screen with a copy-to-clipboard brief and a `mailto:` link.

To actually receive leads, pick one:

### Option A — Web3Forms (no backend)

Get a free access key at https://web3forms.com and set `VITE_WEB3FORMS_KEY`. Submissions are POSTed to `https://api.web3forms.com/submit` and emailed to the address tied to the key.

### Option B — Formspree / Getform / Basin / your own API

Set `VITE_LEAD_ENDPOINT` (or `site.leadEndpoint`) to an endpoint accepting a JSON `POST`. The form sends name, email, company, website, goal, revenue, budget, message, source/context, attribution and page URL. If delivery is configured but fails, the success screen shows a warning and a one-click email fallback, so no lead is silently lost.

Delivery order: Web3Forms (if key set) → custom endpoint (if set) → demo mode.

### Option C — Scheduling link

Set `VITE_BOOKING_URL` to a Cal.com, Calendly or SavvyCal URL. Booking CTAs then open that link, and the success screen offers "Pick a time" as the primary action.

## Routing, base paths + SEO

- Routes are defined in `src/App.tsx`. `BrowserRouter` uses `basename` derived from `VITE_BASE` (`/kinetiq/` → `/kinetiq`; `/` → root).
- Production default base is **`/kinetiq/`** (GitHub Pages project site). Set `VITE_BASE=/` for a root domain, Vercel or Netlify.
- **Never use a relative base (`./`)** — nested routes and the static per-route HTML copies rely on absolute asset URLs.
- `src/lib/seo.ts` keeps title, description, canonical, Open Graph/Twitter, article metadata and the `#route-jsonld` JSON-LD block in sync during client-side navigation.
- `scripts/prerender-meta.mjs` runs after `vite build`. It reads `dist/index.html` + `src/data/seo.json` and writes:
  - `dist/<route>/index.html` for every route (static HTML with route-specific `<head>` + JSON-LD, so deep links work on any static host),
  - `dist/404.html` (noindex) for unknown paths on GitHub Pages,
  - `dist/sitemap.xml` (skips `noindex` routes) and `dist/robots.txt`.

### Adding a new page

1. Create the page component in `src/pages/`.
2. Add a `<Route>` in `src/App.tsx` and a link where relevant.
3. Add an entry to `src/data/seo.json` with `path`, `title`, `description`, `type` (plus `article: { published, section, author }` for articles). The prerender script and client-side SEO sync both pick it up automatically.

## Deploying

The production build is fully static (`dist/`) and includes the per-route HTML files, `404.html`, `sitemap.xml` and `robots.txt`.

### GitHub Pages (already configured)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. Defaults match this repo: base `/kinetiq/`, site URL `https://<user>.github.io/kinetiq`.

If you fork or rename the repo, enable **Settings → Pages → Source: GitHub Actions** once, and set repository variables `VITE_BASE` / `VITE_SITE_URL` if your path or domain differs.

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset **Vite**; build command `npm run build`; output directory `dist`.
3. Environment variables: `VITE_BASE=/`, `VITE_SITE_URL=https://your-domain.com` (plus lead/booking vars).
4. Deploy. The generated per-route `index.html` files are served directly for clean URLs on Vercel's static hosting (no rewrite rules needed for known routes).

### Netlify

1. Add a new site from Git.
2. Build command `npm run build`; publish directory `dist`.
3. Environment variables: `VITE_BASE=/`, `VITE_SITE_URL=https://your-domain.com`.
4. Optional: add a `_redirects` file (`/* /index.html 200`) only if you add dynamic routes outside `seo.json`; known routes already have static HTML and `404.html` is picked up automatically for unknown paths.

### Custom domain

Point the domain at your host (for GitHub Pages: Settings → Pages → Custom domain + DNS records). Set `VITE_BASE=/` and `VITE_SITE_URL=https://your-domain.com`, redeploy, and update the canonical/OG URLs (handled automatically from `VITE_SITE_URL`). The share image lives at `public/og.jpg` (1200×630) — replace it with your own hero shot.

## Project structure

```
├─ .github/workflows/deploy.yml   # GitHub Pages CI
├─ index.html                     # SEO markers, favicon, noscript fallback
├─ public/og.jpg                  # 1200×630 social share image
├─ scripts/prerender-meta.mjs     # per-route HTML, 404, sitemap, robots, JSON-LD
├─ src/
│  ├─ config.ts                   # brand, URL, booking, lead endpoints, socials
│  ├─ data/                       # content, company, insights, legal, seo.json
│  ├─ App.tsx                     # routes, scene activity, preloader gating
│  ├─ main.tsx                    # fonts, CSS, BrowserRouter, LeadProvider
│  ├─ lead/LeadProvider.tsx       # global modal lead flow
│  ├─ lib/                        # seo, scroll helpers, attribution
│  ├─ pages/                      # Home, Work, CaseStudy, Services, About, Pricing,
│  │                              # Insights, Article, Contact, Legal, NotFound
│  ├─ components/
│  │  ├─ SceneCanvas.tsx          # fixed WebGL scene + scroll staging
│  │  ├─ Hero.tsx, LogoMarquee.tsx, EngineSection.tsx, StatsBand.tsx
│  │  ├─ WorkSection.tsx, WorkCard.tsx, WorkArt.tsx
│  │  ├─ ProductShowcase.tsx, ProductSlides.tsx   # case-study product film
│  │  ├─ ServicesSection.tsx, Testimonials.tsx, PricingSection.tsx
│  │  ├─ FaqSection.tsx, CtaSection.tsx, CtaBand.tsx, EditorialArt.tsx, PostCard.tsx
│  │  ├─ LeadForm.tsx, LeadModal.tsx, ScrollManager.tsx
│  │  ├─ Navbar.tsx, Footer.tsx, Preloader.tsx
│  │  └─ ui/                      # Icons, Reveal, Modal, PageHero, Breadcrumbs
│  ├─ hooks/                      # useLenis, useCountUp, useScrollLock
│  ├─ three/shaders.ts            # GLSL
│  └─ styles/                     # base.css, sections.css, modal.css, pages.css, responsive.css
└─ vite.config.ts
```

## Performance & accessibility notes

- WebGL rendering pauses when no visible section uses the canvas; the scene is skipped entirely for `prefers-reduced-motion` or when WebGL is unavailable.
- Product film and editorial art are inline SVG + CSS animations (no network requests). The film auto-pauses on hover, focus and reduced motion, and Play/Pause always wins.
- Modals trap focus, close on `Esc`/backdrop and restore focus to the trigger. Initial route load places focus at the top of `<main>` on navigation.
- Reveal on scroll, slideshow, marquee, counters and 3D all respect `prefers-reduced-motion`.
- Fonts and icons are self-hosted. The main JS bundle is ~1.5 MB minified (~416 kB gzipped), mostly three.js; every page except home is still interactive before the canvas idles.
- Forms have labels, error messaging wired with `aria-describedby`, honeypot anti-spam, and keyboard-operable choice cards.

## Pre-launch checklist

- [ ] Replace brand name, legal name, email, location, availability in `src/config.ts` (and the email in `index.html`'s `<noscript>`).
- [ ] Replace placeholder clients, case studies, metrics, testimonials, pricing and FAQs in `src/data/content.ts`.
- [ ] Replace team, story, milestones and values in `src/data/company.ts`.
- [ ] Replace or remove example journal posts in `src/data/insights.ts`; update `seo.json` entries for articles.
- [ ] Have a qualified lawyer review `src/data/legal.ts` (privacy + terms) against applicable law.
- [ ] Replace `public/og.jpg`, social links and the favicon (currently inline SVG in `index.html`).
- [ ] Connect lead delivery (`VITE_WEB3FORMS_KEY` or `VITE_LEAD_ENDPOINT`) and `VITE_BOOKING_URL`, then submit a real test enquiry.
- [ ] Set `VITE_SITE_URL` (and `VITE_BASE` / `=/` for root domains) and redeploy.
- [ ] Verify the site with a rich-results / share-preview tool after pointing at your domain.

## Roadmap ideas

- Replace SVG posters/slides with real campaign photography or video loops.
- Code-split the 3D scene for faster first paint on inner pages.
- Add a CMS (Sanity, Contentful, Decap) for the journal and case studies.
- Add a booking embed (Cal.com) directly on `/contact`.
