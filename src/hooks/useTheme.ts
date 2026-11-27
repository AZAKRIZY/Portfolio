import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

type Point = { x: number; y: number };

const STORAGE_KEY = "theme";
const THEME_COLORS: Record<Theme, string> = { dark: "#000000", light: "#f6f7f9" };
const REVEAL_DURATION_MS = 650;
const FADE_DURATION_MS = 400;
const EASE_IN_OUT = "cubic-bezier(0.4, 0, 0.2, 1)";

const root = document.documentElement;

const readTheme = (): Theme => (root.dataset.theme === "light" ? "light" : "dark");

const saveTheme = (theme: Theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
};

const applyTheme = (theme: Theme) => {
  root.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const supportsViewTransitions = () =>
  typeof document.startViewTransition === "function";

/** Grows a circle from `origin` until it covers the whole viewport. */
const revealFrom = ({ x, y }: Point) => {
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  root.animate(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${radius}px at ${x}px ${y}px)`,
      ],
    },
    {
      duration: REVEAL_DURATION_MS,
      easing: EASE_IN_OUT,
      pseudoElement: "::view-transition-new(root)",
    }
  );
};

/** Fallback for browsers without view transitions: cross-fade colors. */
const fadeColors = (commit: () => void) => {
  root.classList.add("theme-fade");
  commit();
  window.setTimeout(() => root.classList.remove("theme-fade"), FADE_DURATION_MS);
};

/* Shared theme store so every component (toggle, 3D scene) sees the same theme. */
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const setTheme = (theme: Theme) => {
  applyTheme(theme);
  listeners.forEach((listener) => listener());
};

export const useTheme = () => {
  const theme = useSyncExternalStore(subscribe, readTheme);

  const toggleTheme = (origin: Point) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const commit = () => flushSync(() => setTheme(next));

    saveTheme(next);

    if (prefersReducedMotion()) return commit();
    if (!supportsViewTransitions()) return fadeColors(commit);

    document.startViewTransition(commit).ready.then(() => revealFrom(origin));
  };

  return { theme, toggleTheme };
};
