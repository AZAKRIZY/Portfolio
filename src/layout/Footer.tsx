import { SOCIAL_LINKS } from "../constants";

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="flex flex-col items-center">
        <a href="/">Visit my blog</a>
      </div>
      <div className="socials">
        {SOCIAL_LINKS.map(({ name, icon, url }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="icon"
          >
            <img src={icon} alt="" className="invert-on-light" />
          </a>
        ))}
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-center md:text-end">
          ©{new Date().getFullYear()} Luca | All rights reserved
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
