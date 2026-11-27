import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS, type Project } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const SCROLL_START = "top bottom-=100";
const CARD_STAGGER_SECONDS = 0.3;

type ExternalLinkProps = { href: string; className?: string; children: ReactNode };

const ExternalLink = ({ href, className, children }: ExternalLinkProps) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const ProjectCard = ({ title, description, image, imageAlt, url }: Project) => (
  <div className="first-project-wrapper project-card">
    <ExternalLink href={url}>
      <div className="image-wrapper">
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>
    </ExternalLink>
    <div className="text-content">
      <h2>{title}</h2>
      <p className="text-white-50 text-base md:text-lg leading-relaxed max-w-3xl">
        {description}{" "}
        <ExternalLink href={url} className="project-link">
          {new URL(url).hostname} ↗
        </ExternalLink>
      </p>
    </div>
  </div>
);

const Showcase = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: SCROLL_START,
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: CARD_STAGGER_SECONDS * (index + 1),
            scrollTrigger: {
              trigger: card,
              start: SCROLL_START,
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.url} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
