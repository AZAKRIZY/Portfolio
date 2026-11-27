import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import mmsduck from "../assets/images/mmsduck.jpg";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
};

const PROJECTS: Project[] = [
  {
    title: "MMSDuck, a simple SMS API for Madagascar",
    description:
      "Send transactional SMS (OTP codes, order confirmations, account alerts) to Orange, Yas and Airtel numbers through one API, with queueing, delivery receipts and signed webhooks.",
    image: mmsduck,
    imageAlt: "MMSDuck landing page",
    url: "https://mmsduck.com",
  },
];

const SCROLL_START = "top bottom-=100";
const CARD_STAGGER_SECONDS = 0.3;

const ProjectCard = ({ title, description, image, imageAlt, url }: Project) => (
  <div className="first-project-wrapper project-card">
    <a href={url} target="_blank" rel="noopener noreferrer">
      <div className="image-wrapper">
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>
      <div className="text-content">
        <h2>{title}</h2>
        <p className="text-white-50 md:text-xl">{description}</p>
      </div>
    </a>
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
