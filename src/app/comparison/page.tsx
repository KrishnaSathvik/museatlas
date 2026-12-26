import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { OpenWeightComparison, ReasoningComparison } from "@/components/models/Comparisons";
import { catalogGroups, formatVerified, oldestVerified } from "@/data/catalog";
import { comparisonRows } from "@/data/comparison";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/comparison");

export default function ComparisonPage() {
  return <main id="main" className="guide container-wide"><PageSchema path="/comparison"/>
    <PageIntro title="Compare everything in Muse">What each app, device and model is for, where you can use it and what it costs.</PageIntro>
    <p className="verified-note">Checked on {formatVerified(oldestVerified())}</p>

    <section className="guide-section" id="all">
      <h2>All of Muse</h2>
      <div className="comparison-table"><table>
        <thead><tr><th scope="col">Name</th><th scope="col">What it is for</th><th scope="col">Where you can use it</th><th scope="col">Price</th></tr></thead>
        {catalogGroups.map(group => <tbody key={group.id}>
          <tr className="group-row"><th scope="colgroup" colSpan={4}>{group.title}</th></tr>
          {comparisonRows.filter(row => row.entry.group === group.id).map(({ entry, access, price }) => <tr key={entry.slug}>
            <th scope="row"><Link href={`/explore/${entry.slug}`}>{entry.name}</Link></th>
            <td data-label="For">{entry.purpose}</td><td data-label="Where">{access}</td><td data-label="Price">{price}</td>
          </tr>)}
        </tbody>)}
      </table></div>
    </section>

    <section className="guide-section" id="reasoning">
      <h2>Wonder, Spark or Ember?</h2>
      <p className="section-lede">Start with Spark. Move up to Wonder if the results aren’t good enough, or down to Ember if the job is simple and you do it a lot.</p>
      <ReasoningComparison current=""/>
    </section>

    <section className="guide-section" id="open-weights">
      <h2>Glimmer or Spark Open?</h2>
      <p className="section-lede">Both are free to download. Glimmer is for your own computer. Spark Open needs a server.</p>
      <OpenWeightComparison current=""/>
    </section>

    <nav className="reading-next" aria-label="Continue">
      <Link href="/pricing">Work out your costs <ArrowIcon/></Link>
      <Link href="/guides/choose-a-model">Which model should I use? <ArrowIcon/></Link>
    </nav>
  </main>;
}
