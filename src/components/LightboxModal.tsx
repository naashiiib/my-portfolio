import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  id: string;
  src?: string;
  alt: string;
  title: string;
  subtitle: string;
  isPlaceholder?: boolean;
  placeholderHint?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const activeSlide = isOpen ? slides[activeIndex] : null;
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, hasMultiple, slides.length, onClose, onChangeIndex]);

  if (!isOpen || !activeSlide || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeSlide.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#111115] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
          <div>
            <h3 className="text-sm sm:text-base font-semibold text-[#F4F4F5]">
              {activeSlide.title}
            </h3>
            <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              {activeSlide.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F4F4F5] hover:border-[#E8391D] hover:text-[#E8391D] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Viewport */}
        <div className="relative bg-[#08080A] flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[70vh]">
          {activeSlide.src && !activeSlide.isPlaceholder ? (
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              referrerPolicy="no-referrer"
              className="max-h-[68vh] w-auto object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-10 max-w-md">
              <span className="font-display text-4xl uppercase text-[#E8391D] mb-2">
                IMAGE PLACEHOLDER
              </span>
              <p className="text-sm text-[#D4D4D8] mb-2">{activeSlide.alt}</p>
              {activeSlide.placeholderHint && (
                <p className="font-mono-label text-xs text-[#A1A1AA]">
                  {activeSlide.placeholderHint}
                </p>
              )}
            </div>
          )}

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
                }
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 border border-white/15 text-white hover:border-[#E8391D] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 border border-white/15 text-white hover:border-[#E8391D] transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
