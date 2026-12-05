<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# My Profile Website — project notes

## Stack & entrypoints

- Single-page personal profile site: Next.js 16.5.0 (App Router), React 19.3.1,
  strict TypeScript, Tailwind CSS v4 (CSS-first), shadcn/ui on Base UI.
- `app/layout.tsx` — root layout; owns `<html lang="en">` (default),
  Geist fonts, and the page `metadata`. `app/page.tsx` — the whole site
  (Client Component only to consume the language dictionary).
- Language-neutral data (`skillGroups` items/accents, `projects`
  gradients/tags, `experiences` roles/tools) and the inline
  GitHub/LinkedIn SVG icon components live at the top of `app/page.tsx`
  (lucide-react has no brand icons). All localized copy lives in
  `lib/i18n.ts` and is merged by array index. There is no CMS/data layer.

## Commands (npm only — `package-lock.json` is the lockfile)

- `npm run dev` — dev server at http://localhost:3000
- `npm run lint` — ESLint flat config (`eslint.config.mjs`)
- `npx tsc --noEmit` — typecheck (there is no `typecheck` script)
- `npm run build` / `npm start` — production build / serve
- No tests, formatter, or CI exist — verification is lint → tsc → build.
  Don't invent a test runner.
- Docker (`output: "standalone"` in `next.config.ts`): build with
  `docker build -t my-profile-website .`, run with
  `docker run --rm -p 3000:3000 my-profile-website`. The runner image
  executes `.next/standalone/server.js` as non-root `nextjs` on
  `$PORT` (default 3000); `public/` + `.next/static` are copied in —
  `.dockerignore` excludes `node_modules`, `.next`, and `.env*`.

## Next.js 16 quirks — read the bundled docs first

- This is NOT the Next.js from training data. Before writing Next-specific
  code, read the relevant guide in `node_modules/next/dist/docs/app/`
  (see the auto-generated block above) and heed deprecations.
- `next.config.ts` enables `cacheComponents: true` and
  `partialPrefetching: true`. Dynamic access must fit the Cache Components
  model (`"use cache"` / `<Suspense>`) — see
  `docs/app/guides/adopting-partial-prefetching.md` and
  `docs/app/getting-started/caching.md`. Don't assume Pages Router or
  pre-16 caching semantics.

## Tailwind v4 & shadcn

- No `tailwind.config.*`. Styling is CSS-first in `app/globals.css`:
  `@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`, with
  `@theme inline` oklch tokens. The Turbopack rule in `next.config.ts`
  routes `*.css` through `@tailwindcss/turbopack` — keep them in sync.
- `components.json`: style `base-nova`, `rsc: true`, `baseColor: neutral`,
  CSS variables, lucide icons. Add UI via the shadcn CLI
  (`npx shadcn add <component>`) into `components/ui/`; don't hand-write
  replacement primitives or swap in Radix — primitives wrap
  `@base-ui/react`.
- `cn` comes from the `cn` package. Generated `components/ui/*` import it
  directly; app code imports the re-export from `@/lib/utils`. Path alias
  `@/*` maps to the repo root (`tsconfig.json`).
- In `app/page.tsx`, links styled as buttons use
  `cn(buttonVariants({ variant, size }), ...)` on an `<a>` — keep that
  pattern instead of nesting a `<Button>`. Only `avatar`/`separator` in
  `components/ui/` carry `"use client"` (Base UI primitives); `page.tsx`
  itself is a Client Component only for the i18n dictionary — heavy
  pieces (Three.js) stay behind lazy client boundaries.
- Theme system: `ThemeProvider` (`components/theme-provider.tsx`) +
  inline `theme-init` script in `app/layout.tsx` (`beforeInteractive`,
  no FOUC). Preference is `light | dark | system` in
  `localStorage("theme")`, default `system` (follows OS live via
  `matchMedia`); the header pill is `components/theme-toggle.tsx`.
  `.dark` tokens are navy/violet-neon; `dark:` variant is class-based
  (`@custom-variant dark (&:is(.dark *))` in `app/globals.css`).
- Hero 3D: `components/hero-scene.tsx` is the client boundary that
  `dynamic(..., { ssr: false })`-imports `components/three-hero.tsx`
  (plain `three`, scene built in `useEffect` with full dispose
  cleanup; palette follows `resolvedTheme` via `applyPaletteRef`).
  Never import `three` directly in `app/page.tsx` — it only renders
  `<HeroScene />` (the client boundary above).
  `components/reveal.tsx` is the scroll-reveal client wrapper, and
  `components/parallax.tsx` (`<Parallax speed axis>`, rAF lerp,
  IO-paused, reduced-motion/mobile scaled) drives scroll parallax for
  section columns/cards plus decorative orb/watermark layers
  (`.text-outline` in `globals.css`); section accents live in the
  `skillGroups`/`projects` data (`gradient`/`accent`/`badge` fields).

## Content conventions

- Bilingual UI: **EN is the default**, ID is one click away. All copy
  lives in `lib/i18n.ts` (`dictionaries.en/id`); `LanguageProvider`
  (`components/language-provider.tsx`, same `useSyncExternalStore`
  pattern as theme) persists `localStorage("lang")`, syncs
  `<html lang>`, title, and meta description; header pill is
  `components/language-toggle.tsx`. Add new strings to both locales.
- SEO/meta: central `config/site.ts` (site URL from
  `NEXT_PUBLIC_SITE_URL`, fallback
  `https://soerjo.github.io/my-profile-website`) feeds the layout
  metadata (OpenGraph/Twitter/icons/canonical/robots/Google
  verification via `NEXT_PUBLIC_GOOGLE_VERIFICATION`), plus
  `app/manifest.ts`, `app/robots.ts`, and `app/sitemap.ts` (single
  route `/`). `app/favicon.ico`, `public/icon-192.png`,
  `public/icon-512.png`, `public/icon-maskable-512.png`, and
  `public/apple-touch-icon.png` are generated from the site logo
  `public/logo.png` (also rendered in the header); `public/og-image.jpg`
  (1200×630) uses `public/profile.jpg`. Rerun
  `python3 scripts/generate-seo-assets.py` after changing either.
  Don't copy the reference repo's
  (`soerjo/my-web-portofolia`) broken `site.webmanifest` URL or its
  placeholder sitemap domain.
- Portfolio content mirrors the owner's CV (2-page PDF formerly in
  Downloads, now published at `public/cv-suryo-hastomo.pdf`). Real
  contacts live in `EMAIL`/`GITHUB_URL`/`LINKEDIN_URL` constants at the
  top of `app/page.tsx` — change them there, not per-anchor. The
  "View CV" (`target="_blank"`) and "Download CV"
  (`download="Suryo-Hastomo-CV.pdf"`) buttons in hero + contact link to
  `CV_PATH` (`/cv-suryo-hastomo.pdf`); replace that file to update the CV.
  The profile photo is `public/profile.jpg` (400×400) rendered via
  `AvatarImage` in the hero card, with the "SH" `AvatarFallback` behind it.
