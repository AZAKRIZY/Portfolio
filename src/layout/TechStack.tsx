import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SectionHeader from "../components/SectionHeader";
import { TECH_STACK } from "../constants";
import { usePointerTilt } from "../hooks/usePointerTilt";
import { useReveal } from "../hooks/useReveal";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * The stack as 3D keycaps on a tilted keyboard plate. Each key is a box: a top face
 * with the logo and front/left/right faces (see .keycap in index.css). The outer
 * .keycap rises out of the plate on scroll; the inner .keycap-body presses on hover.
 */
const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);
  usePointerTilt(sectionRef, ".keys-plate");

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".keycap", {
          // Start fully sunk below the plate: one key height plus a hair.
          z: (_i: number, key: HTMLElement) => -key.offsetHeight * 0.3 - 2,
          duration: 0.9,
          stagger: 0.09,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".keys-plate", start: "top 80%", once: true },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="technology" ref={sectionRef} className="section">
      <SectionHeader
        index="03"
        label="Stack"
        title={["My", "Stack"]}
        intro="The tools I reach for to take a product from first commit to production."
      />
      <div className="keys-stage">
        <ul className="keys-plate">
          {TECH_STACK.map(({ name, icon }) => (
            <li key={name} className="keycap">
              <span className="keycap-body">
                <span className="keycap-side keycap-left" aria-hidden="true" />
                <span className="keycap-side keycap-right" aria-hidden="true" />
                <span className="keycap-front">{name}</span>
                <span className="keycap-top">
                  <img src={icon} alt="" />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TechStack;
