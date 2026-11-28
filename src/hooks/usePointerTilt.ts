import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

type TiltOptions = { maxDeg?: { x: number; y: number } };

/**
 * Tilts each `selector` element toward the cursor while the pointer is over its parent.
 * It only sets CSS variables, which the element's own transform uses:
 * --tilt-x / --tilt-y (degrees) and --glare-x / --glare-y (percent, for a light sheen).
 * Mouse and trackpad only, and never with reduced motion.
 */
export const usePointerTilt = (
  scope: RefObject<HTMLElement | null>,
  selector: string,
  { maxDeg = { x: 6, y: 9 } }: TiltOptions = {}
) =>
  useGSAP(
    (_, contextSafe) => {
      gsap.matchMedia().add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const cleanups = gsap.utils.toArray<HTMLElement>(selector, scope.current).map((surface) => {
          const zone = surface.parentElement!;
          const to = (property: string) => gsap.quickTo(surface, property, { duration: 0.6, ease: "power3.out" });
          const [tiltX, tiltY, glareX, glareY] = ["--tilt-x", "--tilt-y", "--glare-x", "--glare-y"].map(to);

          const handleMove = contextSafe!((event: PointerEvent) => {
            const box = surface.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width;
            const y = (event.clientY - box.top) / box.height;
            tiltX((0.5 - y) * maxDeg.x);
            tiltY((x - 0.5) * maxDeg.y);
            glareX(x * 100);
            glareY(y * 100);
          });
          const handleLeave = contextSafe!(() => {
            tiltX(0);
            tiltY(0);
          });

          zone.addEventListener("pointermove", handleMove);
          zone.addEventListener("pointerleave", handleLeave);
          return () => {
            zone.removeEventListener("pointermove", handleMove);
            zone.removeEventListener("pointerleave", handleLeave);
          };
        });
        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope }
  );
