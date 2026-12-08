# Muse Atlas

A clear technical guide to Meta’s Muse platform — models, how it works, use cases, projects, security and updates.

Independent educational site. Not affiliated with Meta.

## Run locally

```sh
npm ci
cp .env.example .env.local
npm run dev
```

## Production handoff

Use Node.js 24 LTS and a Next.js-compatible Node host. Static-only hosting is not supported by this configuration.

Set these environment variables on the hosting platform **before building**:

```env
NEXT_PUBLIC_SITE_URL=https://www.museatlas.app
SITE_NOINDEX=false
```

```sh
npm ci
npm run typecheck
npm run lint
npm run check:seo
npm run check:user-flow
npm run build
npm run start
```

Development and production builds explicitly use Webpack because this app encountered a font-loader issue with Turbopack. The build needs access to Google Fonts; Next.js then serves the downloaded fonts locally.

Configure the host to redirect the apex domain `museatlas.app` to `www.museatlas.app`, enable HTTPS, and verify the live sitemap, social previews, mobile navigation, search and footer dialogs after deployment. No deployment has been performed from this repository.

See [production readiness review](docs/production-readiness-2026-09-30.md) for validation results and remaining manual checks.

Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin before building (see `.env.example`). Without it, canonical URLs and structured data are omitted, the sitemap is empty, and pages are noindex. Local and Vercel preview builds are also noindex. For other staging hosts, set `SITE_NOINDEX=true` before building. Changing these values requires a rebuild.

Run `npm run check:seo` to verify metadata, images, structured data, redirects, and indexing configuration. See [SEO review](docs/seo-review.md) for scope and remaining launch checks.

## Navigation

| Page | Purpose |
|---|---|
| Overview (`/`) | What Muse is, the family, latest updates |
| Models (`/explore`, `/explore/<slug>`) | Every model, product and device, one page each |
| Compare (`/comparison`) | Purpose, access, price, context and terms side by side |
| Pricing (`/pricing`) | Cost calculator, API prices, Muse Code plans, consumer pricing |
| Guides (`/guides`, `/guides/<slug>`) | Using Muse, first API request, choosing a model, costs, agent architecture, self-hosting |
| How it works | Architecture, tools, memory, computer use |
| Use cases / Examples | Tasks and documented workflows |
| Updates (`/updates`, `/updates/feed.xml`) | Dated announcements, with an RSS feed |
| Safety | Permissions, environments, privacy, risks |

Model pages stay at `/explore/<slug>`; `/models/*`, `/compare`, `/resources`, `/hardware` and `/security` remain permanent redirects, so no new page reuses those paths.

## Content

Facts live in typed records under `src/data/`:

- `models.ts`, `products.ts` — one record per model, product or device, with structured API facts (IDs, context, token prices), meters (per-image, per-hour, per-frame prices), plans, sources and a `verifiedAt` date. `catalog.ts` combines them; pages, search, comparison tables and the calculator all read from it, so a price changes in one place.
- `guides.ts` — guide content, which pulls prices and specs from the catalog rather than restating them.
- `security-updates.ts` — the Updates timeline and RSS feed, newest first.

`docs/research/SOURCES.md` describes the sourcing rules.

## Checks and monitoring

| Command | What it checks |
|---|---|
| `npm run check:seo` | Page count, unique metadata, social images, schema, redirects, indexing rules |
| `npm run check:user-flow` | Search results, catalog integrity, guide sources and links, pricing math, update ordering |
| `npm run check:sources` | Every cited URL still answers; records not re-verified in 45 days (`STALE_DAYS`) |

GitHub Actions run the first two plus a build on every pull request (`.github/workflows/ci.yml`) and the source watch every Monday (`.github/workflows/source-watch.yml`). Behind an HTTPS proxy, run `check:sources` with `NODE_USE_ENV_PROXY=1`.

## Stack

Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript · Syne + IBM Plex

## Google Analytics and Search Console

Google Analytics uses the site's public GA4 measurement ID `G-Y4EHHM14HF`. The tag loads after hydration on indexable production builds and initializes only on `www.museatlas.app`, keeping local and preview traffic out of the property. Page views use Google's automatic measurement; keep **Enhanced measurement → Page views → Page changes based on browser history events** enabled in the web stream so client-side navigation is recorded. No additional manual page-view handler is installed, avoiding duplicate events.

Search Console ownership uses `/google4ab21dcd5cd8bd84.html`. Keep this file published after verification. Once the deployment containing it is live, choose **Verify** in Search Console and submit `https://www.museatlas.app/sitemap.xml`. Confirm real visits in Analytics Realtime or Google Tag Assistant; a successful build alone does not confirm receipt by Google.

Implementation reference: [Google's page-view measurement guidance](https://developers.google.com/analytics/devguides/collection/ga4/views).
