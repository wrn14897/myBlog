# AGENTS.md

Personal site (warrencodes.com), built with Astro 2 + React. It's a small repo with no tests, linter, formatter, or CI.

## Commands
- `npm run dev`: dev server
- `npm run build`: the only check available, so run it to verify changes. It writes to `.vercel/`, which is not gitignored. Delete it afterwards and don't commit it.
- Node version is pinned in `.nvmrc` (v18.15.0). Use npm, since `package-lock.json` is the lockfile.

## Deploy
- The site deploys to **Vercel**: `astro.config.mjs` uses `output: 'server'` with the `@astrojs/vercel/edge` adapter.
- `netlify.toml` and the `@astrojs/netlify` dependency are left over from an earlier Netlify setup. Ignore them unless asked to remove them.

## Layout
- The home page (`src/pages/index.astro`) is an interactive terminal built from `src/components/Term.tsx` with `react-terminal-ui`, mounted with `client:load`. You add commands by editing the `switch` in `onInput`, and you must also add them to the `help` output. The import in `index.astro` says `Term.jsx` but the file is `.tsx`, and that resolves fine.
- `src/content/blog/` holds the Astro starter template's placeholder posts. Frontmatter is checked against `src/content/config.ts`, which requires `title`, `description`, and `pubDate`. The header doesn't link to `/blog`.
- Static assets go in `public/`. The root `favicon/` directory is not served.
- `archive/` holds the old Gatsby blog, which is separate and not part of the build. Don't modify it or install dependencies there unless asked.
