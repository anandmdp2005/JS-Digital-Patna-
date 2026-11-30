import {ExternalLink, Star} from 'lucide-react';
import {STUDIO_INFO, type VerifiedPlaceInfo} from '../data/studioData';

interface GoogleReviewsSectionProps {
  verifiedPlace: VerifiedPlaceInfo | null;
  isLoadingPlace: boolean;
}

export function GoogleReviewsSection({
  verifiedPlace,
  isLoadingPlace,
}: GoogleReviewsSectionProps) {
  const displayRating = verifiedPlace?.rating ?? STUDIO_INFO.googleRating;
  const reviewCount = verifiedPlace?.userRatingCount;
  const googleReviews = verifiedPlace?.reviews ?? [];
  const mapsLink = verifiedPlace?.googleMapsUri || STUDIO_INFO.googleMapsUrl;

  return (
    <section
      id="reviews"
      className="bg-[#FAF7F2] py-20 text-[#1C1917] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Verified Google Rating Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C6229]">
              Client Trust &amp; Verified Reputation
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#1C1917] [text-wrap:balance] sm:text-5xl">
              Verified on Google Business Profile
            </h2>

            <div className="mt-8 rounded-sm border border-[#1C1917]/12 bg-[#F3EFE7] p-8">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-6xl font-semibold text-[#1C1917] tabular-nums">
                  {displayRating.toFixed(1)}
                </span>
                <span className="text-lg text-[#6B655E] tabular-nums">/ 5</span>
              </div>

              <div
                className="mt-3 flex items-center gap-1"
                aria-label={`${displayRating.toFixed(1)} out of 5 stars on Google`}
              >
                {[1, 2, 3, 4, 5].map((starIndex) => {
                  const filled = starIndex <= Math.round(displayRating);
                  return (
                    <Star
                      key={starIndex}
                      className={`h-5 w-5 ${
                        filled
                          ? 'fill-[#C59B5F] text-[#C59B5F]'
                          : 'text-[#1C1917]/20'
                      }`}
                      aria-hidden="true"
                    />
                  );
                })}
              </div>

              <p className="mt-4 text-sm font-medium text-[#1C1917] tabular-nums">
                {typeof reviewCount === 'number' && reviewCount > 0 ? (
                  <>
                    Based on {reviewCount.toLocaleString('en-IN')} verified Google
                    reviews
                  </>
                ) : isLoadingPlace ? (
                  'Syncing latest verified review count from Google Maps...'
                ) : (
                  '4.7/5 Google Rating · View live review count directly on Google Maps'
                )}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[#57514A]">
                To preserve full authenticity, JS Digital never publishes
                fabricated testimonials. All ratings and client feedback link
                directly to our official Google Maps listing.
              </p>

              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#1C1917] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F2] transition-colors hover:bg-[#332E2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
              >
                <span>Read Our Google Reviews</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Live Google Reviews from Places API (if available) or Verified Profile Card */}
          <div className="lg:col-span-7">
            {googleReviews.length > 0 ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#1C1917]/12 pb-3">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#57514A]">
                    Recent Google Reviews
                  </span>
                  <span className="text-xs text-[#6B655E]">
                    Source: Google Maps
                  </span>
                </div>
                {googleReviews.slice(0, 4).map((review, index) => (
                  <article
                    key={`${review.authorName}-${index}`}
                    className="rounded-sm border border-[#1C1917]/12 bg-white p-6"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {review.authorPhotoUri ? (
                          <img
                            src={review.authorPhotoUri}
                            alt={review.authorName}
                            referrerPolicy="no-referrer"
                            className="h-9 w-9 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFEAE0] text-xs font-semibold text-[#1C1917]">
                            {review.authorName.slice(0, 1).toUpperCase()}
                          </div>
                        )}
                        <div>
                          {review.authorUri ? (
                            <a
                              href={review.authorUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-semibold text-[#1C1917] hover:underline"
                            >
                              {review.authorName}
                            </a>
                          ) : (
                            <p className="text-sm font-semibold text-[#1C1917]">
                              {review.authorName}
                            </p>
                          )}
                          {review.relativeTime && (
                            <p className="text-xs text-[#6B655E]">
                              {review.relativeTime}
                            </p>
                          )}
                        </div>
                      </div>

                      {typeof review.rating === 'number' && (
                        <span className="font-mono text-xs font-medium text-[#8C6229] tabular-nums">
                          {review.rating.toFixed(1)} / 5
                        </span>
                      )}
                    </div>

                    {review.text && (
                      <p className="mt-4 text-sm leading-relaxed text-[#443F39]">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    )}

                    {review.googleMapsUri && (
                      <a
                        href={review.googleMapsUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#8C6229] hover:underline"
                      >
                        <span>View on Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col justify-between rounded-sm border border-[#1C1917]/12 bg-white p-8 sm:p-10">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6229]">
                    Verified Google Business Profile
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-medium text-[#1C1917]">
                    JS Digital · Kadamkuan, Patna
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#443F39]">
                    Clients across Patna rate JS Digital{' '}
                    <strong className="font-semibold text-[#1C1917]">
                      4.7 out of 5
                    </strong>{' '}
                    on Google for wedding photography, candid event coverage,
                    cinematography, and attentive studio service.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#57514A]">
                    Inspect real client photos, verified timestamps, and the
                    most up-to-date Google review count directly on our official
                    Google Maps profile.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1917]/10 pt-6">
                  <div className="text-xs text-[#6B655E]">
                    Bhattacharya More, Rajendra Path, Patna 800001
                  </div>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#8C6229] underline underline-offset-4 hover:text-[#1C1917]"
                  >
                    <span>Open Official Google Listing</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
