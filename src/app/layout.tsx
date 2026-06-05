import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { StructuredData } from '@/components/seo/StructuredData'
import { SmoothScroll } from '@/components/premium/SmoothScroll'
import { ScrollProgress } from '@/components/premium/ScrollProgress'
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['700', '800'],
})

// Serif för memorial-tonen på gravstenssidan (scoped via CSS-variabel)
const playfair = Playfair_Display({
  variable: '--font-serif',
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '600', '700'],
})

/**
 * ROOT LAYOUT METADATA
 *
 * Global SEO-konfiguration för Fixar Lukas
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || 'https://fixarlukas.se'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  // Title & Description
  title: {
    default: 'Fixar Lukas | Fönsterputs, Trädgård & Gravstensrengöring i Bräcke',
    template: '%s | Fixar Lukas',
  },
  description:
    'Din lokala fixare i Bräcke-trakten. Fönsterputs, trädgårdsarbete och gravstensrengöring i Bräcke, Gällö och Pilgrimstad. RUT-avdrag, ingen bindningstid.',

  // Keywords for SEO
  keywords: [
    'fönsterputs bräcke',
    'trädgårdsarbete bräcke',
    'gravstensrengöring',
    'fönsterputs gällö',
    'trädgårdsskötsel pilgrimstad',
    'gräsklippning bräcke',
    'häckklippning',
    'RUT-avdrag',
    'fixare bräcke',
    'allservice bräcke',
  ],

  // Author
  authors: [{ name: 'Fixar Lukas' }],
  creator: 'Fixar Lukas',

  // Open Graph for social sharing
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    url: siteUrl,
    siteName: 'Fixar Lukas',
    title: 'Fixar Lukas | Fönsterputs, Trädgård & Gravstensrengöring i Bräcke',
    description:
      'Din lokala fixare i Bräcke, Gällö och Pilgrimstad. Fönsterputs, trädgårdsarbete och gravstensrengöring med RUT-avdrag.',
    images: [
      {
        url: '/images/Og1.png',
        width: 1200,
        height: 630,
        alt: 'Fixar Lukas – Fönsterputs, Trädgård & Gravstensrengöring i Bräcke',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Fixar Lukas | Fönsterputs, Trädgård & Gravsten i Bräcke',
    description: 'Din lokala fixare i Bräcke-trakten. Fönsterputs, trädgård och gravstensrengöring.',
    images: ['/images/Og1.png'],
  },

  // Robots & Indexing
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="sv" className={`${inter.variable} ${jakarta.variable} ${playfair.variable} h-full antialiased`}>
      <head>
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col bg-white">
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
