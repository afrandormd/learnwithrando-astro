export interface Service {
  title: string;
  desc: string;
  icon: string; // isi di dalam <svg>, dari lucide.dev
}

export const services: Service[] = [
  {
    title: 'Build web products',
    desc: 'Dari ide sampai live: frontend, backend, dan deployment.',
    icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
  },
  {
    title: 'AI agents untuk tim lo',
    desc: 'Pasang agent yang benar-benar kepake di tools yang udah ada.',
    icon: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  },
  {
    title: 'Self-host di server sendiri',
    desc: 'Data tetap di infrastruktur lo, nggak lewat pihak ketiga.',
    icon: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
  },
  {
    title: 'Tutorial dan mentoring',
    desc: 'Belajar web development dengan materi yang terstruktur.',
    icon: '<path d="M12 6v12"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><circle cx="12" cy="12" r="10"/>',
  },
];
