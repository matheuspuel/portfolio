/** A numbered section of a project page: the props of Section.astro. */
export interface PageSection {
  id: string;
  eyebrow: string;
  title: string;
}

/**
 * Numbers a page's sections ("01", "02"…) in the order given, from a map of id to title.
 * The page uses the result for both its headings and its table of contents, so they always match.
 */
export const numberSections = <Id extends string>(titles: Record<Id, string>): Record<Id, PageSection> =>
  Object.fromEntries(
    Object.entries<string>(titles).map(([id, title], i) => [
      id,
      { id, eyebrow: String(i + 1).padStart(2, "0"), title },
    ]),
  ) as Record<Id, PageSection>;
