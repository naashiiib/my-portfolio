import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LightboxModal, LightboxSlide } from './LightboxModal';

export function GallerySection() {
  const { gallery } = portfolioData;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides: LightboxSlide[] = gallery.items.map((item) => {
    const showPlaceholder = item.isPlaceholder || failedImages[item.id];
    return {
      id: item.id,
      src: showPlaceholder ? undefined : item.src,
      alt: item.alt,
      title: item.caption,
      subtitle: item.year,
      isPlaceholder: showPlaceholder,
      placeholderHint: item.placeholderHint,
    };
  });

  const getSpanClasses = (span: string) => {
    switch (span) {
      case 'hero':
        return 'md:col-span-2 md:row-span-2 min-h-[320px] sm:min-h-[420px]';
      case 'tall':
        return 'md:col-span-1 md:row-span-2 min-h-[260px]';
      case 'wide':
        return 'md:col-span-2 md:row-span-1 min-h-[220px]';
      default:
        return 'md:col-span-1 md:row-span-1 min-h-[220px]';
    }
  };

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10">
      <div className="mx-auto max-w-6xl">
        <p
          data-agent="Layout"
          className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#E8391D] mb-3"
        >
          {gallery.eyebrow}
        </p>
        <h2
          data-agent="Typeset"
          className="font-display text-[clamp(2.6rem,7vw,5rem)] uppercase leading-[0.94] text-[#F4F4F5] mb-12 text-balance"
        >
          {gallery.headlineWhite}{' '}
          <span className="text-[#E8391D]">{gallery.headlineAccent}</span>
        </h2>

        {/* Asymmetric 5-slot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[210px] gap-4 sm:gap-5">
          {gallery.items.map((item, index) => {
            const isUnavailable = item.isPlaceholder || failedImages[item.id];
            return (
              <button
                key={item.id}
                type="button"
                data-agent={index === 0 ? 'Palette' : 'Layout'}
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden rounded-xl border text-left transition-[transform,border-color] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#E8391D] ${getSpanClasses(
                  item.layoutSpan
                )} ${
                  isUnavailable
                    ? 'border-dashed border-white/20 bg-[#0D0D11] hover:border-[#E8391D]'
                    : 'border-white/10 bg-[#111115] hover:border-[#E8391D]'
                }`}
              >
                {!isUnavailable ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#14141A] to-[#0B0B0E]">
                    <Camera className="h-6 w-6 text-[#E8391D] mb-2.5" />
                    <p className="font-mono-label text-xs uppercase tracking-wider text-[#F4F4F5]">
                      {item.caption}
                    </p>
                    <p className="mt-1 font-mono-label text-[11px] text-[#A1A1AA]">
                      {item.placeholderHint}
                    </p>
                  </div>
                )}

                {/* Scrim + Caption */}
                {!isUnavailable && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12">
                    <p className="text-sm font-medium text-[#F4F4F5]">
                      {item.caption}
                    </p>
                    <p className="font-mono-label text-[11px] text-[#A1A1AA]">
                      {item.year}
                    </p>
                  </div>
                )}

                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 border border-white/15 text-[#F4F4F5] opacity-80 group-hover:opacity-100 group-hover:border-[#E8391D] transition-all">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <LightboxModal
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
