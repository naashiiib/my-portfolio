import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

interface AgentCursorState {
  id: string;
  x: number;
  y: number;
  targetRect: { left: number; top: number; width: number; height: number } | null;
  verb: string;
  showBox: boolean;
}

interface AgentOverlayProps {
  enabled: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
}

export function AgentOverlay({
  enabled,
  onToggle,
  reducedMotion,
}: AgentOverlayProps) {
  const isLowEndDevice = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return (navigator.hardwareConcurrency || 8) <= 4;
  }, []);

  const activeAgents = useMemo(() => {
    return isLowEndDevice
      ? portfolioData.agents.slice(0, 6)
      : portfolioData.agents;
  }, [isLowEndDevice]);

  const [cursors, setCursors] = useState<Record<string, AgentCursorState>>({});
  const lastTypeTriggerRef = useRef<Record<string, number>>({});
  const activeBoxesRef = useRef<string[]>([]);

  useEffect(() => {
    if (!enabled || reducedMotion) {
      setCursors({});
      return;
    }

    const pickVisibleTargets = (): HTMLElement[] => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>('[data-agent]')
      );
      const vh = window.innerHeight;
      const inView = nodes.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 12 && rect.height > 12 && rect.bottom > 48 && rect.top < vh - 48;
      });
      return inView.length > 0 ? inView : nodes.slice(0, 10);
    };

    const initCursors = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const initial: Record<string, AgentCursorState> = {};
      activeAgents.forEach((agent, i) => {
        initial[agent.id] = {
          id: agent.id,
          x: Math.round(((i % 4) + 0.5) * (vw / 4.2)),
          y: Math.round((Math.floor(i / 4) + 0.55) * (vh / 3.4)),
          targetRect: null,
          verb: agent.verb,
          showBox: false,
        };
      });
      setCursors(initial);
    };

    initCursors();

    let stepIndex = 0;
    const hopAgent = (agentIndex: number, showSelectionBox: boolean) => {
      const agent = activeAgents[agentIndex];
      if (!agent) return;
      const targets = pickVisibleTargets();
      if (targets.length === 0) return;

      const preferred = targets.filter(
        (el) => el.dataset.agent?.toLowerCase() === agent.name.toLowerCase()
      );
      const pool = preferred.length > 0 ? preferred : targets;
      const target = pool[Math.floor(Math.random() * pool.length)];
      const rect = target.getBoundingClientRect();

      const wobbleX = (Math.random() - 0.5) * 26;
      const wobbleY = (Math.random() - 0.5) * 18;
      const clampedX = Math.max(
        16,
        Math.min(window.innerWidth - 130, rect.left + rect.width * 0.42 + wobbleX)
      );
      const clampedY = Math.max(
        56,
        Math.min(window.innerHeight - 68, rect.top + rect.height * 0.48 + wobbleY)
      );

      // Show up to 4 crisp wireframe boxes at a time like the reference video
      if (showSelectionBox) {
        activeBoxesRef.current = [
          ...activeBoxesRef.current.filter((id) => id !== agent.id),
          agent.id,
        ].slice(-4);
      }

      const typewriteId = target.dataset.typewriteId;
      if (typewriteId && showSelectionBox) {
        const now = Date.now();
        const last = lastTypeTriggerRef.current[typewriteId] || 0;
        if (now - last > 8500) {
          lastTypeTriggerRef.current[typewriteId] = now;
          window.dispatchEvent(
            new CustomEvent('agent-typewrite', { detail: { id: typewriteId } })
          );
        }
      }

      setCursors((prev) => {
        const next: Record<string, AgentCursorState> = { ...prev };
        Object.keys(next).forEach((key) => {
          if (!activeBoxesRef.current.includes(key)) {
            next[key] = { ...next[key], showBox: false, targetRect: null };
          }
        });
        next[agent.id] = {
          id: agent.id,
          x: clampedX,
          y: clampedY,
          targetRect: showSelectionBox
            ? {
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
              }
            : null,
          verb: agent.verb,
          showBox: showSelectionBox,
        };
        return next;
      });
    };

    // Fast intro wireframe sweep across Hero targets
    const introTimeout = setTimeout(() => {
      activeAgents.forEach((_, idx) => {
        setTimeout(() => hopAgent(idx, idx < 4), idx * 95);
      });
    }, 120);

    // Continuous staggered loop
    const tickInterval = setInterval(() => {
      const idx = stepIndex % activeAgents.length;
      stepIndex += 1;
      hopAgent(idx, stepIndex % 2 === 0);
    }, isLowEndDevice ? 850 : 520);

    const handleScroll = () => {
      activeBoxesRef.current = [];
      setCursors((prev) => {
        const next: Record<string, AgentCursorState> = {};
        for (const key of Object.keys(prev)) {
          next[key] = { ...prev[key], showBox: false, targetRect: null };
        }
        return next;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(introTimeout);
      clearInterval(tickInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [enabled, reducedMotion, activeAgents, isLowEndDevice]);

  return (
    <>
      {/* Non-blocking visual cursor & wireframe selection overlay */}
      {enabled && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {activeAgents.map((agent) => {
            const state = cursors[agent.id];
            if (!state) return null;

            return (
              <div key={agent.id}>
                {/* Crisp blue wireframe box with 4 corner handles */}
                {state.showBox && state.targetRect && (
                  <div
                    style={{
                      transform: `translate3d(${state.targetRect.left - 6}px, ${
                        state.targetRect.top - 6
                      }px, 0)`,
                      width: state.targetRect.width + 12,
                      height: state.targetRect.height + 12,
                    }}
                    className="fixed left-0 top-0 border border-[#38BDF8]/75 bg-[#38BDF8]/[0.03] transition-opacity duration-150"
                  >
                    <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 bg-[#38BDF8]" />
                    <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-[#38BDF8]" />
                    <span className="absolute -left-[3px] -bottom-[3px] h-1.5 w-1.5 bg-[#38BDF8]" />
                    <span className="absolute -right-[3px] -bottom-[3px] h-1.5 w-1.5 bg-[#38BDF8]" />
                  </div>
                )}

                {/* Colored SVG cursor + name chip + action sub-tag */}
                <motion.div
                  initial={false}
                  animate={{ x: state.x, y: state.y }}
                  transition={{
                    type: 'spring',
                    stiffness: 165,
                    damping: 23,
                    mass: 0.65,
                  }}
                  className="fixed left-0 top-0 will-change-transform"
                >
                  <svg
                    width="17"
                    height="19"
                    viewBox="0 0 18 20"
                    fill="none"
                    className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                  >
                    <path
                      d="M1.5 1.5L16 9.2L9.4 11.4L6.8 18L1.5 1.5Z"
                      fill={agent.color}
                      stroke="#08080A"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="ml-3 -mt-1 flex items-center gap-1">
                    <span
                      style={{ backgroundColor: agent.color }}
                      className="inline-block rounded-full px-2 py-0.5 font-mono-label text-[10px] font-semibold text-[#08080A] shadow-md whitespace-nowrap"
                    >
                      {agent.name}
                    </span>
                    {state.showBox && (
                      <span className="inline-block rounded-full border border-white/15 bg-[#101014]/90 px-1.5 py-0.5 font-mono-label text-[9px] text-[#E4E4E7] shadow-md whitespace-nowrap">
                        {state.verb}
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      )}

      {/* Centered Fixed Bottom Agent Pill matching reference video */}
      <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-3 max-w-full">
        <div
          role="region"
          aria-label="Simulated 12-agent visual effect controls"
          className="pointer-events-auto flex items-center gap-2.5 sm:gap-3 rounded-full border border-white/15 bg-[#101014]/95 backdrop-blur-md pl-3.5 pr-1.5 py-1.5 shadow-2xl"
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full shrink-0 ${
              enabled && !reducedMotion
                ? 'bg-emerald-400 animate-pulse'
                : 'bg-[#71717A]'
            }`}
          />
          <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-wider text-[#E4E4E7] whitespace-nowrap">
            {reducedMotion
              ? 'REDUCED MOTION'
              : enabled
              ? '12 AGENTS LIVE | AGENTS ON'
              : '12 AGENTS | AGENTS OFF'}
          </span>

          {!reducedMotion && (
            <button
              type="button"
              onClick={onToggle}
              className={`rounded-full px-3 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-white transition-colors min-h-[28px] whitespace-nowrap shrink-0 ${
                enabled
                  ? 'bg-[#E8391D] hover:bg-[#ff4b2b]'
                  : 'bg-white/15 hover:bg-[#E8391D]'
              }`}
            >
              {enabled ? 'STOP' : 'START'}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
