import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { CountUpNumber } from './CountUpNumber';

export function TrackRecordSection() {
  const shouldReduceMotion = useReducedMotion();
  const { trackRecord } = portfolioData;

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-14 border-b border-white/10">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Headline + Huge Count-Up Accent Number with period */}
        <div className="lg:col-span-5">
          <p
            data-agent="Index"
            className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D] mb-2"
          >
            {trackRecord.eyebrow}
          </p>
          <h2
            data-agent="Typeset"
            className="font-display text-[clamp(2.8rem,6.5vw,4.75rem)] uppercase leading-[0.92] text-[#F4F4F5] mb-6 text-balance"
          >
            {trackRecord.headlineWhite}
            <br />
            <span className="text-[#E8391D]">{trackRecord.headlineAccent}</span>
          </h2>

          <div data-agent="Motion" className="inline-flex flex-col">
            <span className="font-display text-[clamp(5.2rem,13vw,8.5rem)] leading-[0.86] text-[#E8391D]">
              <CountUpNumber value={trackRecord.bigNumber} padZero suffix="." />
            </span>
            <span className="mt-3 font-mono-label text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
              {trackRecord.bigNumberLabel}
            </span>
          </div>
        </div>

        {/* Right: Timeline List with Year Right-Aligned */}
        <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
          {trackRecord.items.map((item, idx) => (
            <motion.div
              key={item.id}
              data-agent={idx % 2 === 0 ? 'Layout' : 'Copy'}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="py-5 sm:py-6 flex items-start justify-between gap-6"
            >
              <div className="max-w-xl">
                <h3 className="text-base sm:text-lg font-semibold text-[#F4F4F5] mb-1">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
              <span className="font-mono-label text-sm sm:text-base font-semibold text-[#E8391D] shrink-0 tabular-nums-display">
                {item.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
