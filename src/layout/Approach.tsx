import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SectionHeader from "../components/SectionHeader";
import { PROCESS_STEPS } from "../constants";
import { useReveal } from "../hooks/useReveal";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** How a project runs with me: numbered steps, each with what the client gets. */
const Approach = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  // The rule above each step fills left to right as the step scrolls into place,
  // so the list reads as a sequence.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".step").forEach((step) => {
          gsap.from(step.querySelector(".step-progress"), {
            scaleX: 0,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 85%", end: "top 45%", scrub: true },
          });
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
      <ol className="steps">
        {PROCESS_STEPS.map(({ title, outcome, description }, index) => (
          <li key={title} className="step">
            <span className="step-progress" aria-hidden="true" />
            <span className="step-number reveal" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="step-heading reveal">
              <h3 className="step-title">{title}</h3>
              <p className="step-outcome">
                <span aria-hidden="true">→</span> {outcome}
              </p>
            </div>
            <p className="step-text reveal">{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Approach;
