import { Metadata } from 'next'
import { Suspense } from 'react'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { KontaktForm } from './KontaktForm'
import { PhotoBackground } from '@/components/premium/PhotoBackground'
import { MaskText, MemReveal } from '@/components/memorial/MemReveal'
import { BUSINESS } from '@/lib/data/business'

export const metadata: Metadata = {
  title: 'Kontakt | Fixar Lukas | Bräcke, Gällö & Pilgrimstad',
  description:
    'Kontakta Fixar Lukas för en kostnadsfri offert. Svar inom 24 timmar. Ring 076-710 08 47.',
  openGraph: {
    title: 'Kontakt | Fixar Lukas',
    description: 'Kontakta mig för en kostnadsfri offert. Snabb respons.',
    url: `${BUSINESS.siteUrl}/kontakt`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kontakt | Fixar Lukas',
    description: 'Kontakta mig för en kostnadsfri offert. Snabb respons.',
    images: ['/images/Og1.png'],
  },
  alternates: {
    canonical: `${BUSINESS.siteUrl}/kontakt`,
  },
}

function ContactPageStructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Kontakt – Fixar Lukas',
    url: `${BUSINESS.siteUrl}/kontakt`,
    description: 'Kontakta Fixar Lukas för en kostnadsfri offert i Bräcke-trakten.',
    mainEntity: {
      '@id': `${BUSINESS.siteUrl}/#business`,
    },
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default function KontaktPage() {
  return (
    <>
      <ContactPageStructuredData />

      <Breadcrumbs items={[{ label: 'Startsida', href: '/' }, { label: 'Kontakt' }]} />

      {/* Hero */}
      <section className="relative overflow-hidden text-cream min-h-[480px] flex items-center py-28 px-4 sm:px-6 lg:px-8">
        <PhotoBackground src="/images/home/hero.png" overlay="medium" objectPosition="center 35%" priority alt="" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <MaskText>Få din offert idag</MaskText>
          </h1>
          <MemReveal as="p" delay={150} className="mem-fade text-lg sm:text-xl text-cream/80 font-light">
            Kostnadsfritt, utan bindningstid. Svar inom 24 timmar.
          </MemReveal>
        </div>
      </section>

      {/* Content */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Kontaktinformation</h2>

            <div className="mb-8 p-6 bg-[#F7F7F7] rounded-xl border border-[#E5E5E5] hover:border-navy/20 transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <Phone size={20} className="text-brand-green flex-shrink-0 mt-1" />
                <h3 className="font-semibold text-gray-900">Telefon</h3>
              </div>
              <a
                href={`tel:${BUSINESS.phoneHref}`}
                className="text-navy hover:text-petrol text-lg font-semibold break-all ml-8"
              >
                {BUSINESS.phone}
              </a>
            </div>

            <div className="mb-8 p-6 bg-[#F7F7F7] rounded-xl border border-[#E5E5E5] hover:border-navy/20 transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <Mail size={20} className="text-brand-green flex-shrink-0 mt-1" />
                <h3 className="font-semibold text-gray-900">E-post</h3>
              </div>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-navy hover:text-petrol break-all ml-8"
              >
                {BUSINESS.email}
              </a>
            </div>

            <div className="mb-8 p-6 bg-[#F7F7F7] rounded-xl border border-[#E5E5E5] hover:border-navy/20 transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <MapPin size={20} className="text-brand-green flex-shrink-0 mt-1" />
                <h3 className="font-semibold text-gray-900">Område</h3>
              </div>
              <p className="text-gray-600 ml-8">
                {BUSINESS.areasText}
                <br />
                med omnejd
              </p>
            </div>

            <div className="mb-8 p-6 bg-[#F7F7F7] rounded-xl border border-[#E5E5E5] hover:border-navy/20 transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <Clock size={20} className="text-brand-green flex-shrink-0 mt-1" />
                <h3 className="font-semibold text-gray-900">Tillgänglig</h3>
              </div>
              <div className="space-y-1 text-gray-600 ml-8">
                <p>Måndag–Fredag: 08:00–17:00</p>
                <p>Helger: efter överenskommelse</p>
              </div>
            </div>

            <div className="p-6 bg-[#F7F7F7] rounded-xl border border-[#E5E5E5]">
              <h3 className="font-semibold text-gray-900 mb-4">Följ mig</h3>
              <div className="flex gap-4">
                <a
                  href={BUSINESS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-brand-green transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href={BUSINESS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-brand-green transition-colors"
                  aria-label="TikTok"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div id="offert" className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Begär kostnadsfri offert</h2>
              <p className="text-gray-500 text-sm">
                3 enkla steg — du får ett personligt pris inom 24 timmar.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Föredrar du att ringa?{' '}
                <a href={`tel:${BUSINESS.phoneHref}`} className="font-semibold text-navy underline hover:text-petrol">
                  {BUSINESS.phone}
                </a>
              </p>
            </div>
            <Suspense fallback={null}>
              <KontaktForm />
            </Suspense>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Vanliga frågor</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-[#E5E5E5]">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Hur snabbt kan du komma?</h3>
              <p className="text-gray-600">
                Jag är flexibel och kan ofta komma ut inom en vecka. Har du bråttom löser vi
                oftast något snabbare – hör av dig så ser vi vad som går.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#E5E5E5]">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Erbjuder du RUT-avdrag?</h3>
              <p className="text-gray-600">
                Ja, fönsterputs och trädgårdsarbete är RUT-berättigade. Det kan minska din kostnad
                med upp till 50% och dras direkt på fakturan.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#E5E5E5]">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Vad är skillnaden på abonnemang och enstaka?</h3>
              <p className="text-gray-600">
                Abonnemang innebär återkommande besök (t.ex. varannan vecka) utan bindningstid.
                Enstaka besök är ett tillfälle. Du väljer själv i offertformuläret.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-[#E5E5E5]">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Vilka områden täcker du?</h3>
              <p className="text-gray-600">
                Jag jobbar i {BUSINESS.areasText} och kringliggande byar som{' '}
                {BUSINESS.nearbyAreas.slice(0, -1).join(', ')} och{' '}
                {BUSINESS.nearbyAreas[BUSINESS.nearbyAreas.length - 1]}. Är du osäker på om du bor
                inom området? Hör av dig så löser vi det.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
