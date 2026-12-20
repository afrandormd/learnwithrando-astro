// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // WAJIB diisi: dipakai untuk sitemap dan canonical URL (SEO)
  site: 'https://learnwithrando-astro.vercel.app',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    starlight({
      title: 'LearnWithRando',
      description: 'Blog, Wiki, dan cheatsheet pribadi.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/afrandormd' },
      ],
      customCss: [
        '@fontsource-variable/nunito/index.css',
        '@fontsource-variable/plus-jakarta-sans/index.css',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],
      sidebar: [
        { label: 'Home', link: '/' },
        {
          label: 'Wiki',
          items: [{ autogenerate: { directory: 'wiki' } }],
        },
        { label: 'Cheatsheets', link: '/cheatsheets' },
        { label: 'Blog', link: '/blog/' },
      ],
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
