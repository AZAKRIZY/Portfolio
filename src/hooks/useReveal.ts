import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const START = "top 85%";

/**
 * The site's scroll animations, matching the hero intro. Inside `scope`:
 * - `.reveal-heading` : its masked lines slide up, one after another
 * - `.reveal`         : fades and rises into place, staggered as a group comes into view
 * - `.reveal-media`   : unveils from the bottom edge
 * Each plays once. With reduced motion nothing is hidden or animated.
 */
export const useReveal = (scope: RefObject<HTMLElement | null>) =>
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const root = scope.current!;

        gsap.utils.toArray<HTMLElement>(".reveal-heading", root).forEach((heading) => {
          gsap.from(heading.querySelectorAll(".line-mask-inner"), {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: heading, start: START, once: true },
          });
        });

        const items = gsap.utils.toArray<HTMLElement>(".reveal", root);
        gsap.set(items, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(items, {
          start: START,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }),
        });

        gsap.utils.toArray<HTMLElement>(".reveal-media", root).forEach((media) => {
          gsap.from(media, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: media, start: START, once: true },
          });
        });
      });
    },
    { scope }
  );
