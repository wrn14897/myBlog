# AGENTS.md

Personal site (warrencodes.com): a static blog built with Astro 7. It ships no client JavaScript. `astro` is the only dependency. No tests, linter, formatter, or CI.

## Commands
- Package manager is **Yarn 4** (`yarn.lock`). Don't use npm or add a `package-lock.json`.
- `.yarnrc.yml` sets `nodeLinker: node-modules`. Keep it: Yarn's default Plug'n'Play mode breaks Vite.
- `yarn dev`: dev server. When `AGENT=1` is set (as in agent shells), Astro 7 runs it in the background and the command returns right away. Use `yarn astro dev logs` to see output and `yarn astro dev stop` to stop it. If startup fails, the background mode hides the error; run `env -u AGENT yarn dev` to see it.
- `yarn build`: the only check available. It writes `dist/` (gitignored). Inspect `dist/index.html` to verify output.
- Node 26 (`.nvmrc`, also set on Vercel). Node and `yarn` come from nvm, so a non-interactive shell may not find them; if `yarn` is missing, add `~/.nvm/versions/node/v26.*/bin` to `PATH`.

## Deploy
- Vercel serves `dist/` as a static site; there is no adapter and no server rendering. Keep it that way unless asked: performance is the priority.
- The canonical domain is `https://warrencodes.com` (non-www, `site` in `astro.config.mjs`). Domain redirects belong in Vercel's domain settings (www should redirect to non-www); don't add them in the repo.

## Content
- Pages: `/` (home and post list), `/about/`, `/{slug}/` for each published post, `/categories/`, and `/categories/{slug}/`.
- Published posts live in `src/content/blog`. The `slug` frontmatter field is the public URL. Do not change a published slug. `draft` must stay `false`.
- Post URLs match the old Gatsby site, which slugged titles with lodash `kebabCase` (`/buffer-overflows/`, `/micro-cms-v-2/`, `/transfer-domain-from-go-daddy-to-aws-route-53/`, and the rest). Category URLs are the same lodash slugs, mapped in `src/lib/content.ts` (`DevOps` → `dev-ops`, the container post's `🐳` category stays `🐳`).
- Unpublished outlines live in `src/content/drafts` with `draft: true`. They are not routed in production. On `yarn dev` they preview at `/drafts/{slug}/`. To publish one, move it to `src/content/blog`, set `draft: false`, and give it a real date.
- Shared copy (name, links, email) is in `src/site.ts`. Layout and styles are `src/layouts/Base.astro` and `src/styles/global.css`. Dark mode follows `prefers-color-scheme`. Do not add a theme toggle, client-side scripts, web fonts, or images without a reason. Code blocks are highlighted at build time with Shiki.
- The site is meant to be readable by agents: all content must be in the HTML itself, not rendered by JavaScript.
- `public/llms.txt` repeats the public pages as Markdown and must be updated whenever public page content changes. `public/robots.txt` allows all crawlers.
- `/contact` and `/success` redirect to `/about/` through `redirects` in `astro.config.mjs`.
- `archive/` holds the old Gatsby blog, which is separate and not part of the build. The root `favicon/` directory is unused; only `public/` is served. Don't modify either unless asked.
