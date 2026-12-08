# Muse Atlas 2.0 — releases A to D (December 8, 2026)

## A. Registry and corrected facts
- `src/data/catalog.ts` combines every model, product and device record. Each has
  structured API facts, sources and a `verifiedAt` date.
- Corrected pricing, availability (US/Canada, Singapore, Australia, UK, EU), Muse Code
  plans and media prices. New pages: Wonder, Ember, Spark Open, SAM 3.1 and Muse Charm.
- Updates backfilled through December 7, 2026.

## B. Navigation, comparison, pricing and RSS
- Header: Models, Compare, Pricing, Guides, Use cases, Examples, Updates, Safety. The
  footer stays compact and does not repeat the header links.
- URLs: model pages stay at `/explore/<slug>`. The plan's `/models`, `/compare` and
  `/resources` paths are existing permanent redirects, so the new pages use `/comparison`,
  `/pricing` and `/guides`; `/compare` now redirects to `/comparison`. `check:seo` fails if a
  redirect ever shadows a canonical page.
- `/comparison`: every entry by purpose, access, price, context window and terms, plus
  the reasoning and open-weight comparisons.
- `/pricing`: calculator for token models (Standard/Contributor, cached input, Ember's
  long-context tier, web search) and for per-image, per-hour and per-frame models;
  API price tables, Muse Code plans, consumer pricing.
- The RSS feed added in this release was later removed; `/updates/feed.xml` redirects to `/updates`.

## C. Guides
- `/guides` hub with one guide for Muse app users and five for developers: quickstart,
  choosing a model, controlling costs, agent architecture, self-hosting open weights.
- Short guides that link to Meta's docs instead of re-documenting the API.
- Code samples follow Meta's quickstart and are labelled as not run by Muse Atlas.

## D. Monitoring and search
- `npm run check:sources` and a weekly GitHub Actions run check that cited URLs answer
  and flag stale records. `ci.yml` runs type checks, lint, both site checks and a build.
- Search indexes the guides, the calculator and the comparison; "pricing" now opens the
  calculator and price hints come from the records.
- `check:user-flow` also verifies pricing arithmetic, guide sources and links, meter and
  plan prices against spec text, and newest-first update order.

## Housekeeping
- The Muse family diagram on `/explore` is now generated from the catalog instead of a
  static image that predated Wonder, Ember, Spark Open, SAM and Charm.
- Removed unused components (`Hero`, `HomeSections`, `MusePlatform`, `Directory`) and the
  nav data only they used.
- Fixed a moved cookbook link (`meta-oss-cookbook/muse-glimmer/agentic-fundamentals`) and
  dated Meta Connect 2026 (September 23).

## Still open
- Wonder and Ember reuse Spark's concept illustration; Spark Open, SAM and Charm show a
  fact panel. New artwork needs an illustrator or a generation pass.
- No workflow examples yet for Wonder, Ember, Spark Open, SAM or Charm.
- `public/diagrams/muse-family.png` is no longer used and can be deleted.
