import { catalog, specRows } from "@/data/catalog";
import { projects } from "@/data/projects";
import { useCases } from "@/data/use-cases";
import { updates, securityAreas } from "@/data/security-updates";
import { sectionLinks } from "@/data/nav";
import { guides } from "@/data/guides";
import { priceSummary } from "@/data/comparison";

export type SearchResult = { group: string; href: string; label: string; hint: string };
type Entry = SearchResult & { aliases: string[]; content: string; pricing?: boolean };
const products = catalog;
const productAliases: Record<string, string[]> = {
  voice: ["voice transcribe", "muse voice transcribe", "realtime voice", "muse realtime voice", "speech to text", "transcribe", "text to speech"],
  image: ["muse image 2", "image 2", "pictures", "photo editing"],
  video: ["muse video 2", "video 2", "clips"],
  glimmer: ["glimmer 1.5", "muse glimmer 1.5", "offline"],
  wonder: ["wonder full", "muse wonder full", "most capable model"],
  ember: ["cheapest model", "smallest model"],
  "spark-open": ["open weights", "self host", "self hosted", "816b"],
  sam: ["segment anything", "segmentation", "sam 3", "sam-3.1"],
  charm: ["muse charm", "muse device", "muse handheld", "muse pocket", "charm canada", "charm europe", "charm uk"],
  muse: ["spaces", "shared spaces", "voice mode", "avatar", "availability", "eu", "uk", "india", "canada", "countries", "download", "windows app", "mac app", "whatsapp", "android", "iphone"],
};
const conceptAliases: Record<string, string[]> = {
  "/": ["what is muse", "what is meta muse", "muse atlas", "muse explained", "overview"],
  "/use-cases": ["what can muse do", "what can meta muse do", "what can it do", "muse capabilities", "use cases"],
  "/safety": ["privacy", "safety", "security", "is muse safe", "is meta muse safe", "ads", "interests", "training"],
  "/how-it-works": ["how does muse work", "how muse works", "how does meta muse work", "architecture"],
  "/comparison": ["compare", "comparison", "compare models", "which model", "wonder vs spark", "spark vs ember", "model comparison"],
  "/guides": ["guides", "how to start", "get started", "getting started", "tutorial", "developers", "developer docs"],
  "/updates": ["updates", "announcements", "news", "release tracker"],
};
/** Pages whose prices sit in their own section rather than in Details. */
const priceAnchors: Record<string, string> = { muse: "cost", code: "plans", charm: "buy" };
const pageHints: Record<string, string> = {
  "/": "Start here.", "/explore": "Everything called Muse.", "/comparison": "One table with prices.", "/pricing": "What everything costs.",
  "/guides": "Short how-tos.", "/use-cases": "Example requests to copy.", "/examples": "Things built with Muse, with code.",
  "/updates": "The latest news.", "/safety": "What Muse can see and do.", "/how-it-works": "What happens when you ask.",
};
const entries: Entry[] = [
  ...products.map(product => ({
    group: "Products", href: `/explore/${product.slug}`, label: product.name, hint: product.purpose,
    aliases: [product.slug, product.name, `meta ${product.name}`, ...(product.api?.modelIds ?? []), ...(productAliases[product.slug] ?? [])],
    content: [product.headline, ...product.summary, ...product.canDo.flatMap(item => [item.title, item.detail]), ...(product.sections ?? []).flatMap(section => [section.title, section.intro ?? "", section.note ?? "", ...(section.rows ?? []).map(row => `${row.label} ${row.value}`)]), ...product.limitations, ...specRows(product).map(spec => `${spec.label} ${spec.value}`)].join(" "),
  })),
  ...useCases.map(useCase => ({
    group: "Use cases", href: `/use-cases/${useCase.id}`, label: useCase.title, hint: useCase.summary,
    aliases: [useCase.id.replaceAll("-", " "), ...(useCase.id === "business-workflows" ? ["can it send emails", "send email", "small business", "muse for small business"] : []), ...(useCase.id === "smart-devices" ? ["glasses", "meta glasses", "ray-ban", "oakley", "apple watch", "wear os", "carplay", "car", "watch", "devices"] : [])],
    content: [useCase.summary, useCase.seoTitle, ...useCase.products.map(product => `${product.name} ${product.role}`), ...useCase.asks.map(ask => `${ask.title} ${ask.request}`), ...(useCase.sections ?? []).flatMap(section => [section.title, ...(section.rows ?? []).map(row => `${row.label} ${row.value}`)])].join(" "),
  })),
  ...projects.map(project => ({
    group: "Examples", href: `/examples/${project.slug}`, label: project.title, hint: project.summary,
    aliases: [], content: [project.whatItDoes, ...project.madeWith, ...project.steps.map(step => step.title), ...project.goodToKnow].join(" "),
  })),
  ...guides.map(guide => ({
    group: "Guides", href: `/guides/${guide.slug}`, label: guide.title, hint: guide.summary,
    aliases: guide.slug === "quickstart" ? ["api key", "first request", "quickstart", "curl", "python", "typescript", "openai sdk"]
      : guide.slug === "using-muse" ? ["how to use muse", "download muse", "muse app"]
      : guide.slug === "self-host-open-weights" ? ["self hosting", "gpu", "hardware", "run locally"]
      : guide.slug === "control-costs" ? ["reduce costs", "save money", "caching", "contributor mode", "contributor pricing"]
      : guide.slug === "agent-architecture" ? ["sub agents", "subagents", "planner", "multi agent architecture"]
      : ["choose a model", "which model should i use"],
    content: guide.sections.flatMap(section => [section.heading, ...(section.paragraphs ?? []), ...(section.list ?? [])]).join(" "),
  })),
  { group: "Pages", href: "/pricing", label: "Prices and calculator", hint: "What the app, Charm, Muse Code and the API cost.", aliases: ["pricing", "prices", "price", "cost", "costs", "pricing calculator", "cost calculator", "api pricing", "calculator", "how much does it cost"], content: "pricing calculator estimate monthly bill tokens subscriptions plans", pricing: true },
  ...sectionLinks.map(link => ({
    group: "Pages", href: link.href, label: link.label,
    hint: pageHints[link.href] ?? "",
    aliases: conceptAliases[link.href] ?? [], content: conceptAliases[link.href]?.join(" ") ?? link.label,
  })),
  ...securityAreas.map(area => ({
    group: "Pages", href: `/safety#${area.id}`,
    label: `Safety: ${area.title.toLowerCase()}`,
    hint: area.summary,
    aliases: area.id === "permissions" ? ["approval", "approvals", "permissions", "permission", "sensitive actions"] : [],
    content: `${area.summary} ${area.detail}`,
  })),
  { group: "Pages", href: "/how-it-works", label: "What Muse remembers and makes", hint: "Memory, artifacts and where the work happens.", aliases: ["memory", "artifacts", "artifact"], content: "memory artifacts remember" },
  ...updates.map(update => ({ group: "Updates", href: `/updates#${update.id}`, label: update.title, hint: update.date, aliases: [], content: update.summary })),
  ...products.flatMap(product => {
    const price = priceAnchors[product.slug] ? undefined : specRows(product).find(spec => /pric(e|ing)|cost/i.test(spec.label));
    const aliases = [product.slug, product.name, `meta ${product.name}`].flatMap(name => ["pricing", "price", "cost", "free"].map(term => `${name} ${term}`).concat([`how much does ${name} cost`, `is ${name} free`]));
    return [{
      group: "Prices",
      href: priceAnchors[product.slug] ? `/explore/${product.slug}#${priceAnchors[product.slug]}` : price ? `/explore/${product.slug}#specifications` : "/pricing",
      label: `${product.name} price`,
      hint: price ? price.value : priceSummary(product),
      aliases: [...aliases, ...(product.slug === "muse" ? ["free", "is it free"] : [])],
      content: `${product.name} ${product.slug} pricing price cost free`, pricing: true,
    }];
  }),
  { group: "Pages", href: "/guides#official", label: "Meta’s own pages", hint: "Help, documentation and code from Meta.", aliases: ["official resources", "sources", "official docs", "install", "installation", "free", "is it free"], content: "setup download account pricing", pricing: true },
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function searchGuide(input: string): SearchResult[] {
  const query = normalize(input);
  const tokens = query.split(" ").filter(Boolean);
  const pricingIntent = tokens.some(token => ["pricing", "price", "cost", "free"].includes(token));
  const results = entries.map((entry, index) => {
    if (!query) return { entry, score: entry.pricing ? 0 : 1, index };
    if (pricingIntent && !entry.pricing) return { entry, score: 0, index };
    const aliases = entry.aliases.map(normalize);
    const label = normalize(entry.label);
    const words = new Set(normalize(`${entry.label} ${entry.hint} ${entry.aliases.join(" ")} ${entry.content}`).split(" "));
    const score = label === query || aliases.includes(query) ? 1000
      : !tokens.every((token, index) => words.has(token) || (index === tokens.length - 1 && token.length >= 2 && Array.from(words).some(word => word.startsWith(token)))) ? 0
      : aliases.some(alias => alias.startsWith(query)) ? 110
      : label.includes(query) ? 100
      : aliases.some(alias => alias.includes(query)) ? 80 : 20;
    return { entry, score, index };
  }).filter(result => result.score > 0).sort((a, b) => b.score - a.score || a.index - b.index);
  const seen = new Set<string>();
  return results.flatMap(({ entry }) => {
    if (seen.has(entry.href)) return [];
    seen.add(entry.href);
    return [{ group: entry.group, href: entry.href, label: entry.label, hint: entry.hint }];
  });
}
