import { useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export function TechMarquee() {
  const shouldReduceMotion = useReducedMotion();
  const { techStrip } = portfolioData;

  return (
    <section
      aria-label="Technical skills marquee"
      className="py-10 sm:py-12 border-t border-b border-white/10 bg-[#0A0A0D] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14 mb-4">
        <p
          data-agent="Database"
          className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D]"
        >
          {techStrip.eyebrow}
        </p>
      </div>

      {shouldReduceMotion ? (
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-14 flex flex-wrap items-center gap-x-4 gap-y-2">
          {techStrip.items.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-4">
              <span className="text-lg sm:text-xl font-semibold text-[#F4F4F5]">
                {item}
              </span>
              {idx < techStrip.items.length - 1 && (
                <span aria-hidden="true" className="text-[#E8391D] text-xl">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      ) : (
        <div className="marquee-wrapper relative w-full overflow-hidden">
          <div className="animate-marquee items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex items-center shrink-0"
              >
                {techStrip.items.map((item) => (
                  <span
                    key={`${dupIndex}-${item}`}
                    className="inline-flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8"
                  >
                    <span className="text-xl sm:text-2xl font-medium tracking-tight text-[#F4F4F5] hover:text-[#E8391D] transition-colors">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xl sm:text-2xl font-bold text-[#E8391D]"
                    >
                      ·
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
