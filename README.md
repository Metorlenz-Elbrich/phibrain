# PhiBrain — Company Website

Premium showcase site for **PhiBrain**, a software development studio. Built
with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and
Shadcn-style primitives. Designed to feel close to Vercel / Linear / Stripe
in tone, with a strong cyan-and-anthracite brand identity pulled directly
from the PhiBrain logo.

---

## Highlights

- **Next.js 14 (App Router) + TS strict mode.** Server Components by default;
  client components only where they earn it.
- **Design system** seeded from the brand SVG: `#29abe2` cyan, `#3c3c3c`
  anthracite, light/dark tokens via CSS variables.
- **Framer Motion** for hero entrances, scroll-reveal staggers, and the
  animated mobile nav. Respects `prefers-reduced-motion`.
- **OWASP-aligned security baseline** — strict CSP with per-request nonce,
  HSTS, X-Frame-Options/frame-ancestors, X-Content-Type-Options,
  Referrer-Policy, Permissions-Policy, COOP/CORP. See `middleware.ts`.
- **Zod-validated, rate-limited contact API** with honeypot, sanitization,
  generic error responses, and a swap-ready Upstash-style rate-limit
  interface.
- **SEO out of the box** — App Router `sitemap.ts`, `robots.ts`, Open Graph
  + Twitter cards, JSON-LD Organization schema, semantic headings.
- **Accessibility** — skip-to-content link, visible focus rings, ARIA on
  forms, full keyboard navigation, `prefers-reduced-motion` honored.

---

## Project structure

```
.
├── middleware.ts                 # Security headers + CSP nonce (Edge)
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   ├── logo.svg                  # Brand logo (source)
│   ├── favicon.svg
│   ├── og.svg                    # Open Graph image
│   └── site.webmanifest
└── src/
    ├── app/
    │   ├── layout.tsx            # Root layout, fonts, JSON-LD
    │   ├── globals.css           # Tokens + Tailwind layers
    │   ├── page.tsx              # Home
    │   ├── about/page.tsx
    │   ├── services/page.tsx
    │   ├── portfolio/page.tsx
    │   ├── contact/page.tsx
    │   ├── privacy/page.tsx
    │   ├── terms/page.tsx
    │   ├── not-found.tsx
    │   ├── error.tsx
    │   ├── sitemap.ts
    │   ├── robots.ts
    │   └── api/contact/route.ts  # Validated, rate-limited contact endpoint
    ├── components/
    │   ├── ui/                   # Button, Card, Input, Textarea, Label, Logo…
    │   ├── layout/               # Navbar, Footer
    │   ├── sections/             # Hero, Services, TechStack, Projects, …
    │   └── animations/           # FadeIn, GradientOrbs, GridBackdrop, Marquee
    ├── data/
    │   └── projects.ts           # Portfolio data
    └── lib/
        ├── constants.ts
        ├── seo.ts                # Centralised Metadata builder
        ├── utils.ts              # cn() + small helpers
        ├── validation.ts         # Zod schemas + sanitization
        └── rate-limit.ts         # In-memory limiter (Upstash-swap interface)
```

---

## Getting started

```bash
# 1. Install
npm install         # or pnpm install / yarn

# 2. Environment
cp .env.example .env.local
# edit .env.local — add your real CONTACT_EMAIL_* values and provider keys

# 3. Dev server
npm run dev
# → http://localhost:3000

# 4. Production build
npm run build
npm run start
```

### Scripts

| Command            | What it does                          |
| ------------------ | ------------------------------------- |
| `npm run dev`      | Start the Next dev server (HMR)       |
| `npm run build`    | Production build                      |
| `npm run start`    | Serve the production build            |
| `npm run lint`     | Run ESLint with the Next.js config    |
| `npm run typecheck`| Strict TS check (no emit)             |

---

## Security model

This site is meant to be **defensible in production from day one**. Every
layer was chosen with OWASP Top 10 in mind:

### Transport & headers (`middleware.ts`)

- **HSTS** (`Strict-Transport-Security`) once in production.
- **CSP** with a **per-request nonce**. Inline scripts injected by Next.js
  carry the nonce; attacker-injected inline payloads do not.
  - `'strict-dynamic'` so nonce'd scripts can transitively load others.
  - `'unsafe-eval'` is **only** allowed in dev (needed by Next HMR).
  - `frame-ancestors 'none'`, `form-action 'self'`, `base-uri 'self'`,
    `object-src 'none'`, `upgrade-insecure-requests`.
- **X-Frame-Options: DENY**, **X-Content-Type-Options: nosniff**.
- **Referrer-Policy: strict-origin-when-cross-origin**.
- **Permissions-Policy** disables camera/mic/geolocation/topics/FLoC.
- **COOP / CORP: same-origin** for origin isolation.

### Input handling (`src/lib/validation.ts`, `src/app/api/contact/route.ts`)

- **Zod schemas** are the single source of truth. The client validates
  for UX; the server re-validates because client output is never trusted.
- **Length caps** on every string — refuses ridiculous payloads before any
  work is done.
- **Honeypot** (`website` field) drops bot submissions silently.
- **`sanitize()`** strips ASCII control characters before logging or
  forwarding — defense-in-depth against log injection / header injection.
- **Content-Type allow-list** on the API: refuses anything that isn't
  JSON, killing the simplest CSRF vectors against form endpoints.
- **Generic error responses**. We never echo stack traces, Zod internals,
  or downstream provider errors.
- **Rate limiting** (`src/lib/rate-limit.ts`): per-IP fixed-window. The
  current implementation is in-memory and **must be replaced** with a
  distributed store (Upstash Redis, Cloudflare KV) before deploying to a
  multi-instance serverless target — the function signature is identical
  to `@upstash/ratelimit`, so the call sites won't change.

### Output handling

- React's default escaping handles UI output. The single
  `dangerouslySetInnerHTML` in the app (`layout.tsx`) renders a
  **serialized object literal** for JSON-LD, not user input.
- No third-party scripts by default. The map area on `/contact` is a
  styled placeholder — wire in an embedded provider deliberately so you
  can update CSP `frame-src` / `connect-src` at the same time.

### Secrets

- Never commit `.env.local`. `.gitignore` blocks every `.env*` variant.
- Server-only env vars (no `NEXT_PUBLIC_` prefix) — see `.env.example`.
- `poweredByHeader: false` in `next.config.mjs` to avoid leaking the
  framework.

### Dependencies

- `package.json` pins exact versions. Run `npm audit` regularly and
  enable Dependabot / Renovate in CI.

---

## Customising

### Colors

Brand colors live in **two** places:

- `tailwind.config.ts` → `brand.*` and `anthracite.*` scales (utility
  classes like `bg-brand`, `text-anthracite-900`).
- `src/app/globals.css` → CSS variables for semantic tokens (`--brand`,
  `--foreground`, `--background`, …) consumed by Tailwind via
  `hsl(var(--brand) / <alpha-value>)`.

Both source from the logo's `#29abe2` (cyan) and `#3c3c3c` (anthracite).

### Content

- Copy lives directly in the section components (`src/components/sections/`)
  and pages (`src/app/`). Pull into a CMS later by replacing the inline
  arrays with a fetcher — schema is intentionally simple to migrate.
- Portfolio data: `src/data/projects.ts`.
- Site metadata, social links, contact info: `src/lib/constants.ts`.

### SEO

Use `buildMetadata({ title, description, path })` in any page's
`export const metadata`. The helper handles canonical URLs, OG, Twitter
cards, robots, and icons.

---

## Deployment — Vercel

This project is shaped for Vercel and works out of the box.

### One-time

1. Push the repo to GitHub / GitLab / Bitbucket.
2. In [Vercel](https://vercel.com/new) → **Add New Project** → import the
   repo. Framework auto-detects as **Next.js**. Default build settings are
   correct (`npm run build`).
3. Add environment variables under **Project Settings → Environment
   Variables**. Mirror `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` → your production URL
   - `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM`
   - your transactional provider key (e.g. `RESEND_API_KEY`)
4. **Before going live**, swap the in-memory rate limiter for Upstash:

   ```bash
   npm i @upstash/ratelimit @upstash/redis
   ```

   In Vercel's marketplace, add the Upstash Redis integration — it
   provisions `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`
   automatically. Then replace `hit()` in `src/lib/rate-limit.ts` with:

   ```ts
   import { Ratelimit } from '@upstash/ratelimit';
   import { Redis } from '@upstash/redis';

   const limiter = new Ratelimit({
     redis: Redis.fromEnv(),
     limiter: Ratelimit.fixedWindow(5, '10 m'),
     analytics: true,
   });
   // export an async hit(key) that returns the same shape.
   ```

### Custom domain

Project → **Settings → Domains** → add `phibrain.com` (or your domain).
Vercel issues TLS automatically. HSTS is set in `middleware.ts` and only
activates outside dev so you can stage on `*.vercel.app` safely.

### Headers

Security headers are emitted from `middleware.ts`, so they apply to
**both** preview and production deployments without extra config.

### Monitoring & alerts (recommended)

- Enable **Vercel Web Analytics** (privacy-friendly, no cookies).
- Plug **Sentry** into `src/app/error.tsx` (replace the dev console with
  `Sentry.captureException(error)`).
- Add **Vercel Edge Config** or **Vercel Logs Drains** to ship request
  logs to your SIEM if compliance requires it.

---

## Accessibility checklist

- ✅ Skip-to-main link
- ✅ Visible `:focus-visible` rings (brand cyan)
- ✅ All interactive elements reachable by keyboard
- ✅ Labels associated with inputs (`htmlFor` / Radix Label)
- ✅ `aria-invalid` + `aria-describedby` on form errors
- ✅ `aria-current="page"` on active nav links
- ✅ `prefers-reduced-motion` disables non-essential motion
- ✅ Semantic landmarks (`header`, `main`, `footer`, `nav`, `section`,
  `article`)

Run Lighthouse / axe before each major release.

---

## License

Source code is provided under the MIT License (add a `LICENSE` file before
publishing). Brand assets, logo, and copy are © PhiBrain and are not
licensed for reuse.
