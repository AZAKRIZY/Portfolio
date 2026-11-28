import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../utils/motion";

const KEYSTROKE_MS = 26;
const KEYSTROKE_JITTER_MS = 34;
const NEWLINE_PAUSE_MS = 170;
const RESTART_PAUSE_MS = 3200;

/** After a newline, the indentation appears at once, like an editor auto-indenting. */
const nextStop = (text: string, index: number) => {
  let next = index + 1;
  if (text[index] === "\n") while (text[next] === " ") next++;
  return next;
};

const delayBefore = (text: string, index: number) => {
  if (index >= text.length) return RESTART_PAUSE_MS;
  if (text[index] === "\n") return NEWLINE_PAUSE_MS;
  return KEYSTROKE_MS + Math.random() * KEYSTROKE_JITTER_MS;
};

/** How many characters of `text` are typed so far; types it out, pauses, then starts over. */
export const useTypewriter = (text: string) => {
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? text.length : 0));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = window.setTimeout(
      () => setTyped(typed >= text.length ? 0 : nextStop(text, typed)),
      delayBefore(text, typed)
    );
    return () => window.clearTimeout(timer);
  }, [text, typed]);

  return typed;
};
