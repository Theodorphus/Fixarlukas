import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/premium/Scroll'
import { MaskText } from '@/components/memorial/MemReveal'
import { PLACEHOLDER_PHOTO } from '@/components/premium/PhotoBackground'
import { SERVICES } from '@/lib/data/services'
import { serviceIcons } from '@/lib/data/serviceIcons'

// Per-tjänst gradient (ersätter foton) – stämmer med grön premium-profil
const CARD_GRADIENT: Record<string, string> = {
  tradgardsarbete: 'from-[#1f6b3a] via-[#2E7D32] to-[#6FB37A]',
  fonsterputs: 'from-[#16432A] via-[#2E7D32] to-[#4a93c2]',
  gravstensrengoring: 'from-[#2E3338] via-[#4A525A] to-[#B8995A]',
}

export function ServicesGrid() {
  return (
    <section className="py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            <MaskText>Mina tjänster</MaskText>
          </h2>
          <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Trädgård, fönster och gravstenar – fixat med omsorg i Bräcke-trakten.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {SERVICES.map((service, i) => {
            const gradient = CARD_GRADIENT[service.slug] ?? 'from-forest via-brand-green to-leaf'
            return (
              <Reveal key={service.slug} delay={i * 120} className="h-full">
                <Link href={`/${service.slug}`} className="block h-full group">
                  <div className="overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 h-full flex flex-col bg-white border border-gray-200 hover:border-brand-green/40">
                    {/* Foto-header med ikon (TILLFÄLLIG platshållarbild) */}
                    <div className={`relative h-48 bg-gradient-to-br ${gradient} overflow-hidden`}>
                      <Image
                        src={service.photoSrc ?? PLACEHOLDER_PHOTO}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        quality={90}
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* mörk overlay så ikonen syns */}
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-forest-deep/20 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                          {serviceIcons[service.slug]}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-grow p-5 sm:p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-brand-green transition-colors duration-200">
                        {service.title}
                      </h3>
                      <p className="text-gray-700 mb-6 line-clamp-3 text-base leading-relaxed flex-grow">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.rutEligible && (
                          <Badge variant="success" className="text-xs font-semibold">RUT-avdrag</Badge>
                        )}
                        {service.ecoFriendly && (
                          <Badge variant="info" className="text-xs font-semibold">Miljövänlig</Badge>
                        )}
                      </div>

                      <div className="inline-flex items-center gap-2 text-brand-green font-bold text-base mt-auto">
                        Läs mer
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
