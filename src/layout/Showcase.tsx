import { useRef } from "react";
import SectionHeader from "../components/SectionHeader";
import { PROJECTS, type Project } from "../constants";
import { useReveal } from "../hooks/useReveal";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { title, description, image, imageAlt, url } = project;
  const host = new URL(url).hostname;

  return (
    <article className="project">
      <a href={url} target="_blank" rel="noopener noreferrer" className="project-media reveal-media">
        <img src={image} alt={imageAlt} loading="lazy" />
      </a>
      <div className="project-info">
        <span className="project-index reveal">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="project-title reveal">{title}</h3>
        <div className="project-body">
          <p className="reveal">{description}</p>
          <a href={url} target="_blank" rel="noopener noreferrer" className="pill-link reveal">
            Visit {host} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
};

const Showcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section id="work" ref={sectionRef} className="section">
      <SectionHeader index="01" label="Selected work" title={["Selected", "Work"]} />
      <div className="projects">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.url} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Showcase;
