import { useState } from 'react';
import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LightboxModal, LightboxSlide } from './LightboxModal';

export function AwardsHackathonSection() {
  const { awardsAndHackathons } = portfolioData;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides: LightboxSlide[] = awardsAndHackathons.awards.map((award) => {
    const showPlaceholder = award.isPlaceholder || failedImages[award.id];
    return {
      id: award.id,
      src: showPlaceholder ? undefined : award.image,
      alt: award.alt,
      title: award.title,
      subtitle: `${award.issuer} · ${award.year}`,
      isPlaceholder: showPlaceholder,
      placeholderHint: award.placeholderHint,
    };
  });

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/10">
      <div className="mx-auto max-w-6xl">
        <p
          data-agent="QA"
          className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#E8391D] mb-3"
        >
          {awardsAndHackathons.eyebrow}
        </p>
        <h2
          data-agent="Typeset"
          className="font-display text-[clamp(2.6rem,7vw,5rem)] uppercase leading-[0.94] text-[#F4F4F5] mb-14 text-balance"
        >
          {awardsAndHackathons.headlineWhite}{' '}
          <span className="text-[#E8391D]">
            {awardsAndHackathons.headlineAccent}
          </span>
        </h2>

        {/* Certificates Grid */}
        <div className="mb-14">
          <h3 className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#A1A1AA] mb-5">
            AWARDS & CERTIFICATES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {awardsAndHackathons.awards.map((award, index) => {
              const isUnavailable = award.isPlaceholder || failedImages[award.id];
              return (
                <button
                  key={award.id}
                  type="button"
                  data-agent="Review"
                  onClick={() => setLightboxIndex(index)}
                  className="group text-left rounded-xl border border-white/10 bg-[#111115] overflow-hidden transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#E8391D] focus-visible:outline-2 focus-visible:outline-[#E8391D]"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#0D0D11] border-b border-white/10 overflow-hidden">
                    {!isUnavailable ? (
                      <img
                        src={award.image}
                        alt={award.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [award.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#14141A] to-[#0B0B0E]">
                        <Award className="h-8 w-8 text-[#E8391D] mb-3" />
                        <p className="font-display text-2xl uppercase text-[#F4F4F5]">
                          {award.title}
                        </p>
                        <p className="mt-1 font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          {award.placeholderHint}
                        </p>
                      </div>
                    )}
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 border border-white/15 text-[#F4F4F5] group-hover:border-[#E8391D] transition-colors">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex items-baseline justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold text-[#F4F4F5]">
                        {award.title}
                      </h4>
                      <p className="mt-1 font-mono-label text-xs uppercase tracking-wider text-[#A1A1AA]">
                        {award.issuer}
                      </p>
                    </div>
                    <span className="font-mono-label text-sm font-semibold text-[#E8391D] tabular-nums-display shrink-0">
                      {award.year}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hackathons & Volunteering */}
        <div>
          <h3 className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#A1A1AA] mb-5">
            HACKATHONS & VOLUNTEERING
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {awardsAndHackathons.hackathons.map((item) => (
              <article
                key={item.id}
                data-agent="Git"
                className={`rounded-xl border p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  item.isPlaceholder
                    ? 'border-dashed border-white/20 bg-[#0D0D11]'
                    : 'border-white/10 bg-[#111115] hover:border-[#E8391D]'
                }`}
              >
                <div>
                  <p className="font-mono-label text-xs uppercase tracking-wider text-[#E8391D] mb-2">
                    {item.role} <span aria-hidden="true">·</span> {item.date}
                  </p>
                  <h4 className="font-display text-2xl sm:text-3xl uppercase text-[#F4F4F5] mb-2">
                    {item.name}
                  </h4>
                  <p className="font-mono-label text-xs text-[#A1A1AA] mb-4">
                    {item.location}
                  </p>
                  <p className="text-sm leading-relaxed text-[#D4D4D8] mb-6">
                    {item.description}
                  </p>
                </div>

                {item.postUrl && item.postLabel ? (
                  <a
                    href={item.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono-label text-xs font-semibold uppercase tracking-widest text-[#E8391D] hover:text-white transition-colors min-h-[36px]"
                  >
                    <span>{item.postLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Placeholder — edit in src/data/portfolioData.ts
                  </span>
                )}
              </article>
            ))}
          </div>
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
