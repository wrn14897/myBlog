# AGENTS.md

Personal site (warrencodes.com), built with Astro 7 + React 19. It's a small repo with no tests, linter, formatter, or CI.

## Commands
- Package manager is **Yarn 4** (`yarn.lock`). Don't use npm or add a `package-lock.json`.
- `.yarnrc.yml` sets `nodeLinker: node-modules`. Keep it: Yarn's default Plug'n'Play mode breaks the Astro React integration (it can't find `vite`).
- `yarn dev`: dev server. When `AGENT=1` is set (as in agent shells), Astro 7 runs it in the background and the command returns right away. Use `yarn astro dev logs` to see output (SSR errors appear only there) and `yarn astro dev stop` to stop it. If startup fails, the background mode hides the error; run `env -u AGENT yarn dev` to see it.
- `yarn build`: the only check available, so run it to verify changes. It writes `dist/` and `.vercel/`, and `.vercel/` is not gitignored. Delete it afterwards and don't commit it. The build doesn't render the home page's React component, so for changes that affect what renders, load the page in the dev server and check `astro dev logs`.
- Node 26 (`.nvmrc`, also set on Vercel). Astro 7 needs Node >= 22. Node and `yarn` come from nvm, so a non-interactive shell may not find them; if `yarn` is missing, add `~/.nvm/versions/node/v26.*/bin` to `PATH`.

## Deploy
- The site deploys to **Vercel**: `astro.config.mjs` uses `output: 'server'` with the `@astrojs/vercel` adapter (serverless; the old `/edge` entry no longer exists).
- `netlify.toml` and the `@astrojs/netlify` dependency are left over from an earlier Netlify setup. Ignore them unless asked to remove them.
- The latest Astro and adapter releases depend on packages with known moderate/high vulnerabilities, and no newer versions fix them yet. Don't downgrade packages to clear these warnings.

## Layout
- The home page (`src/pages/index.astro`) is an interactive terminal built from `src/components/Term.tsx` with `react-terminal-ui`, mounted with `client:load`. You add commands by editing the `switch` in `onInput`, and you must also add them to the `help` output. The import in `index.astro` says `Term.jsx` but the file is `.tsx`, and that resolves fine.
- `react-terminal-ui` only works during SSR because of `vite.ssr.noExternal` in `astro.config.mjs`. Without it, the default import resolves to an object and the home page fails to render.
- Blog content uses the Astro content layer: the schema and `glob` loader are in `src/content.config.ts` (not `src/content/config.ts`). Use `post.id` (not `slug`) and `render(post)` from `astro:content`. `src/pages/blog/[...slug].astro` needs `export const prerender = true` because the site runs in server mode.
- `src/content/blog/` holds the Astro starter template's placeholder posts. The header doesn't link to `/blog`.
- The header icons are inline Radix SVGs in `src/components/Header.astro`. Don't add `@astropub/icons` back; it no longer works.
- Static assets go in `public/`. The root `favicon/` directory is not served.
- `archive/` holds the old Gatsby blog, which is separate and not part of the build. Don't modify it or install dependencies there unless asked.
