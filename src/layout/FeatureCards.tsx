import { useRef } from "react";
import SectionHeader from "../components/SectionHeader";
import { ABILITIES } from "../constants";
import { useReveal } from "../hooks/useReveal";

/** How I work: a numbered list with hairline dividers. */
const FeatureCards = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section id="skills" ref={sectionRef} className="section">
      <SectionHeader index="02" label="Approach" title={["How I", "Work"]} />
      <ol className="ability-list">
        {ABILITIES.map(({ title, description }, index) => (
          <li key={title} className="ability reveal">
            <span className="ability-index">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="ability-title">{title}</h3>
            <p className="ability-text">{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default FeatureCards;
