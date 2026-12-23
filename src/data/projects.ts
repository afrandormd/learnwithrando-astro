import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export const PROJECTS_PAGE_SIZE = 4;

export interface Project {
  slug: string;
  title: string;
  desc: string;
  tags: string[];
  href: string;
  label?: string;
  image?: ImageMetadata;
  github?: string;
  demo?: string;
}

function toProject(entry: CollectionEntry<'projects'>): Project {
  return {
    slug: entry.id,
    title: entry.data.title,
    desc: entry.data.summary,
    tags: entry.data.stack,
    href: `/projects/${entry.id}/`,
    label: `projects/${entry.id}`,
    image: entry.data.image,
    github: entry.data.github,
    demo: entry.data.demo,
  };
}

export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => data.featured);
  return entries.map(toProject);
}

export async function getAllProjects(): Promise<Project[]> {
  const entries = await getCollection('projects');
  return entries.map(toProject);
}
