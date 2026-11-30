import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Upload,
  X,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_SLOTS,
  type PortfolioCategory,
  type PortfolioSlot,
  type UploadedPhoto,
} from '../data/studioData';

interface PortfolioSectionProps {
  uploadedPhotos: UploadedPhoto[];
  onOpenOwnerUpload: (
    defaultTarget: 'hero' | 'about' | 'gallery',
    slotId?: string,
    category?: PortfolioCategory
  ) => void;
}

interface DisplayGalleryItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  location: string;
  aspectClass: string;
  lensSpec: string;
  photo?: UploadedPhoto;
  slot?: PortfolioSlot;
}

export function PortfolioSection({
  uploadedPhotos,
  onOpenOwnerUpload,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryPhotos = useMemo(
    () => uploadedPhotos.filter((p) => p.target === 'gallery'),
    [uploadedPhotos]
  );

  // Merge uploaded photos into their assigned slots, plus any additional uploaded gallery photos
  const allDisplayItems = useMemo<DisplayGalleryItem[]>(() => {
    const usedPhotoIds = new Set<string>();

    const slotItems: DisplayGalleryItem[] = PORTFOLIO_SLOTS.map((slot) => {
      const matched = galleryPhotos.find((p) => p.slotId === slot.id);
      if (matched) {
        usedPhotoIds.add(matched.id);
      }
      return {
        id: matched ? matched.id : slot.id,
        title: matched ? matched.title : slot.title,
        category: matched ? matched.category : slot.category,
        location: matched ? matched.location : slot.location,
        aspectClass: slot.aspectClass,
        lensSpec: slot.lensSpec,
        photo: matched,
        slot,
      };
    });

    const extraItems: DisplayGalleryItem[] = galleryPhotos
      .filter((p) => !usedPhotoIds.has(p.id))
      .map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        location: p.location,
        aspectClass: 'aspect-auto',
        lensSpec: 'Original JS Digital Photograph',
        photo: p,
      }));

    return [...extraItems, ...slotItems];
  }, [galleryPhotos]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return allDisplayItems;
    return allDisplayItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allDisplayItems]);

  // Only actual uploaded photographs open in the full-screen lightbox
  const lightboxPhotos = useMemo(
    () => filteredItems.filter((item) => Boolean(item.photo)),
    [filteredItems]
  );

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxPhotos[lightboxIndex] ?? null : null;

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    if (lightboxPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
    );
  }, [lightboxPhotos.length]);

  const handleNext = useCallback(() => {
    if (lightboxPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % lightboxPhotos.length
    );
  }, [lightboxPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleCloseLightbox, handlePrev, handleNext]);

  return (
    <section
      id="portfolio"
      className="bg-[#0B0A09] py-20 text-[#FAF7F2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C59B5F]">
              Portfolio &amp; Gallery
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#FAF7F2] [text-wrap:balance] sm:text-5xl">
              Curated Visual Stories from Patna
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B6AFA5]">
              This gallery strictly displays authentic photographs created and
              uploaded by JS Digital. No stock imagery or synthetic portraits
              are ever substituted.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenOwnerUpload('gallery')}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#C59B5F] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#14110E] whitespace-nowrap transition-colors hover:bg-[#D4AE74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Upload Original Photos</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by photography category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-10 rounded-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B5F] ${
                  isActive
                    ? 'bg-[#FAF7F2] text-[#0B0A09]'
                    : 'border border-white/15 bg-transparent text-[#C4BDB2] hover:border-[#C59B5F]/60 hover:text-[#FAF7F2]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery */}
        <div className="mt-10 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {filteredItems.map((item) => {
            if (item.photo) {
              const photoIdx = lightboxPhotos.findIndex((p) => p.id === item.id);
              return (
                <figure
                  key={item.id}
                  className="group relative break-inside-avoid overflow-hidden rounded-sm border border-white/10 bg-[#141210]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(photoIdx)}
                    aria-label={`Open ${item.title} in full-screen viewer`}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B5F]"
                  >
                    <img
                      src={item.photo.dataUrl}
                      alt={`${item.title} — ${item.category} photography by JS Digital Patna`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#141210] px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="truncate font-display text-lg font-medium text-[#FAF7F2]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#A39C92]">
                          {item.category} · {item.location}
                        </p>
                      </div>
                      <Expand
                        className="h-4 w-4 shrink-0 text-[#C59B5F] transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </figure>
              );
            }

            // Awaiting Owner Original Photograph Frame
            return (
              <div
                key={item.id}
                className={`relative flex break-inside-avoid flex-col justify-between overflow-hidden rounded-sm border border-dashed border-white/20 bg-[#141210] p-6 ${item.aspectClass}`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-medium text-[#C59B5F]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#8A8379]">
                    Awaiting Original
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center py-6 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5">
                    <Camera className="h-5 w-5 text-[#C59B5F]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#FAF7F2]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#9C958B]">
                    Original JS Digital photograph requested from studio owner for{' '}
                    {item.category.toLowerCase()} showcase.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenOwnerUpload('gallery', item.slot?.id, item.category)
                    }
                    className="mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-[#C59B5F]/45 bg-[#C59B5F]/10 px-4 py-2 text-[11px] font-semibold tracking-wider uppercase text-[#E5C896] transition-colors hover:bg-[#C59B5F]/20"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Photo to Slot</span>
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-[#7D766D]">
                  <span>{item.location}</span>
                  <span>{item.lensSpec}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {activeLightboxItem?.photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505]/96 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-display text-2xl font-medium text-[#FAF7F2]">
                {activeLightboxItem.title}
              </p>
              <p className="text-xs text-[#A39C92]">
                {activeLightboxItem.category} · {activeLightboxItem.location} · JS
                Digital Patna
              </p>
            </div>
            <button
              type="button"
              onClick={handleCloseLightbox}
              aria-label="Close full-screen photo viewer"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-white/5 text-[#FAF7F2] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            {lightboxPhotos.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-black/60 text-[#FAF7F2] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={activeLightboxItem.photo.dataUrl}
              alt={activeLightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] max-w-full rounded-sm object-contain shadow-2xl"
            />

            {lightboxPhotos.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-black/60 text-[#FAF7F2] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="text-center font-mono text-xs text-[#9C958B] tabular-nums">
            {(lightboxIndex ?? 0) + 1} / {lightboxPhotos.length} · Press ESC to
            close
          </div>
        </div>
      )}
    </section>
  );
}
