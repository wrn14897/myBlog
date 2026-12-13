import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: 'https://warrencodes.com',
  integrations: [mdx(), sitemap(), react()],
  output: 'server',
  adapter: vercel(),
  vite: {
    // CJS-only package: bundle it so its default export resolves during SSR
    ssr: { noExternal: ['react-terminal-ui'] },
  },
});
