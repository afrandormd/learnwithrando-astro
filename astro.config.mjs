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
          items: [
            { label: 'Programming', 
              items: [
                { label: 'Golang', items: [{ autogenerate: { directory: 'wiki/programming/golang' } }] },
              ] 
            },
            { label: 'Linux', items: [{ autogenerate: { directory: 'wiki/linux' } }] },
            { label: 'Testing', items: [{ autogenerate: { directory: 'wiki/testing' } }] },
          ],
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
