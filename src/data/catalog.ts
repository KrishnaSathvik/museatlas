import { models, WEB_SEARCH_NOTE, type CatalogGroup, type Fact, type MuseModel, type TokenPrice } from "./models";
import { additionalProducts } from "./products";

/** Every model, product and device page, in display order. The single list pages, search, SEO and the footer read from. */
export const catalog: MuseModel[] = [...models, ...additionalProducts];

export function getEntry(slug: string): MuseModel | undefined {
  return catalog.find(entry => entry.slug === slug);
}

export const catalogGroups: { id: CatalogGroup; title: string; description: string }[] = [
  { id: "software", title: "Apps and devices", description: "Ready to use today. Muse Code is the one for programmers." },
  { id: "reasoning", title: "Models for thinking and coding", description: "Run by Meta. Developers pay for what they use." },
  { id: "open-weight", title: "Models you can download", description: "Free to download and run on your own computer or servers." },
  { id: "media", title: "Pictures, video and voice", description: "Make and edit images and clips, work with speech, or find things in a photo." },
];

export function entriesInGroup(group: CatalogGroup) {
  return catalog.filter(entry => entry.group === group);
}

const tokens = new Intl.NumberFormat("en-US");
/** "$0.15", "$0.012", "$0.002": two decimals unless that would round the rate. */
export function formatRate(value: number) {
  const cents = value.toFixed(2);
  return `$${Math.abs(Number(cents) - value) < 1e-9 ? cents : value.toFixed(3)}`;
}
const usd = formatRate;
export const formatTokens = (value: number) => `${tokens.format(value)} tokens`;
export function formatPrice(price: TokenPrice) {
  return `${usd(price.input)} input, ${usd(price.cachedInput)} repeated input and ${usd(price.output)} output per million tokens`;
}

/** Display date for an ISO verification date, e.g. "December 8, 2026". */
export function formatVerified(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Detail rows: structured API facts first, then the record's own rows. */
export function specRows(entry: MuseModel): Fact[] {
  const api = entry.api;
  const rows: Fact[] = [];
  const tier = (long: NonNullable<typeof api>["longContext"]) => long ? ` for requests up to ${tokens.format(long.aboveInputTokens)} tokens, then ${formatPrice(long)}` : "";
  if (api) {
    rows.push({ label: api.modelIds.length > 1 ? "Model IDs" : "Model ID", value: api.modelIds.join(", ") });
    rows.push({ label: "API pricing", value: `${formatPrice(api.standard)}${tier(api.longContext)}. ${WEB_SEARCH_NOTE}` });
    const older = api.olderVersion;
    if (older) rows.push({ label: `Pricing for ${older.modelId}`, value: `${formatPrice(older.standard)}${tier(older.longContext)}.` });
    rows.push({ label: "Context window", value: `${formatTokens(api.contextWindow)}. This is how much it can read at once.` });
    if (api.maxOutput) rows.push({ label: "Longest answer", value: formatTokens(api.maxOutput) });
    rows.push({ label: "Thinking levels", value: `${api.thinking.range}, set to “${api.thinking.default}” unless you change it${api.thinking.note ? `. ${api.thinking.note[0].toUpperCase()}${api.thinking.note.slice(1)}` : ""}.` });
    rows.push({ label: "Rate limits", value: api.rateLimit });
    rows.push({ label: "Endpoints", value: api.endpoints });
  }
  if (entry.released) rows.push({ label: "Released", value: entry.released });
  return [...rows, ...entry.specs];
}

/** The earliest verification date across the catalog, so summary pages never overstate freshness. */
export function oldestVerified() {
  return catalog.map(entry => entry.verifiedAt).sort()[0];
}
