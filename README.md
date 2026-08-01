# ClearFlow Plumbing

A Next.js 15 marketing site for ClearFlow Plumbing — emergency plumbing,
heating and drainage across Manchester and Stockport.

---

## ⚡ Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the Resend values
npm run dev                  # http://localhost:3000
```

Then **edit `src/config/business.ts`** — that one file drives the entire site.

---

## 1. Clone and run

```bash
git clone https://github.com/aoun537/clear-flow-plumbing.git
cd clear-flow-plumbing
npm install
cp .env.example .env.local   # then fill in the Resend values
npm run dev                  # http://localhost:3000
```

Useful commands:

```bash
npm run dev     # dev server with hot reload
npm run build   # production build — run before deploying
npm run start   # serve the production build locally
npm run lint    # eslint
```

---

## 2. Where everything lives

| What you want to change | File |
| --- | --- |
| **Name, phone, email, address, hours, service areas, socials, SEO** | `src/config/business.ts` |
| Services, FAQs, reviews, projects, timeline | `src/config/content.ts` |
| **Brand colours** | `src/app/globals.css` (the `--brand` / `--ink` block at the top) |
| Images | `public/images/` |
| Page section order | `src/app/page.tsx` |

**Nothing is hardcoded in the components.** Changing `identity.name` in
`business.ts` updates the navbar, footer, page title, OpenGraph tags and the
Google schema markup at once.

### Changing the colour scheme

Edit the five values at the top of `src/app/globals.css`:

```css
--brand: 187 94% 43%;      /* your primary accent */
--brand-dark: 187 94% 33%; /* hover state */
--emergency: 0 84% 60%;    /* urgent CTA */
--ink: 222 47% 11%;        /* headings / dark surfaces */
--surface: 210 40% 98%;    /* page background */
```

These are **HSL channels, not hex** — convert your hex to HSL and drop the
`hsl()` wrapper. Components reference `bg-brand`, `text-ink`, `bg-emergency`,
so the whole site re-themes from these five lines.

---

## 3. Images to replace

All live in `public/images/`:

| File | Used for | Recommended size |
| --- | --- | --- |
| `hero-plumber.jpg` | Hero background | 1600×1600, square-ish |
| `plumber-team.jpg` | About section | 1200×800 |
| `project-*.jpg` | Gallery | 1200×900 |
| `project-*-before.jpg` | Before/after sliders | same size as its pair |
| `og-image.jpg` | **Missing — add this** | exactly 1200×630 |

**Before/after sliders:** any entry in `content.ts` with a `beforeImage` renders
a draggable comparison slider. The two `-before.jpg` files currently in the repo
are duplicates of their "after" pair — replace them with real before-photos or
delete the `beforeImage` line from that project.

**Favicon:** drop `icon.png` (512×512) and `apple-icon.png` (180×180) into
`src/app/`. Next generates the tags automatically — no config needed.

---

## 4. Environment variables

Only four, all for the quote form. Copy `.env.example` → `.env.local`:

| Variable | Notes |
| --- | --- |
| `RESEND_API_KEY` | From <https://resend.com> — free tier covers ~3,000/month |
| `RESEND_FROM_EMAIL` | **Must** be on a domain you verified in Resend |
| `RESEND_TO_EMAIL` | Where enquiries land — any address |
| `NEXT_PUBLIC_APP_URL` | Your live domain in production |

⚠️ `RESEND_FROM_EMAIL` on an unverified domain (or a `@gmail.com` address) is
rejected — this is the single most common reason the form silently fails in
production.

---

## 5. Deploy to Vercel

```bash
npm i -g vercel   # already installed here
vercel login
vercel            # preview deploy
vercel --prod     # production
```

Or connect the GitHub repo at <https://vercel.com/new> for automatic deploys.

### Deployment checklist

- [ ] Every `PLACEHOLDER` in `src/config/business.ts` replaced
- [ ] `configStatus.hasPlaceholders` set to `false`
- [ ] `seo.url` set to the real domain (OpenGraph breaks otherwise)
- [ ] Latitude/longitude set — check the footer map points at your premises
- [ ] Placeholder reviews in `content.ts` replaced with **real** ones
- [ ] Stats in `About.tsx` (`jobsCompleted`, `satisfactionRate`) set or removed
- [ ] `og-image.jpg` added at 1200×630
- [ ] Favicon added
- [ ] All four env vars added in **Vercel → Settings → Environment Variables**
- [ ] Privacy policy and terms reviewed (they're templates)
- [ ] **Submit a real test enquiry on the live site** and confirm the email arrives
- [ ] Custom domain added in Vercel and DNS pointed

### After launch

- [ ] Submit `https://yourdomain.com/sitemap.xml` in Google Search Console
- [ ] Validate schema at <https://search.google.com/test/rich-results>
- [ ] Make sure the address here **exactly matches** your Google Business Profile
      — mismatches actively hurt local ranking
- [ ] Run Lighthouse (Chrome DevTools) and check Core Web Vitals

---

## 6. What changed from the template

**Removed** — the template shipped a full admin CRM that most small businesses
don't need. Dropped: Prisma + PostgreSQL, JWT auth, admin dashboard, user
management, 49 unused UI components, and the unused `three` / `@react-three/fiber`
/ `gsap` / `lenis` / `react-router` / `recharts` dependencies.

Result: **392 packages instead of ~700**, and no database to provision or pay for.

**Fixed**

- **The quote form never submitted.** It called `console.log` and showed a
  success message while discarding the lead. It now posts to `/api/leads`.
- The build script ran `prisma migrate deploy`, which fails on Vercel without a
  reachable database.
- Email HTML interpolated raw form input — an injection risk. Now escaped.
- `.env.local` was committed; `dist/` build output was committed; there was no
  `.gitignore`.
- `animate-emergency-pulse` and `shadow-bento` were referenced but never
  defined, so they silently did nothing.
- Images were served unoptimised (full-size JPEGs to phones).

**Added** — centralised business config, brand design tokens, LocalBusiness +
FAQPage schema markup, sitemap/robots, before/after slider, floating quick-contact
widget, form spam protection (honeypot + rate limiting), accessible form labels,
`prefers-reduced-motion` support, security headers, and privacy/terms pages.

---

## 7. Further speed gains

Current homepage: **216 kB First Load JS**. If you want to go lower:

1. **The hero particle canvas** (`src/sections/Hero.tsx`) animates ~4,000
   particles for 4 seconds on load. It's the heaviest thing on the page and
   costs most on mid-range phones. Replacing it with a static `next/image` hero
   would be the single biggest win.
2. **Framer Motion** (~34 kB) drives every section animation. The CSS
   `@keyframes` + `IntersectionObserver` equivalent is a fraction of the size.
3. Convert images to WebP before adding them — Next will still serve AVIF/WebP,
   but smaller sources mean faster first builds.

---

## Commands

```bash
npm run dev        # dev server
npm run build      # production build
npm start          # serve the build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```
