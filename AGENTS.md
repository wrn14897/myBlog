# AGENTS.md

Personal site (warrencodes.com): a single static page built with Astro 7. It ships no client JavaScript. `astro` is the only dependency. No tests, linter, formatter, or CI.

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
- Everything is in `src/pages/index.astro`: name, tagline, links, meta tags, and the schema.org `Person` JSON-LD. Styles are a small inline `<style is:global>`. Don't add client-side scripts, web fonts, or images without a reason.
- The page is styled as terminal output. Prompt lines, the ASCII banner, and the fake `hdx` trace waterfall are decorative and marked `aria-hidden`; the name (`<h1>`), tagline, and links must stay real text. Regenerate the banner with `npx -p figlet figlet -f Standard <TEXT>` rather than editing it by hand.
- The trace is built from the `spans` array (one bar cell = one hour, 07:00–23:00, 16 cells). Both `.art` blocks scale their font to fit 42 characters on narrow screens, so keep every line within 42 characters or update the `25.5` divisor in `.art`. Below 360px the `warren@warrencodes:` part of the prompt is hidden so command lines don't wrap. Check changes with screenshots at 375px and 320px.
- The site is meant to be readable by agents: all content must be in the HTML itself, not rendered by JavaScript.
- `public/llms.txt` repeats the page as Markdown and must be updated whenever the page content changes. `public/robots.txt` allows all crawlers.
- `/about` redirects to `/` through `redirects` in `astro.config.mjs`.
- `archive/` holds the old Gatsby blog, which is separate and not part of the build. The root `favicon/` directory is unused; only `public/` is served. Don't modify either unless asked.
