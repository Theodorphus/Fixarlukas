import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { MaskText } from '@/components/memorial/MemReveal'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { Reveal, Parallax } from '@/components/premium/Scroll'
import { BUSINESS } from '@/lib/data/business'

/**
 * CTA BANNER — Light green call-to-action med mjuk mesh-bakgrund + parallax-dekor
 */
export function CTABanner() {
  return (
    <section className="relative overflow-hidden border-t border-[#DDEEE0] py-12 sm:py-24 px-4 sm:px-6 lg:px-8">
      {/* Mjuk grädde-mesh som driver långsamt vid scroll */}
      <Parallax speed={-30} className="absolute inset-0 scale-110">
        <MeshBackground variant="cream" />
      </Parallax>
      {/* Dekorativ orb med egen takt */}
      <Parallax
        speed={50}
        className="pointer-events-none absolute -top-20 right-[-3rem] h-64 w-64 rounded-full bg-brand-green/10 blur-3xl"
      >
        <span className="sr-only" />
      </Parallax>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <Reveal as="p" className="text-brand-green font-semibold tracking-widest text-sm uppercase mb-4">
          Kostnadsfri offert
        </Reveal>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold mb-4 sm:mb-5 tracking-tight text-[#1A1A1A]">
          <MaskText>Redo att checka av måsten?</MaskText>
        </h2>
        <Reveal as="p" delay={120} className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
          Hör av dig idag för en kostnadsfri offert. 3 dagars nöjdhetsgaranti, inga dolda avgifter
          och ingen bindningstid.
        </Reveal>

        <Reveal delay={220} className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/kontakt#offert" className="w-full sm:w-auto">
            <Button size="lg" className="font-bold w-full sm:w-auto sm:px-10">
              Få kostnadsfri offert
            </Button>
          </Link>
          <a
            href={`tel:${BUSINESS.phoneHref}`}
            className="inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 px-6 py-3 text-base sm:text-lg text-brand-green border-2 border-brand-green hover:bg-brand-green hover:text-white hover:-translate-y-0.5 active:bg-brand-green-dark"
          >
            Ring mig: {BUSINESS.phone}
          </a>
        </Reveal>

        <p className="text-gray-400 text-sm mt-6 sm:mt-8 tracking-wide">
          Tillgänglig mån–fre, 08:00–17:00
        </p>
      </div>
    </section>
  )
}
