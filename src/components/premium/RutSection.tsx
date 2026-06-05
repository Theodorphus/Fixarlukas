'use client'

import Link from 'next/link'
import { Receipt, FileCheck, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { Reveal, Parallax } from '@/components/premium/Scroll'
import { CountUp } from '@/components/premium/Effects'
import { BUSINESS } from '@/lib/data/business'

interface RutSectionProps {
  /** Tjänstens namn i gemener, t.ex. "trädgårdsarbete". */
  serviceName: string
}

/**
 * RUT-avdrag-sektion: stor animerad 50%-siffra, vänster-till-höger reveal
 * och mjuk parallax-bakgrund. Visas på tjänster som är RUT-berättigade.
 */
export function RutSection({ serviceName }: RutSectionProps) {
  return (
    <section className="relative overflow-hidden bg-forest-deep text-cream py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      {/* Mjuk mesh-parallax i bakgrunden */}
      <Parallax speed={-40} className="absolute inset-0 scale-110">
        <MeshBackground variant="forest" />
      </Parallax>
      <Parallax
        speed={60}
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gold-accent/15 blur-3xl"
      >
        <span className="sr-only" />
      </Parallax>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Vänster: stor siffra som räknas upp */}
        <Reveal variant="left">
          <p className="text-gold-accent font-semibold tracking-widest text-sm uppercase mb-3">
            RUT-avdrag
          </p>
          <div className="flex items-end gap-3">
            <span className="font-display text-7xl sm:text-8xl font-extrabold leading-none text-shimmer">
              <CountUp end={50} suffix="%" />
            </span>
            <span className="mb-3 text-xl text-cream/80 font-light">avdrag</span>
          </div>
          <p className="mt-4 text-lg text-cream/85 max-w-md leading-relaxed">
            {serviceName.charAt(0).toUpperCase() + serviceName.slice(1)} ger upp till 50 % RUT-avdrag
            på arbetskostnaden – det dras direkt på fakturan, så du betalar bara halva.
          </p>
        </Reveal>

        {/* Höger: tre steg, reveal från höger */}
        <Reveal variant="right" delay={120}>
          <ul className="space-y-5">
            {[
              {
                icon: Receipt,
                title: 'Dras direkt på fakturan',
                text: 'Du ser avdraget på en gång – inga blanketter att fylla i själv.',
              },
              {
                icon: FileCheck,
                title: 'Jag sköter administrationen',
                text: BUSINESS.rutAdminText,
              },
              {
                icon: Wallet,
                title: 'Inga dolda avgifter',
                text: BUSINESS.noHiddenFees,
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <li
                  key={item.title}
                  className="card-lift flex gap-4 items-start rounded-2xl bg-white/8 backdrop-blur-md border border-white/15 p-5"
                >
                  <div className="card-icon flex-shrink-0 w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                    <Icon size={22} className="text-gold-accent" strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-cream/75 leading-relaxed">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <Reveal delay={260}>
            <Link href="/kontakt#offert">
              <Button size="lg" variant="secondary" className="mt-6 font-bold shadow-xl">
                Få offert med RUT-avdrag
              </Button>
            </Link>
          </Reveal>
        </Reveal>
      </div>
    </section>
  )
}
