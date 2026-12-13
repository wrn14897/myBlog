import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://warrencodes.com',
  redirects: {
    '/about': '/',
  },
});
