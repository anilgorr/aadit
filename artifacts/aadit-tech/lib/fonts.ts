import { Manrope } from 'next/font/google'

/** Display face for headings on the redesigned pages; body text stays on the site font. */
export const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '800'],
  variable: '--font-manrope',
  display: 'swap',
})
