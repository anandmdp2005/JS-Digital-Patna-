import {ArrowRight, CheckCircle2, Clock} from 'lucide-react';
import {
  STUDIO_SERVICES,
  type PortfolioCategory,
  type StudioService,
  type UploadedPhoto,
} from '../data/studioData';

interface ServicesSectionProps {
  uploadedPhotos: UploadedPhoto[];
  ownerConfirmedServices: Record<string, boolean>;
  onSelectServiceForBooking: (serviceTitle: string) => void;
  onOpenOwnerUpload: () => void;
}

export function ServicesSection({
  uploadedPhotos,
  ownerConfirmedServices,
  onSelectServiceForBooking,
  onOpenOwnerUpload,
}: ServicesSectionProps) {
  const uploadedCategories = new Set<PortfolioCategory>(
    uploadedPhotos.filter((p) => p.target === 'gallery').map((p) => p.category)
  );

  const isServiceConfirmed = (service: StudioService): boolean => {
    if (service.confirmedByProfile) return true;
    if (ownerConfirmedServices[service.id]) return true;
    if (uploadedCategories.has(service.category)) return true;
    return false;
  };

  return (
    <section
      id="services"
      className="border-t border-[#1C1917]/10 bg-[#F3EFE7] py-20 text-[#1C1917] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1C1917]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C6229]">
              Our Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#1C1917] [text-wrap:balance] sm:text-5xl">
              Crafted Coverage for Weddings, Portraits &amp; Milestones
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#57514A] lg:text-right">
              Core wedding, candid, cinematography, event, and studio portrait
              offerings are verified from JS Digital&apos;s business profile;
              specialty packages can be confirmed directly by the studio owner.
            </p>
            <button
              type="button"
              onClick={onOpenOwnerUpload}
              className="text-xs font-semibold tracking-wider uppercase text-[#8C6229] underline underline-offset-4 transition-colors hover:text-[#1C1917]"
            >
              Owner: Confirm Services &amp; Portfolio
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STUDIO_SERVICES.map((service) => {
            const confirmed = isServiceConfirmed(service);
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-sm border border-[#1C1917]/12 bg-[#FAF7F2] p-7 transition-colors duration-200 hover:border-[#8C6229]/50"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#8C6229] tabular-nums">
                      {service.index}.
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        confirmed ? 'text-[#2D5A3D]' : 'text-[#786D5F]'
                      }`}
                    >
                      {confirmed ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Confirmed Studio Offering</span>
                        </>
                      ) : (
                        <>
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pending Owner Confirmation</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-medium text-[#1C1917] sm:text-[26px]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#57514A]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1C1917]/10 pt-4">
                  <span className="text-xs text-[#6B655E]">
                    Category: {service.category} · Patna &amp; Outstation
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.title)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#1C1917] transition-colors group-hover:text-[#8C6229]"
                  >
                    <span>Book Service</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
