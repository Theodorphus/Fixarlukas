'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Check, Sparkles } from 'lucide-react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/Accordion'
import { ServiceData } from '@/types/service'
import { BUSINESS } from '@/lib/data/business'
import { MeshBackground } from '@/components/premium/MeshBackground'
import { MemorialHero } from './MemorialHero'
import { Parallax } from './Parallax'
import { MaskText, MemReveal } from './MemReveal'

const PROCESS = [
  {
    title: 'Bedömning',
    text: 'Jag ser över stenens skick – material, mossa, lav och eventuella känsliga partier.',
  },
  {
    title: 'Varsam rengöring',
    text: 'Skonsamma metoder och medel anpassade för gravstenar tar bort smuts utan att skada ytan.',
  },
  {
    title: 'Textfält & detaljer',
    text: 'Inskriptionen rengörs så den blir tydligt läsbar igen. Sockel och kanter torkas av.',
  },
  {
    title: 'Bilder & återkoppling',
    text: 'Är du inte på plats skickar jag bilder före och efter så du ser resultatet.',
  },
]

export function MemorialPage({ service }: { service: ServiceData }) {
  return (
    <div className="bg-memorial-mist text-memorial-ink">
      {/* 1. Cinematisk hero */}
      <MemorialHero tagline={service.heroTagline} />

      {/* 2. Intro / empati */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <MemReveal className="mem-fade mb-6 flex justify-center">
            <span className="h-px w-16 bg-memorial-gold" />
          </MemReveal>
          <h2 className="font-serif-memorial text-3xl sm:text-4xl font-semibold leading-snug mb-6">
            <MaskText>Att vårda ett minne</MaskText>
          </h2>
          <MemReveal as="p" delay={120} className="mem-fade text-lg leading-relaxed text-memorial-slate-light font-light">
            {service.description}
          </MemReveal>
        </div>
      </section>

      {/* 3. Resultat – text/illustrerad (foton tillkommer i v2) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-memorial-gold font-medium mb-3">Resultat</p>
            <h2 className="font-serif-memorial text-3xl sm:text-4xl font-semibold">
              <MaskText>Som ny igen</MaskText>
            </h2>
          </div>

          <MemReveal className="mem-fade grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: 'Innan', text: 'Mossa, lav och åratal av smuts döljer text och yta.', dim: true },
              { label: 'Efter', text: 'Ren, värdig sten med tydligt läsbar inskription.', dim: false },
            ].map((card) => (
              <div
                key={card.label}
                className={`group relative rounded-sm overflow-hidden border p-10 min-h-[260px] flex flex-col justify-end ${
                  card.dim
                    ? 'border-memorial-slate/15 bg-memorial-slate/5'
                    : 'border-memorial-gold/40 bg-gradient-to-br from-memorial-mist to-[#efece2]'
                }`}
              >
                {/* Riktigt foto i "Efter"-kortet, varsamt nedtonat */}
                {!card.dim && (
                  <>
                    <Image
                      src="/images/services/gravsten.png"
                      alt="Ren, vårdad gravsten med tydlig inskription"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={90}
                      className="object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-memorial-ink/75 via-memorial-ink/20 to-transparent" />
                  </>
                )}
                <Sparkles
                  size={28}
                  className={`relative z-10 mb-4 ${card.dim ? 'text-memorial-slate-light/40' : 'text-memorial-gold-light'}`}
                />
                <span className={`relative z-10 text-xs tracking-[0.25em] uppercase font-medium mb-2 ${card.dim ? 'text-memorial-gold' : 'text-memorial-gold-light'}`}>
                  {card.label}
                </span>
                <p className={`relative z-10 font-serif-memorial text-xl leading-snug ${card.dim ? 'text-memorial-ink' : 'text-memorial-mist'}`}>
                  {card.text}
                </p>
              </div>
            ))}
          </MemReveal>
        </div>
      </section>

      {/* 4. Vad ingår */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-memorial-gold font-medium mb-3">Tjänsten</p>
            <h2 className="font-serif-memorial text-3xl sm:text-4xl font-semibold">
              <MaskText>Vad som ingår</MaskText>
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1">
            {service.included.map((item, i) => (
              <MemReveal
                as="li"
                key={item}
                delay={i * 80}
                className="mem-fade flex items-start gap-4 py-4 border-b border-memorial-slate/10"
              >
                <Check size={20} className="text-memorial-gold flex-shrink-0 mt-0.5" strokeWidth={2} />
                <span className="text-memorial-slate leading-relaxed">{item}</span>
              </MemReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Process – vertikal tidslinje med dekorativt parallax-element */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-memorial-slate text-memorial-mist overflow-hidden">
        {/* Dekorativ guldcirkel som driftar */}
        <Parallax speed={40} className="pointer-events-none absolute -right-24 top-10 -z-0">
          <div className="w-72 h-72 rounded-full border border-memorial-gold/20" style={{ animation: 'memDrift 8s ease-in-out infinite' }} />
        </Parallax>

        <div className="relative max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-memorial-gold-light font-medium mb-3">Så går det till</p>
            <h2 className="font-serif-memorial text-3xl sm:text-4xl font-semibold">
              <MaskText>Omsorgsfullt, steg för steg</MaskText>
            </h2>
          </div>

          <ol className="relative border-l border-memorial-gold/30 ml-3 space-y-12">
            {PROCESS.map((step, i) => (
              <MemReveal as="li" key={step.title} delay={i * 100} className="mem-fade relative pl-10">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-memorial-gold ring-4 ring-memorial-slate" />
                <h3 className="font-serif-memorial text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-memorial-mist/75 leading-relaxed font-light">{step.text}</p>
              </MemReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FAQ */}
      {service.faq && service.faq.length > 0 && (
        <section className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs tracking-[0.3em] uppercase text-memorial-gold font-medium mb-3">Frågor &amp; svar</p>
              <h2 className="font-serif-memorial text-3xl sm:text-4xl font-semibold">
                <MaskText>Vanliga frågor</MaskText>
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {service.faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-memorial-slate/15">
                  <AccordionTrigger className="text-base sm:text-lg text-memorial-ink hover:text-memorial-gold [&[data-state=open]]:text-memorial-gold py-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-memorial-slate-light leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* 7. CTA med gradient-mesh-bakgrund */}
      <section className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden bg-memorial-ink">
        <MeshBackground variant="memorial" />
        <div className="absolute inset-0 bg-memorial-ink/50" />

        <div className="relative z-10 max-w-2xl mx-auto text-center text-memorial-mist">
          <h2 className="font-serif-memorial text-3xl sm:text-4xl font-semibold mb-5">
            <MaskText>Låt mig vårda minnet</MaskText>
          </h2>
          <MemReveal as="p" delay={120} className="mem-fade text-memorial-mist/80 text-lg font-light mb-9 leading-relaxed">
            Boka en enstaka rengöring eller löpande skötsel inför högtider. Hör av dig så
            återkommer jag inom 24 timmar.
          </MemReveal>
          <MemReveal delay={250} className="mem-fade flex flex-col sm:flex-row gap-4 justify-center">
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
      </section>
    </div>
  )
}
