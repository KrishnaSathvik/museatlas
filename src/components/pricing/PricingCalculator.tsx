"use client";

import { useId, useState } from "react";
import type { ApiFacts, Meter } from "@/data/models";
import { formatMeter, formatUsd, meterCost, tokenCost, type TokenUsage } from "@/lib/pricing";

export type TokenModel = { slug: string; name: string; api: ApiFacts };
export type MeterModel = { slug: string; name: string; meters: Meter[] };

function NumberField({ label, value, onChange, step = 1, min = 0, max, hint }: { label: string; value: number; onChange: (value: number) => void; step?: number; min?: number; max?: number; hint?: string }) {
  const id = useId();
  return <div className="calc-field">
    <label htmlFor={id}>{label}</label>
    <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={Number.isFinite(value) ? value : 0} aria-describedby={hint ? `${id}-hint` : undefined}
      onChange={event => { const next = Number(event.target.value); onChange(Number.isFinite(next) ? Math.max(min, max === undefined ? next : Math.min(max, next)) : 0); }}/>
    {hint && <small id={`${id}-hint`}>{hint}</small>}
  </div>;
}

function TokenCalculator({ models }: { models: TokenModel[] }) {
  const [slug, setSlug] = useState(models.find(m => m.slug === "spark")?.slug ?? models[0].slug);
  const [requests, setRequests] = useState(30000);
  const [inputTokens, setInputTokens] = useState(4000);
  const [outputTokens, setOutputTokens] = useState(800);
  const [cachedPercent, setCachedPercent] = useState(0);
  const [searches, setSearches] = useState(0);
  const model = models.find(m => m.slug === slug) ?? models[0];
  const usage: TokenUsage = { requests, inputTokens, outputTokens, cachedShare: cachedPercent / 100, searches };
  const cost = tokenCost(model.api, usage);
  const modelId = useId();

  return <div className="calc-body">
    <div className="calc-inputs">
      <div className="calc-field calc-wide">
        <label htmlFor={modelId}>Model</label>
        <select id={modelId} value={slug} onChange={event => setSlug(event.target.value)}>
          {models.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
        </select>
      </div>
      <NumberField label="Requests a month" value={requests} onChange={setRequests} step={1000}/>
      <NumberField label="Web searches a month" value={searches} onChange={setSearches} step={100} hint="Leave at 0 if you don’t use web search."/>
      <NumberField label="Tokens you send each time" value={inputTokens} onChange={setInputTokens} step={500} hint="4,000 tokens is about 3,000 words."/>
      <NumberField label="Tokens you get back" value={outputTokens} onChange={setOutputTokens} step={100} hint="800 tokens is about 600 words, thinking included."/>
      <NumberField label="Repeated text (%)" value={cachedPercent} onChange={setCachedPercent} max={100} step={5} hint="How much of each request starts the same as the last one. That part costs less."/>
    </div>
    <div className="calc-result" aria-live="polite">
      <span>Cost a month</span>
      <strong>{formatUsd(cost.total)}</strong>
      <dl>
        <div><dt>What you send</dt><dd>{formatUsd(cost.input)}</dd></div>
        {cost.cachedInput > 0 && <div><dt>Repeated text</dt><dd>{formatUsd(cost.cachedInput)}</dd></div>}
        <div><dt>What you get back</dt><dd>{formatUsd(cost.output)}</dd></div>
        {cost.search > 0 && <div><dt>Web searches</dt><dd>{formatUsd(cost.search)}</dd></div>}
      </dl>
      <h3>The same use on other models</h3>
      <ul className="calc-compare">
        {models.filter(m => m.slug !== model.slug).map(m => <li key={m.slug}><span>{m.name}</span><span>{formatUsd(tokenCost(m.api, usage).total)}</span></li>)}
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
    const quantity = quantities[key] ?? meter.start;
    return { meter, key, quantity, ...meterCost(meter, quantity, meter.minimumPerRequest ? videoRequests : 0) };
  });
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  const minimum = model.meters.find(meter => meter.minimumPerRequest)?.minimumPerRequest;

  return <div className="calc-body">
    <div className="calc-inputs">
      <div className="calc-field calc-wide">
        <label htmlFor={modelId}>Model</label>
        <select id={modelId} value={slug} onChange={event => setSlug(event.target.value)}>
          {models.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
        </select>
      </div>
      {rows.map(row => <NumberField key={row.key} label={["Images", "Video frames"].includes(row.meter.label) ? `${row.meter.label} a month` : `${row.meter.label}: ${row.meter.unit}s a month`} value={row.quantity} step={row.meter.unit === "hour" ? 10 : row.meter.unit === "second" ? 10 : 100}
        onChange={value => setQuantities(current => ({ ...current, [row.key]: value }))} hint={formatMeter(row.meter)}/>)}
      {minimum && <NumberField label="Videos sent a month" value={videoRequests} onChange={setVideoRequests} step={10} hint={`Each video counts as at least ${minimum} frames.`}/>}
    </div>
    <div className="calc-result" aria-live="polite">
      <span>Cost a month</span>
      <strong>{formatUsd(total)}</strong>
      <dl>{rows.map(row => <div key={row.key}><dt>{row.meter.label}{row.billed !== row.quantity ? ` (counted as ${row.billed.toLocaleString("en-US")})` : ""}</dt><dd>{formatUsd(row.total)}</dd></div>)}</dl>
    </div>
  </div>;
}

export function PricingCalculator({ tokenModels, meterModels }: { tokenModels: TokenModel[]; meterModels: MeterModel[] }) {
  const [tab, setTab] = useState<"tokens" | "media">("tokens");
  return <div className="calculator">
    <div className="demo-toolbar" role="group" aria-label="What do you want to price?">
      <button type="button" aria-pressed={tab === "tokens"} onClick={() => setTab("tokens")}>Text and code</button>
      <button type="button" aria-pressed={tab === "media"} onClick={() => setTab("media")}>Images, video and voice</button>
    </div>
    {tab === "tokens" ? <TokenCalculator models={tokenModels}/> : <MeterCalculator models={meterModels}/>}
  </div>;
}
