import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  Check,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {
  buildWhatsAppUrl,
  STUDIO_INFO,
  type VerifiedPlaceInfo,
} from '../data/studioData';

interface ContactMapSectionProps {
  hasMapsApiKey: boolean;
  verifiedPlace: VerifiedPlaceInfo | null;
}

function InteractiveStudioMap({
  studioCoords,
  verifiedPlace,
  mapsUrl,
}: {
  studioCoords: {lat: number; lng: number};
  verifiedPlace: VerifiedPlaceInfo | null;
  mapsUrl: string;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const apiIsLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();

  const mapsFailed =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  if (mapsFailed || !apiIsLoaded) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#141210] p-8 text-[#FAF7F2]">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-xs uppercase text-[#C59B5F]">
            Google Maps Location Preview
          </span>
          <MapPin className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
        </div>

        <div className="my-auto max-w-md">
          <p className="font-display text-3xl font-medium text-[#FAF7F2]">
            JS Digital Studio
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#C4BDB2]">
            {STUDIO_INFO.fullAddress}
          </p>
          <p className="mt-3 font-mono text-xs text-[#9C958B]">
            {mapsFailed
              ? 'Open verified studio pin directly in Google Maps for live turn-by-turn navigation.'
              : 'Loading interactive Google Map...'}
          </p>
        </div>

        <div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#C59B5F] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#14110E] hover:bg-[#D4AE74]"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Open Pin in Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      center={studioCoords}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="h-full w-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={studioCoords}
        title="JS Digital — Kadamkuan, Patna"
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#1C1917"
          borderColor="#C59B5F"
          glyphColor="#C59B5F"
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setInfoOpen(false)}
          maxWidth={260}
        >
          <div className="p-1 text-[#1C1917]">
            <p className="text-sm font-semibold">
              {verifiedPlace?.displayName || STUDIO_INFO.name}
            </p>
            <p className="mt-1 text-xs leading-snug text-[#443F39]">
              {verifiedPlace?.formattedAddress ||
                '3rd Floor, Chandan Still, JS Digital Apartments, Bhattacharya More, Kadamkuan, Patna 800001'}
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-[#8C6229] underline"
            >
              Open in Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function ContactMapSection({
  hasMapsApiKey,
  verifiedPlace,
}: ContactMapSectionProps) {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  const studioCoords =
    verifiedPlace?.location ?? STUDIO_INFO.defaultCoordinates;
  const mapsUrl = verifiedPlace?.googleMapsUri || STUDIO_INFO.googleMapsUrl;

  const handleQuickContact = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactNote.trim()) {
      setContactError('Please enter your name and message.');
      return;
    }
    setContactError(null);
    setContactSent(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#1C1917]/10 bg-[#F3EFE7] py-20 text-[#1C1917] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C6229]">
            Contact &amp; Studio Location
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#1C1917] [text-wrap:balance] sm:text-5xl">
            Visit JS Digital in Kadamkuan, Patna
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: Address, Direct Call/WhatsApp & Quick Contact Form */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-sm border border-[#1C1917]/12 bg-[#FAF7F2] p-7">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#8C6229]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#1C1917]">
                      {STUDIO_INFO.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#443F39]">
                      {STUDIO_INFO.addressLine1}
                      <br />
                      {STUDIO_INFO.addressLine2}
                      <br />
                      {STUDIO_INFO.addressLine3}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#1C1917]/10 pt-5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6229]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#6B655E]">
                      Telephone
                    </p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-[#1C1917] tabular-nums hover:text-[#8C6229]"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#1C1917] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Studio</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello JS Digital Patna, I have an inquiry about your photography services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#1C1917]/25 bg-white px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#1C1917] transition-colors hover:border-[#8C6229] hover:text-[#8C6229]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="rounded-sm border border-[#1C1917]/12 bg-[#FAF7F2] p-7">
              <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                Send a Quick Message
              </h3>

              {contactSent ? (
                <div className="mt-4 space-y-4">
                  <p className="flex items-center gap-2 text-sm font-medium text-[#2D5A3D]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message ready to send to JS Digital.</span>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello JS Digital Patna,\nName: ${contactName}\n${
                          contactPhone ? `Phone: ${contactPhone}\n` : ''
                        }Message: ${contactNote}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#25D366] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0B140E]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSent(false);
                        setContactName('');
                        setContactPhone('');
                        setContactNote('');
                      }}
                      className="text-xs font-medium text-[#57514A] underline underline-offset-4"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleQuickContact}
                  noValidate
                  className="mt-4 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#443F39]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 min-h-11 w-full rounded-sm border border-[#1C1917]/20 bg-white px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#8A8379] focus:border-[#8C6229] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#443F39]"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91"
                      className="mt-1.5 min-h-11 w-full rounded-sm border border-[#1C1917]/20 bg-white px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#8A8379] focus:border-[#8C6229] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#443F39]"
                    >
                      Inquiry *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={contactNote}
                      onChange={(e) => setContactNote(e.target.value)}
                      placeholder="How can we help with your upcoming celebration or portrait?"
                      className="mt-1.5 w-full rounded-sm border border-[#1C1917]/20 bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8A8379] focus:border-[#8C6229] focus:outline-none"
                    />
                  </div>
                  {contactError && (
                    <p role="alert" className="text-xs font-medium text-rose-700">
                      {contactError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#1C1917] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right column: Interactive Google Map + Get Directions */}
          <div className="flex flex-col justify-between rounded-sm border border-[#1C1917]/12 bg-[#FAF7F2] p-4 sm:p-5 lg:col-span-7">
            <div className="relative h-[420px] w-full overflow-hidden rounded-sm border border-[#1C1917]/10 bg-[#E6E0D5] lg:h-[520px]">
              {hasMapsApiKey ? (
                <InteractiveStudioMap
                  studioCoords={studioCoords}
                  verifiedPlace={verifiedPlace}
                  mapsUrl={mapsUrl}
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-[#141210] p-8 text-[#FAF7F2]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono text-xs uppercase text-[#C59B5F]">
                      Google Maps Location Preview
                    </span>
                    <MapPin className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
                  </div>

                  <div className="my-auto max-w-md">
                    <p className="font-display text-3xl font-medium text-[#FAF7F2]">
                      JS Digital Studio
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#C4BDB2]">
                      {STUDIO_INFO.fullAddress}
                    </p>
                    <p className="mt-3 font-mono text-xs text-[#9C958B]">
                      Open verified studio pin directly in Google Maps for live
                      turn-by-turn navigation.
                    </p>
                  </div>

                  <div>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#C59B5F] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#14110E] hover:bg-[#D4AE74]"
                    >
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      <span>Open Pin in Google Maps</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1 pt-1">
              <div className="text-xs text-[#57514A]">
                Opposite Ashish Lok Apartment · Bhattacharya More, Rajendra Path,
                Kadamkuan, Patna
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#1C1917] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
