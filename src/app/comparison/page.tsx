import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { OpenWeightComparison, ReasoningComparison } from "@/components/models/Comparisons";
import { catalogGroups, formatVerified, oldestVerified } from "@/data/catalog";
import { comparisonRows } from "@/data/comparison";
import { productAvailability } from "@/data/availability";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/comparison");

export default function ComparisonPage() {
  return <main id="main" className="guide container-wide"><PageSchema path="/comparison"/>
    <PageIntro title="Compare Muse models and products">Every Muse model, product and device in one table: what each is for, where you can use it, what it costs and the terms it comes with.</PageIntro>
    <p className="verified-note">Built from the same records as each product page. Facts checked against Meta sources on {formatVerified(oldestVerified())} or later.</p>

    <section className="guide-section" id="all">
      <h2>Everything at a glance</h2>
      <div className="comparison-table wide-table"><table>
        <caption>Muse models, products and devices. Scroll sideways on small screens.</caption>
        <thead><tr><th scope="col">Product</th><th scope="col">Built for</th><th scope="col">Where to use it</th><th scope="col">Price</th><th scope="col">Context window</th><th scope="col">Terms</th></tr></thead>
        {catalogGroups.map(group => {
          const rows = comparisonRows.filter(row => row.entry.group === group.id);
          return <tbody key={group.id}>
            <tr className="group-row"><th scope="colgroup" colSpan={6}>{group.title}</th></tr>
            {rows.map(({ entry, access, price, context, terms }) => <tr key={entry.slug}>
              <th scope="row"><Link href={`/explore/${entry.slug}`}>{entry.name}</Link>{productAvailability[entry.slug] && <span className="availability-label">{productAvailability[entry.slug]}</span>}</th>
              <td>{entry.purpose}</td><td>{access}</td><td>{price}</td><td>{context}</td><td>{terms}</td>
            </tr>)}
          </tbody>;
        })}
      </table></div>
    </section>

    <section className="guide-section" id="reasoning">
      <h2>Wonder, Spark or Ember?</h2>
      <p className="section-lede">The three reasoning models share endpoints and request formats, so you can move work between them by changing the model ID. They differ in capability and price.</p>
      <ReasoningComparison current=""/>
    </section>

    <section className="guide-section" id="open-weights">
      <h2>Glimmer or Spark Open?</h2>
      <p className="section-lede">Both are downloads you run yourself, but they are built for very different hardware and come under different licenses.</p>
      <OpenWeightComparison current=""/>
    </section>

    <nav className="reading-next" aria-label="Continue">
      <Link href="/pricing">Estimate your costs <ArrowIcon/></Link>
      <Link href="/guides/choose-a-model">How to choose a model <ArrowIcon/></Link>
      <Link href="/explore">Explore every product <ArrowIcon/></Link>
    </nav>
  </main>;
}
