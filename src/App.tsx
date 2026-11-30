import {APIProvider} from '@vis.gl/react-google-maps';
import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BookingSection} from './components/BookingSection';
import {ContactMapSection} from './components/ContactMapSection';
import {Footer} from './components/Footer';
import {GoogleReviewsSection} from './components/GoogleReviewsSection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {OwnerUploadModal} from './components/OwnerUploadModal';
import {PlacesBusinessSync} from './components/PlacesBusinessSync';
import {PortfolioSection} from './components/PortfolioSection';
import {ServicesSection} from './components/ServicesSection';
import {
  STUDIO_INFO,
  type PortfolioCategory,
  type UploadedPhoto,
  type VerifiedPlaceInfo,
} from './data/studioData';
import {
  deleteStoredPhoto,
  loadOwnerConfirmedServices,
  loadStoredPhotos,
  saveOwnerConfirmedServices,
  saveStoredPhoto,
} from './utils/portfolioStorage';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ||
  (typeof process !== 'undefined' ? process.env.GOOGLE_MAPS_API_KEY : '') ||
  ((globalThis as Record<string, unknown>).GOOGLE_MAPS_API_KEY as
    | string
    | undefined) ||
  '';

export default function App() {
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhoto[]>([]);
  const [ownerConfirmedServices, setOwnerConfirmedServices] = useState<
    Record<string, boolean>
  >(() => loadOwnerConfirmedServices());

  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<
    string | undefined
  >(undefined);

  const [ownerModalState, setOwnerModalState] = useState<{
    isOpen: boolean;
    target: 'hero' | 'about' | 'gallery';
    slotId?: string;
    category?: PortfolioCategory;
  }>({
    isOpen: false,
    target: 'gallery',
  });

  const [verifiedPlace, setVerifiedPlace] = useState<VerifiedPlaceInfo | null>(
    null
  );
  const [isLoadingPlace, setIsLoadingPlace] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    void loadStoredPhotos().then(setUploadedPhotos);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleOpenOwnerUpload = useCallback(
    (
      target: 'hero' | 'about' | 'gallery' = 'gallery',
      slotId?: string,
      category?: PortfolioCategory
    ) => {
      setOwnerModalState({
        isOpen: true,
        target,
        slotId,
        category,
      });
    },
    []
  );

  const handleAddPhotos = useCallback(async (newPhotos: UploadedPhoto[]) => {
    for (const photo of newPhotos) {
      await saveStoredPhoto(photo);
    }
    const refreshed = await loadStoredPhotos();
    setUploadedPhotos(refreshed);
  }, []);

  const handleDeletePhoto = useCallback(async (id: string) => {
    await deleteStoredPhoto(id);
    const refreshed = await loadStoredPhotos();
    setUploadedPhotos(refreshed);
  }, []);

  const handleToggleServiceConfirm = useCallback((serviceId: string) => {
    setOwnerConfirmedServices((prev) => {
      const next = {...prev, [serviceId]: !prev[serviceId]};
      saveOwnerConfirmedServices(next);
      return next;
    });
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (serviceTitle: string) => {
      setSelectedServiceForBooking(serviceTitle);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  const heroPhoto = uploadedPhotos.find((p) => p.target === 'hero');
  const aboutPhoto = uploadedPhotos.find((p) => p.target === 'about');
  const hasMapsApiKey = Boolean(GOOGLE_MAPS_API_KEY.trim());

  const pageContent = (
    <div className="min-h-screen bg-[#0B0A09] text-[#FAF7F2]">
      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {hasMapsApiKey && (
        <PlacesBusinessSync
          onResolved={setVerifiedPlace}
          onLoadingChange={setIsLoadingPlace}
        />
      )}

      <Navbar onBookClick={() => scrollToSection('booking')} />

      <main>
        <HeroSection
          heroPhoto={heroPhoto}
          verifiedRating={verifiedPlace?.rating ?? STUDIO_INFO.googleRating}
          verifiedReviewCount={verifiedPlace?.userRatingCount}
          onExplorePortfolio={() => scrollToSection('portfolio')}
          onBookPhotoshoot={() => scrollToSection('booking')}
          onOpenOwnerUpload={(target) => handleOpenOwnerUpload(target)}
        />

        <AboutSection
          aboutPhoto={aboutPhoto}
          onOpenOwnerUpload={(target) => handleOpenOwnerUpload(target)}
          onBookClick={() => scrollToSection('booking')}
        />

        <ServicesSection
          uploadedPhotos={uploadedPhotos}
          ownerConfirmedServices={ownerConfirmedServices}
          onSelectServiceForBooking={handleSelectServiceForBooking}
          onOpenOwnerUpload={() => handleOpenOwnerUpload('gallery')}
        />

        <PortfolioSection
          uploadedPhotos={uploadedPhotos}
          onOpenOwnerUpload={handleOpenOwnerUpload}
        />

        <GoogleReviewsSection
          verifiedPlace={verifiedPlace}
          isLoadingPlace={isLoadingPlace}
        />

        <BookingSection selectedServiceTitle={selectedServiceForBooking} />

        <ContactMapSection
          hasMapsApiKey={hasMapsApiKey}
          verifiedPlace={verifiedPlace}
        />
      </main>

      <Footer />

      <OwnerUploadModal
        isOpen={ownerModalState.isOpen}
        defaultTarget={ownerModalState.target}
        defaultSlotId={ownerModalState.slotId}
        defaultCategory={ownerModalState.category}
        uploadedPhotos={uploadedPhotos}
        ownerConfirmedServices={ownerConfirmedServices}
        onClose={() =>
          setOwnerModalState((prev) => ({...prev, isOpen: false}))
        }
        onAddPhotos={handleAddPhotos}
        onDeletePhoto={handleDeletePhoto}
        onToggleServiceConfirm={handleToggleServiceConfirm}
      />
    </div>
  );

  if (hasMapsApiKey) {
    return (
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        language="en"
        region="IN"
        libraries={['places', 'marker']}
      >
        {pageContent}
      </APIProvider>
    );
  }

  return pageContent;
}
