import { useRef } from "react";
import SectionHeader from "../components/SectionHeader";
import { TECH_STACK } from "../constants";
import { useReveal } from "../hooks/useReveal";

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section id="technology" ref={sectionRef} className="section">
      <SectionHeader
        index="03"
        label="Stack"
        title={["My", "Stack"]}
        intro="The tools I reach for to take a product from first commit to production."
      />
      <ul className="tech-grid">
        {TECH_STACK.map(({ name, icon }) => (
          <li key={name} className="tech-tile reveal">
            <img src={icon} alt="" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TechStack;
