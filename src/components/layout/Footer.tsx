import Link from 'next/link'
import { Phone, Mail, BadgeCheck } from 'lucide-react'
import { FOOTER_LINKS, SERVICES_NAV } from '@/lib/data/navigation'
import { BUSINESS } from '@/lib/data/business'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white text-[#1A1A1A] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-10">

          {/* Company Info & Contact */}
          <div>
            <h3 className="text-brand-green font-bold text-lg mb-5">{BUSINESS.name}</h3>
            <p className="text-sm mb-6 text-gray-600 leading-relaxed">
              Fönsterputs, trädgårdsarbete och gravstensrengöring i {BUSINESS.areasText}.
              Lokal, noggrann och personlig service.
            </p>

            <div className="space-y-3">
              <a href={`tel:${BUSINESS.phoneHref}`} className="flex items-center gap-3 text-sm text-gray-700 hover:text-brand-green transition-colors">
                <Phone size={16} className="text-brand-green flex-shrink-0" />
                <span>{BUSINESS.phone}</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3 text-sm text-gray-700 hover:text-brand-green transition-colors"
              >
                <Mail size={16} className="text-brand-green flex-shrink-0" />
                <span>{BUSINESS.email}</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-7 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <BadgeCheck size={15} className="text-brand-green flex-shrink-0" />
                <span>RUT-avdrag (50%)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <BadgeCheck size={15} className="text-brand-green flex-shrink-0" />
                <span>Godkänd för F-skatt</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <BadgeCheck size={15} className="text-brand-green flex-shrink-0" />
                <span>Ingen bindningstid</span>
              </div>
            </div>
          </div>

          {/* Quick Links & Services */}
          <div>
            <h4 className="text-brand-green font-semibold mb-5">Navigering</h4>
            <ul className="space-y-2 mb-8">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-600 hover:text-brand-green transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-brand-green font-semibold mb-5">Tjänster</h4>
            <ul className="space-y-2">
              {SERVICES_NAV.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="text-sm text-gray-600 hover:text-brand-green transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Area & Social */}
          <div>
            <h4 className="text-brand-green font-semibold mb-5">Information</h4>
            <div className="space-y-6">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1.5">Område</p>
                <p className="text-sm text-gray-700">
                  {BUSINESS.areas.join(', ')}
                  <br />
                  med omnejd
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1.5">Tillgänglig</p>
                <p className="text-sm text-gray-700">
                  Mån–Fre: 08:00–17:00
                  <br />
                  Helger: efter överenskommelse
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-2.5">Följ mig</p>
                <div className="flex gap-3">
                  <a
                    href={BUSINESS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-brand-green transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.991 22 12z" />
                    </svg>
                  </a>
                  <a
                    href={BUSINESS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-brand-green transition-colors"
                    aria-label="TikTok"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-200" />

        <div className="pt-6 mt-6 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} {BUSINESS.name}. Alla rättigheter förbehållna.</p>
        </div>
      </div>
    </footer>
  )
}
