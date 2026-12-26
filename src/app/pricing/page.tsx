import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FactTable } from "@/components/guide/Facts";
import { Sources } from "@/components/guide/Sources";
import { PricingCalculator, type MeterModel, type TokenModel } from "@/components/pricing/PricingCalculator";
import { catalog, formatRate as usd, formatVerified, getEntry, oldestVerified } from "@/data/catalog";
import { WEB_SEARCH_PRICE_PER_1000 } from "@/data/models";
import { formatMeter } from "@/lib/pricing";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/pricing");

export default function PricingPage() {
  const tokenModels: TokenModel[] = catalog.flatMap(entry => entry.api ? [{ slug: entry.slug, name: entry.name, api: entry.api }] : []);
  const meterModels: MeterModel[] = catalog.flatMap(entry => entry.meters ? [{ slug: entry.slug, name: entry.name, meters: entry.meters }] : []);
  const code = getEntry("code")!, muse = getEntry("muse")!, charm = getEntry("charm")!;
  const cost = muse.sections!.find(section => section.id === "cost")!;
  const sources = Array.from(new Map([muse, code, charm, ...catalog].flatMap(entry => entry.sources).filter(source => /price|plans|Charm/i.test(source.label)).map(source => [source.href, source])).values());

  return <main id="main" className="guide container-wide"><PageSchema path="/pricing"/>
    <PageIntro title="What Muse costs">Prices for the Muse app, Muse Charm, Muse Code and Meta’s API, with a calculator for developers.</PageIntro>
    <p className="verified-note">US dollars, before tax. Checked on {formatVerified(oldestVerified())}</p>

    <section className="guide-section" id="consumer">
      <h2>The Muse app</h2>
      <FactTable rows={cost.rows!}/>
      <p className="table-note">{cost.note} <Link className="text-link" href="/explore/muse">More about Muse <ArrowIcon/></Link></p>
    </section>

    <section className="guide-section" id="charm">
      <h2>Muse Charm</h2>
      <p className="section-lede">$299 once, with 12 months of Verizon 5G included. After that, 5G needs a paid plan. US only. <Link className="text-link" href="/explore/charm">More about Charm <ArrowIcon/></Link></p>
    </section>

    <section className="guide-section" id="muse-code">
      <h2>Muse Code</h2>
      <div className="comparison-table"><table>
        <thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">How much you can use</th><th scope="col">Extra</th></tr></thead>
        <tbody>{code.plans!.map(plan => <tr key={plan.name}><th scope="row">{plan.name}</th><td data-label="Price">${plan.monthly} a month</td><td data-label="Use">{plan.usage}</td><td data-label="Extra">{plan.adds ?? "None"}</td></tr>)}</tbody>
      </table></div>
      <p className="table-note">Each plan has a five-hour limit and a weekly limit. You can also pay per use at the API prices below. <Link className="text-link" href="/explore/code">More about Muse Code <ArrowIcon/></Link></p>
    </section>

    <section className="guide-section" id="api">
      <h2>Meta’s API, for developers</h2>
      <p className="section-lede">You pay for what you send and what you get back, counted in tokens. A million tokens is roughly 750,000 words.</p>
      <div className="comparison-table"><table>
        <caption>Price per million tokens</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">You send</th><th scope="col">Repeated text</th><th scope="col">You get back</th></tr></thead>
        <tbody>{tokenModels.flatMap(({ slug, name, api }) => {
          const rows = [{ key: api.modelIds[0], title: name, rate: api.standard, long: api.longContext }];
          if (api.olderVersion) rows.push({ key: api.olderVersion.modelId, title: `${name} 1.0 (older)`, rate: api.olderVersion.standard, long: api.olderVersion.longContext });
          return rows.map(row => {
            const cell = (key: "input" | "cachedInput" | "output") => <>{usd(row.rate[key])}{row.long && <small>{usd(row.long[key])} over {row.long.aboveInputTokens / 1000}K tokens</small>}</>;
            return <tr key={row.key}><th scope="row"><Link href={`/explore/${slug}`}>{row.title}</Link></th><td data-label="You send">{cell("input")}</td><td data-label="Repeated text">{cell("cachedInput")}</td><td data-label="You get back">{cell("output")}</td></tr>;
          });
        })}</tbody>
      </table></div>
      <div className="comparison-table"><table>
        <caption>Images, video, voice and object finding</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Price</th></tr></thead>
        <tbody>{meterModels.map(({ slug, name, meters }) => <tr key={slug}>
          <th scope="row"><Link href={`/explore/${slug}`}>{name}</Link></th>
          <td data-label="Price"><ul className="price-list">{meters.map(meter => <li key={meter.label}>{meters.length > 1 ? `${meter.label}: ` : ""}{formatMeter(meter)}</li>)}</ul></td>
        </tr>)}</tbody>
      </table></div>
      <ul className="plain-list">
        <li>Web searches the model runs cost ${WEB_SEARCH_PRICE_PER_1000.toFixed(2)} per 1,000 on top.</li>
        <li>Running code through the API is free until January 15, 2027.</li>
        <li>Glimmer and Spark Open are free to download. You pay only for your own computer or server.</li>
        <li>The cheaper “contributor” versions of Spark left the API on December 16, 2026.</li>
      </ul>
    </section>

    <section className="guide-section" id="calculator">
      <h2>Work out your API bill</h2>
      <p className="section-lede">Change the numbers to match your app.</p>
      <PricingCalculator tokenModels={tokenModels} meterModels={meterModels}/>
    </section>

    <nav className="reading-next" aria-label="Continue">
      <Link href="/guides/control-costs">Five ways to spend less <ArrowIcon/></Link>
      <Link href="/comparison">Compare everything in Muse <ArrowIcon/></Link>
    </nav>
    <Sources sources={sources}/>
  </main>;
}
