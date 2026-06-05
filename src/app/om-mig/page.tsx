import { Metadata } from 'next'
import Link from 'next/link'
import { Leaf, Sparkles, Heart, ShieldCheck } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { PhotoBackground } from '@/components/premium/PhotoBackground'
import { MaskText, MemReveal } from '@/components/memorial/MemReveal'
import { Reveal } from '@/components/ui/Reveal'
import { BUSINESS } from '@/lib/data/business'

export const metadata: Metadata = {
  title: 'Om mig – Lukas, din lokala fixare i Bräcke',
  description:
    'Bakom Fixar Lukas står Lukas Uhlgren. Lokal, noggrann och pålitlig fönsterputs, trädgårdsarbete och gravstensrengöring i Bräcke, Gällö och Pilgrimstad.',
  openGraph: {
    title: 'Om mig | Fixar Lukas',
    description:
      'Lokal fixare i Bräcke-trakten. Fönsterputs, trädgårdsarbete och gravstensrengöring med personlig service.',
    url: `${BUSINESS.siteUrl}/om-mig`,
  },
  alternates: {
    canonical: `${BUSINESS.siteUrl}/om-mig`,
  },
}

const VARDEN = [
  {
    icon: Sparkles,
    title: 'Noggrann',
    description: 'Jag gör aldrig något halvarbetat. Varje uppdrag får min fulla fokus.',
  },
  {
    icon: Heart,
    title: 'Personlig',
    description: 'Du har alltid med samma person att göra – mig. Enkelt och tryggt.',
  },
  {
    icon: Leaf,
    title: 'Skonsam',
    description: 'Miljövänliga medel där det går, och varsamma metoder som skyddar dina ytor.',
  },
  {
    icon: ShieldCheck,
    title: 'Trygg',
    description:
      'Godkänd för F-skatt. Jag sköter all RUT-administration mot Skatteverket – inga dolda avgifter, ingen bindningstid.',
  },
]

export default function OmMig() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Startsida', href: '/' }, { label: 'Om mig' }]} />

      {/* Hero */}
      <section className="relative overflow-hidden text-cream min-h-[480px] flex items-center py-28 px-4 sm:px-6 lg:px-8">
        <PhotoBackground src="/images/home/hero.png" overlay="medium" objectPosition="center 35%" priority alt="" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <MaskText>Hej, jag heter Lukas</MaskText>
          </h1>
          <MemReveal as="p" delay={150} className="mem-fade text-xl text-cream/90 font-light">
            {BUSINESS.motto}.
          </MemReveal>
          <MemReveal as="p" delay={300} className="mem-fade text-base text-cream/70 mt-3">
            Din lokala fixare i {BUSINESS.areasText}.
          </MemReveal>
        </div>
      </section>

      {/* Berättelse + värden */}
      <SectionWrapper>
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
              <MaskText>Lite om mig</MaskText>
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Jag är Lukas och driver Fixar Lukas. Jag hjälper privatpersoner i Bräcke-trakten med det
              som behöver fixas runt hemmet – fönsterputs, trädgårdsarbete och gravstensrengöring.
              Tanken är enkel: <strong className="text-gray-800">det ska vara enkelt att ha det fint</strong>,
              utan att du ska behöva ringa runt till flera firmor.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              Jag har ADHD och autism, och jag ser det som min styrka i jobbet. ADHD ger mig kraften att
              jobba hårt och orka göra det där lilla extra. Autismen är min kvalitetskontroll – jag ser
              detaljerna andra missar och blir inte nöjd förrän allt är riktigt gjort.
            </p>
            <p className="text-lg text-gray-600 mb-4 font-medium text-gray-800">
              ”ADHD ger kraften att jobba hårt. Autismen garanterar att resultatet blir perfekt.”
            </p>
            <p className="text-lg text-gray-600">
              När du anlitar mig är det jag som dyker upp, gör jobbet ordentligt och ser till att du blir
              nöjd. Du kan boka enstaka besök eller teckna ett abonnemang för löpande skötsel – helt utan
              bindningstid. Och skulle något inte bli bra rättar jag till det kostnadsfritt inom
              {' '}{BUSINESS.guaranteeDays} dagar.
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Det här står jag för</h3>
            <ul className="space-y-5">
              {VARDEN.map((v) => (
                <li key={v.title} className="flex gap-4">
                  <v.icon className="text-brand-green flex-shrink-0 mt-0.5" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">{v.title}</h4>
                    <p className="text-gray-600 text-sm">{v.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="text-center">
          <Link href="/kontakt#offert">
            <Button size="lg" className="font-bold">
              Få en kostnadsfri offert
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </>
  )
}
