import type { ImageMetadata } from 'astro';
import projectSatu from '../assets/profile.jpg';

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  href: string;
  image?: ImageMetadata; // screenshot project (opsional)
  label?: string;        // teks di title bar (opsional)
}

export const projects: Project[] = [
  {
    title: 'Project Satu',
    desc: 'Deskripsi singkat: masalah apa yang diselesaikan.',
    tags: ['TypeScript', 'Astro'],
    href: 'https://github.com/username-lo/project-satu',
    image: projectSatu,
    label: 'project-satu.dev',
  },
  {
    title: 'Project Dua',
    desc: 'Deskripsi singkat project kedua.',
    tags: ['Python', 'FastAPI'],
    image: projectSatu,
    href: 'https://github.com/username-lo/project-dua',
    label: 'project-dua.dev',
  },
];
