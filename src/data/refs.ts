// Turns a reference used in suit.ts / runes.ts into a label and a link:
// an Arsenal slug links to that project, an experience name to that role on Profile.
import { arsenal } from './arsenal';
import { experienceSlug, experiences } from './profile';

export interface Ref {
  label: string;
  href: string;
  /** The project's picture, when it is a project that has one. */
  image?: string;
}

export function resolveRef(id: string): Ref {
  const project = arsenal.find((a) => a.slug === id);
  if (project) return { label: project.name, href: `/arsenal/#${project.slug}`, image: project.image };
  const job = experiences.find((e) => e.name === id);
  if (job) return { label: job.name, href: `/#${experienceSlug(job)}` };
  throw new Error(`Unknown reference "${id}": use an Arsenal slug or an experience name.`);
}
