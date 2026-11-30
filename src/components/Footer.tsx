import {ExternalLink, MapPin, MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppUrl, STUDIO_INFO, STUDIO_SERVICES} from '../data/studioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B0A09] text-[#C4BDB2]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-3xl font-semibold tracking-wide text-[#FAF7F2]"
            >
              JS Digital
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9C958B]">
              Luxury wedding photography, candid storytelling, cinematography,
              and fine-art studio portraiture in Kadamkuan, Patna, Bihar.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:border-[#C59B5F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
                <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello JS Digital Patna, I would like to connect regarding photography.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:border-[#C59B5F]"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#C59B5F]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FAF7F2]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                {label: 'Home', href: '#home'},
                {label: 'About Studio', href: '#about'},
                {label: 'Services', href: '#services'},
                {label: 'Portfolio', href: '#portfolio'},
                {label: 'Google Reviews', href: '#reviews'},
                {label: 'Book Photoshoot', href: '#booking'},
                {label: 'Contact', href: '#contact'},
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#C59B5F]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Photography services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FAF7F2]">
              Photography Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {STUDIO_SERVICES.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#C59B5F]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Google Maps */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FAF7F2]">
              Patna Studio
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#9C958B]">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#C59B5F]"
                aria-hidden="true"
              />
              <p>{STUDIO_INFO.fullAddress}</p>
            </div>
            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C59B5F] underline underline-offset-4 hover:text-[#E5C896]"
            >
              <span>Open Google Maps Location</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7D766D] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {STUDIO_INFO.name}, Patna. All rights reserved.
          </p>
          <p>
            Map features powered by Google Maps and subject to{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#C4BDB2]"
            >
              Google Maps End User Terms
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
