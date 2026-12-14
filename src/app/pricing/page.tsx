import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { PricingCalculator, type MeterModel, type TokenModel } from "@/components/pricing/PricingCalculator";
import { catalog, formatRate as usd, formatVerified, getEntry, oldestVerified } from "@/data/catalog";
import { WEB_SEARCH_PRICE_PER_1000 } from "@/data/models";
import { formatMeter } from "@/lib/pricing";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/pricing");


export default function PricingPage() {
  const tokenModels: TokenModel[] = catalog.flatMap(entry => entry.api ? [{ slug: entry.slug, name: entry.name, api: entry.api }] : []);
  const meterModels: MeterModel[] = catalog.flatMap(entry => entry.meters ? [{ slug: entry.slug, name: entry.name, meters: entry.meters }] : []);
  const code = getEntry("code");
  const muse = getEntry("muse");
  const charm = getEntry("charm");
  const sources = Array.from(new Map(catalog.flatMap(entry => entry.sources).filter(source => /pric|subscri|plan|billing/i.test(source.label)).map(source => [source.href, source])).values());

  return <main id="main" className="guide container-wide"><PageSchema path="/pricing"/>
    <PageIntro title="Muse pricing and cost calculator">Estimate what a workload costs on Meta Model API, and compare API prices, Muse Code subscriptions and consumer pricing in one place.</PageIntro>
    <p className="verified-note">Prices are list prices in US dollars, before tax, checked on {formatVerified(oldestVerified())} or later. Estimates are a guide, not a quote.</p>

    <section className="guide-section" id="calculator">
      <h2>Estimate a monthly bill</h2>
      <p className="section-lede">Describe a typical request and how many you send. The calculator applies each model’s published rates, including cached input, Spark’s Contributor-mode rate and separately billed web search.</p>
      <PricingCalculator tokenModels={tokenModels} meterModels={meterModels}/>
    </section>

    <section className="guide-section" id="api">
      <h2>Meta Model API prices</h2>
      <div className="comparison-table wide-table"><table>
        <caption>Reasoning models, per million tokens</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Model ID</th><th scope="col">Input</th><th scope="col">Cached input</th><th scope="col">Output</th><th scope="col">Contributor mode</th></tr></thead>
        <tbody>{tokenModels.map(({ slug, name, api }) => <tr key={slug}>
          <th scope="row"><Link href={`/explore/${slug}`}>{name}</Link></th>
          <td><code>{api.modelIds[0]}</code></td>
          <td>{usd(api.standard.input)}{api.longContext && <><br/><small>{usd(api.longContext.input)} above {api.longContext.aboveInputTokens / 1000}K input</small></>}</td>
          <td>{usd(api.standard.cachedInput)}{api.longContext && <><br/><small>{usd(api.longContext.cachedInput)} above {api.longContext.aboveInputTokens / 1000}K input</small></>}</td>
          <td>{usd(api.standard.output)}{api.longContext && <><br/><small>{usd(api.longContext.output)} above {api.longContext.aboveInputTokens / 1000}K input</small></>}</td>
          <td>{api.contributor ? `${usd(api.contributor.input)} / ${usd(api.contributor.cachedInput)} / ${usd(api.contributor.output)}` : "Not available"}</td>
        </tr>).flatMap((row, index) => {
          const older = tokenModels[index].api.olderVersion;
          if (!older) return [row];
          const tier = (price: number) => older.longContext && <><br/><small>{usd(price)} above {older.longContext.aboveInputTokens / 1000}K input</small></>;
          return [row, <tr key={older.modelId}>
            <th scope="row"><Link href={`/explore/${tokenModels[index].slug}`}>{tokenModels[index].name}</Link> <small>(older version)</small></th>
            <td><code>{older.modelId}</code></td>
            <td>{usd(older.standard.input)}{tier(older.longContext?.input ?? 0)}</td>
            <td>{usd(older.standard.cachedInput)}{tier(older.longContext?.cachedInput ?? 0)}</td>
            <td>{usd(older.standard.output)}{tier(older.longContext?.output ?? 0)}</td>
            <td>Not available</td>
          </tr>];
        })}</tbody>
      </table></div>
      <div className="comparison-table"><table>
        <caption>Image, speech and vision models</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Price</th></tr></thead>
        <tbody>{meterModels.map(({ slug, name, meters }) => <tr key={slug}>
          <th scope="row"><Link href={`/explore/${slug}`}>{name}</Link></th>
          <td>{meters.map(meter => `${formatMeter(meter)}${meter.minimumPerRequest ? ` (at least ${meter.minimumPerRequest} per request)` : ""}`).join("; ")}</td>
        </tr>)}</tbody>
      </table></div>
      <ul className="plain-list">
        <li><strong>Contributor mode</strong> is a discounted rate for Spark in exchange for letting Meta train on your requests. Use the <code>-contributor</code> model IDs to opt in.</li>
        <li><strong>Web search grounding</strong> costs ${WEB_SEARCH_PRICE_PER_1000.toFixed(2)} per 1,000 queries on top of token charges.</li>
        <li><strong>Muse Video</strong> has no public API or price yet.</li>
        <li><strong>Open-weight models</strong> — Glimmer and Spark Open — are free to download; you pay for your own hardware or a hosting provider.</li>
      </ul>
    </section>

    {code?.plans && <section className="guide-section" id="muse-code">
      <h2>Muse Code subscriptions</h2>
      <p className="section-lede">An alternative to paying per token in Muse Code. Each plan has a five-hour and a weekly allowance, and subscriptions default to Contributor mode, which you can turn off.</p>
      <div className="comparison-table"><table>
        <caption>Monthly plans</caption>
        <thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">Usage</th><th scope="col">Adds</th></tr></thead>
        <tbody>{code.plans.map(plan => <tr key={plan.name}><th scope="row">{plan.name}</th><td>${plan.monthly}/month</td><td>{plan.usage}</td><td>{plan.adds ?? "—"}</td></tr>)}</tbody>
      </table></div>
      <p className="table-note">Regional exceptions apply: Wonder and Wonder Full are not available in South Korea, and Muse Image is not available in India. <Link className="text-link" href="/explore/code#specifications">Muse Code details <ArrowIcon/></Link></p>
    </section>}

    <section className="guide-section" id="consumer">
      <h2>The Muse app and Muse Charm</h2>
      <div className="related-links">
        {muse && <Link href="/explore/muse"><h3>Muse app <ArrowIcon/></h3><p>{muse.specs.find(row => row.label === "Consumer pricing")?.value}</p></Link>}
        {charm && <Link href="/explore/charm"><h3>Muse Charm <ArrowIcon/></h3><p>{charm.specs.find(row => row.label === "Price")?.value}. {charm.specs.find(row => row.label === "Connectivity")?.value}. US only.</p></Link>}
      </div>
    </section>

    <section className="visible-specs">
      <div className="spec-sources"><h3>Sources</h3><p>Prices change. Confirm with Meta before you budget around them.</p><ul>{sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></div>
    </section>

    <nav className="reading-next" aria-label="Continue">
      <Link href="/guides/control-costs">How to control costs <ArrowIcon/></Link>
      <Link href="/comparison">Compare every model <ArrowIcon/></Link>
    </nav>
  </main>;
}
