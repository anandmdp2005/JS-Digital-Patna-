import {ArrowDownRight, Camera, Upload} from 'lucide-react';
import {motion} from 'motion/react';
import {STUDIO_INFO, type UploadedPhoto} from '../data/studioData';

interface HeroSectionProps {
  heroPhoto?: UploadedPhoto;
  verifiedRating: number;
  verifiedReviewCount?: number;
  onExplorePortfolio: () => void;
  onBookPhotoshoot: () => void;
  onOpenOwnerUpload: (defaultTarget: 'hero' | 'about' | 'gallery') => void;
}

export function HeroSection({
  heroPhoto,
  verifiedRating,
  verifiedReviewCount,
  onExplorePortfolio,
  onBookPhotoshoot,
  onOpenOwnerUpload,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#0B0A09] text-[#FAF7F2]"
    >
      {/* Background layer: Owner-uploaded authentic hero photograph OR bespoke studio viewfinder canvas */}
      {heroPhoto ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={heroPhoto.dataUrl}
            alt={heroPhoto.title || 'JS Digital Patna signature wedding photograph'}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover animate-cinema-pan"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/60 to-[#0B0A09]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/85 via-[#0B0A09]/40 to-transparent"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Architectural obsidian lighting gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 74% 42%, rgba(197, 155, 95, 0.14) 0%, rgba(197, 155, 95, 0.03) 45%, rgba(11, 10, 9, 1) 80%)',
            }}
          />
          {/* Subtle luxury optical viewfinder & golden-ratio architectural grid */}
          <svg
            className="absolute right-[-6%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-25 sm:right-[4%] lg:h-[680px] lg:w-[680px]"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="248" stroke="#C59B5F" strokeWidth="0.75" />
            <circle
              cx="300"
              cy="300"
              r="186"
              stroke="#FAF7F2"
              strokeOpacity="0.28"
              strokeDasharray="4 6"
              strokeWidth="0.75"
            />
            <circle cx="300" cy="300" r="112" stroke="#C59B5F" strokeOpacity="0.5" strokeWidth="0.75" />
            <line x1="300" y1="20" x2="300" y2="580" stroke="#FAF7F2" strokeOpacity="0.12" strokeWidth="0.75" />
            <line x1="20" y1="300" x2="580" y2="300" stroke="#FAF7F2" strokeOpacity="0.12" strokeWidth="0.75" />
            <path d="M90 120 H130 M90 120 V160" stroke="#C59B5F" strokeWidth="1.2" />
            <path d="M510 120 H470 M510 120 V160" stroke="#C59B5F" strokeWidth="1.2" />
            <path d="M90 480 H130 M90 480 V440" stroke="#C59B5F" strokeWidth="1.2" />
            <path d="M510 480 H470 M510 480 V440" stroke="#C59B5F" strokeWidth="1.2" />
          </svg>
        </div>
      )}

      {/* Main editorial focal anchor */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="mb-5 text-xs font-medium tracking-[0.22em] uppercase text-[#C59B5F]"
            >
              JS Digital · Kadamkuan, Patna, Bihar
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
              className="font-display text-4xl font-medium leading-[1.06] tracking-tight text-[#FAF7F2] [text-wrap:balance] sm:text-6xl lg:text-7xl"
            >
              Capturing Moments. Creating Memories.
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#D6CFC5] sm:text-lg"
            >
              Every photograph tells a story. Let JS Digital capture your most
              beautiful moments and turn them into timeless memories.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-sm bg-[#C59B5F] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#14110E] whitespace-nowrap transition-colors duration-200 hover:bg-[#D4AE74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
              >
                <span>Explore Our Portfolio</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBookPhotoshoot}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-sm border border-white/25 bg-white/5 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF7F2] backdrop-blur-sm whitespace-nowrap transition-colors duration-200 hover:border-[#C59B5F] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B5F]"
              >
                <span>Book Your Photoshoot</span>
              </button>
            </motion.div>
          </div>

          {/* Right studio frame card when owner hasn't uploaded hero image yet */}
          {!heroPhoto && (
            <div className="lg:col-span-4">
              <div className="rounded-sm border border-white/15 bg-[#141210]/85 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-[11px] tracking-wider uppercase text-[#C59B5F]">
                    Hero Frame · 16:9
                  </span>
                  <Camera className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-2xl font-medium text-[#FAF7F2]">
                  Authentic Portfolio Ready
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B6AFA5]">
                  To preserve studio authenticity, JS Digital never displays stock
                  or synthetic imagery. Upload your signature wedding or couple
                  photograph to feature it full-screen here.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenOwnerUpload('hero')}
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-[#C59B5F]/50 bg-[#C59B5F]/10 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#E5C896] transition-colors hover:bg-[#C59B5F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B5F]"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>Upload Hero Photograph</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom full-width editorial credential bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B0A09]/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 text-xs text-[#C4BDB2] sm:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-[#FAF7F2] tabular-nums">
              {verifiedRating.toFixed(1)} / 5 Google Rating
              {typeof verifiedReviewCount === 'number' && verifiedReviewCount > 0
                ? ` (${verifiedReviewCount} Verified Reviews)`
                : ''}
            </span>
            <span aria-hidden="true" className="text-[#C59B5F]">
              ·
            </span>
            <span>Bhattacharya More, Kadamkuan, Patna</span>
            <span aria-hidden="true" className="text-[#C59B5F]">
              ·
            </span>
            <a
              href={STUDIO_INFO.phoneHref}
              className="tabular-nums transition-colors hover:text-[#FAF7F2]"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>

          {heroPhoto && (
            <button
              type="button"
              onClick={() => onOpenOwnerUpload('hero')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C59B5F] transition-colors hover:text-[#E5C896]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Change Hero Frame</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
