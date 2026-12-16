import type { Viewport } from 'next'
import type { ReactNode } from 'react'
import { geist } from '@/styles/fonts'
import { HOME_PAGE_META_DATA, PERSON_SCHEMA, WEBSITE_SCHEMA, toJsonLd } from '@/consts/siteConsts'
import './globals.scss'

export const metadata = HOME_PAGE_META_DATA

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

const personJsonLd = toJsonLd(PERSON_SCHEMA)
const websiteJsonLd = toJsonLd(WEBSITE_SCHEMA)

interface RootLayoutPropsInterface {
  readonly children: ReactNode
}

export default function RootLayout(props: RootLayoutPropsInterface) {
  const { children } = props

  return (
    <html lang="en-AU" className={geist.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJsonLd }} />
        {children}
      </body>
    </html>
  )
}
