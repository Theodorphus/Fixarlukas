import { Metadata } from 'next'
import { MemorialPage } from '@/components/memorial/MemorialPage'
import { ServiceStructuredData } from '@/components/seo/ServiceStructuredData'
import { getServiceBySlug } from '@/lib/data/services'
import { generateServiceMetadata } from '@/lib/utils/seo'

export const metadata: Metadata = generateServiceMetadata({
  title: 'Gravstensrengöring',
  description:
    'Varsam gravstensrengöring i Bräcke, Gällö och Pilgrimstad. Jag tar bort mossa, lav och smuts och återställer textens läsbarhet med omtanke.',
  slug: 'gravstensrengoring',
  imageSrc: '/images/services/gravstensrengoring_hero.jpg',
})

export default function GravstensrengoringPage() {
  const service = getServiceBySlug('gravstensrengoring')
  if (!service) return <div>Tjänsten hittades inte</div>
  return (
    <>
      <ServiceStructuredData service={service} slug="gravstensrengoring" />
      <MemorialPage service={service} />
    </>
  )
}
