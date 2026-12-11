# Memphis Scottish Rite site

Static site (Astro). No database, no plugins, no PHP.

- Edit a page: `src/pages/<name>.md` (plain Markdown). Home: `src/pages/index.astro`.
- Menu / address / social links: `src/site.ts`
- Images: `public/uploads/…`
- Preview: `npm run dev` · Build: `npm run build` → upload/serve `dist/`
- Host free on Cloudflare Pages / Netlify / GitHub Pages (push repo, build cmd `npm run build`, output `dist`).
