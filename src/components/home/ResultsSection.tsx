import { Sparkles, Leaf, HeartHandshake } from 'lucide-react'
import { Reveal } from '@/components/premium/Scroll'
import { MaskText } from '@/components/memorial/MemReveal'

/**
 * Resultat/trygghet utan foton – tre löften med scroll-reveal.
 * (Riktiga före/efter-bilder kan läggas till i v2 när Lukas levererar foton.)
 */
const LOFTEN = [
  {
    icon: Sparkles,
    title: 'Resultat som syns',
    text: 'Kristallklara fönster, spikraka häckar och rena ytor. Jag lämnar inget halvgjort.',
  },
  {
    icon: HeartHandshake,
    title: 'Samma person varje gång',
    text: 'Du har alltid med mig att göra – ingen växande lista av okända ansikten.',
  },
  {
    icon: Leaf,
    title: 'Varsamt & lokalt',
    text: 'Skonsamma metoder, eget redskap och bortforsling. Allt nära dig i Bräcke-trakten.',
  },
]

export function ResultsSection() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-brand-green font-semibold mb-3">Mitt löfte</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            <MaskText>Snyggt gjort – varje gång</MaskText>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOFTEN.map((l, i) => (
            <Reveal key={l.title} variant="up" delay={i * 120} className="h-full">
              <div className="card-lift card-sheen h-full rounded-2xl border border-gray-200 bg-cream/40 p-8">
                <div className="card-icon relative z-[2] w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center mb-5">
                  <l.icon className="text-brand-green" size={24} />
                </div>
                <h3 className="relative z-[2] font-bold text-gray-900 text-lg mb-2">{l.title}</h3>
                <p className="relative z-[2] text-gray-600 leading-relaxed text-sm">{l.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
