import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/layout/CookieBanner'
import ZohoSalesIQ from '@/components/zoho/ZohoSalesIQ'
import BackgroundFx from '@/components/shared/BackgroundFx'
import MetaPixel from '@/components/shared/MetaPixel'
import '@/app/globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const locales = ['en', 'fr']

export const metadata: Metadata = {
  title: {
    default: 'Dabrily — AI Automation for Ontario & Québec Businesses',
    template: '%s | Dabrily',
  },
  description:
    'Dabrily provides AI receptionist, marketing automation, social media management, and local SEO services for small businesses across Ontario and Québec.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dabrily.com'),
  openGraph: {
    siteName: 'Dabrily',
    type: 'website',
  },
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!locales.includes(locale)) notFound()

  const messages = await getMessages()

  return (
    <html lang={locale} className={`${jakarta.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="alternate"
          hrefLang="en"
          href={`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dabrily.com'}/en`}
        />
        <link
          rel="alternate"
          hrefLang="fr"
          href={`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dabrily.com'}/fr`}
        />
        <link rel="alternate" hrefLang="x-default" href={process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dabrily.com'} />
      </head>
      <body className="font-body text-textPrimary bg-white antialiased">
        <NextIntlClientProvider messages={messages}>
          <BackgroundFx />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <CookieBanner />
          <ZohoSalesIQ widgetCode={process.env.NEXT_PUBLIC_SALES_IQ_CODE} />
          <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
