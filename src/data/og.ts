import { profile, type Project } from "./profile";

/** Projects with their own page on the site: each gets an Open Graph image of its own. */
export const ogProjects = profile.projects.filter((p): p is Project & { page: string } => Boolean(p.page));

/** "/projects/global-sim/" → "global-sim". */
export const projectSlug = (p: { page: string }) => p.page.split("/").filter(Boolean).at(-1)!;

/** Source page of a project's Open Graph image; the build screenshots it and then removes it. */
export const ogSourcePath = (slug: string) => `/og/${slug}/`;

/** Site path of a project's Open Graph image, written by src/integrations/og-images.ts. */
export const ogImagePath = (slug: string) => `/og/${slug}.png`;

export const projectOgImage = (name: string) => {
  const p = ogProjects.find((x) => x.name === name);
  if (!p) throw new Error(`No project page for "${name}"`);
  return ogImagePath(projectSlug(p));
};
