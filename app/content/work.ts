export type Project = {
  slug: string;
  name: string;
  trade: string;
  summary: string;
  href?: string;
};

/**
 * Add real, finished client projects here once they are live and the client agrees.
 * Only include facts you can stand behind: no invented results, numbers or testimonials.
 * While this list is empty, the homepage shows how a finished project is presented instead.
 */
export const projects: Project[] = [];
