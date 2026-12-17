import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 bottom-0 z-40 w-[3px] bg-white/10"
    >
      <motion.div
        className="h-full w-full origin-top bg-[#E8391D]"
        style={{ scaleY: shouldReduceMotion ? scrollYProgress : scaleY }}
      />
    </div>
  );
}
