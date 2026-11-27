import { useEffect, useState } from "react";
import { NAV_LINKS } from "../constants";
import ThemeToggle from "./ThemeToggle";

const SCROLL_THRESHOLD_PX = 10;

const isPageScrolled = () => window.scrollY > SCROLL_THRESHOLD_PX;

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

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
        <div className="actions">
          <ThemeToggle />
          <a href="#contact" className="contact-btn group" aria-label="Contact me">
            <div className="inner">
              <MailIcon />
              <span className="label">Contact Me</span>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
