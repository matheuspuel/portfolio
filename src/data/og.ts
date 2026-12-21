import { profile, type Project } from "./profile";

type ImageLogo = Extract<Project["logo"], { src: string }>;

/** Projects with their own page and an image logo: each case study shares its logo as its Open Graph image. */
export const ogProjects = profile.projects.filter(
  (p): p is Project & { page: string; logo: ImageLogo } => Boolean(p.page) && "src" in p.logo,
);

/** Size of each project's share image, in pixels (square, like the logos). */
export const OG_PROJECT_SIZE = 512;

/** "/projects/global-sim/" → "global-sim". */
export const projectSlug = (p: { page: string }) => p.page.split("/").filter(Boolean).at(-1)!;

/** Source page of a project's Open Graph image; the build screenshots it and then removes it. */
export const ogSourcePath = (slug: string) => `/og/${slug}/`;

/** Site path of a project's Open Graph image, written by src/integrations/og-images.ts. */
export const ogImagePath = (slug: string) => `/og/${slug}.png`;

export const projectOgImage = (name: string) => {
  const p = ogProjects.find((x) => x.name === name);
  if (!p) throw new Error(`No project page with an image logo for "${name}"`);
  return { src: ogImagePath(projectSlug(p)), width: OG_PROJECT_SIZE, height: OG_PROJECT_SIZE };
};
