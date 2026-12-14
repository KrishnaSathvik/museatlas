import { catalog, formatRate as usd, formatTokens } from "./catalog";
import type { MuseModel } from "./models";
import { formatMeter } from "@/lib/pricing";

/** Where each entry can be used today. Checked with the records' sources; update together. */
export const access: Record<string, string> = {
  wonder: "Meta Model API (preview) and Muse Code",
  spark: "Meta Model API, Muse Code and the Muse app",
  ember: "Meta Model API and Muse Code",
  glimmer: "Download the weights and run them yourself",
  "spark-open": "Download the weights, or use a hosted provider",
  image: "Meta Model API, Muse Code and Meta AI apps",
  voice: "Meta Model API",
  sam: "Meta Model API",
  video: "No public access yet",
  muse: "Apps, web and messaging in the US, Canada, Japan, Singapore, Mexico, Australia, the UK, Brazil, the EU, Switzerland, South Korea, Taiwan, Hong Kong, New Zealand and six Gulf states",
  code: "Terminal and CI, by subscription or per token",
  charm: "United States only",
};

const spec = (entry: MuseModel, ...labels: string[]) => entry.specs.find(row => labels.includes(row.label))?.value;

/** One-line price for tables and search hints, built from the structured records. */
export function priceSummary(entry: MuseModel): string {
  if (entry.api) {
    const { standard, contributor } = entry.api;
    return `${usd(standard.input)} input / ${usd(standard.output)} output per 1M tokens${contributor ? ` (Contributor mode ${usd(contributor.input)} / ${usd(contributor.output)})` : ""}`;
  }
  if (entry.meters) return entry.meters.map(formatMeter).join("; ");
  if (entry.plans) return `Subscriptions from $${Math.min(...entry.plans.map(p => p.monthly))} to $${Math.max(...entry.plans.map(p => p.monthly))} a month, or pay per token`;
  if (entry.kind === "open-weight") return "Free to download; you pay for the hardware or hosting";
  return spec(entry, "Price", "Consumer pricing")?.split(". ")[0].replace(/\.$/, "") ?? "No public price";
}

export function contextSummary(entry: MuseModel): string {
  if (entry.api) return formatTokens(entry.api.contextWindow);
  const value = spec(entry, "Context window", "Context length");
  return value ? value.split(";")[0] : "—";
}

export function termsSummary(entry: MuseModel): string {
  return spec(entry, "License") ?? (entry.kind === "device" ? "Hardware purchase" : entry.slug === "video" ? "—" : "Hosted by Meta under its terms");
}

export const comparisonRows = catalog.map(entry => ({
  entry,
  access: access[entry.slug] ?? "—",
  price: priceSummary(entry),
  context: contextSummary(entry),
  terms: termsSummary(entry),
}));
