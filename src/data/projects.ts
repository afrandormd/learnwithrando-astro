import type { ImageMetadata } from 'astro';
import projectSatu from '../assets/profile.jpg';
import foliora from '../assets/projects/foliora.png';
import spbuBackend from '../assets/projects/spbu-restful-api.png';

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
    title: 'Foliora: Career Toolkit',
    desc: 'Deskripsi singkat: masalah apa yang diselesaikan.',
    tags: ['React', 'Express', 'MongoDB', 'Vercel'],
    href: 'https://github.com/username-lo/project-satu',
    image: foliora,
    label: 'project-satu.dev',
  },
  {
    title: 'SPBU Management System: RESTful API',
    desc: 'Deskripsi singkat project kedua.',
    tags: ['Express', 'Prisma ORM', 'MySQL', 'OpenAPI'],
    image: spbuBackend,
    href: 'https://github.com/username-lo/project-dua',
    label: 'project-dua.dev',
  },
];
