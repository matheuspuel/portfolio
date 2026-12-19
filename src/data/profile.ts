/**
 * Single source of truth for the homepage content.
 * Components only render what is here — edit this file to update the site.
 *
 * TODO(matheus): every value marked `TODO` is placeholder copy. Replace it
 * with your real details (or send them over and they'll be filled in).
 */

export interface Link {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "file" | "x" | "globe";
}

export interface Experience {
  company: string;
  companyUrl?: string;
  role: string;
  location?: string;
  start: string; // e.g. "2022"
  end?: string; // omit for "Present"
  summary?: string;
  highlights: string[];
  stack: string[];
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: "Matheus Puel",
  // TODO: adjust title/seniority.
  role: "Software Engineer",
  // TODO: one-sentence value proposition shown under your name.
  tagline:
    "I build reliable, type-safe web applications and the cloud infrastructure that runs them.",
  // TODO
  location: "Brazil · Open to remote",
  availability: "Open to new opportunities",
  email: "TODO@example.com", // TODO: public contact email
  resumeUrl: undefined as string | undefined, // e.g. "/resume.pdf" once added to /public

  // TODO: 2–3 short paragraphs about you.
  about: [
    "I'm a software engineer who cares about building products that are correct, fast and pleasant to use. I enjoy working across the stack — from typed domain models and APIs to polished interfaces and infrastructure as code.",
    "Lately I've been focused on functional, type-driven TypeScript with Effect, and on deploying to the edge with Cloudflare. I like small teams, clear ownership, and shipping often.",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/matheuspuel", icon: "github" },
    // TODO: your LinkedIn URL
    { label: "LinkedIn", href: "https://www.linkedin.com/in/TODO", icon: "linkedin" },
  ] satisfies Link[] as Link[],

  // TODO: real experience, most recent first. Focus on impact & numbers.
  experience: [
    {
      company: "TODO Company",
      role: "Software Engineer",
      start: "2023",
      highlights: [
        "TODO: Led X, which improved Y by Z%.",
        "TODO: Built and shipped A used by B users.",
      ],
      stack: ["TypeScript", "React", "Node.js"],
    },
  ] satisfies Experience[] as Experience[],

  // TODO: 2–4 projects you're proud of.
  projects: [
    {
      name: "matheus.puel.dev",
      description:
        "This site: a static Astro portfolio deployed to Cloudflare Workers with Alchemy (infrastructure as Effects), with per-PR preview environments and CI credentials provisioned as code.",
      stack: ["Astro", "TypeScript", "Effect", "Alchemy", "Cloudflare", "GitHub Actions"],
      href: "https://matheus.puel.dev",
      repo: "https://github.com/matheuspuel/portfolio",
    },
  ] satisfies Project[] as Project[],

  // TODO: adjust to your real strengths.
  skills: [
    { name: "Languages", items: ["TypeScript", "JavaScript", "SQL"] },
    { name: "Frontend", items: ["React", "Astro", "HTML & CSS"] },
    { name: "Backend", items: ["Node.js", "Bun", "Effect", "REST & RPC APIs"] },
    { name: "Cloud & DevOps", items: ["Cloudflare Workers", "Infrastructure as Code", "GitHub Actions", "CI/CD"] },
  ] satisfies SkillGroup[] as SkillGroup[],
} as const;

export const SITE_URL = "https://matheus.puel.dev";
