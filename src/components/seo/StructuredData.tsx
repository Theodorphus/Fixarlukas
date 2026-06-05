import { BUSINESS } from '@/lib/data/business'

export function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': `${BUSINESS.siteUrl}/#business`,
    name: BUSINESS.name,
    image: `${BUSINESS.siteUrl}/images/Og1.png`,
    logo: `${BUSINESS.siteUrl}/images/logo.png`,
    description:
      'Fönsterputs, trädgårdsarbete och gravstensrengöring i Bräcke, Gällö och Pilgrimstad. RUT-avdrag och personlig service.',
    url: BUSINESS.siteUrl,
    telephone: BUSINESS.phoneHref,
    email: BUSINESS.email,
    priceRange: '$$',
    currenciesAccepted: 'SEK',
    paymentAccepted: 'Cash, Credit Card, Invoice',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bräcke',
      addressRegion: 'Jämtland',
      addressCountry: 'SE',
    },
    areaServed: BUSINESS.areas.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
    sameAs: [BUSINESS.facebook, BUSINESS.tiktok],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
