import {Check, ImagePlus, Trash2, Upload, X} from 'lucide-react';
import {useEffect, useState, type ChangeEvent} from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_SLOTS,
  STUDIO_SERVICES,
  type PortfolioCategory,
  type UploadedPhoto,
} from '../data/studioData';
import {readFileAsPhoto} from '../utils/portfolioStorage';

interface OwnerUploadModalProps {
  isOpen: boolean;
  defaultTarget: 'hero' | 'about' | 'gallery';
  defaultSlotId?: string;
  defaultCategory?: PortfolioCategory;
  uploadedPhotos: UploadedPhoto[];
  ownerConfirmedServices: Record<string, boolean>;
  onClose: () => void;
  onAddPhotos: (photos: UploadedPhoto[]) => Promise<void>;
  onDeletePhoto: (id: string) => Promise<void>;
  onToggleServiceConfirm: (serviceId: string) => void;
}

export function OwnerUploadModal({
  isOpen,
  defaultTarget,
  defaultSlotId,
  defaultCategory,
  uploadedPhotos,
  ownerConfirmedServices,
  onClose,
  onAddPhotos,
  onDeletePhoto,
  onToggleServiceConfirm,
}: OwnerUploadModalProps) {
  const [target, setTarget] = useState<'hero' | 'about' | 'gallery'>(defaultTarget);
  const [slotId, setSlotId] = useState<string>(defaultSlotId || '');
  const [category, setCategory] = useState<PortfolioCategory>(
    defaultCategory || 'Wedding'
  );
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('Patna, Bihar');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTarget(defaultTarget);
    setSlotId(defaultSlotId || '');
    setCategory(defaultCategory || 'Wedding');
    setTitle('');
    setError(null);
    setStatusMessage(null);
  }, [isOpen, defaultTarget, defaultSlotId, defaultCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    setError(null);
    setStatusMessage(null);

    try {
      const nextPhotos: UploadedPhoto[] = [];
      const fileList = Array.from(files);

      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const decoded = await readFileAsPhoto(file);
        const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
        nextPhotos.push({
          id: `${target}-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          slotId: target === 'gallery' && i === 0 && slotId ? slotId : undefined,
          target,
          title:
            title.trim() ||
            baseName ||
            (target === 'hero'
              ? 'JS Digital Signature Hero Frame'
              : target === 'about'
              ? 'JS Digital Studio Portrait'
              : `${category} Showcase`),
          category,
          location: location.trim() || 'Patna, Bihar',
          dataUrl: decoded.dataUrl,
          width: decoded.width,
          height: decoded.height,
          createdAt: Date.now() + i,
        });
      }

      await onAddPhotos(nextPhotos);
      setStatusMessage(
        `${nextPhotos.length} original photograph${nextPhotos.length > 1 ? 's' : ''} saved to JS Digital portfolio.`
      );
      setTitle('');
      e.target.value = '';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload image.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="JS Digital Studio Portfolio Manager"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-white/15 bg-[#141210] p-6 text-[#FAF7F2] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C59B5F]">
              Studio Owner Workspace
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-[#FAF7F2]">
              Upload Original JS Digital Photography
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio owner workspace"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#D6CFC5] transition-colors hover:border-[#C59B5F] hover:text-[#FAF7F2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#B6AFA5]">
          Add genuine, authorized photographs captured by JS Digital. Uploaded
          images are saved locally in your browser&apos;s storage and immediately
          displayed in their original aspect ratio across the Hero, About, and
          Masonry Portfolio sections.
        </p>

        {/* Upload Configuration */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="owner-target"
              className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
            >
              Placement
            </label>
            <select
              id="owner-target"
              value={target}
              onChange={(e) =>
                setTarget(e.target.value as 'hero' | 'about' | 'gallery')
              }
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C59B5F] focus:outline-none"
            >
              <option value="gallery">Portfolio Masonry Gallery</option>
              <option value="hero">Homepage Hero Backdrop (16:9)</option>
              <option value="about">About Studio Portrait (3:4)</option>
            </select>
          </div>

          {target === 'gallery' && (
            <div>
              <label
                htmlFor="owner-category"
                className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
              >
                Category
              </label>
              <select
                id="owner-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PortfolioCategory)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C59B5F] focus:outline-none"
              >
                {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {target === 'gallery' && (
            <div>
              <label
                htmlFor="owner-slot"
                className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
              >
                Assign to Slot (Optional)
              </label>
              <select
                id="owner-slot"
                value={slotId}
                onChange={(e) => setSlotId(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:border-[#C59B5F] focus:outline-none"
              >
                <option value="">Add as new masonry item</option>
                {PORTFOLIO_SLOTS.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {slot.title} ({slot.category})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="owner-title"
              className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
            >
              Photo Title / Couple or Event Name
            </label>
            <input
              id="owner-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Patna Wedding Reception"
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7D766D] focus:border-[#C59B5F] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="owner-location"
              className="block text-xs font-semibold tracking-wider uppercase text-[#D6CFC5]"
            >
              Location
            </label>
            <input
              id="owner-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Patna, Bihar"
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7D766D] focus:border-[#C59B5F] focus:outline-none"
            />
          </div>
        </div>

        {/* File Drop/Select */}
        <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-[#C59B5F]/50 bg-[#0B0A09] px-6 py-8 text-center transition-colors hover:border-[#C59B5F] hover:bg-[#191613]">
          <ImagePlus className="h-7 w-7 text-[#C59B5F]" aria-hidden="true" />
          <span className="mt-3 text-sm font-medium text-[#FAF7F2]">
            {isProcessing
              ? 'Processing photograph...'
              : 'Select Original Photograph(s) from Device'}
          </span>
          <span className="mt-1 text-xs text-[#9C958B]">
            JPEG, PNG, or WebP · Original aspect ratio preserved
          </span>
          <input
            type="file"
            accept="image/*"
            multiple={target === 'gallery'}
            disabled={isProcessing}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>

        {error && (
          <p className="mt-3 text-xs font-medium text-rose-400" role="alert">
            {error}
          </p>
        )}
        {statusMessage && (
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>{statusMessage}</span>
          </p>
        )}

        {/* Service Confirmation Toggles */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <h3 className="font-display text-xl font-medium text-[#FAF7F2]">
            Confirm Additional Service Offerings
          </h3>
          <p className="mt-1 text-xs text-[#9C958B]">
            Services not yet evidenced in public directory records remain marked
            pending until confirmed by the studio owner or backed by uploaded
            portfolio photographs.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {STUDIO_SERVICES.filter((s) => !s.confirmedByProfile).map((service) => {
              const checked = Boolean(ownerConfirmedServices[service.id]);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onToggleServiceConfirm(service.id)}
                  className={`flex min-h-11 items-center justify-between rounded-sm border px-3.5 py-2 text-left text-xs transition-colors ${
                    checked
                      ? 'border-[#C59B5F] bg-[#C59B5F]/15 text-[#FAF7F2]'
                      : 'border-white/10 bg-[#0B0A09] text-[#B6AFA5] hover:border-white/25'
                  }`}
                >
                  <span className="font-medium">{service.title}</span>
                  <span className="font-mono text-[11px] uppercase">
                    {checked ? 'Confirmed' : 'Pending'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Uploaded Library List */}
        {uploadedPhotos.length > 0 && (
          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="font-display text-xl font-medium text-[#FAF7F2]">
              Uploaded Photographs ({uploadedPhotos.length})
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {uploadedPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="flex items-center justify-between gap-3 rounded-sm border border-white/10 bg-[#0B0A09] p-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={photo.dataUrl}
                      alt={photo.title}
                      className="h-12 w-12 shrink-0 rounded-sm object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#FAF7F2]">
                        {photo.title}
                      </p>
                      <p className="truncate text-[11px] text-[#9C958B]">
                        {photo.target.toUpperCase()} · {photo.category}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeletePhoto(photo.id)}
                    aria-label={`Remove ${photo.title}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#9C958B] transition-colors hover:bg-white/5 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#C59B5F] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#14110E] hover:bg-[#D4AE74]"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  );
}
