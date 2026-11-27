import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import bg from "../assets/images/bg.png";
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import Hero3d from "../components/hero/Hero3d";
import { HERO_WORDS } from "../constants";

const scrollToWork = () =>
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1, .hero-text .hero-subline",
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.5, duration: 1, ease: "power2.out" }
    );
    gsap.fromTo(
      ".hero-3d-layout",
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: "power2.inOut" }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden padding-x-lg">
      <div className="absolute inset-0 z-0">
        <img src={bg} alt="" className="w-full h-full object-cover opacity-70 invert-on-light" />
      </div>

      <div className="hero-layout">
        <header className="flex flex-col justify-center md:w-1/2 w-full text-center md:text-left">
          <div className="flex flex-col gap-6">
            <div className="hero-text">
              <h1 className="flex md:inline flex-col gap-7">
                Make your{" "}
                <span className="-translate-x-20 -translate-y-5">
                  <span className="slide">
                    <span className="wrapper">
                      {HERO_WORDS.map((word) => (
                        <span
                          key={word}
                          className="flex items-center justify-center md:justify-start"
                        >
                          {word}
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
                <span className="hero-subline block">come to life</span>
              </h1>
            </div>

            <p className="text-fg-muted md:text-lg text-base max-w-md mx-auto md:mx-0 leading-relaxed">
              Hi, I'm Luca, an ambitious React developer based in Madagascar.
            </p>

            <div className="flex justify-center md:justify-start">
              <Button
                text="See my Work"
                onClick={scrollToWork}
                className="md:w-60 md:h-12 w-52 h-11"
              />
            </div>
          </div>
        </header>

        <figure className="hero-3d-layout md:w-1/2 w-full flex justify-center items-center">
          <Hero3d />
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
