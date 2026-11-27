import { useEffect, useState } from "react";
import { NAV_LINKS } from "../constants";

const SCROLL_THRESHOLD_PX = 10;

const isPageScrolled = () => window.scrollY > SCROLL_THRESHOLD_PX;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(isPageScrolled);

  useEffect(() => {
    const handleScroll = () => setScrolled(isPageScrolled());
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <a href="#hero" className="logo">
          ANDRIANTSITOHAINA H.Luca
        </a>
        <nav className="desktop">
          <ul>
            {NAV_LINKS.map(({ name, href }) => (
              <li key={name} className="group">
                <a href={href}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="contact-btn group">
          <div className="inner">
            <span>Contact Me</span>
          </div>
        </a>
      </div>
    </header>
  );
};

export default Navbar;
