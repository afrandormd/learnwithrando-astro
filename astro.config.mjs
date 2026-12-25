// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import mermaid from 'astro-mermaid';

export default defineConfig({
  // WAJIB diisi: dipakai untuk sitemap dan canonical URL (SEO)
  site: 'https://learnwithrando-astro.vercel.app',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    mermaid(),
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
          collapsed: true,
          items: [
            {
              label: 'Programming',
              collapsed: true,
              items: [
                {
                  label: 'Languages',
                  collapsed: true,
                  items: [
                    { label: 'Golang', collapsed: true, items: [{ autogenerate: { directory: 'wiki/programming/languages/golang' } }] },
                    { label: 'Python', collapsed: true, items: [{ autogenerate: { directory: 'wiki/programming/languages/python' } }] },
                  ],
                },
                {
                  label: 'API',
                  collapsed: true,
                  items: [
                    'wiki/programming/api/00-konsep-integrasi-aplikasi',
                    'wiki/programming/api/01-pengenalan-api',
                    { label: 'RESTful API', collapsed: true, items: [{ autogenerate: { directory: 'wiki/programming/API/restful-api' } }] },
                  ],
                },
              ]
            },
            { label: 'Linux', collapsed: true, items: [{ autogenerate: { directory: 'wiki/linux' } }] },
            { label: 'Testing', collapsed: true, items: [{ autogenerate: { directory: 'wiki/testing' } }] },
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
