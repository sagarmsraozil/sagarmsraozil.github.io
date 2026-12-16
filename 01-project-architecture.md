# Project Architecture

> Quick-reference for the full tech stack, file tree, build pipeline, and deployment. Read this first when touching anything structural.

## Tech Stack

| Layer | Tool | Version |
|---|---|---|
| Framework | Next.js (App Router, static export) | 15.3.2 |
| UI | React | 19.0.0 |
| Language | TypeScript (strict mode) | 5.x |
| Styling | Sass (CSS Modules, `*.module.scss`) | 1.77.0 |
| Fonts | Geist via `next/font/google` (see `DESIGN.md`) | — |
| Linting | ESLint + `eslint-config-next` | 9.x |
| Deploy | GitHub Pages via GitHub Actions | — |
| Node | 20 (CI) | — |

## File Tree

```
sagarmsraozil.github.io/
├── .github/workflows/deploy.yml    # CI/CD — builds and deploys to GitHub Pages
├── DESIGN.md                       # The design: tokens plus reasons; 04-design-system.md maps it to code
├── public/
│   ├── Sagar_Mishra_Full_Stack_Engineer_Resume_Final.pdf     # Resume (Dec 2026), source of truth for career facts (served statically, previewed in ResumeDialogButton)
│   ├── sagar.jpeg                  # Profile photo
│   ├── robots.txt
│   ├── sitemap.xml
│   └── .nojekyll
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout: font, metadata, JSON-LD
│   │   ├── page.tsx                # Home page: renders PortfolioPage with portfolio.json
│   │   └── globals.scss            # Tokens on :root, reset, element styles
│   ├── styles/
│   │   ├── _type.scss              # type.style(name)
│   │   ├── _breakpoints.scss       # bp.mq(name), min-width only
│   │   ├── _a11y.scss              # visually-hidden
│   │   └── fonts.ts                # Geist via next/font
│   ├── consts/
│   │   └── siteConsts.ts           # Page metadata and JSON-LD
│   ├── components/                 # by domain: layout, listing, work, figures, agents,
│   │                               # sections, contact, ui (see 02-component-map.md)
│   ├── data/
│   │   └── portfolio.json          # Single source of truth for all content
│   └── types/
│       ├── portfolio.ts            # TypeScript interfaces for all data shapes
│       └── declarations.d.ts
├── next.config.ts                  # output: 'export', images: unoptimized, trailingSlash
├── tsconfig.json                   # strict, path alias @/* -> ./src/*
└── package.json
```

## Build & Deploy

```bash
npm run dev       # Dev server with hot reload
npm run build     # Static export to /out
npm run start     # Serve built site
npm run lint      # ESLint check
```

### Next.js Config

```ts
output: 'export'        // Static site generation — no server
images: { unoptimized: true }  // Required for static export
trailingSlash: true      // URLs end with /
```

### GitHub Actions Pipeline (`.github/workflows/deploy.yml`)

- Trigger: push to `master` or manual dispatch
- Steps: checkout -> Node 20 -> `npm ci` -> `npm run build` -> upload `out/` -> deploy to GitHub Pages
- Concurrency: cancels in-progress deploys

### Site URL

`https://sagarmsraozil.github.io`

## Key Architectural Decisions

1. **Single-page portfolio** — one route (`page.tsx`), anchor-link navigation (`#bring`, `#work`, `#agents`, `#not-yet-proven`, `#references`, `#contact`)
2. **Static export** — no server runtime, pure HTML/CSS/JS served from CDN
3. **Data-driven** — all content in `portfolio.json`, typed via `portfolio.ts`, passed as props
4. **Minimal client JS** — only `ResumeDialogButton`, `WorkFilter` and `CopyEmailButton` are `'use client'`; everything else is a Server Component
5. **CSS Modules** — scoped styling per component, zero runtime CSS-in-JS
6. **No external state library** — each client component holds one small `useState`; everything else is static props
7. **Few images** — one photo; the work is shown as SVG figures drawn from recorded facts; references use initials

## Path Alias

`@/*` maps to `./src/*` in `tsconfig.json`. Use for all imports:

```ts
import type { PortfolioData } from '@/types/portfolio'
import { Header } from '@/components/layout/Header'
```
