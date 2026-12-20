import {
  siTypescript,
  siAstro,
  siReact,
  siTailwindcss,
  siNodedotjs,
  siGo,
  siPython,
  siPostgresql,
  siDocker,
  siGit,
  siClaude
} from 'simple-icons';

export interface Skill {
  name: string;
  path: string; // data SVG
  hex: string;  // warna brand
}

const toSkill = (i: { title: string; path: string; hex: string }): Skill => ({
  name: i.title,
  path: i.path,
  hex: i.hex,
});

export const skills: Skill[] = [
  siTypescript,
  siAstro,
  siReact,
  siTailwindcss,
  siNodedotjs,
  siGo,
  siPython,
  siPostgresql,
  siDocker,
  siGit,
  siClaude
].map(toSkill);
