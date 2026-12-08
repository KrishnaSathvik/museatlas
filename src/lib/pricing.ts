import { WEB_SEARCH_PRICE_PER_1000, type ApiFacts, type Meter, type TokenPrice } from "@/data/models";

export type TokenUsage = {
  requests: number;
  inputTokens: number;
  outputTokens: number;
  /** Share of input tokens served from the prompt cache, 0–1. */
  cachedShare: number;
  /** Web search queries across all requests. */
  searches: number;
  mode: "standard" | "contributor";
};

export type CostBreakdown = { input: number; cachedInput: number; output: number; search: number; total: number; rate: TokenPrice; longContext: boolean };

/** The per-million rates a request pays, given its input size and billing mode. */
export function tokenRate(api: ApiFacts, mode: TokenUsage["mode"], inputTokens: number): { rate: TokenPrice; longContext: boolean } {
  if (mode === "contributor" && api.contributor) return { rate: api.contributor, longContext: false };
  if (api.longContext && inputTokens > api.longContext.aboveInputTokens) return { rate: api.longContext, longContext: true };
  return { rate: api.standard, longContext: false };
}

/** Cost in US dollars of `requests` requests of the same shape. */
export function tokenCost(api: ApiFacts, usage: TokenUsage): CostBreakdown {
  const { rate, longContext } = tokenRate(api, usage.mode, usage.inputTokens);
  const cachedShare = Math.min(1, Math.max(0, usage.cachedShare));
  const million = 1_000_000;
  const input = usage.requests * usage.inputTokens * (1 - cachedShare) * rate.input / million;
  const cachedInput = usage.requests * usage.inputTokens * cachedShare * rate.cachedInput / million;
  const output = usage.requests * usage.outputTokens * rate.output / million;
  const search = usage.searches * WEB_SEARCH_PRICE_PER_1000 / 1000;
  return { input, cachedInput, output, search, total: input + cachedInput + output + search, rate, longContext };
}

/** Cost in US dollars of `quantity` units on one meter, spread over `requests` requests. */
export function meterCost(meter: Meter, quantity: number, requests = 0) {
  const billed = meter.minimumPerRequest ? Math.max(quantity, requests * meter.minimumPerRequest) : quantity;
  return { billed, total: billed * meter.price / meter.per };
}

export function formatUsd(value: number) {
  if (value === 0) return "$0.00";
  if (value < 0.01) return `$${value.toFixed(4)}`;
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** "$2.50 per 1,000 images" */
export function formatMeter(meter: Meter) {
  const price = `$${meter.price.toFixed(2)}`;
  return meter.per === 1 ? `${price} per ${meter.unit}` : `${price} per ${meter.per.toLocaleString("en-US")} ${meter.unit}s`;
}
