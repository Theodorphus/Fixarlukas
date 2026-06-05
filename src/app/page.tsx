import type { Metadata } from 'next'
import { Receipt, Clock, MapPin, ShieldCheck } from 'lucide-react'
import { Hero } from '@/components/home/Hero'
import { USPRow } from '@/components/sections/USPRow'
import { ServicesGrid } from '@/components/home/ServicesGrid'
import { HomeCTA } from '@/components/home/HomeCTA'
import { HowItWorks } from '@/components/home/HowItWorks'
import { ResultsSection } from '@/components/home/ResultsSection'
import { LeadMagnet } from '@/components/home/LeadMagnet'
import { Finale } from '@/components/home/Finale'
import { Testimonials } from '@/components/sections/Testimonials'
import { CTABanner } from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Fixar Lukas | Fönsterputs, Trädgård & Gravstensrengöring i Bräcke',
  description:
    'Din lokala fixare i Bräcke, Gällö och Pilgrimstad. Fönsterputs, trädgårdsarbete och gravstensrengöring. RUT-avdrag, abonnemang eller enstaka besök.',
  alternates: {
    canonical: 'https://fixarlukas.se',
  },
}

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Trust-rad */}
      <USPRow
        title="Varför välja Fixar Lukas?"
        subtitle="Lokal, noggrann och personlig – jag fixar måstena runt hemmet så du slipper."
        items={[
          {
            icon: Receipt,
            title: 'RUT-avdrag',
            description:
              'Upp till 50% avdrag på fönsterputs och trädgårdsarbete. Jag sköter all administration mot Skatteverket.',
          },
          {
            icon: ShieldCheck,
            title: '3 dagars nöjdhetsgaranti',
            description:
              'Är du inte nöjd rättar jag till det kostnadsfritt. Inga dolda avgifter.',
          },
          {
            icon: Clock,
            title: 'Svar inom 24h',
            description: 'Du får ett personligt prisförslag snabbt, oftast inom ett dygn.',
          },
          {
            icon: MapPin,
            title: 'Lokal i Bräcke',
            description: 'Jag jobbar i Bräcke, Gällö och Pilgrimstad med omnejd – nära dig och din vardag.',
          },
        ]}
      />

      {/* 3. Tjänster (bildkort med scroll-in) */}
      <ServicesGrid />

      {/* 4. CTA – djup färg, abonnemang/enstaka */}
      <HomeCTA />

      {/* 5. Så funkar det – 3 steg */}
      <HowItWorks />

      {/* 6. Resultat (före/efter) */}
      <ResultsSection />

      {/* 7. Finale – "kom hem till ett fixat hem" */}
      <Finale />

      {/* 8. Lead magnet – rabattkod */}
      <LeadMagnet />

      {/* 9. Omdömen + avslutande CTA */}
      <Testimonials />
      <CTABanner />
    </>
  )
}
