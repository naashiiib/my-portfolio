import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { TechMarquee } from './components/TechMarquee';
import { TrackRecordSection } from './components/TrackRecordSection';
import { AboutSection } from './components/AboutSection';
import { AwardsHackathonSection } from './components/AwardsHackathonSection';
import { GallerySection } from './components/GallerySection';
import { ContactFooter } from './components/ContactFooter';
import { AgentOverlay } from './components/AgentOverlay';

const SESSION_KEY = 'nashib_agents_enabled';

function getInitialAgentsEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReduced) return false;

  const saved = window.sessionStorage.getItem(SESSION_KEY);
  if (saved !== null) {
    return saved === 'true';
  }
  return window.innerWidth >= 768;
}

export default function App() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [agentsEnabled, setAgentsEnabled] = useState<boolean>(
    getInitialAgentsEnabled
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setAgentsEnabled(false);
    }
  }, [shouldReduceMotion]);

  const handleToggleAgents = () => {
    setAgentsEnabled((prev) => {
      const next = !prev;
      try {
        window.sessionStorage.setItem(SESSION_KEY, String(next));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08080A] text-[#F4F4F5] overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#E8391D] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgressBar />
        <Navbar />

        <main id="main-content">
          <HeroSection
            agentsActiveOnIntro={agentsEnabled && !shouldReduceMotion}
          />
          <WorkSection />
          <TechMarquee />
          <TrackRecordSection />
          <AboutSection />
          <AwardsHackathonSection />
          <GallerySection />
        </main>

        <ContactFooter />

        <AgentOverlay
          enabled={agentsEnabled}
          onToggle={handleToggleAgents}
          reducedMotion={shouldReduceMotion}
        />
      </div>
    </MotionConfig>
  );
}
