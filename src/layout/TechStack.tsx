import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TitleHeader from "../components/TitleHeader";
import { TECH_STACK } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_QUERY = "(min-width: 768px)";
const SLIDE_IN_FROM = { x: -100, opacity: 0 };
const SLIDE_IN_TO = { x: 0, opacity: 1, ease: "power2.out" };

const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(DESKTOP_QUERY, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          })
          .fromTo(".tech-title", SLIDE_IN_FROM, { ...SLIDE_IN_TO, duration: 0.8 })
          .fromTo(
            ".tech-card",
            SLIDE_IN_FROM,
            { ...SLIDE_IN_TO, duration: 0.6, stagger: 0.1 },
            "-=0.4"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <div id="technology" ref={sectionRef} className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <div className="tech-title">
          <TitleHeader title="My preferred techstack" sub="What I'm an expert in" />
        </div>
        <div className="tech-grid">
          {TECH_STACK.map(({ name, icon }) => (
            <div
              key={name}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <img src={icon} alt="" />
                </div>
                <div className="padding-x w-full">
                  <p>{name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
