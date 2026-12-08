"use client";

import { useId, useState } from "react";
import type { ApiFacts, Meter } from "@/data/models";
import { formatMeter, formatUsd, meterCost, tokenCost, type TokenUsage } from "@/lib/pricing";
import { formatRate as rate } from "@/data/catalog";

export type TokenModel = { slug: string; name: string; api: ApiFacts };
export type MeterModel = { slug: string; name: string; meters: Meter[] };

function NumberField({ label, value, onChange, step = 1, min = 0, max, hint }: { label: string; value: number; onChange: (value: number) => void; step?: number; min?: number; max?: number; hint?: string }) {
  const id = useId();
  return <div className="calc-field">
    <label htmlFor={id}>{label}</label>
    <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={Number.isFinite(value) ? value : 0}
      onChange={event => { const next = Number(event.target.value); onChange(Number.isFinite(next) ? Math.max(min, max === undefined ? next : Math.min(max, next)) : 0); }}/>
    {hint && <small>{hint}</small>}
  </div>;
}


function TokenCalculator({ models }: { models: TokenModel[] }) {
  const [slug, setSlug] = useState(models.find(m => m.slug === "spark")?.slug ?? models[0].slug);
  const [requests, setRequests] = useState(30000);
  const [inputTokens, setInputTokens] = useState(4000);
  const [outputTokens, setOutputTokens] = useState(800);
  const [cachedPercent, setCachedPercent] = useState(0);
  const [searches, setSearches] = useState(0);
  const [mode, setMode] = useState<TokenUsage["mode"]>("standard");
  const model = models.find(m => m.slug === slug) ?? models[0];
  const effectiveMode: TokenUsage["mode"] = model.api.contributor ? mode : "standard";
  const usage: TokenUsage = { requests, inputTokens, outputTokens, cachedShare: cachedPercent / 100, searches, mode: effectiveMode };
  const cost = tokenCost(model.api, usage);
  const modelId = useId();

  return <div className="calc-body">
    <div className="calc-inputs">
      <div className="calc-field">
        <label htmlFor={modelId}>Model</label>
        <select id={modelId} value={slug} onChange={event => setSlug(event.target.value)}>
          {models.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
        </select>
      </div>
      <fieldset className="calc-field">
        <legend>Billing mode</legend>
        <div className="calc-toggle">
          <button type="button" aria-pressed={effectiveMode === "standard"} onClick={() => setMode("standard")}>Standard</button>
          <button type="button" aria-pressed={effectiveMode === "contributor"} onClick={() => setMode("contributor")} disabled={!model.api.contributor}>Contributor</button>
        </div>
        {!model.api.contributor && <small>{model.name} has no Contributor-mode option on Model API.</small>}
      </fieldset>
      <NumberField label="Requests per month" value={requests} onChange={setRequests} step={1000}/>
      <NumberField label="Input tokens per request" value={inputTokens} onChange={setInputTokens} step={500} hint="Prompt, files, images and conversation history."/>
      <NumberField label="Output tokens per request" value={outputTokens} onChange={setOutputTokens} step={100} hint="Average tokens the model generates per response."/>
      <NumberField label="Share of input served from cache (%)" value={cachedPercent} onChange={setCachedPercent} max={100} step={5} hint="Tokens matching a cached prompt prefix bill at the cached-input rate."/>
      <NumberField label="Web searches per month" value={searches} onChange={setSearches} step={100} hint="Only if you enable web search grounding."/>
    </div>
    <div className="calc-result" aria-live="polite">
      <span>Estimated monthly cost</span>
      <strong>{formatUsd(cost.total)}</strong>
      <dl>
        <div><dt>Input</dt><dd>{formatUsd(cost.input)}</dd></div>
        <div><dt>Cached input</dt><dd>{formatUsd(cost.cachedInput)}</dd></div>
        <div><dt>Output</dt><dd>{formatUsd(cost.output)}</dd></div>
        <div><dt>Web search</dt><dd>{formatUsd(cost.search)}</dd></div>
      </dl>
      <p className="calc-rate">Rates used: {rate(cost.rate.input)} input, {rate(cost.rate.cachedInput)} cached input and {rate(cost.rate.output)} output per million tokens{cost.longContext ? ", the long-context rate for requests above " + (model.api.longContext!.aboveInputTokens / 1000) + "K input tokens" : ""}.</p>
      <h3>Same workload on other models</h3>
      <ul className="calc-compare">
        {models.filter(m => m.slug !== model.slug).map(m => {
          const other = tokenCost(m.api, { ...usage, mode: effectiveMode === "contributor" && m.api.contributor ? "contributor" : "standard" });
          return <li key={m.slug}><span>{m.name}</span><span>{formatUsd(other.total)}</span></li>;
        })}
      </ul>
    </div>
  </div>;
}

function MeterCalculator({ models }: { models: MeterModel[] }) {
  const [slug, setSlug] = useState(models[0].slug);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [videoRequests, setVideoRequests] = useState(0);
  const model = models.find(m => m.slug === slug) ?? models[0];
  const modelId = useId();
  const rows = model.meters.map(meter => {
    const key = `${model.slug}:${meter.label}`;
    const quantity = quantities[key] ?? (meter.unit === "hour" ? 100 : 1000);
    return { meter, key, quantity, ...meterCost(meter, quantity, meter.minimumPerRequest ? videoRequests : 0) };
  });
  const total = rows.reduce((sum, row) => sum + row.total, 0);

  return <div className="calc-body">
    <div className="calc-inputs">
      <div className="calc-field">
        <label htmlFor={modelId}>Model</label>
        <select id={modelId} value={slug} onChange={event => setSlug(event.target.value)}>
          {models.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
        </select>
      </div>
      {rows.map(row => <NumberField key={row.key} label={`${row.meter.label} per month (${row.meter.unit}s)`} value={row.quantity} step={row.meter.unit === "hour" ? 10 : 100}
        onChange={value => setQuantities(current => ({ ...current, [row.key]: value }))} hint={formatMeter(row.meter)}/>)}
      {rows.some(row => row.meter.minimumPerRequest) && <NumberField label="Video requests per month" value={videoRequests} onChange={setVideoRequests} step={10} hint={`Each video request is billed for at least ${rows.find(row => row.meter.minimumPerRequest)!.meter.minimumPerRequest} frames.`}/>}
    </div>
    <div className="calc-result" aria-live="polite">
      <span>Estimated monthly cost</span>
      <strong>{formatUsd(total)}</strong>
      <dl>{rows.map(row => <div key={row.key}><dt>{row.meter.label}{row.billed !== row.quantity ? ` (billed as ${row.billed.toLocaleString("en-US")})` : ""}</dt><dd>{formatUsd(row.total)}</dd></div>)}</dl>
    </div>
  </div>;
}

export function PricingCalculator({ tokenModels, meterModels }: { tokenModels: TokenModel[]; meterModels: MeterModel[] }) {
  const [tab, setTab] = useState<"tokens" | "media">("tokens");
  return <div className="calculator">
    <div className="demo-toolbar" role="group" aria-label="Calculator type">
      <button type="button" aria-pressed={tab === "tokens"} onClick={() => setTab("tokens")}>Reasoning models</button>
      <button type="button" aria-pressed={tab === "media"} onClick={() => setTab("media")}>Image, speech and vision</button>
    </div>
    {tab === "tokens" ? <TokenCalculator models={tokenModels}/> : <MeterCalculator models={meterModels}/>}
  </div>;
}
