import { catalog, formatRate as usd } from "./catalog";
import type { MuseModel } from "./models";
import { formatMeter } from "@/lib/pricing";

/** Where each entry can be used today, in a few words. Checked with the records' sources; update together. */
export const access: Record<string, string> = {
  wonder: "Meta’s API (preview) and Muse Code",
  spark: "Meta’s API, Muse Code and the Muse app",
  ember: "Meta’s API and Muse Code",
  glimmer: "Your own computer",
  "spark-open": "Your own servers, or a cloud provider",
  image: "Muse, Meta AI, Instagram, Muse Code and Meta’s API",
  voice: "Meta’s API",
  sam: "Meta’s API",
  video: "Muse, Instagram, Edits, Muse Code and Meta’s API",
  muse: "Phone, computer, WhatsApp and more, in over 40 countries",
  code: "Mac, Linux and Windows, in the terminal",
  charm: "The US only",
};

/** One-line price for tables and search hints, built from the structured records. */
export function priceSummary(entry: MuseModel): string {
  if (entry.price) return entry.price;
  if (entry.api) return `${usd(entry.api.standard.input)} in and ${usd(entry.api.standard.output)} out per million tokens`;
  if (entry.meters) return Array.from(new Set(entry.meters.map(formatMeter))).join("; ");
  if (entry.plans) return `$${Math.min(...entry.plans.map(p => p.monthly))} to $${Math.max(...entry.plans.map(p => p.monthly))} a month, or pay per use`;
  if (entry.kind === "open-weight") return "Free to download";
  return "Not published";
}

export const comparisonRows = catalog.map(entry => ({
  entry,
  access: access[entry.slug] ?? "",
  price: priceSummary(entry),
}));
