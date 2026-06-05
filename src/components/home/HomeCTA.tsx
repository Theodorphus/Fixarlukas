import Link from 'next/link'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { MaskText, MemReveal } from '@/components/memorial/MemReveal'

/**
 * CTA-sektion med gradient-mesh som ger ögat en paus efter tjänste-korten.
 * Två knappar styr offertformulärets förvalda upplägg via query-param.
 */
export function HomeCTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <MeshBackground variant="forest" />
      <div className="absolute inset-0 bg-forest-deep/40" />
      <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
        <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4 text-white leading-tight">
          <MaskText>Redo att checka av måsten?</MaskText>
        </h2>
        <MemReveal as="p" delay={150} className="mem-fade text-white/85 text-base sm:text-lg mb-8 font-light">
          Välj det som passar dig – återkommande hjälp eller ett enstaka besök.
        </MemReveal>
        <MemReveal delay={300} className="mem-fade flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/kontakt?upplagg=abonnemang#offert"
            className="px-8 py-3.5 rounded-lg bg-white text-dark-section font-bold hover:bg-white/90 transition-colors"
          >
            Starta abonnemang
          </Link>
          <Link
            href="/kontakt?upplagg=enstaka#offert"
            className="px-8 py-3.5 rounded-lg border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors"
          >
            Boka enstaka tjänst
          </Link>
        </MemReveal>
      </div>
    </section>
  )
}
