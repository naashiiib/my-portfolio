import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { CountUpNumber } from './CountUpNumber';
import { TypewriterText } from './TypewriterText';

export function WorkSection() {
  const shouldReduceMotion = useReducedMotion();
  const { work } = portfolioData;

  return (
    <section
      id="work"
      className="py-20 sm:py-28 px-5 sm:px-8 lg:px-14 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Row: Headline on left, Summary + 3 counters on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-6">
            <p
              data-agent="Layout"
              className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#E8391D] mb-2"
            >
              {work.eyebrow}
            </p>
            <h2
              data-agent="Typeset"
              data-typewrite-id="work-heading"
              className="font-display text-[clamp(2.8rem,7vw,5.2rem)] uppercase leading-[0.92] text-[#F4F4F5] text-balance"
            >
              {work.headlineWhite}
              <br />
              <span className="text-[#E8391D]">{work.headlineAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p
              data-agent="Copy"
              className="max-w-xl text-sm sm:text-base leading-relaxed text-[#A1A1AA]"
            >
              {work.summary}
            </p>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
              {work.counters.map((counter) => (
                <div key={counter.id} data-agent={counter.agent}>
                  <div className="font-display text-3xl sm:text-4xl leading-none text-[#F4F4F5]">
                    <CountUpNumber
                      value={counter.value}
                      padZero={counter.padZero}
                    />
                    <span className="text-[#E8391D]">.</span>
                  </div>
                  <p className="mt-1.5 font-mono-label text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    {counter.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Two-Column Project Cards matching crisp dark video layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {work.projects.map((project, index) => (
            <motion.article
              key={project.id}
              data-agent={index === 0 ? 'Frontend' : 'Review'}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className={`group relative flex flex-col justify-between rounded-[4px] border p-6 sm:p-8 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 ${
                project.isPlaceholder
                  ? 'border-dashed border-white/15 bg-[#0C0C10] hover:border-[#E8391D]'
                  : 'border-white/12 bg-[#0F0F13] hover:border-[#E8391D]'
              }`}
            >
              <div>
                {/* Top row: Big Accent Number + Monospace Meta */}
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <span className="font-display text-4xl sm:text-5xl leading-none text-[#E8391D] tabular-nums-display">
                    {project.number}
                  </span>
                  <p className="font-mono-label text-[11px] uppercase tracking-widest text-[#A1A1AA] text-right">
                    {project.role} <span aria-hidden="true">·</span> {project.date}
                  </p>
                </div>

                {/* Typewriter Title */}
                <h3
                  data-agent="Typeset"
                  data-typewrite-id={`project-title-${project.id}`}
                  className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#F4F4F5] mb-3"
                >
                  <TypewriterText
                    text={project.title}
                    speedMs={40}
                    startEmpty={!shouldReduceMotion}
                    typewriteId={`project-title-${project.id}`}
                  />
                </h3>

                {/* Typewriter Description */}
                <p
                  data-agent="Copy"
                  data-typewrite-id={`project-desc-${project.id}`}
                  className="text-sm leading-relaxed text-[#D4D4D8] mb-7 min-h-[4.25rem]"
                >
                  <TypewriterText
                    text={project.description}
                    speedMs={16}
                    delayMs={180}
                    startEmpty={!shouldReduceMotion}
                    typewriteId={`project-desc-${project.id}`}
                  />
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  {project.stack.join(' · ')}
                </p>

                {project.linkUrl && project.linkLabel ? (
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center font-mono-label text-xs font-semibold uppercase tracking-widest text-[#E8391D] hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                  >
                    {project.linkLabel}
                  </a>
                ) : (
                  <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    {project.placeholderNote || 'Coming Soon'}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
