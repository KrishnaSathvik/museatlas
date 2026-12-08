import { models, WEB_SEARCH_NOTE, type CatalogGroup, type MuseModel, type TokenPrice } from "./models";
import { additionalProducts } from "./products";

/** Every model, product and device page, in display order. The single list pages, search, SEO and the footer read from. */
export const catalog: MuseModel[] = [...models, ...additionalProducts];

export function getEntry(slug: string): MuseModel | undefined {
  return catalog.find(entry => entry.slug === slug);
}

export const catalogGroups: { id: CatalogGroup; title: string; description: string }[] = [
  { id: "reasoning", title: "Reasoning models", description: "Hosted on Meta Model API. Same requests, same endpoints — pick by capability and cost." },
  { id: "open-weight", title: "Open-weight models", description: "Download the weights and run them on hardware you control." },
  { id: "media", title: "Media, speech and vision", description: "Generate images, transcribe speech, segment objects — and the announced video model." },
  { id: "software", title: "Muse and Muse Code", description: "The personal agent and the coding agent built on these models." },
  { id: "device", title: "Devices", description: "Hardware made for talking to your Muse." },
];

export function entriesInGroup(group: CatalogGroup) {
  return catalog.filter(entry => entry.group === group);
}

const tokens = new Intl.NumberFormat("en-US");
const usd = (value: number) => `$${value < 0.01 ? value.toFixed(3) : value.toFixed(2)}`;
export const formatTokens = (value: number) => `${tokens.format(value)} tokens`;
export function formatPrice(price: TokenPrice) {
  return `${usd(price.input)} input · ${usd(price.cachedInput)} cached input · ${usd(price.output)} output per million tokens`;
}

/** Display date for an ISO verification date, e.g. "December 8, 2026". */
export function formatVerified(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Specification rows: structured API facts first, then the record's own rows. */
export function specRows(entry: MuseModel) {
  const api = entry.api;
  const rows: { label: string; value: string }[] = [];
  if (api) {
    rows.push({ label: api.modelIds.length > 1 ? "Model IDs" : "Model ID", value: api.modelIds.join(", ") });
    if (api.contributorIds) rows.push({ label: "Contributor-mode IDs", value: api.contributorIds.join(", ") });
    rows.push({ label: "Context window", value: `${formatTokens(api.contextWindow)} — small units used to measure model input and output` });
    if (api.maxOutput) rows.push({ label: "Max output", value: formatTokens(api.maxOutput) });
    rows.push({ label: "Reasoning effort", value: api.reasoningEffort });
    const pricing = [
      `Standard: ${formatPrice(api.standard)}${api.longContext ? ` for requests up to ${tokens.format(api.longContext.aboveInputTokens)} input tokens; ${formatPrice(api.longContext)} above that` : ""}.`,
      api.contributor ? `Contributor mode, with permission to train on requests: ${formatPrice(api.contributor)}.` : "Standard mode only on Model API.",
      WEB_SEARCH_NOTE,
    ];
    rows.push({ label: "API pricing", value: pricing.join(" ") });
    rows.push({ label: "Rate limits", value: api.rateLimit });
    rows.push({ label: "Endpoints", value: api.endpoints });
  }
  if (entry.released) rows.push({ label: "Released", value: entry.released });
  return [...rows, ...entry.specs];
}
