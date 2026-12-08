// Weekly source watch: confirms every cited URL still answers, and flags records
// whose facts have not been re-checked recently. Run with `npm run check:sources`.
//   STALE_DAYS   days before a verifiedAt date counts as stale (default 45)
//   STRICT=true  also fail on stale records, not only on broken links
// Behind an HTTPS proxy, run with NODE_USE_ENV_PROXY=1 so Node's fetch uses it.
import { appendFileSync } from 'node:fs';
import { loader } from './load-ts.mjs';

const load = loader({});
const { catalog } = load('src/data/catalog.ts');
const { guides } = load('src/data/guides.ts');
const { updates, primarySources } = load('src/data/security-updates.ts');
const { projects } = load('src/data/projects.ts');
const { exampleMedia } = load('src/data/example-media.ts');

const staleDays = Number(process.env.STALE_DAYS ?? 45);
const today = new Date();

const cited = new Map();
const cite = (href, where) => { if (!cited.has(href)) cited.set(href, new Set()); cited.get(href).add(where); };
for (const entry of catalog) for (const source of entry.sources) cite(source.href, `/explore/${entry.slug}`);
for (const guide of guides) for (const source of guide.sources) cite(source.href, `/guides/${guide.slug}`);
for (const update of updates) if (update.href) cite(update.href, `/updates#${update.id}`);
for (const source of primarySources) cite(source.href, 'footer');
for (const project of projects) {
  if (project.sourceHref) cite(project.sourceHref, `/examples/${project.slug}`);
  for (const href of [exampleMedia[project.slug]?.recipe, exampleMedia[project.slug]?.source]) if (href) cite(href, `/examples/${project.slug}`);
}

// Some hosts refuse automated requests; a 401/403/429 from them is not evidence the page is gone.
const BLOCKING = new Set([401, 403, 429]);

async function probe(href) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const response = await fetch(href, { method, redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'MuseAtlasSourceCheck/1.0 (+link checker)' } });
      if (response.ok) return { ok: true, status: response.status };
      if (method === 'GET' || ![403, 405, 501].includes(response.status)) return { ok: false, status: response.status, blocked: BLOCKING.has(response.status) };
    } catch (error) {
      if (method === 'GET') return { ok: false, status: 0, error: error.cause?.code ?? error.name };
    }
  }
  return { ok: false, status: 0 };
}

const results = [];
const queue = [...cited.keys()];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const href = queue.shift();
    results.push({ href, ...(await probe(href)) });
  }
}));

const broken = results.filter(result => !result.ok && !result.blocked);
const blocked = results.filter(result => result.blocked);
const ageDays = iso => Math.floor((today - new Date(`${iso}T00:00:00Z`)) / 86_400_000);
const records = [
  ...catalog.map(entry => ({ page: `/explore/${entry.slug}`, verifiedAt: entry.verifiedAt })),
  ...guides.map(guide => ({ page: `/guides/${guide.slug}`, verifiedAt: guide.verifiedAt })),
];
const stale = records.filter(record => ageDays(record.verifiedAt) > staleDays);

const lines = [
  '## Muse Atlas source watch',
  '',
  `Checked ${results.length} cited URLs and ${records.length} records on ${today.toISOString().slice(0, 10)}.`,
  '',
  `### Broken links (${broken.length})`,
  ...(broken.length ? broken.map(r => `- ${r.status || r.error} ${r.href} — cited on ${[...cited.get(r.href)].join(', ')}`) : ['None.']),
  '',
  `### Refused automated access (${blocked.length}) — check by hand`,
  ...(blocked.length ? blocked.map(r => `- ${r.status} ${r.href}`) : ['None.']),
  '',
  `### Records not re-verified in ${staleDays} days (${stale.length})`,
  ...(stale.length ? stale.map(r => `- ${r.page}: last checked ${r.verifiedAt} (${ageDays(r.verifiedAt)} days)`) : ['None.']),
];
const report = lines.join('\n');
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);

if (broken.length || (process.env.STRICT === 'true' && stale.length)) process.exit(1);
