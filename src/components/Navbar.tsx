import { useEffect, useState } from "react";
import { NAV_LINKS, type NavLink } from "../constants";
import LocalTime from "./LocalTime";
import ThemeToggle from "./ThemeToggle";

const SCROLL_THRESHOLD_PX = 10;
const BRAND = { monogram: "HL", name: "Andriantsitohaina H. Luca" };

/* The links sit on either side of the centred logo. */
const LINKS_BEFORE_LOGO = NAV_LINKS.slice(0, Math.ceil(NAV_LINKS.length / 2));
const LINKS_AFTER_LOGO = NAV_LINKS.slice(LINKS_BEFORE_LOGO.length);

const isPageScrolled = () => window.scrollY > SCROLL_THRESHOLD_PX;

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const NavLinks = ({ links }: { links: NavLink[] }) => (
  <ul className="navbar-links">
    {links.map(({ name, href }) => (
      <li key={name}>
        <a href={href}>{name}</a>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(isPageScrolled);

  useEffect(() => {
    const handleScroll = () => setScrolled(isPageScrolled());
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-start">
        <ThemeToggle />
      </div>

      <nav className="navbar-bar" aria-label="Main">
        <NavLinks links={LINKS_BEFORE_LOGO} />
        <a href="#hero" className="navbar-logo" aria-label={`${BRAND.name}, back to top`}>
          {BRAND.monogram}
        </a>
        <NavLinks links={LINKS_AFTER_LOGO} />
      </nav>

      <div className="navbar-end">
        <LocalTime className="glass-pill time-pill navbar-time" />
        <a href="#contact" className="glass-pill navbar-mail" aria-label="Contact me">
          <MailIcon />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
