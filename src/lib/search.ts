import { catalog, specRows } from "@/data/catalog";
import { projects } from "@/data/projects";
import { useCases } from "@/data/use-cases";
import { useCaseStories } from "@/data/scenarios";
import { updates, securityAreas } from "@/data/security-updates";
import { sectionLinks } from "@/data/nav";
import { guides } from "@/data/guides";
import { priceSummary } from "@/data/comparison";

export type SearchResult = { group: string; href: string; label: string; hint: string };
type Entry = SearchResult & { aliases: string[]; content: string; pricing?: boolean };
const products = catalog;
const productAliases: Record<string, string[]> = {
  voice: ["voice transcribe", "muse voice transcribe"],
  wonder: ["wonder full", "muse wonder full", "most capable model"],
  ember: ["cheapest model", "smallest model"],
  "spark-open": ["open weights", "self host", "self hosted", "816b"],
  sam: ["segment anything", "segmentation", "sam 3", "sam-3.1"],
  charm: ["muse charm", "device", "hardware"],
  muse: ["spaces", "voice mode", "avatar", "availability", "eu", "uk", "countries"],
};
const conceptAliases: Record<string, string[]> = {
  "/": ["what is muse", "what is meta muse", "muse atlas", "muse explained", "overview"],
  "/use-cases": ["what can muse do", "what can meta muse do", "what can it do", "muse capabilities", "use cases"],
  "/safety": ["privacy", "safety", "security", "is muse safe", "is meta muse safe"],
  "/how-it-works": ["how does muse work", "how muse works", "how does meta muse work", "architecture"],
  "/comparison": ["compare", "comparison", "compare models", "which model", "wonder vs spark", "spark vs ember", "model comparison"],
  "/guides": ["guides", "how to start", "get started", "getting started", "tutorial", "developers", "developer docs"],
  "/updates": ["updates", "announcements", "rss", "feed", "news", "release tracker"],
};
const entries: Entry[] = [
  ...products.map(product => ({
    group: "Products", href: `/explore/${product.slug}`, label: product.name, hint: product.purpose,
    aliases: [product.slug, product.name, `meta ${product.name}`, ...(product.api?.modelIds ?? []), ...(productAliases[product.slug] ?? [])],
    content: [product.summary, product.howItWorks, ...product.capabilities, ...product.limitations, ...specRows(product).map(spec => `${spec.label} ${spec.value}`)].join(" "),
  })),
  ...useCases.map(useCase => ({
    group: "Use cases", href: `/use-cases/${useCase.id}`, label: useCase.title, hint: useCase.summary,
    aliases: [useCase.id.replaceAll("-", " "), ...(useCase.id === "business-workflows" ? ["can it send emails", "send email", "small business", "muse for small business"] : [])],
    content: [useCase.summary, ...useCase.capabilities, ...useCase.products.map(product => `${product.name} ${product.role}`), ...useCaseStories[useCase.id].scenarios.map(scenario => `${scenario.title} ${scenario.request}`)].join(" "),
  })),
  ...projects.map(project => ({
    group: "Examples", href: `/examples/${project.slug}`, label: project.title, hint: project.summary,
    aliases: [], content: [project.whatItDoes, project.whyUseful, ...project.stack, ...project.process, ...project.limitations].join(" "),
  })),
  ...guides.map(guide => ({
    group: "Guides", href: `/guides/${guide.slug}`, label: guide.title, hint: guide.summary,
    aliases: guide.slug === "quickstart" ? ["api key", "first request", "quickstart", "curl", "python", "typescript", "openai sdk"]
      : guide.slug === "using-muse" ? ["how to use muse", "download muse", "muse app"]
      : guide.slug === "self-host-open-weights" ? ["self hosting", "gpu", "hardware", "run locally"]
      : guide.slug === "control-costs" ? ["reduce costs", "save money", "caching", "contributor mode"]
      : guide.slug === "agent-architecture" ? ["sub agents", "subagents", "planner", "multi agent architecture"]
      : ["choose a model", "which model should i use"],
    content: guide.sections.flatMap(section => [section.heading, ...(section.paragraphs ?? []), ...(section.list ?? [])]).join(" "),
  })),
  { group: "Tools", href: "/pricing", label: "Pricing calculator", hint: "Estimate API costs and compare Muse Code plans and consumer pricing.", aliases: ["pricing", "prices", "price", "cost", "costs", "pricing calculator", "cost calculator", "api pricing", "calculator", "how much does it cost"], content: "pricing calculator estimate monthly bill tokens subscriptions plans", pricing: true },
  ...sectionLinks.map(link => ({
    group: "Concepts", href: link.href, label: link.label,
    hint: link.href === "/safety" ? "Privacy, connected accounts, approvals and security boundaries." : "Explore this section of the guide.",
    aliases: conceptAliases[link.href] ?? [], content: conceptAliases[link.href]?.join(" ") ?? link.label,
  })),
  ...securityAreas.map(area => ({
    group: "Concepts", href: `/safety#${area.id}`,
    label: area.id === "permissions" ? "Your approval — permissions" : area.name,
    hint: area.summary,
    aliases: area.id === "permissions" ? ["approval", "approvals", "permissions", "permission", "sensitive actions"] : [area.name],
    content: `${area.summary} ${area.detail}`,
  })),
  { group: "Products", href: "/explore/muse", label: "Muse goals, memory and Artifacts", hint: "Background tasks, editable memory, activity history and interactive results.", aliases: ["memory", "artifacts", "background goals", "activity history"], content: "consumer goals background memory artifacts" },
  { group: "Concepts", href: "/how-it-works#architecture", label: "Architecture, context and planning", hint: "How the model, tools and controls fit together.", aliases: ["context", "planning"], content: "Models tools software context memory architecture" },
  ...updates.map(update => ({ group: "Updates", href: `/updates#${update.id}`, label: update.title, hint: update.date, aliases: [], content: update.summary })),
  ...products.flatMap(product => {
    const price = specRows(product).find(spec => /pric(e|ing)|cost/i.test(spec.label));
    const aliases = [product.slug, product.name, `meta ${product.name}`].flatMap(name => ["pricing", "price", "cost", "free"].map(term => `${name} ${term}`).concat([`how much does ${name} cost`, `is ${name} free`]));
    return [{
      group: "Product specifications",
      href: price ? `/explore/${product.slug}#specifications` : "/pricing",
      label: `${product.name} pricing`,
      hint: price ? price.value : priceSummary(product),
      aliases: [...aliases, ...(product.slug === "muse" ? ["free", "is it free"] : [])],
      content: `${product.name} ${product.slug} pricing price cost free`, pricing: true,
    }];
  }),
  { group: "Official resources", href: "/guides#official", label: "Official resources — access and setup", hint: "Meta’s product pages and developer documentation for access, pricing and installation.", aliases: ["official resources", "sources", "official docs", "install", "installation", "free", "is it free"], content: "setup download account pricing", pricing: true },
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
