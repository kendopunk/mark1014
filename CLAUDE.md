@AGENTS.md

# Project: Mark 10:14 — Children's Sermons

A static site (Next.js App Router, `output: "export"`) that publishes children's sermons written as Markdown. Hosted on Firebase Hosting. See README.md for commands and deployment.

## Hard constraints (static export)

- Everything must be renderable at build time. Do not use server-only runtime features: Server Actions, cookies/headers, rewrites/redirects/headers in next.config, ISR, proxy/middleware, Route Handlers that read the Request, or `next/image` with the default loader.
- `cacheComponents` and `partialPrefetching` must remain disabled. They are not supported with static export.
- Dynamic routes need `generateStaticParams()` and `export const dynamicParams = false`.
- `trailingSlash: true` is set, so internal links should end in `/` (e.g. `/sermons/foo/`).
- In this Next.js version, `params` is a Promise: `const { slug } = await params`. Use the global `PageProps<"/route">` and `LayoutProps<"/route">` helper types.

## Content model

- Sermons are in `content/sermons/<slug>.md`, and the file name is the URL slug. `content/TEMPLATE.md` documents the front matter fields.
- Parsing happens in `src/lib/sermons.ts` (gray-matter + remark). If you add a front matter field, update the `SermonMeta` type and `readSermonFile` together.
- Raw HTML in sermon Markdown is stripped (remark-html sanitizes), so use Markdown only.
- `draft: true` hides a sermon from the list and from static params.
- Live reload of content in dev: `npm run dev` runs `scripts/dev.mjs` (next dev + a `content/` watcher) that rewrites the git-ignored `src/lib/content-version.ts`. `sermons.ts` must keep *using* `contentVersion` (not just importing it), or Turbopack drops the import and live reload stops working. `postinstall` creates the file.

## Search (Pagefind)

- `npm run build` = `next build && pagefind --site out`. The index is written to `out/pagefind/` and does not exist in `next dev`.
- Only elements with `data-pagefind-body` are indexed (the sermon `<article>`). Filters use `data-pagefind-filter` (scripture, season, tag), and excerpt noise is excluded with `data-pagefind-ignore`. The season line is indexed with `data-pagefind-weight="5"` so season searches rank above passing mentions in body text, and tags are indexed with `data-pagefind-weight="3"` so tag searches (e.g. "object lesson") also find tagged sermons.
- The search UI (`src/components/PagefindSearch.tsx`) is custom, built on the Pagefind JS API imported at runtime from `/pagefind/pagefind.js` (with `webpackIgnore`/`turbopackIgnore`). Do not import it through the bundler. The filter sidebar stays visible with an empty search box, and filter-only searches use `pagefind.search(null, { filters })`. Values within one filter group are OR'd (`any`), groups are AND'd.
- Result blurbs come from a hidden `data-pagefind-meta="summary"` element, not Pagefind's page excerpt (which starts in the header and reads as a jumble). Keyword matches are shown as section sub-results with highlights.
- The season filter uses the base season ("Easter (Mother's Day)" → "Easter") and is sorted in church-year order in the sidebar.

## SEO

- `site.url` (from `SITE_URL` or the fallback in `src/lib/site.ts`) feeds `metadataBase`, canonicals, the sitemap, and JSON-LD.
- Next.js replaces rather than merges a parent's `openGraph`. Any page that sets `openGraph` must spread `baseOpenGraph` (which carries the share image).
- Set `alternates.canonical` per page, never in the root layout, because it would be inherited by pages that don't override it.
- New indexable routes go in `src/app/sitemap.ts`.

## Print / PDF

- `SavePdfButton` calls `window.print()`. There's no server-side PDF generation. Hide anything that shouldn't print with Tailwind's `print:hidden`; the shared print rules are at the end of `globals.css`.

## Styling

- Tailwind v4 with the theme tokens in `src/app/globals.css` (`parchment`, `linen`, `ink`, `ink-soft`, `gold`, `sky`, `sage`, `rose`). Use these tokens rather than arbitrary colors to keep the soft palette consistent.
- Fonts: Lora (`font-serif`, headings) and Source Sans 3 (`font-sans`, body).
- Markdown bodies use `@tailwindcss/typography` (`prose`).

## Verify changes with

`npm run lint && npm run typecheck && npm run build`, then `npm run preview` to check search.
