import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  delayMs?: number;
  startOnMount?: boolean;
  startEmpty?: boolean;
  keepCaret?: boolean;
  typewriteId?: string;
  accentDot?: boolean;
}

export function TypewriterText({
  text,
  className = '',
  speedMs = 34,
  delayMs = 0,
  startOnMount = false,
  startEmpty = false,
  keepCaret = false,
  typewriteId,
  accentDot = false,
}: TypewriterTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const [count, setCount] = useState<number>(() => {
    if (shouldReduceMotion) return text.length;
    return startEmpty ? 0 : text.length;
  });
  const [isTyping, setIsTyping] = useState(false);
  const [runNonce, setRunNonce] = useState(0);
  const hasTriggeredInitial = useRef(false);

  // Reduced motion always reveals full text immediately
  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(text.length);
      setIsTyping(false);
    }
  }, [shouldReduceMotion, text]);

  // Initial scroll or mount trigger
  useEffect(() => {
    if (shouldReduceMotion || hasTriggeredInitial.current) return;
    if (startOnMount || isInView) {
      hasTriggeredInitial.current = true;
      setRunNonce((n) => n + 1);
    }
  }, [startOnMount, isInView, shouldReduceMotion]);

  // Listen for 12-agent simulated typewriter re-trigger events
  useEffect(() => {
    if (!typewriteId || shouldReduceMotion) return;
    const handleAgentType = (event: Event) => {
      const customEvent = event as CustomEvent<{ id: string }>;
      if (customEvent.detail?.id === typewriteId) {
        setRunNonce((n) => n + 1);
      }
    };
    window.addEventListener('agent-typewrite', handleAgentType);
    return () => window.removeEventListener('agent-typewrite', handleAgentType);
  }, [typewriteId, shouldReduceMotion]);

  // Run typing interval when runNonce increments
  useEffect(() => {
    if (shouldReduceMotion || runNonce === 0) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      setIsTyping(true);
      setCount(0);
      let index = 0;
      intervalId = setInterval(() => {
        index += 1;
        setCount(index);
        if (index >= text.length) {
          if (intervalId) clearInterval(intervalId);
          setIsTyping(false);
        }
      }, speedMs);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [runNonce, text, speedMs, delayMs, shouldReduceMotion]);

  const visibleSlice = shouldReduceMotion ? text : text.slice(0, count);
  const showDot = accentDot && count >= text.length;

  return (
    <span ref={containerRef} className={`relative inline ${className}`}>
      {/* Full real text always in DOM for search engines and screen readers */}
      <span className="sr-only">
        {text}
        {accentDot ? '.' : ''}
      </span>
      <span aria-hidden="true">
        {visibleSlice}
        {showDot && <span className="text-[#E8391D]">.</span>}
        {(isTyping || (keepCaret && !shouldReduceMotion)) && (
          <span
            className="animate-caret inline-block ml-1 h-[0.82em] w-[3px] align-baseline bg-[#E8391D]"
            aria-hidden="true"
          />
        )}
      </span>
    </span>
  );
}
