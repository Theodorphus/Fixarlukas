import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { PhotoBackground } from '@/components/premium/PhotoBackground'
import { Parallax } from '@/components/premium/Scroll'
import { MaskText, MemReveal } from '@/components/memorial/MemReveal'
import { BUSINESS } from '@/lib/data/business'

export function Hero() {
  return (
    <section className="relative h-[82vh] min-h-[560px] flex items-center justify-center overflow-hidden">
      {/* Startsidans hero-foto med mjuk scroll-parallax */}
      <Parallax speed={-60} className="absolute inset-0 scale-110">
        <PhotoBackground src="/images/home/hero.png" overlay="strong" priority alt="" />
      </Parallax>

      {/* Dekorativa djup-lager */}
      <Parallax
        speed={70}
        className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-leaf/20 blur-3xl"
      >
        <span className="sr-only" />
      </Parallax>
      <Parallax
        speed={-40}
        className="pointer-events-none absolute bottom-[-5rem] right-[-3rem] h-80 w-80 rounded-full bg-gold-accent/10 blur-3xl"
      >
        <span className="sr-only" />
      </Parallax>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center text-cream">
        <MemReveal className="mem-fade mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/25">
          <Icon icon={CheckCircle} size={14} color="white" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide">
            {BUSINESS.areasText} · RUT-avdrag · svar inom 24h
          </span>
        </MemReveal>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.08] drop-shadow-sm mb-5">
          <MaskText>Ett skinande hem.</MaskText>
          <br />
          <MaskText delay={120}>Mindre stress.</MaskText>
        </h1>

        <MemReveal as="p" delay={250} className="mem-fade text-base sm:text-xl text-cream/90 max-w-2xl mx-auto leading-relaxed mb-9 font-light">
          Professionell fönsterputs, trädgårdsservice och gravstensrengöring i {BUSINESS.areasText}.
          Välj abonnemang eller enstaka besök.
        </MemReveal>

        <MemReveal delay={400} className="mem-fade flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/kontakt#offert" className="w-full sm:w-auto">
            <Button size="lg" className="shadow-xl w-full sm:w-auto">
              Få en offert
            </Button>
          </Link>
          <Link href="/tjanster" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 rounded-lg text-base sm:text-lg font-semibold border-2 border-white/70 text-white hover:bg-white/15 transition-colors">
              Mina tjänster
            </button>
          </Link>
        </MemReveal>
      </div>

      {/* Mjuk övergång nedtill mot vit sektion */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[5]" />
    </section>
  )
}
