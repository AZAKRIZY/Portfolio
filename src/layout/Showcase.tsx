import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SectionHeader from "../components/SectionHeader";
import { PROJECTS, type Project } from "../constants";
import { usePointerTilt } from "../hooks/usePointerTilt";
import { useReveal } from "../hooks/useReveal";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** The project's screenshot inside a 3D browser window (see .project-window in index.css). */
const ProjectWindow = ({ image, imageAlt, url, host }: Project & { host: string }) => (
  <a href={url} target="_blank" rel="noopener noreferrer" className="project-stage" aria-label={`Visit ${host}`}>
    <div className="project-window">
      <div className="window-bar" aria-hidden="true">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="window-url">{host}</span>
      </div>
      <img src={image} alt={imageAlt} loading="lazy" />
      <span className="window-glare" aria-hidden="true" />
    </div>
  </a>
);

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const host = new URL(project.url).hostname;

  return (
    <article className="project">
      <ProjectWindow {...project} host={host} />
      <div className="project-info">
        <span className="project-index reveal">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="project-title reveal">{project.title}</h3>
        <div className="project-body">
          <p className="reveal">{project.description}</p>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="pill-link reveal">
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
  usePointerTilt(sectionRef, ".project-window", { maxDeg: { x: 5, y: 7 } });

  // Each window starts tilted back and slightly small, and stands up to face the viewer as it
  // scrolls toward the middle of the screen (tied to scroll, so it reverses on the way up).
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".project-stage").forEach((stage) => {
          gsap.fromTo(
            stage.querySelector(".project-window"),
            { "--scroll-tilt": 32, "--scroll-scale": 0.86 },
            {
              "--scroll-tilt": 0,
              "--scroll-scale": 1,
              ease: "none",
              scrollTrigger: { trigger: stage, start: "top bottom", end: "center 60%", scrub: true },
            }
          );
        });
      });
    },
    { scope: sectionRef }
  );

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
