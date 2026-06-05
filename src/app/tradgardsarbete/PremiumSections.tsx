'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Leaf, Scissors, Trees, Sprout } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { Reveal, Parallax } from '@/components/premium/Scroll'
import { MaskText } from '@/components/memorial/MemReveal'
import { CountUp, Marquee, TiltCard, ParallaxFrame } from '@/components/premium/Effects'

/* ── Stat-band direkt efter hero (count-up när det syns) ───────────── */
const STATS: { end: number; suffix?: string; prefix?: string; label: string }[] = [
  { end: 50, suffix: '%', label: 'RUT-avdrag på arbetet' },
  { end: 24, suffix: 'h', label: 'Svar på din offert' },
  { end: 3, label: 'Orter: Bräcke, Gällö, Pilgrimstad' },
  { end: 8, label: 'Moment ingår i skötseln' },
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
              <CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} />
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

/* ── Pinned showcase: sticky vänsterkolumn + scrollande steg ───────── */
const STEPS: { icon: typeof Leaf; title: string; text: string }[] = [
  {
    icon: Scissors,
    title: 'Gräs & kanter',
    text: 'Jämn klippning och skarpa kanter som ramar in tomten. Med eget redskap – du håller inte med något.',
  },
  {
    icon: Trees,
    title: 'Häck & buskar',
    text: 'Spikraka häckar och formade buskar. Ris och avklipp forslas bort när jobbet är klart.',
  },
  {
    icon: Sprout,
    title: 'Rensning & röjning',
    text: 'Ogräs i rabatter, sly och igenvuxna ytor röjs bort så trädgården andas igen.',
  },
  {
    icon: Leaf,
    title: 'Löpande skötsel',
    text: 'Abonnemang under säsongen eller enstaka besök – upplägget som passar dig, ingen bindningstid.',
  },
]

export function PinnedShowcase() {
  return (
    <section className="bg-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Sticky media – "pinned" medan stegen scrollar */}
        <div className="lg:sticky lg:top-28">
          <ParallaxFrame
            speed={50}
            className="rounded-3xl border border-gray-200 shadow-strong h-[360px] sm:h-[460px]"
            overlay={
              <div className="flex h-full flex-col justify-end p-8">
                <MaskText className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  Från vildvuxet
                </MaskText>
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-gold-accent">
                  till välskött
                </span>
              </div>
            }
          >
            {/* Mesh som fallback-lager under bilden */}
            <MeshBackground variant="forest" />
            {/* AI-genererat foto (Wan) – fyller ramen, optimeras till WebP av Next */}
            <Image
              src="/images/services/tradgard-showcase.png"
              alt="Välskött svensk trädgård med nyklippt gräsmatta och formklippt häck"
              width={1080}
              height={1350}
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="absolute inset-0 h-full w-full object-cover"
              priority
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
              <MaskText>En trädgård i ordning, steg för steg</MaskText>
            </h2>
          </Reveal>
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <Reveal key={i} delay={i * 90} variant="up">
                <TiltCard
                  max={6}
                  className="card-sheen flex gap-5 items-start rounded-2xl border border-gray-200/80 bg-[#F9FBF8] p-6"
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

      {/* Marquee med nyckelord */}
      <div className="mt-20">
        <Marquee speed={34} className="py-4 border-y border-gray-200/70">
          {[
            'Gräsklippning',
            'Häckklippning',
            'Ogräsrensning',
            'Slyröjning',
            'Beskärning',
            'Lövkrattning',
            'Bortforsling',
            'Abonnemang',
          ].map((word) => (
            <span
              key={word}
              className="mx-6 inline-flex items-center gap-3 text-xl sm:text-2xl font-display font-bold text-gray-300"
            >
              {word}
              <Leaf size={18} className="text-brand-green/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
