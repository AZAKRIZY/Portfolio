import { useEffect, useRef, useState } from "react";
import { STATS, type Stat } from "../constants";
import { useInView } from "../hooks/useInView";
import FlipDigit from "./FlipDigit";

const MIN_DIGITS = 2;
const STEP_MS = 650; // longer than one full flip (see .flap-fold / .flap-settle)
const START_DELAY_MS = 300;
const STAGGER_MS = 200;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts from 0 up to `target`, one step at a time, once `start` is true. */
const useStepCounter = (target: number, start: boolean, delayMs: number) => {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (!start || count >= target) return;
    const timer = window.setTimeout(
      () => setCount((value) => value + 1),
      count === 0 ? delayMs : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [start, count, target, delayMs]);

  return count;
};

const StatCounter = ({ stat, start, delayMs }: { stat: Stat; start: boolean; delayMs: number }) => {
  const count = useStepCounter(stat.value, start, delayMs);
  const digits = String(count).padStart(MIN_DIGITS, "0").split("");

  return (
    <div className="stat">
      <p className="sr-only">
        {stat.value} {stat.label}
      </p>
      <div className="flap-board">
        {digits.map((digit, index) => (
          <FlipDigit key={index} digit={digit} />
        ))}
      </div>
      <p className="stat-label" aria-hidden="true">
        {stat.label}
      </p>
    </div>
  );
};

const AnimatedCounter = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef);

  return (
    <div id="counter" className="counter-section">
      <div ref={panelRef} className="counter-panel">
        {STATS.map((stat, index) => (
          <StatCounter key={stat.label} stat={stat} start={inView} delayMs={START_DELAY_MS + index * STAGGER_MS} />
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
