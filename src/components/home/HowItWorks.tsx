import { Reveal } from '@/components/premium/Scroll'
import { MaskText } from '@/components/memorial/MemReveal'

const STEG = [
  {
    nr: '1',
    title: 'Välj tjänst',
    description: 'Trädgård, fönster eller gravsten – berätta vad du behöver hjälp med.',
  },
  {
    nr: '2',
    title: 'Välj upplägg',
    description: 'Abonnemang eller enstaka besök – du bestämmer, ingen bindningstid.',
  },
  {
    nr: '3',
    title: 'Njut av resultatet',
    description: 'Jag fixar jobbet ordentligt och du får ett färdigt, fint resultat.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface-green">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
            <MaskText>Så enkelt går det till</MaskText>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Från första kontakt till klart resultat – tre enkla steg.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEG.map((steg, i) => (
            <Reveal key={steg.nr} variant="up" delay={i * 120}>
              <div className="flex flex-col items-center text-center">
                <div className="float-icon w-14 h-14 rounded-full bg-brand-green text-white flex items-center justify-center text-xl font-bold shadow-md mb-5" style={{ animationDelay: `${i * 0.8}s` }}>
                  {steg.nr}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{steg.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">{steg.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
