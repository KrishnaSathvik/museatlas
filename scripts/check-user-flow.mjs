import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
const root = process.cwd();
const require = createRequire(import.meta.url);
function loader(env) {
  const cache = new Map();
  function load(file) {
    const path = resolve(root, file);
    if (cache.has(path)) return cache.get(path).exports;
    const loadedModule = { exports: {} };
    cache.set(path, loadedModule);
    const code = ts.transpileModule(readFileSync(path, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
      fileName: path,
    }).outputText;
    const localRequire = specifier => {
      if (!specifier.startsWith('@/') && !specifier.startsWith('.')) return require(specifier);
      const base = specifier.startsWith('@/') ? resolve(root, 'src', specifier.slice(2)) : resolve(dirname(path), specifier);
      const target = [base, `${base}.ts`, `${base}.tsx`].find(existsSync);
      assert.ok(target, `Cannot resolve ${specifier}`);
      return load(target);
    };
    vm.runInNewContext(code, { module: loadedModule, exports: loadedModule.exports, require: localRequire, process: { env }, URL }, { filename: path });
    return loadedModule.exports;
  }
  return load;
}

const load = loader({});
const { searchGuide } = load('src/lib/search.ts');
const expectations = [
  ['what is muse', '/'], ['What is Meta Muse?', '/'],
  ['what can muse do', '/use-cases'], ['what can meta muse do?', '/use-cases'],
  ['privacy', '/safety'], ['approval', '/safety#permissions'], ['permissions', '/safety#permissions'],
  ['muse', '/explore/muse'], ['spark', '/explore/spark'], ['glimmer', '/explore/glimmer'], ['code', '/explore/code'],
  ['Muse Voice Transcribe', '/explore/voice'], ['pricing', '/explore/muse#specifications'],
  ['voice pricing', '/explore/voice#specifications'], ['spark pricing', '/explore/spark#specifications'],
  ['is muse free?', '/explore/muse#specifications'], ['free', '/explore/muse#specifications'], ['how to start', '/#sources'],
  ['code pricing', '/explore/code#specifications'], ['image pricing', '/explore/image#specifications'],
  ['small business', '/use-cases/business-workflows'], ['artifacts', '/explore/muse'], ['memory', '/explore/muse'],
  ['tokens', '/explore/spark'], ['spar', '/explore/spark'], ['priv', '/safety'], ['   PRIVACY  ', '/safety'],
  ['wonder', '/explore/wonder'], ['wonder full', '/explore/wonder'], ['muse-wonder-1.0', '/explore/wonder'],
  ['ember', '/explore/ember'], ['ember pricing', '/explore/ember#specifications'], ['wonder pricing', '/explore/wonder#specifications'],
  ['spark open', '/explore/spark-open'], ['open weights', '/explore/spark-open'], ['segment anything', '/explore/sam'],
  ['sam-3.1', '/explore/sam'], ['charm', '/explore/charm'], ['charm price', '/explore/charm#specifications'],
  ['spaces', '/explore/muse'], ['muse ember', '/explore/ember'],
];
for (const [query, expected] of expectations) {
  const hits = searchGuide(query);
  assert.equal(hits[0]?.href, expected, `Top result for ${query}`);
  assert.equal(new Set(hits.map(hit => hit.href)).size, hits.length, `Duplicate result for ${query}`);
  assert.ok(hits.every(hit => hit.href.startsWith('/')), 'Sources must stay in the footer');
  console.log(`${query} → ${hits[0].href}`);
}
assert.ok(!searchGuide('spark pricing')[0].hint.includes('transcription'));
assert.ok(searchGuide('code pricing')[0].hint.includes('$5/month'));
assert.ok(searchGuide('code pricing')[0].hint.includes('$200/month'));
assert.ok(searchGuide('wonder pricing')[0].hint.includes('$4.00 input'));
assert.ok(searchGuide('ember pricing')[0].hint.includes('above that'));
assert.equal(searchGuide('zzzz-no-matches-12345').length, 0);
assert.deepEqual(searchGuide('  '), searchGuide(''));
assert.ok(searchGuide('free').every(hit => hit.href === '/#sources' || hit.group === 'Product specifications'));
const { productGuide } = load('src/data/product-guide.ts');
const { models } = load('src/data/models.ts');
const { additionalProducts } = load('src/data/products.ts');
const { projects } = load('src/data/projects.ts');
const { seoPages } = load('src/lib/seo.ts');
assert.deepEqual(Array.from(productGuide.code.examples), ['parallel-worktrees', 'scheduled-monitoring']);
for (const slug of productGuide.code.examples) {
  assert.ok(projects.find(project => project.slug === slug).stack.some(tool => tool.startsWith('Muse Code')));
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
const { productStories } = load('src/data/product-stories.ts');
for (const product of [...models, ...additionalProducts]) {
  const story = productStories[product.slug];
  assert.ok(story, `Missing story: ${product.slug}`);
  assert.ok(productGuide[product.slug].fit || ['spark', 'wonder', 'ember', 'glimmer', 'spark-open'].includes(product.slug), `Missing fit copy: ${product.slug}`);
  const guide = productGuide[product.slug];
  assert.ok(guide, `Missing editorial relationships: ${product.slug}`);
  assert.ok(guide.examples.every(slug => projects.some(project => project.slug === slug)));
  const links = [...guide.related.map(link => link.href), guide.task.href, ...guide.examples.map(slug => `/examples/${slug}`)];
  assert.equal(new Set(links).size, links.length, `Duplicate relationship for ${product.slug}`);
  for (const href of links) assert.ok(seoPages.some(page => page.path === href.split('#')[0]), `Missing destination: ${href}`);
}
console.log('Search and product relationship checks pass.');
