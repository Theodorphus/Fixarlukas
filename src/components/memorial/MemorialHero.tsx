'use client'

import Link from 'next/link'
import { MaskText, MemReveal } from './MemReveal'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { BUSINESS } from '@/lib/data/business'

/**
 * Cinematisk hero med parallax-bakgrund, maskad text-reveal och guldaccenter.
 * Bakgrundsbilden ligger som ett lager och driftar långsamt vid scroll.
 */
export function MemorialHero({ tagline }: { tagline: string }) {
  return (
    <section className="relative h-[88vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-memorial-ink">
      {/* Slate/guld gradient-mesh istället för foto */}
      <MeshBackground variant="memorial" />
      <div className="absolute inset-0 bg-gradient-to-b from-memorial-ink/60 via-transparent to-memorial-ink/85" />

      {/* Innehåll */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center text-memorial-mist">
        {/* Guld-hairline ovanför */}
        <MemReveal className="mem-fade flex items-center justify-center gap-3 mb-7">
          <span className="h-px w-10 bg-memorial-gold/70" />
          <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-memorial-gold-light font-medium">
            Med omtanke &amp; respekt
          </span>
          <span className="h-px w-10 bg-memorial-gold/70" />
        </MemReveal>

        <h1 className="font-serif-memorial text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-6">
          <MaskText>Gravstensrengöring</MaskText>
        </h1>

        <MemReveal as="p" delay={150} className="mem-fade text-lg sm:text-xl text-memorial-mist/85 max-w-2xl mx-auto leading-relaxed font-light">
          {tagline}
        </MemReveal>

        <MemReveal delay={350} className="mem-fade mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/kontakt?tjanst=gravstensrengoring#offert"
            className="px-8 py-3.5 rounded-sm bg-memorial-gold text-memorial-ink font-semibold tracking-wide hover:bg-memorial-gold-light transition-colors"
          >
            Begär offert
          </Link>
          <a
            href={`tel:${BUSINESS.phoneHref}`}
            className="px-8 py-3.5 rounded-sm border border-memorial-mist/40 text-memorial-mist font-medium hover:bg-memorial-mist/10 transition-colors"
          >
            Ring {BUSINESS.phone}
          </a>
        </MemReveal>
      </div>

      {/* Mjuk övergång nedtill */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-memorial-mist to-transparent z-10" />
    </section>
  )
}
