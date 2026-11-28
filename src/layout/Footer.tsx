import { SOCIAL_LINKS } from "../constants";

const Footer = () => (
  <footer className="footer">
    <p>© {new Date().getFullYear()} Andriantsitohaina H. Luca</p>
    <ul className="footer-socials">
      {SOCIAL_LINKS.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </li>
      ))}
    </ul>
    <a href="#hero" className="footer-top">
      Back to top <span aria-hidden="true">↑</span>
    </a>
  </footer>
);

export default Footer;
