import chat from "./assets/images/chat.png";
import fb from "./assets/images/fb.png";
import insta from "./assets/images/insta.png";
import linkedIn from "./assets/images/linkedin.png";
import docker from "./assets/images/logos/docker.svg";
import go from "./assets/images/logos/go.svg";
import nestjs from "./assets/images/logos/nestjs.svg";
import nextjs from "./assets/images/logos/nextjs.svg";
import typescript from "./assets/images/logos/typescript.svg";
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
  { name: "Contact", href: "#contact" },
];

export const HERO_WORDS = ["Concepts", "Ideas", "Design"];

/* Typed out on the hero laptop's editor, which scrolls to follow the cursor.
   Keep lines under ~46 characters so they fit the phone-sized editor. */
export const HERO_CODE = `// luca.ts
import { Developer } from "@madagascar/devs";

const luca = new Developer({
  name: "Luca",
  role: "Full-stack developer",
  basedIn: "Madagascar",
  stack: [
    "Next.js", "NestJS", "Go",
    "TypeScript", "Docker",
  ],
});

// Shipped: an SMS API for Madagascar
luca.ship("https://mmsduck.com");

export const yourIdea = await luca.build({
  from: "concept",
  to: "production",
});`;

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
  { name: "Next.js", icon: nextjs },
  { name: "NestJS", icon: nestjs },
  { name: "Golang", icon: go },
  { name: "TypeScript", icon: typescript },
  { name: "Docker", icon: docker },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Facebook", icon: fb, url: "https://www.facebook.com/?hl=fr" },
  { name: "Instagram", icon: insta, url: "https://www.instagram.com/?hl=fr" },
  { name: "LinkedIn", icon: linkedIn, url: "https://fr.linkedin.com/" },
];
