import React from 'react'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { JsonLd } from '@/components/json-ld'
import { buildMetadata, webPageSchema, faqSchema } from '@/lib/seo'
import home from '@/content/homepage.json'
import { Manrope } from 'next/font/google'
import '../styles/home.css'
import { HomeTop } from '@/components/home/home-top'
import { HomeStats, HomeSteps } from '@/components/home/home-motion'
import {
  HomeLogos,
  HomeTakeaways,
  HomeReasons,
  HomeServices,
  HomePartner,
  HomeIndustries,
  HomeFaq,
  HomeCta,
} from '@/components/home/home-sections'

// Display face for the homepage headings; body text stays on the site font.
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = buildMetadata({
  path: '/',
  absoluteTitle: 'Aadit Technologies | Cybersecurity, Compliance & IT Services',
  description:
    'Aadit Technologies provides cybersecurity, compliance, and IT managed services, including VAPT, ISO 27001, SOC 2, HIPAA, and PCI DSS for regulated businesses.',
})

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <JsonLd
        data={{
          ...webPageSchema({
            path: '/',
            name: home.heading,
            description: home.intro,
          }),
          dateModified: home.updatedAt,
        }}
      />
      <JsonLd data={faqSchema(home.faqs)} />
      <Header />

      <main className={`home-v2 w-full flex-1 ${manrope.variable}`}>
        <HomeTop intro={home.intro} />
        <HomeLogos />
        <HomeStats />
        <HomeTakeaways />
        <HomeReasons />
        <HomeServices />
        <HomePartner />
        <HomeIndustries />
        <HomeSteps />
        <HomeFaq />
        <HomeCta />
      </main>

      <Footer variant="light" />
    </div>
  )
}
