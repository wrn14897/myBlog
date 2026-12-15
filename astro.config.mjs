import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://warrencodes.com',
  trailingSlash: 'always',
  redirects: {
    '/contact': '/about/',
    '/success': '/about/',
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: false,
      langAlias: {
        py: 'python',
        Dockerfile: 'dockerfile',
        SQL: 'sql',
      },
    },
  },
});
