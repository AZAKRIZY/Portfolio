import { useRef, type CSSProperties } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "../components/SectionHeader";
import { PROCESS_STEPS } from "../constants";
import { usePointerTilt } from "../hooks/usePointerTilt";
import { useReveal } from "../hooks/useReveal";

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

const stepNumber = (index: number) => String(index + 1).padStart(2, "0");

/**
 * The process as a 3D staircase: one block per step, each a step higher than the last
 * (see .stair in index.css). The block for the step being read is marked as active.
 */
const Staircase = () => (
  <div className="stairs-stage" aria-hidden="true">
    <div className="stairs" style={{ "--count": PROCESS_STEPS.length } as CSSProperties}>
      <span className="stairs-shadow" />
      {PROCESS_STEPS.map(({ title }, index) => (
        <div key={title} className="stair" style={{ "--i": index } as CSSProperties}>
          <div className="stair-body">
            <span className="stair-face stair-side" />
            <span className="stair-face stair-front">{title}</span>
            <span className="stair-face stair-top">{stepNumber(index)}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** How a project runs with me: numbered steps, each with what the client gets. */
const Approach = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);
  usePointerTilt(sectionRef, ".stairs", { maxDeg: { x: 5, y: 8 } });

  useGSAP(
    () => {
      const stairs = gsap.utils.toArray<HTMLElement>(".stair");

      // Light up the stair for the step currently in the middle of the screen.
      gsap.utils.toArray<HTMLElement>(".step").forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          toggleClass: { targets: stairs[index], className: "is-active" },
        });
      });

      gsap.matchMedia().add(MOTION_OK, () => {
        // The rule above each step fills left to right as it scrolls into place.
        gsap.utils.toArray<HTMLElement>(".step").forEach((step) => {
          gsap.from(step.querySelector(".step-progress"), {
            scaleX: 0,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 85%", end: "top 45%", scrub: true },
          });
        });

        // The blocks rise out of the floor, lowest step first.
        gsap.from(stairs, {
          z: (index: number, stair: HTMLElement) => -stair.offsetWidth * 0.16 * (index + 1) - 2,
          duration: 1,
          stagger: 0.12,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".stairs", start: "top 80%", once: true },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="skills" ref={sectionRef} className="section">
      <SectionHeader
        index="02"
        label="Approach"
        title={["How", "I work"]}
        intro="From the first call to life after launch, this is how a project runs with me."
      />
      <div className="process">
        <Staircase />
        <ol className="steps">
          {PROCESS_STEPS.map(({ title, outcome, description }, index) => (
            <li key={title} className="step">
              <span className="step-progress" aria-hidden="true" />
              <span className="step-number reveal">{stepNumber(index)}</span>
              <h3 className="step-title reveal">{title}</h3>
              <p className="step-outcome reveal">
                <span aria-hidden="true">→</span> {outcome}
              </p>
              <p className="step-text reveal">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Approach;
