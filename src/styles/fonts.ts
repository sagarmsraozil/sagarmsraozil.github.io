import { Geist } from 'next/font/google'

// The one face. Its variable is read by --font-sans in globals.scss.
export const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})
