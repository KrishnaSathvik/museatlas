# Muse Atlas — sources (last full check December 8, 2026)

## Where facts live
Every model and product record in `src/data/models.ts` and `src/data/products.ts`
carries its own `sources` list and a `verifiedAt` date. Pages render both, so the
record is the source of truth: update the record, not this file.

`npm run check:user-flow` fails if a record has a non-https or `utm_`-tagged source,
a malformed `verifiedAt`, or a spec label with a date baked into it.

## Primary hubs
- https://ai.meta.com/muse/
- https://introducing.muse.ai/
- https://about.fb.com/news/ (Meta Newsroom: launches and regional rollouts)
- https://ai.developer.meta.com/docs/overview/
- Model API pricing and rate limits, and "Choose a model" in the developer docs
- Model cards for Wonder, Spark, Ember and Spark Open

## Facts most likely to change
- Token prices and contributor-mode prices (Spark, Wonder, Ember)
- Muse Code plan prices and allowances
- Regional availability (US/Canada, Singapore, Australia, UK, EU) and exceptions
  (South Korea: no Wonder; India: no Image)
- Preview status (Wonder, Video) and whether Video has an API
- Muse Charm availability (US only)

## Weaker sources to replace
- Apple Watch (Nov 9) and CarPlay (Dec 7) surfaces come from third-party reporting,
  not a Meta announcement.

## Official examples
- https://github.com/meta-models/meta-model-cookbook
- https://github.com/meta-models/meta-oss-cookbook

## Editorial note
Prefer Meta documentation and official repositories. Label community projects as such.
