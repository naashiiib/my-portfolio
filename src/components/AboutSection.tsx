import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <p
          data-agent="Copy"
          className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D] mb-2"
        >
          {about.eyebrow}
        </p>

        <h2
          data-agent="Typeset"
          className="font-display text-[clamp(2.8rem,7vw,5rem)] uppercase leading-[0.92] text-[#F4F4F5] mb-10 text-balance"
        >
          {about.headlineWhite}
          <br />
          <span className="text-[#E8391D]">{about.headlineAccent}</span>
        </h2>

        {/* Two-column personal intro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mb-14 pb-12 border-b border-white/10">
          <p
            data-agent="Copy"
            className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]"
          >
            {about.bioLeft}
          </p>
          <p
            data-agent="Copy"
            className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]"
          >
            {about.bioRight}
          </p>
        </div>

        {/* 3-Column Bottom Grid matching reference video: Education & Skills | How I Work | Tilted Red Quote Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          {/* Column 1: Education & Skills */}
          <div className="lg:col-span-5">
            <h3
              data-agent="Database"
              className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D] mb-2"
            >
              {about.educationAndSkillsTitle}
            </h3>
            <p className="text-sm font-medium text-[#F4F4F5] mb-5">
              {about.educationLine}
            </p>

            <dl className="divide-y divide-white/10 border-t border-b border-white/10">
              {about.skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="py-3 flex items-baseline justify-between gap-4"
                >
                  <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] shrink-0">
                    {group.category}
                  </dt>
                  <dd className="text-xs sm:text-sm text-[#F4F4F5] text-right">
                    {group.values}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 2: How I Work 01-04 */}
          <div className="lg:col-span-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3
                data-agent="Layout"
                className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D]"
              >
                {about.howIWorkTitle}
              </h3>
              <span className="font-mono-label text-[10px] text-[#A1A1AA]">
                [Editable]
              </span>
            </div>

            <ol className="space-y-4">
              {about.howIWork.map((step) => (
                <li
                  key={step.number}
                  className="flex items-start gap-3.5 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono-label text-xs font-semibold text-[#E8391D] tabular-nums-display shrink-0 pt-0.5">
                    {step.number}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#F4F4F5]">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Column 3: Tilted Solid Accent Quote Card */}
          <div className="lg:col-span-3 lg:pt-2">
            <motion.blockquote
              data-agent="Palette"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className={`rounded-[4px] bg-[#E8391D] p-6 text-[#08080A] shadow-2xl ${
                shouldReduceMotion ? '' : 'lg:rotate-[1.8deg]'
              }`}
            >
              <p className="font-display text-2xl sm:text-[26px] uppercase leading-[1.04] tracking-tight mb-5">
                “{about.quoteCard.quote}”
              </p>
              <footer className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#08080A]/80">
                {about.quoteCard.attribution}
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
