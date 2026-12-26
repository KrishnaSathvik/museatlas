import { productAvailability } from "@/data/availability";
import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import { Illustration } from "@/components/guide/Illustration";
import { catalogGroups, entriesInGroup } from "@/data/catalog";
import { priceSummary } from "@/data/comparison";
import { PageIntro } from "@/components/guide/Visuals";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("/explore");
export default function ExplorePage() {
  return <main id="main" className="guide container-wide"><PageSchema path="/explore"/>
    <PageIntro title="Everything called Muse">Muse is an app, a coding tool, a pocket device and a family of AI models. Here is what each one is for.</PageIntro>
    {catalogGroups.map(group => <section className="guide-section" key={group.id} id={group.id}><h2>{group.title}</h2><p className="section-lede">{group.description}</p><div className="media-grid">{entriesInGroup(group.id).map(m =>
      <Link className="media-tile" href={`/explore/${m.slug}`} key={m.slug}><Illustration id={m.illustration ?? `product-${m.slug}`} alt=""/><h3>{m.name}</h3>{productAvailability[m.slug] && <span className="availability-label">{productAvailability[m.slug]}</span>}<p>{m.purpose}</p>{priceSummary(m) !== productAvailability[m.slug] && <p className="tile-price">{priceSummary(m)}</p>}</Link>
    )}</div></section>)}
    <nav className="reading-next" aria-label="Continue"><Link href="/comparison">Compare them in one table <ArrowIcon/></Link><Link href="/pricing">Work out your costs <ArrowIcon/></Link></nav>
  </main>;
}
