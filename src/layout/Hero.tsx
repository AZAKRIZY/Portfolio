import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Laptop from "../components/hero/Laptop";
import MaskedLine from "../components/MaskedLine";
import { HERO_WORDS } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/* The editor types up close for this long, then the camera pulls back over ZOOM_SECONDS. */
const CLOSE_UP_SECONDS = 2;
const ZOOM_SECONDS = 2.6;

/* Bezel around the screen, as a fraction of the lid width (padding of .laptop-lid in index.css). */
const BEZEL = { side: 0.022, top: 0.022, bottom: 0.034 };

/**
 * Start of the intro: square-on, with the whole screen centred and as large as fits the
 * viewport, so the editor's title bar and status bar are never cropped
 * (see .laptop in index.css for the end pose).
 */
const closeUpPose = (laptop: HTMLElement) => {
  const lid = laptop.querySelector<HTMLElement>(".laptop-lid")!;
  const width = lid.offsetWidth;
  const height = lid.offsetHeight;
  const screenWidth = width * (1 - 2 * BEZEL.side);
  const screenHeight = height - width * (BEZEL.top + BEZEL.bottom);

  const fitWidth = window.innerWidth / screenWidth;
  const fitHeight = window.innerHeight / screenHeight;
  const zoom = Math.min(fitWidth, fitHeight);

  // The thicker bottom bezel puts the screen slightly above the lid's centre; nudge it back.
  const screenOffset = (width * (BEZEL.bottom - BEZEL.top)) / 2;
  const ty = (screenOffset * zoom) / height; // in laptop heights, like --ty in index.css

  // The lid starts upright (a flat rectangle facing the camera) and opens as the camera pulls back.
  return { "--zoom": zoom, "--rx": "0deg", "--ry": "0deg", "--tx": 0, "--ty": ty, "--lid-tilt": "0deg" };
};

const scrollToWork = () =>
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });

/** Words stacked vertically and stepped through; the first word is repeated so the loop is seamless. */
/* Each word takes a syntax colour from the laptop's code editor (theme-aware tokens in index.css):
   keyword red, function purple, type orange. */
const WORD_COLORS = ["var(--ed-keyword)", "var(--ed-fn)", "var(--ed-type)"];

const RotatingWord = () => (
  <span className="hero-word">
    <span className="hero-word-track">
      {[...HERO_WORDS, HERO_WORDS[0]].map((word, index) => (
        <span key={index} style={{ color: WORD_COLORS[index % HERO_WORDS.length] }}>
          {word}
        </span>
      ))}
    </span>
  </span>
);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const laptop = sectionRef.current!.querySelector<HTMLElement>(".laptop")!;
        // The navbar lives outside the hero; it stays hidden until the zoom-out has finished.
        const navbar = document.querySelector(".navbar");
        const revealAt = CLOSE_UP_SECONDS + 1.1;
        const zoomEndsAt = CLOSE_UP_SECONDS + ZOOM_SECONDS;

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".laptop", { ...closeUpPose(laptop), duration: ZOOM_SECONDS, ease: "expo.inOut" }, CLOSE_UP_SECONDS)
          .from(".hero-scrim", { opacity: 0, duration: 1.6, ease: "power2.inOut" }, CLOSE_UP_SECONDS + 0.4)
          .from(".line-mask-inner", { yPercent: 110, duration: 1.3, stagger: 0.12 }, revealAt)
          .from(".hero-fade", { opacity: 0, y: 12, duration: 1, stagger: 0.1 }, revealAt + 0.6)
          .from(navbar, { autoAlpha: 0, y: -16, duration: 0.8, ease: "power2.out" }, zoomEndsAt);

        gsap.to(".laptop-stage", {
          yPercent: 10,
          scale: 0.9,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="hero" ref={sectionRef} className="hero">
      <div className="hero-backdrop">
        <Laptop />
        <div className="hero-scrim" />
      </div>

      <div className="hero-content">
        <h1 className="sr-only">Make your {HERO_WORDS.join(", ")} come to life</h1>
        <div className="hero-headline" aria-hidden="true">
          <div className="hero-row">
            <MaskedLine>Make your</MaskedLine>
            <MaskedLine className="hero-line-end">
              <RotatingWord />
            </MaskedLine>
          </div>
          <div className="hero-row hero-row-last">
            <p className="hero-caption hero-fade">
              Hi, I'm Luca, an ambitious React developer based in Madagascar.
            </p>
            <MaskedLine className="hero-line-end">Come to life</MaskedLine>
          </div>
        </div>

        <div className="hero-footer hero-fade">
          <span>Based in Madagascar</span>
          <button type="button" onClick={scrollToWork} className="hero-scroll">
            See my work <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
