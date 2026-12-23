import {
  siTypescript, siPython, siGo, siRust,
  siReact, siNextdotjs, siExpress, siFastapi, siAstro, siTailwindcss,
  siNodedotjs, siBun,
  siMysql, siPostgresql, siMongodb,
  siKubernetes, siDocker, siGit,
  siClaude,
} from 'simple-icons';

export interface Skill {
  name: string;
  path?: string; // data SVG, kosong kalau nggak ada di Simple Icons
  hex?: string;  // warna brand
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}

const toSkill = (i: { title: string; path: string; hex: string }, name = i.title): Skill => ({
  name,
  path: i.path,
  hex: i.hex,
});

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages & Runtime',
    skills: [toSkill(siTypescript), toSkill(siPython), toSkill(siGo), toSkill(siRust), toSkill(siNodedotjs), toSkill(siBun)],
  },
  {
    label: 'Library & Framework',
    skills: [
      toSkill(siReact, 'React.js'),
      toSkill(siNextdotjs),
      toSkill(siExpress),
      toSkill(siFastapi),
      toSkill(siAstro),
      toSkill(siTailwindcss),
    ],
  },
  {
    label: 'Databases',
    skills: [
      toSkill(siMysql),
      toSkill(siPostgresql),
      toSkill(siMongodb),
    ],
  },
  {
    label: 'Cloud & Infra',
    skills: [
      { name: 'AWS' },
      toSkill(siKubernetes),
      toSkill(siDocker),
      toSkill(siGit),
      { name: 'CI/CD' },
      { name: 'gRPC' },
    ],
  },
  {
    label: 'AI / ML Engineering',
    skills: [
      { name: 'LLM Pipelines' },
      { name: 'RAG' },
      { name: 'Vector Embeddings' },
      { name: 'Multi-Agent Systems' },
      toSkill(siClaude),
    ],
  },
];
