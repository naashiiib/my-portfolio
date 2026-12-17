import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { TypewriterText } from './TypewriterText';
import { CountUpNumber } from './CountUpNumber';

interface HeroSectionProps {
  agentsActiveOnIntro: boolean;
}

export function HeroSection({ agentsActiveOnIntro }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Differential scroll parallax (compositor transform only)
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 55]);

  const { hero } = portfolioData;
  const introDelay = agentsActiveOnIntro && !shouldReduceMotion ? 0.55 : 0;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[94vh] pt-24 pb-16 sm:pt-28 sm:pb-20 px-5 sm:px-8 lg:px-14 overflow-hidden flex items-center"
    >
      {/* Giant full-width red-to-black "PORTFOLIO" backdrop behind portrait */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: introDelay * 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ y: shouldReduceMotion ? 0 : backdropY }}
        className="pointer-events-none absolute inset-x-0 top-16 sm:top-12 lg:top-8 z-0 flex justify-center lg:justify-end lg:pr-[6%] select-none overflow-hidden"
      >
        <span className="font-display text-[clamp(5.2rem,21vw,17.5rem)] uppercase leading-[0.82] tracking-tight bg-gradient-to-b from-[#E8391D] via-[#8E1C0B] to-[#08080A] bg-clip-text text-transparent">
          {hero.backdropWord}
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          {/* Left Column: Greeting, Typing Name, Condensed Role, Intro, CTA, Status */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-start lg:pb-8"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: introDelay * 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: introDelay + 0.1 }}
              data-agent="Copy"
              className="text-sm sm:text-base font-medium text-[#E4E4E7] mb-2"
            >
              {hero.greeting}
            </motion.p>

            <h1
              data-agent="Typeset"
              data-typewrite-id="hero-name"
              className="font-display text-[clamp(3.75rem,10vw,6.25rem)] uppercase leading-[0.88] tracking-tight text-[#F4F4F5] mb-3"
            >
              <TypewriterText
                text={hero.name}
                accentDot
                startOnMount
                startEmpty={agentsActiveOnIntro}
                speedMs={75}
                delayMs={Math.round((introDelay + 0.2) * 1000)}
                keepCaret
                typewriteId="hero-name"
              />
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: introDelay + 0.45 }}
              data-agent="Palette"
              data-typewrite-id="hero-role"
              className="font-display text-2xl sm:text-3xl uppercase leading-[1.02] tracking-wide text-[#E8391D] mb-5"
            >
              <TypewriterText
                text={hero.role}
                startOnMount
                startEmpty={agentsActiveOnIntro}
                speedMs={24}
                delayMs={Math.round((introDelay + 0.65) * 1000)}
                typewriteId="hero-role"
              />
            </motion.p>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: introDelay + 0.7 }}
              data-agent="Copy"
              className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#D4D4D8] mb-7"
            >
              {hero.intro}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: introDelay + 0.85 }}
              className="mb-8"
            >
              <a
                href={hero.ctaHref}
                data-agent="Motion"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#E8391D] px-5 py-3 font-mono-label text-xs font-semibold uppercase tracking-widest text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#ff4b2b] min-h-[42px]"
              >
                {hero.ctaLabel}
              </a>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: introDelay + 1.0 }}
              data-agent="Index"
              className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]"
            >
              {hero.statusLine}
            </motion.p>
          </motion.div>

          {/* Center: Cut-Out Portrait standing in front of PORTFOLIO */}
          <div className="lg:col-span-5 flex justify-center items-end">
            <motion.div
              data-agent="Layout"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: introDelay + 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ y: shouldReduceMotion ? 0 : portraitY }}
              className="relative w-full max-w-[360px] sm:max-w-[430px] aspect-[3/4] flex items-end justify-center select-none"
            >
              <img
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                width={800}
                height={1067}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain drop-shadow-[0_28px_50px_rgba(0,0,0,0.9)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08080A] via-[#08080A]/75 to-transparent"
              />
            </motion.div>
          </div>

          {/* Right Edge: Floating Accent Red Count-Up Numbers */}
          <motion.aside
            aria-label="Key milestones"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: introDelay + 0.75 }}
            className="lg:col-span-2 flex flex-row lg:flex-col justify-between lg:justify-end gap-4 lg:gap-7 lg:pb-8 shrink-0"
          >
            {hero.metrics.map((metric) => (
              <div
                key={metric.id}
                data-agent={metric.agent}
                className="text-left lg:text-right"
              >
                <div className="font-display text-4xl sm:text-5xl leading-none text-[#E8391D]">
                  <CountUpNumber
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    padZero={metric.padZero}
                  />
                </div>
                <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] max-w-[105px] lg:ml-auto leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
