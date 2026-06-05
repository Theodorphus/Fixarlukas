import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { MaskText, MemReveal } from '@/components/memorial/MemReveal'

/**
 * "Kom hem till ett fixat hem" – knyter ihop tjänsterna med en känsla.
 * Gradient-mesh-bakgrund istället för foto.
 */
export function Finale() {
  return (
    <section className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <MeshBackground variant="forest" />
      <div className="absolute inset-0 bg-forest-deep/40" />

      <div className="relative z-10 max-w-2xl mx-auto text-center text-cream">
        <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5 text-cream leading-tight">
          <MaskText>Kom hem till ett fixat hem</MaskText>
        </h2>
        <MemReveal as="p" delay={150} className="mem-fade text-cream/90 text-base sm:text-lg mb-9 leading-relaxed font-light">
          Putsade fönster, en välskött trädgård och allt det där som annars skjuts upp – fixat.
          Mer tid över till sånt som faktiskt är roligt.
        </MemReveal>
        <MemReveal delay={300} className="mem-fade">
          <Link href="/kontakt#offert">
            <Button size="lg" className="font-bold shadow-xl">
              Få en offert
            </Button>
          </Link>
        </MemReveal>
      </div>
    </section>
  )
}
