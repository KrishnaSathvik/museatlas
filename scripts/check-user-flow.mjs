import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { loader } from './load-ts.mjs';
const root = process.cwd();

const load = loader({});
const { searchGuide } = load('src/lib/search.ts');
const expectations = [
  ['what is muse', '/'], ['What is Meta Muse?', '/'],
  ['what can muse do', '/use-cases'], ['what can meta muse do?', '/use-cases'],
  ['privacy', '/safety'], ['approval', '/safety#permissions'], ['permissions', '/safety#permissions'],
  ['muse', '/explore/muse'], ['spark', '/explore/spark'], ['glimmer', '/explore/glimmer'], ['code', '/explore/code'],
  ['Muse Voice Transcribe', '/explore/voice'], ['pricing', '/pricing'],
  ['voice pricing', '/explore/voice#specifications'], ['spark pricing', '/explore/spark#specifications'],
  ['is muse free?', '/explore/muse#cost'], ['free', '/explore/muse#cost'], ['how to start', '/guides'],
  ['code pricing', '/explore/code#plans'], ['image pricing', '/explore/image#specifications'],
  ['small business', '/use-cases/business-workflows'], ['artifacts', '/how-it-works'], ['memory', '/how-it-works'],
  ['tokens', '/explore/spark'], ['spar', '/explore/spark'], ['priv', '/safety'], ['   PRIVACY  ', '/safety'],
  ['wonder', '/explore/wonder'], ['wonder full', '/explore/wonder'], ['muse-wonder-1.0', '/explore/wonder'],
  ['ember', '/explore/ember'], ['ember pricing', '/explore/ember#specifications'], ['wonder pricing', '/explore/wonder#specifications'],
  ['spark open', '/explore/spark-open'], ['open weights', '/explore/spark-open'], ['segment anything', '/explore/sam'],
  ['sam-3.1', '/explore/sam'], ['charm', '/explore/charm'], ['charm price', '/explore/charm#buy'],
  ['spaces', '/explore/muse'], ['muse ember', '/explore/ember'],
  ['compare', '/comparison'], ['wonder vs spark', '/comparison'], ['pricing calculator', '/pricing'], ['cost calculator', '/pricing'],
  ['api key', '/guides/quickstart'], ['quickstart', '/guides/quickstart'], ['guides', '/guides'],
  ['self hosting', '/guides/self-host-open-weights'], ['choose a model', '/guides/choose-a-model'], ['reduce costs', '/guides/control-costs'],
  ['how to use muse', '/guides/using-muse'], ['glasses', '/use-cases/smart-devices'], ['carplay', '/use-cases/smart-devices'], ['charm canada', '/explore/charm'], ['muse device', '/explore/charm'], ['realtime voice', '/explore/voice'], ['muse video 2', '/explore/video'], ['countries', '/explore/muse'], ['india', '/explore/muse'], ['is muse safe', '/safety'], ['video pricing', '/explore/video#specifications'], ['glimmer pricing', '/pricing'], ['how it works', '/how-it-works'],
];
for (const [query, expected] of expectations) {
  const hits = searchGuide(query);
  assert.equal(hits[0]?.href, expected, `Top result for ${query}`);
  assert.equal(new Set(hits.map(hit => hit.href)).size, hits.length, `Duplicate result for ${query}`);
  assert.ok(hits.every(hit => hit.href.startsWith('/')), 'Sources must stay in the footer');
  console.log(`${query} → ${hits[0].href}`);
}
assert.ok(!searchGuide('spark pricing')[0].hint.includes('transcription'));
assert.ok(searchGuide('code pricing')[0].hint.includes('$5 to $200 a month'));
assert.ok(searchGuide('wonder pricing')[0].hint.includes('$4.00 input'));
assert.ok(searchGuide('ember pricing')[0].hint.includes('$0.002 repeated input'), 'Sub-cent rates must not be rounded');
assert.equal(searchGuide('zzzz-no-matches-12345').length, 0);
assert.deepEqual(searchGuide('  '), searchGuide(''));
assert.ok(searchGuide('free').every(hit => hit.href === '/guides#official' || hit.href === '/pricing' || hit.group === 'Prices'));
assert.ok(searchGuide('glimmer pricing')[0].hint.includes('Free to download'));
const { productGuide } = load('src/data/product-guide.ts');
const { models } = load('src/data/models.ts');
const { additionalProducts } = load('src/data/products.ts');
const { projects } = load('src/data/projects.ts');
const { seoPages } = load('src/lib/seo.ts');
assert.deepEqual(Array.from(productGuide.code.examples), ['parallel-worktrees', 'scheduled-monitoring']);
for (const slug of productGuide.code.examples) {
  assert.ok(projects.find(project => project.slug === slug).madeWith.some(tool => tool.startsWith('Muse Code')));
}
const { catalog, specRows } = load('src/data/catalog.ts');
assert.equal(catalog.length, models.length + additionalProducts.length);
assert.equal(new Set(catalog.map(entry => entry.slug)).size, catalog.length, 'Duplicate catalog slug');
for (const entry of catalog) {
  assert.match(entry.verifiedAt, /^\d{4}-\d{2}-\d{2}$/, `verifiedAt must be an ISO date: ${entry.slug}`);
  assert.ok(entry.sources.length > 0 && entry.sources.every(source => /^https:\/\//.test(source.href)), `Sources required: ${entry.slug}`);
  assert.ok(entry.sources.every(source => !source.href.includes('utm_')), `Tracking parameter in source: ${entry.slug}`);
  const labels = specRows(entry).map(row => row.label);
  assert.equal(new Set(labels).size, labels.length, `Duplicate spec label: ${entry.slug}`);
  assert.ok(specRows(entry).every(row => row.value && !/checked [A-Z]/.test(row.label)), `Per-row check dates belong in verifiedAt: ${entry.slug}`);
  if (entry.illustration !== null) assert.ok(existsSync(resolve(root, 'public/illustrations', `${entry.illustration ?? `product-${entry.slug}`}.png`)), `Missing illustration: ${entry.slug}`);
}
const { exampleMedia } = load('src/data/example-media.ts');
for (const project of projects) {
  const media = exampleMedia[project.slug];
  assert.ok(media && existsSync(resolve(root, 'public', media.src.slice(1))), `Missing example media: ${project.slug}`);
  if (project.illustration !== null) assert.ok(existsSync(resolve(root, 'public/illustrations', `${project.slug}.png`)), `Missing illustration: ${project.slug}`);
  assert.match(project.sourceHref, /^https:\/\/github\.com\/meta-models\//, `Example must link to Meta's code: ${project.slug}`);
  assert.ok(project.steps.length >= 4 && project.steps.every(step => step.title && step.detail), `Steps missing: ${project.slug}`);
}
for (const product of [...models, ...additionalProducts]) {
  assert.ok(product.facts.length >= 3 && product.summary.length && product.canDo.length >= 3, `Product page too thin: ${product.slug}`);
  const guide = productGuide[product.slug];
  assert.ok(guide, `Missing editorial relationships: ${product.slug}`);
  assert.ok(guide.examples.every(slug => projects.some(project => project.slug === slug)));
  const links = [...guide.related.map(link => link.href), guide.task.href, ...guide.examples.map(slug => `/examples/${slug}`)];
  assert.equal(new Set(links).size, links.length, `Duplicate relationship for ${product.slug}`);
  for (const href of links) assert.ok(seoPages.some(page => page.path === href.split('#')[0]), `Missing destination: ${href}`);
}

// Navigation, guides, comparison and pricing.
const { navLinks, sectionLinks } = load('src/data/nav.ts');
for (const link of [...navLinks, ...sectionLinks]) assert.ok(seoPages.some(page => page.path === link.href), `Nav link without a page: ${link.href}`);
const { guides } = load('src/data/guides.ts');
assert.equal(new Set(guides.map(guide => guide.slug)).size, guides.length, 'Duplicate guide slug');
for (const guide of guides) {
  assert.match(guide.verifiedAt, /^\d{4}-\d{2}-\d{2}$/, `verifiedAt must be an ISO date: ${guide.slug}`);
  assert.ok(guide.sources.length > 0 && guide.sources.every(source => /^https:\/\//.test(source.href) && !source.href.includes('utm_')), `Guide sources: ${guide.slug}`);
  assert.ok(guide.sections.length >= 3, `Guide too thin: ${guide.slug}`);
  for (const link of guide.next) assert.ok(seoPages.some(page => page.path === link.href.split('#')[0]), `Guide link without a page: ${link.href}`);
  for (const section of guide.sections) for (const sample of section.code ?? []) assert.ok(!/sk-[A-Za-z0-9]{10,}|Bearer [A-Za-z0-9]{12,}/.test(sample.code), `Possible secret in ${guide.slug}`);
}
const { access, priceSummary } = load('src/data/comparison.ts');
for (const entry of catalog) {
  assert.ok(access[entry.slug], `Missing comparison access: ${entry.slug}`);
  assert.ok(priceSummary(entry), `Missing price summary: ${entry.slug}`);
  for (const meter of entry.meters ?? []) {
    const text = specRows(entry).find(row => row.label === 'API pricing')?.value ?? '';
    assert.ok(text.includes(`$${meter.price.toFixed(2)}`), `Meter price not in spec text: ${entry.slug} ${meter.label}`);
    if (entry.price) assert.ok(entry.price.includes(`$${meter.price.toFixed(2)}`), `Meter price not in short price: ${entry.slug} ${meter.label}`);
  }
}
const { tokenCost, meterCost } = load('src/lib/pricing.ts');
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
const base = { requests: 1, inputTokens: 1_000_000, outputTokens: 1_000_000, cachedShare: 0, searches: 0 };
const spark = catalog.find(entry => entry.slug === 'spark').api, ember = catalog.find(entry => entry.slug === 'ember').api;
close(tokenCost(spark, base).total, spark.standard.input + spark.standard.output);
assert.ok(!JSON.stringify(catalog).includes('-contributor'), 'Contributor model IDs left the API on December 16, 2026');
close(tokenCost(spark, { ...base, cachedShare: 1, outputTokens: 0 }).total, spark.standard.cachedInput);
close(tokenCost(spark, { ...base, inputTokens: 0, outputTokens: 0, searches: 1000 }).total, 2.5);
assert.ok(!tokenCost(ember, base).longContext, 'Ember 1.1 has one rate at any input length');
const ember10 = { ...ember, ...ember.olderVersion };
assert.ok(tokenCost(ember10, base).longContext, 'Ember 1.0 above 200K input uses long-context rates');
assert.ok(!tokenCost(ember10, { ...base, inputTokens: 200_000 }).longContext, 'Ember 1.0 at exactly 200K stays on the base tier');
const frames = catalog.find(entry => entry.slug === 'sam').meters.find(meter => meter.minimumPerRequest);
assert.equal(meterCost(frames, 10, 2).billed, 100, 'SAM video minimum frames');
const { updates } = load('src/data/security-updates.ts');
const { updateDate } = load('src/lib/updates.ts');
const times = updates.map(update => updateDate(update).getTime());
assert.ok(times.every(Number.isFinite), 'Unparseable update date');
assert.equal(JSON.stringify([...times].sort((a, b) => b - a)), JSON.stringify(times), 'Updates must be newest first');
assert.equal(new Set(updates.map(update => update.id)).size, updates.length, 'Duplicate update id');
const { sourceName } = load('src/lib/updates.ts');
for (const update of updates) assert.ok(sourceName(update.href), `Update needs a named source: ${update.id}`);

// Words that mean nothing to a visitor, or that describe how the site was made.
const banned = /—|orchestrat|leverag|seamless|agentic|illustrative|this guide does not|long-horizon|frontier-scale|consequential action|inference means/i;
const { useCases } = load('src/data/use-cases.ts');
for (const [name, records] of Object.entries({ catalog, updates, guides, projects, useCases, seoPages })) {
  const visit = (value, path) => {
    if (typeof value === 'string') { if (!/^https?:|^\//.test(value) && !/\.code$/.test(path)) assert.ok(!banned.test(value), `Unclear wording at ${path}: ${value.slice(0, 120)}`); }
    else if (value && typeof value === 'object') for (const key of Object.keys(value)) visit(value[key], `${path}.${key}`);
  };
  visit(records, name);
}
console.log('Search and product relationship checks pass.');
