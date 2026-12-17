# Gemimo Labs

A bilingual research and explanatory publication focused on subjects that matter to Haitian audiences.

The site is built with React, TypeScript, Vite, and React Router. English pages live under `/en/`; Haitian Creole pages live under `/ht/`. `/` is a neutral edition selector.

## Run locally

```sh
npm install
npm run dev
```

The site does not require API keys. To set a canonical site origin for generated metadata and the sitemap, set `VITE_SITE_URL` in `.env.local`. If it is unset, local pages use the current browser origin; Vercel builds use the configured production domain or deployment URL.

## Build

```sh
npm run lint
npm run build
npm run preview
```

The build creates static HTML for the localized routes, along with `sitemap.xml` and `robots.txt` in `dist/`. The public archive intentionally contains only reviewed material; add future publications to `src/data/editorial.ts` with both language editions and verified metadata.
