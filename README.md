# KINETIQ — Creative Growth Studio website

A cinematic, scroll-driven marketing-agency website built to turn attention into booked calls. Dark editorial design, a real-time WebGL centerpiece, pinned scrollytelling, bespoke campaign artwork and a two-step lead-capture flow.

> **Live demo:** https://jenilop17.github.io/kinetiq/
>
> **Note:** KINETIQ, its clients (AURELIA, RITUAL, TILT, HALO), metrics, testimonials, pricing, email address and social links are placeholders invented for this template. Replace them with your real brand and results before going live.

---

## What's inside

- **Real-time 3D hero** — a liquid-chrome blob with orbital rings, shards, swirling particles and a halo, rendered with `three.js` via `@react-three/fiber`. Custom GLSL only (no drei/postprocessing). The scene reacts to pointer movement and re-stages itself as you scroll.
- **Pinned scrollytelling ("The Growth Engine")** — a 420vh sticky section that walks through ATTENTION → DESIRE → CONVERSION while the 3D scene shifts colour and position behind it.
- **Bespoke SVG campaign posters** — four animated, self-contained artworks (no raster images, no external requests). Swap them for real client work when ready.
- **Work, stats, services, testimonials, pricing, FAQ and CTA** — all driven by data in `src/data/content.ts`.
- **Two-step lead modal** — qualifying questions + contact details, inline validation, summary screen, copy-to-clipboard, `localStorage` backup, optional POST to your form backend, optional Cal.com/Calendly hand-off and a `mailto:` fallback.
- **Case-study modal** — full story, metrics, approach, quote and a "build me one of these" handoff into the lead form.
- **Smooth scrolling** with Lenis, disabled automatically for `prefers-reduced-motion`.
- **Accessible foundations** — skip link, keyboard-operable menus/modals with focus trap, semantic landmarks, visible focus rings, ARIA labels, reduced-motion support.
- **Self-hosted assets** — fonts are bundled through Fontsource; there are no runtime requests to third-party CDNs.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| 3D | three.js + @react-three/fiber (custom GLSL shaders) |
| Scroll | Lenis + IntersectionObserver reveals |
| Styling | Hand-written CSS (custom properties, no UI framework) |
| Fonts | Anton, Instrument Serif, Space Grotesk, JetBrains Mono (Fontsource) |

## Getting started

Requires Node 20.19+ (Node 22 recommended).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # preview the production build
```

## Make it yours

Everything you are likely to edit lives in two files:

### 1. Brand + contact — `src/config.ts`

```ts
export const site = {
  name: 'KINETIQ',
  legalName: 'KINETIQ Studio',
  email: 'hello@kinetiq.studio',
  locations: 'London · New York · Everywhere',
  availability: 'Now onboarding new partners',
  bookingUrl: '',            // Cal.com / Calendly / SavvyCal link
  leadEndpoint: '',          // optional form backend, or set VITE_LEAD_ENDPOINT
  socials: [ /* ... */ ],
};
```

- **`bookingUrl`** — when set, the lead form's success screen and the "Book" CTAs offer your real scheduling link. Leave empty to use the built-in `mailto:` brief flow.
- **`email`** — used in the footer, FAQ card, CTA and `mailto:` fallbacks.
- **`socials`** — footer links. Currently point to the platform homepages; replace with your profiles.

Also update the `<title>`, meta description, JSON-LD and `og:image` URLs in `index.html`. The share image lives at `public/og.jpg` (1200×630) — replace it with your own hero shot and update the two absolute URLs if you deploy on a different domain.

### 2. Copy, pricing and data — `src/data/content.ts`

Contains navigation links, client logos, the three engine steps, four case studies, stats, services, testimonials, pricing tiers, FAQs and the lead-form options. Every field is plain data, typed at the bottom of the file.

> **Important:** replace all placeholder names, logos, metrics, quotes and prices with your own. If you keep example metrics in a template, label them as illustrative.

### 3. Colours, type and spacing — `src/styles/base.css`

Design tokens sit at the top of `base.css` (`:root`):

```css
--bg: #050505;      /* near-black canvas */
--ink: #F4F1EA;     /* warm ivory text */
--ivory: #EFECE4;   /* light section background */
--lime: #D7FF3F;    /* acid accent */
--violet: #7C4DFF;
```

Section styles live in `sections.css`, modal styles in `modal.css`, and all breakpoints / reduced-motion rules in `responsive.css`.

### 4. The 3D scene — `src/components/SceneCanvas.tsx` + `src/three/shaders.ts`

- Scene staging per section (position/scale for desktop and mobile) is in the `TARGETS` object.
- Colours and animation speed for the three story stages live alongside it.
- GLSL for the chrome blob, halo and particles is in `src/three/shaders.ts`.
- The canvas is fixed behind the page. It pauses rendering (`frameloop="never"`) when scrolled past the sections that need it and falls back to a CSS gradient when WebGL is unavailable or reduced motion is requested.

### 5. Artwork — `src/components/WorkArt.tsx`

Four inline SVG posters (`AureliaArt`, `RitualArt`, `TiltArt`, `HaloArt`) are used on the work cards and in the case-study modal. To use real campaign imagery instead, replace each component's return value with an `<img>` or `<picture>` and keep the `.work-art-svg` class (or update the matching CSS).

## Connecting the lead form

Out of the box, the form works without a backend:

1. Validates both steps client-side.
2. Stores the last 25 leads in the visitor's browser (`localStorage`, key `kinetiq_leads_v1`).
3. Shows a success screen with a copy-to-clipboard brief and a `mailto:` link.

To actually receive leads, pick one:

### Option A — Formspree / Getform / Basin (fastest)

Create a form and copy its endpoint, then either:

```bash
# .env.local
VITE_LEAD_ENDPOINT=https://formspree.io/f/xxxxxxx
```

or paste it into `site.leadEndpoint` in `src/config.ts`.

The form POSTs JSON with a `Content-Type: application/json` header — Formspree, Getform and most modern form services accept this directly. If your endpoint requires `application/x-www-form-urlencoded`, change the `fetch` body in `src/components/LeadModal.tsx` accordingly.

### Option B — Your own API

Point `VITE_LEAD_ENDPOINT` at an endpoint that accepts JSON and returns 2xx. The app falls back to the local success screen (with a warning + email fallback) if the request fails, so leads are never silently lost from the visitor's perspective.

### Option C — Scheduling link

Set `site.bookingUrl` to a Cal.com, Calendly or SavvyCal URL. The success screen then offers "Pick a time" as the primary action.

## Deploying

The production build is fully static (`dist/`). Vite is configured with a relative `base` in production, so the same build works at a domain root or under a sub-path.

### GitHub Pages (already configured)

This repository includes `.github/workflows/deploy.yml`. Every push to `main` builds the site and deploys it to GitHub Pages.

If you fork or rename the repo, enable **Settings → Pages → Source: GitHub Actions** once. The site will be available at:

```
https://<your-github-username>.github.io/<repo-name>/
```

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
3. Add `VITE_LEAD_ENDPOINT` under Project → Settings → Environment Variables (optional).
4. Deploy. Every push gets a preview URL; `main` goes to production.

### Netlify

1. Add a new site from Git.
2. Build command `npm run build`, publish directory `dist`.
3. Add `VITE_LEAD_ENDPOINT` under Site configuration → Environment variables (optional).

### Custom domain

Point your domain at your host (for GitHub Pages, add it under Settings → Pages → Custom domain and create a `CNAME` record). No code changes are needed.

## Project structure

```
├─ .github/workflows/deploy.yml   # GitHub Pages CI
├─ index.html                     # meta, favicon, JSON-LD
├─ public/og.jpg                  # 1200×630 social share image (og:image / twitter:image)
├─ src/
│  ├─ config.ts                   # brand, email, booking URL, lead endpoint, socials
│  ├─ data/content.ts             # all copy: work, services, pricing, FAQs, form options
│  ├─ App.tsx                     # page composition + modal state
│  ├─ main.tsx                    # fonts, CSS, mounts
│  ├─ components/
│  │  ├─ SceneCanvas.tsx          # fixed WebGL scene + scroll staging
│  │  ├─ Hero.tsx, LogoMarquee.tsx
│  │  ├─ EngineSection.tsx        # pinned scrollytelling
│  │  ├─ WorkSection.tsx, WorkArt.tsx, CaseStudyModal.tsx
│  │  ├─ StatsBand.tsx, ServicesSection.tsx, Testimonials.tsx
│  │  ├─ PricingSection.tsx, FaqSection.tsx, CtaSection.tsx, Footer.tsx
│  │  ├─ Navbar.tsx, Preloader.tsx, LeadModal.tsx
│  │  └─ ui/                      # Icons, Reveal, Modal
│  ├─ hooks/                      # useLenis, useCountUp, useScrollLock
│  ├─ lib/scroll.ts               # reveal IntersectionObserver
│  ├─ three/shaders.ts            # GLSL
│  └─ styles/                     # base.css, sections.css, modal.css, responsive.css
└─ vite.config.ts
```

## Performance & accessibility notes

- WebGL rendering pauses when the canvas is off-screen (hero, engine and CTA are the only sections that use it).
- The 3D canvas is skipped entirely for `prefers-reduced-motion` and when WebGL is unavailable.
- All animations (marquee, artwork, reveals, counters, auto-advancing testimonials) respect reduced motion.
- Modals trap focus, close on `Esc`/backdrop and restore focus to the trigger.
- The production JS bundle is roughly 350 kB gzipped, most of which is three.js; fonts and icons are self-hosted and tiny.

## Roadmap ideas

- Replace SVG posters with real campaign photography/video.
- Wire `bookingUrl` to a live scheduling tool.
- Connect `VITE_LEAD_ENDPOINT` to a CRM or email automation.
- Add per-case-study routes (`/work/aurelia`) if you want individually shareable pages — currently cases open in an accessible modal.
- Add privacy policy / terms pages if you collect leads in a regulated market.

---

Built with React, three.js and a lot of custom CSS. Replace the placeholders, connect your calendar, and start booking calls.
