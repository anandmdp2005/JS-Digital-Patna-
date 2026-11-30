import {useMapsLibrary} from '@vis.gl/react-google-maps';
import {useEffect} from 'react';
import type {VerifiedPlaceInfo} from '../data/studioData';

interface PlacesBusinessSyncProps {
  onResolved: (info: VerifiedPlaceInfo) => void;
  onLoadingChange: (loading: boolean) => void;
}

export function PlacesBusinessSync({
  onResolved,
  onLoadingChange,
}: PlacesBusinessSyncProps) {
  const placesLib = useMapsLibrary('places');

  useEffect(() => {
    if (!placesLib?.Place) return;

    let cancelled = false;

    async function fetchStudioProfile() {
      onLoadingChange(true);
      try {
        const {places} = await placesLib!.Place.searchByText({
          textQuery: 'JS Digital Bhattacharya More Kadamkuan Patna Bihar 800001',
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'rating',
            'userRatingCount',
            'reviews',
            'googleMapsURI',
          ],
          maxResultCount: 1,
          region: 'IN',
          language: 'en',
        });

        if (cancelled) return;

        const match = places?.[0];
        if (!match) return;

        const loc = match.location;
        const coords = loc
          ? {
              lat: typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat),
              lng: typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng),
            }
          : undefined;

        interface PlaceReviewShape {
          authorAttribution?: {
            displayName?: string;
            uri?: string;
            photoUri?: string;
          };
          rating?: number;
          relativePublishTimeDescription?: string;
          text?: string;
          googleMapsURI?: string;
        }

        const rawReviews = (match.reviews ?? []) as unknown as PlaceReviewShape[];
        const mappedReviews =
          rawReviews.length > 0
            ? rawReviews
                .filter((r) => Boolean(r.text || r.rating))
                .map((r) => ({
                  authorName: r.authorAttribution?.displayName || 'Google User',
                  authorUri: r.authorAttribution?.uri,
                  authorPhotoUri: r.authorAttribution?.photoUri,
                  rating: typeof r.rating === 'number' ? r.rating : undefined,
                  relativeTime: r.relativePublishTimeDescription,
                  text: r.text ?? undefined,
                  googleMapsUri: r.googleMapsURI ?? undefined,
                }))
            : undefined;

        onResolved({
          placeId: match.id,
          displayName: match.displayName ?? undefined,
          formattedAddress: match.formattedAddress ?? undefined,
          location: coords,
          rating: typeof match.rating === 'number' ? match.rating : undefined,
          userRatingCount:
            typeof match.userRatingCount === 'number'
              ? match.userRatingCount
              : undefined,
          googleMapsUri: match.googleMapsURI ?? undefined,
          reviews: mappedReviews,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('QuotaExceeded') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        if (!cancelled) {
          onLoadingChange(false);
        }
      }
    }

    void fetchStudioProfile();

    return () => {
      cancelled = true;
    };
  }, [placesLib, onResolved, onLoadingChange]);

  return null;
}
