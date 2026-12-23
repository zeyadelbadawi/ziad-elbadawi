# ziad-elbadawi

Portfolio site: https://ziad-elbadawi.vercel.app

Built with Vite, React, TypeScript and Tailwind CSS. Vercel deploys production from the `new-version` branch.

## Commands

```shell
pnpm install
pnpm run dev
pnpm run build
pnpm run lint
```

## Where things are

- `src/data/latest.ts`: the newest sites, with their recordings from `src/assets/work/film/`.
- `src/data/site.ts`: earlier sites by category, roles, degrees, skills and contact details.
- `src/components/`: one file per page section. The plugin demos are in `src/components/demos/`.
- `src/index.css`: colours, type and component styles.
- `src/assets/work/`: site screenshots as WebP, 800 px wide.
- `src/assets/rooms/`: the One Place rooms in the hero.
- `prerender/pages.js`: renders the home page to HTML at build time, with its canonical URL and structured data.
- `vercel.json`: cache and security headers.

## Blog

Add Markdown files under `seo/content/` and the build publishes them at `/blog/`. With no files there, no blog page is published.

## Settings

The build works without any environment variables. `VITE_SITE_URL`, `VITE_APP_TITLE` and `VITE_APP_DESCRIPTION` override the defaults in `vite.config.ts`. Set `VITE_SITE_URL` when the site moves to another domain.
