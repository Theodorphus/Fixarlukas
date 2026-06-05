'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Sparkles, Droplets, Eye, Frame } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { Reveal, Parallax } from '@/components/premium/Scroll'
import { MaskText } from '@/components/memorial/MemReveal'
import { CountUp, Marquee, TiltCard, ParallaxFrame } from '@/components/premium/Effects'

/* ── Stat-band direkt efter hero ───────────────────────────────────── */
const STATS: { end: number; suffix?: string; label: string }[] = [
  { end: 50, suffix: '%', label: 'RUT-avdrag på arbetet' },
  { end: 24, suffix: 'h', label: 'Svar på din offert' },
  { end: 2, label: 'Sidor putsas: in & ut' },
  { end: 0, label: 'Ränder kvar – garanterat' },
]

export function StatBand() {
  return (
    <section className="relative -mt-px bg-forest-deep text-cream py-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <Parallax
        speed={40}
        className="pointer-events-none absolute -top-16 left-1/4 h-56 w-56 rounded-full bg-leaf/15 blur-3xl"
      >
        <span className="sr-only" />
      </Parallax>
      <div className="relative max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <Reveal key={i} delay={i * 110} variant="up">
            <div className="text-4xl sm:text-5xl font-display font-extrabold text-shimmer">
              <CountUp end={s.end} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-sm text-cream/75 leading-snug max-w-[16rem] mx-auto">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ── Pinned showcase: sticky media + scrollande steg ───────────────── */
const STEPS: { icon: typeof Eye; title: string; text: string }[] = [
  {
    icon: Droplets,
    title: 'In- och utsida',
    text: 'Jag putsar båda sidor av rutan så ljuset släpps in på riktigt – inte bara där du först tittar.',
  },
  {
    icon: Frame,
    title: 'Karmar & spröjs',
    text: 'Karmar torkas av och små spröjsrutor putsas för ett helt rent och prydligt resultat.',
  },
  {
    icon: Sparkles,
    title: 'Skonsamma medel',
    text: 'Miljövänliga rengöringsmedel som tar bort smuts och fingeravtryck utan starka kemikalier.',
  },
  {
    icon: Eye,
    title: 'Kontroll utan ränder',
    text: 'Jag synar varje ruta i motljus så att inga strimmor lämnas kvar. Kristallklart, varje gång.',
  },
]

export function PinnedShowcase() {
  return (
    <section className="bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Sticky media */}
        <div className="lg:sticky lg:top-28">
          <ParallaxFrame
            speed={50}
            className="rounded-3xl border border-gray-200 shadow-strong h-[360px] sm:h-[460px]"
            overlay={
              <div className="flex h-full flex-col justify-end p-8">
                <MaskText className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  Kristallklart
                </MaskText>
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-gold-accent">
                  ljus igen
                </span>
              </div>
            }
          >
            <MeshBackground variant="forest" />
            <Image
              src="/images/services/fonsterputs.png"
              alt="Nyputsat, kristallklart fönster"
              width={1080}
              height={1350}
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent" />
          </ParallaxFrame>
        </div>

        {/* Scrollande steg */}
        <div className="flex flex-col gap-6">
          <Reveal variant="up">
            <p className="text-brand-green font-semibold tracking-widest text-sm uppercase mb-2">
              Så går det till
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              <MaskText>Rena fönster, in i minsta detalj</MaskText>
            </h2>
          </Reveal>
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <Reveal key={i} delay={i * 90} variant="up">
                <TiltCard
                  max={6}
                  className="card-sheen flex gap-5 items-start rounded-2xl border border-gray-200/80 bg-[#F8FAFB] p-6"
                >
                  <div className="card-icon flex-shrink-0 w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center">
                    <Icon size={24} className="text-brand-green" strokeWidth={2.2} />
                  </div>
                  <div className="relative z-[2]">
                    <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
          <Reveal delay={120}>
            <Link href="/kontakt#offert">
              <Button size="lg" className="mt-2 font-bold">
                Få kostnadsfri offert
              </Button>
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20">
        <Marquee speed={34} className="py-4 border-y border-gray-200/70">
          {[
            'In- & utsida',
            'Karmar',
            'Spröjs',
            'Inga ränder',
            'Miljövänligt',
            'RUT-avdrag',
            'Villa & hem',
            'Abonnemang',
          ].map((word) => (
            <span
              key={word}
              className="mx-6 inline-flex items-center gap-3 text-xl sm:text-2xl font-display font-bold text-gray-300"
            >
              {word}
              <Sparkles size={18} className="text-brand-green/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
