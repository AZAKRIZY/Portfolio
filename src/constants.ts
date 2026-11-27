import chat from "./assets/images/chat.png";
import fb from "./assets/images/fb.png";
import insta from "./assets/images/insta.png";
import linkedIn from "./assets/images/linkedin.png";
import flask from "./assets/images/logos/flask.png";
import git from "./assets/images/logos/git.svg";
import node from "./assets/images/logos/node.png";
import react from "./assets/images/logos/react.png";
import tailwind from "./assets/images/logos/tailwind.svg";
import mmsduck from "./assets/images/mmsduck.jpg";
import seo from "./assets/images/seo.png";
import time from "./assets/images/time.png";

export type NavLink = { name: string; href: string };

export type Stat = { value: number; label: string };

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
};

export type Ability = { icon: string; title: string; description: string };

export type Technology = { name: string; icon: string };

export type SocialLink = { name: string; icon: string; url: string };

export const NAV_LINKS: NavLink[] = [
  { name: "Work", href: "#work" },
  { name: "Skills", href: "#skills" },
  { name: "Technology", href: "#technology" },
];

export const HERO_WORDS = ["Concepts", "Ideas", "Design"];

export const STATS: Stat[] = [
  { value: 2, label: "years of experience" },
  { value: 3, label: "completed projects" },
];

export const PROJECTS: Project[] = [
  {
    title: "MMSDuck, a simple SMS API for Madagascar",
    description:
      "Send transactional SMS (OTP codes, order confirmations, account alerts) to Orange, Yas and Airtel numbers through one API, with queueing, delivery receipts and signed webhooks.",
    image: mmsduck,
    imageAlt: "MMSDuck landing page",
    url: "https://mmsduck.com",
  },
];

export const ABILITIES: Ability[] = [
  {
    icon: seo,
    title: "Ambitious and determined",
    description:
      "Ready for all available challenges and not afraid to learn new things",
  },
  {
    icon: time,
    title: "Punctual",
    description: "Always finish on time and never late",
  },
  {
    icon: chat,
    title: "Good communication",
    description:
      "Will always keep communicative to help achieve the desired result without any misunderstandings",
  },
];

export const TECH_STACK: Technology[] = [
  { name: "React", icon: react },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Git", icon: git },
  { name: "Node.js", icon: node },
  { name: "Flask", icon: flask },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Facebook", icon: fb, url: "https://www.facebook.com/?hl=fr" },
  { name: "Instagram", icon: insta, url: "https://www.instagram.com/?hl=fr" },
  { name: "LinkedIn", icon: linkedIn, url: "https://fr.linkedin.com/" },
];
