import {Camera, MapPin, Phone, Upload} from 'lucide-react';
import {STUDIO_INFO, type UploadedPhoto} from '../data/studioData';

interface AboutSectionProps {
  aboutPhoto?: UploadedPhoto;
  onOpenOwnerUpload: (defaultTarget: 'hero' | 'about' | 'gallery') => void;
  onBookClick: () => void;
}

export function AboutSection({
  aboutPhoto,
  onOpenOwnerUpload,
  onBookClick,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#FAF7F2] py-20 text-[#1C1917] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Authentic studio frame */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-sm border border-[#1C1917]/15 bg-[#EFEAE0]">
              {aboutPhoto ? (
                <>
                  <img
                    src={aboutPhoto.dataUrl}
                    alt={aboutPhoto.title || 'JS Digital Studio Patna portrait'}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 text-xs text-[#FAF7F2]">
                    <span>{aboutPhoto.title || 'JS Digital Studio'}</span>
                    <button
                      type="button"
                      onClick={() => onOpenOwnerUpload('about')}
                      className="inline-flex items-center gap-1.5 font-medium text-[#E5C896] hover:underline"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Replace</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col justify-between p-8">
                  <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-4">
                    <span className="font-mono text-[11px] tracking-wider uppercase text-[#8C6229]">
                      Studio Portrait · 3:4
                    </span>
                    <Camera className="h-4 w-4 text-[#8C6229]" aria-hidden="true" />
                  </div>

                  <div className="my-auto py-12 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#1C1917]/15 bg-[#FAF7F2]">
                      <Camera className="h-6 w-6 text-[#8C6229]" aria-hidden="true" />
                    </div>
                    <p className="font-display text-2xl font-medium text-[#1C1917]">
                      JS Digital Studio Frame
                    </p>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[#57514A]">
                      Reserved for an authentic behind-the-scenes or studio
                      portrait provided by JS Digital, Patna.
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenOwnerUpload('about')}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#1C1917]/25 bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#1C1917] transition-colors hover:border-[#8C6229] hover:text-[#8C6229]"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Upload Studio Portrait</span>
                    </button>
                  </div>

                  <div className="border-t border-[#1C1917]/10 pt-4 font-mono text-[11px] text-[#6B655E]">
                    Bhattacharya More · Kadamkuan · Patna 800001
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Editorial story */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C6229]">
              About JS Digital
            </p>

            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#1C1917] [text-wrap:balance] sm:text-5xl">
              We Don&apos;t Just Take Pictures, We Preserve Emotions.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#443F39]">
              <p>
                Situated in the heart of Kadamkuan at Bhattacharya More, Patna,{' '}
                <strong className="font-semibold text-[#1C1917]">
                  JS Digital
                </strong>{' '}
                is a dedicated photography, wedding cinematography, and studio
                portraiture house serving families and couples across Bihar.
              </p>
              <p>
                From the quiet anticipation before a bridal varmala to the
                boisterous joy of family sangeets and timeless indoor studio
                portraits, our craft balances documentary restraint with
                refined editorial composition. Every celebration is approached
                with patience, calibrated lighting, and respect for cultural
                traditions.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#1C1917]/12 pt-8 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6229]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#1C1917]">
                    Studio Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#57514A]">
                    {STUDIO_INFO.addressLine1}, {STUDIO_INFO.addressLine2},{' '}
                    {STUDIO_INFO.addressLine3}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6229]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#1C1917]">
                    Direct Studio Desk
                  </p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="mt-1 inline-block text-sm font-medium text-[#1C1917] tabular-nums underline decoration-[#8C6229]/40 underline-offset-4 hover:decoration-[#8C6229]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-[#6B655E]">
                    By appointment &amp; walk-in consultations
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[#1C1917] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
              >
                Schedule a Studio Visit
              </button>
              <a
                href={STUDIO_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#1C1917]/25 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#1C1917] transition-colors hover:border-[#8C6229] hover:text-[#8C6229]"
              >
                View Studio on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
