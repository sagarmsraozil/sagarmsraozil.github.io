import type { Metadata } from 'next'

export const SITE_URL = 'https://sagarmsraozil.github.io'

const SITE_TITLE = 'Sagar Mishra · Full-stack engineer in Melbourne'

const SITE_DESCRIPTION =
  'Full-stack engineer in Melbourne. Paddle checkout for 100,000+ learners at Programiz, a row-locked stock ledger, and 124 PRs shipped with AI agents. Full work rights.'

const SHARE_IMAGE = { url: '/sagar.jpeg', alt: 'Sagar Mishra' }

export const HOME_PAGE_META_DATA = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: 'Sagar Mishra', url: SITE_URL }],
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    url: '/',
    siteName: 'Sagar Mishra',
    locale: 'en_AU',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: '@SagarMi31569172',
    images: [SHARE_IMAGE.url],
  },
} satisfies Metadata

// Structured data marks up only what the page shows.
export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sagar Mishra',
  jobTitle: 'Full-stack engineer',
  email: 'sagarcrcoc@gmail.com',
  url: SITE_URL,
  image: `${SITE_URL}/sagar.jpeg`,
  sameAs: [
    'https://www.linkedin.com/in/sagar-mishra-a3455121b/',
    'https://github.com/sagarmsraozil',
    'https://x.com/SagarMi31569172',
  ],
  knowsAbout: ['TypeScript', 'Node.js', 'React', 'Next.js', 'PostgreSQL', 'Laravel'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Victorian Institute of Technology', url: 'https://vit.edu.au' },
    { '@type': 'CollegeOrUniversity', name: 'Softwarica College of IT and E-commerce', url: 'https://softwarica.edu.np' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Melbourne', addressCountry: 'AU' },
}

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Sagar Mishra',
  url: SITE_URL,
}

/** JSON for a script tag, with every `<` escaped so the JSON can't close the tag. */
export function toJsonLd(schema: object): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}
