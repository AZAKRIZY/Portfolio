import docker from "./assets/images/logos/docker.svg";
import go from "./assets/images/logos/go.svg";
import nestjs from "./assets/images/logos/nestjs.svg";
import nextjs from "./assets/images/logos/nextjs.svg";
import typescript from "./assets/images/logos/typescript.svg";
import mmsduck from "./assets/images/mmsduck.jpg";

export type NavLink = { name: string; href: string };

export type Stat = { value: number; label: string };

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
};

export type ProcessStep = { title: string; outcome: string; description: string };

export type Technology = { name: string; icon: string };

export type SocialLink = { name: string; url: string };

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

/* How a project runs, in order. `outcome` is what the client has at the end of the step. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Understand",
    outcome: "Scope, goals and a written plan",
    description:
      "A short call to pin down the problem, the users and the constraints before any code is written.",
  },
  {
    title: "Design & build",
    outcome: "Working increments you can try",
    description:
      "Next.js on the front end, NestJS or Go behind it, typed end to end with TypeScript.",
  },
  {
    title: "Ship",
    outcome: "Deployed and documented",
    description:
      "Dockerised releases to your server, with a handover your team can maintain.",
  },
  {
    title: "Support",
    outcome: "Fixes and next steps",
    description: "I stay reachable after launch, on Madagascar time (UTC+3).",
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
  { name: "Facebook", url: "https://www.facebook.com/?hl=fr" },
  { name: "Instagram", url: "https://www.instagram.com/?hl=fr" },
  { name: "LinkedIn", url: "https://fr.linkedin.com/" },
];
