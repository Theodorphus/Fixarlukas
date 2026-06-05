import { Metadata } from 'next'
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate'
import { ServiceStructuredData } from '@/components/seo/ServiceStructuredData'
import { RutSection } from '@/components/premium/RutSection'
import { getServiceBySlug } from '@/lib/data/services'
import { generateServiceMetadata } from '@/lib/utils/seo'
import { StatBand, PinnedShowcase } from './PremiumSections'

export const metadata: Metadata = generateServiceMetadata({
  title: 'Fönsterputs',
  description:
    'Professionell fönsterputs i Bräcke, Gällö och Pilgrimstad. In- och utsida, karmar och spröjs. RUT-avdrag och kristallklart resultat.',
  slug: 'fonsterputs',
  imageSrc: '/images/services/fonsterputs_hero.jpg',
})

export default function FonsterputsPage() {
  const service = getServiceBySlug('fonsterputs')
  if (!service) return <div>Tjänsten hittades inte</div>
  return (
    <>
      <ServiceStructuredData service={service} slug="fonsterputs" />
      <ServicePageTemplate
        service={service}
        afterHero={<StatBand />}
        beforeFAQ={
          <>
            <PinnedShowcase />
            {service.rutEligible && <RutSection serviceName="fönsterputs" />}
          </>
        }
      />
    </>
  )
}
