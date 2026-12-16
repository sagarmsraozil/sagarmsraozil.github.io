# SEO & Metadata

> Everything about search engine optimization, structured data, social sharing, and metadata for this site. Consult when updating meta tags, improving search visibility, or adding pages.

## Current Metadata (in `src/consts/siteConsts.ts`)

`HOME_PAGE_META_DATA` is exported as `metadata` from `src/app/layout.tsx`. One title and one description feed the meta tags, Open Graph and the Twitter card.

```
metadataBase: https://sagarmsraozil.github.io
Title:        "Sagar Mishra · Full-stack engineer in Melbourne"   (47 characters)
Description:  "Full-stack engineer in Melbourne. Paddle checkout for 100,000+ learners,
               a row-locked stock ledger, and 124 PRs shipped with AI agents. Full work
               rights."   (153 characters)
Canonical:    /
og:type website · og:siteName "Sagar Mishra" · og:locale en_AU · og:image /sagar.jpeg
twitter:card summary · twitter:creator @SagarMi31569172
```

There is no `keywords` meta tag: Google doesn't use it.

## JSON-LD Structured Data

`PERSON_SCHEMA` and `WEBSITE_SCHEMA` in `siteConsts.ts`, rendered by the root layout through `toJsonLd()`, which escapes `<` so the JSON can't close its script tag. They mark up only what the page shows, so the Person has no telephone.

- **Person:** name, `jobTitle` "Full-stack engineer", email, url, image, `sameAs` (LinkedIn, GitHub, X), `knowsAbout` (the facts-row stack plus Next.js), both universities, Melbourne.
- **WebSite:** name and url, on the home page so Google can pick the site name.

## Static SEO Files (in `public/`)

### robots.txt
Standard crawlers directive — allows all bots.

### sitemap.xml
XML sitemap listing the site URL for search engines.

### .nojekyll
Disables Jekyll processing on GitHub Pages (required for Next.js static export).

## SEO Design Decisions

1. **Single-page site** — all content on one URL, maximizing content density for the primary landing page
2. **Semantic HTML** — `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`, `<address>` for crawlers
3. **No JavaScript-dependent content** — all section text renders in the static HTML (Server Components)
4. **Keywords embedded naturally** — tech stack, role titles, and location woven into body copy
5. **Social links in JSON-LD** — `sameAs` array connects LinkedIn, GitHub, X profiles
6. **Canonical URL set** — prevents duplicate content issues

## Site URL

`https://sagarmsraozil.github.io`

Defined as `SITE_URL` in `src/consts/siteConsts.ts`. Update there if the domain changes.

## When to Update Metadata

- **Changed job title or location** — update `SITE_TITLE`, `SITE_DESCRIPTION`, `PERSON_SCHEMA.jobTitle` and `PERSON_SCHEMA.address`
- **New social profile** — add to `PERSON_SCHEMA.sameAs[]` and `portfolio.json` → `footer.links[]`
- **New skill or technology** — add to `PERSON_SCHEMA.knowsAbout[]` once the page shows it
- **Custom domain** — update `SITE_URL` in `siteConsts.ts`, `sitemap.xml`, and `robots.txt`
- **Added a photo** — update `PERSON_SCHEMA.image` and `SHARE_IMAGE` (currently `/sagar.jpeg`)
- **Changed the description** — edit `SITE_DESCRIPTION` in `siteConsts.ts` (feeds meta, OG and Twitter), and keep it under 155 characters

## SEO Thinking Framework (Distilled)

For a personal portfolio site, the core SEO principles are:

1. **Search is a matching problem** — optimize for what recruiters/collaborators actually search for (name, role + city, tech + city)
2. **Specificity is the signal** — "100,000+ paid learners" ranks better than "large-scale platform"
3. **Trust proxies matter** — LinkedIn/GitHub links, named references, university credentials all feed E-E-A-T
4. **The SERP is ground truth** — search your own name and target keywords to verify what Google actually shows
5. **Time compounds** — domain authority grows with consistent publishing and backlinks over months
