import { Metadata } from 'next'
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate'
import { ServiceStructuredData } from '@/components/seo/ServiceStructuredData'
import { getServiceBySlug } from '@/lib/data/services'
import { generateServiceMetadata } from '@/lib/utils/seo'
import { RutSection } from '@/components/premium/RutSection'
import { StatBand, PinnedShowcase } from './PremiumSections'

export const metadata: Metadata = generateServiceMetadata({
  title: 'Trädgårdsarbete',
  description:
    'Trädgårdsservice i Bräcke, Gällö och Pilgrimstad: gräsklippning, häckklippning, röjning och skötsel. RUT-avdrag, eget redskap, bortforsling ingår.',
  slug: 'tradgardsarbete',
  imageSrc: '/images/services/tradgardsarbete_hero.jpg',
})

export default function TradgardsarbetePage() {
  const service = getServiceBySlug('tradgardsarbete')
  if (!service) return <div>Tjänsten hittades inte</div>
  return (
    <>
      <ServiceStructuredData service={service} slug="tradgardsarbete" />
      <ServicePageTemplate
        service={service}
        afterHero={<StatBand />}
        beforeFAQ={
          <>
            <PinnedShowcase />
            {service.rutEligible && <RutSection serviceName="trädgårdsarbete" />}
          </>
        }
      />
    </>
  )
}
