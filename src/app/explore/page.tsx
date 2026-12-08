import { productAvailability } from "@/data/availability";
import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import { Illustration } from "@/components/guide/Illustration";
import { FactPanel } from "@/components/models/FactPanel";
import { catalogGroups, entriesInGroup } from "@/data/catalog";
import { PageIntro, SystemMap } from "@/components/guide/Visuals";
import { pageMetadata } from "@/lib/site";
export const metadata=pageMetadata("/explore");
export default function ExplorePage(){
  return <main id="main" className="guide container-wide"><PageSchema path="/explore"/>
    <PageIntro title="Explore Muse">One family. Different ways to think, create and get things done.</PageIntro>
    <section className="platform-overview"><div><h2>The whole picture.</h2><p>Muse brings models, software and tools together in one experience. Start with the platform, or explore a part of it below.</p><Link className="text-link" href="/explore/muse">What is Muse? <ArrowIcon/></Link><br/><Link className="text-link" href="/comparison">Compare every model <ArrowIcon/></Link></div><SystemMap/></section>
    {catalogGroups.map(group=><section className="guide-section" key={group.id} id={group.id}><h2>{group.title}</h2><p className="section-lede">{group.description}</p><div className="media-grid">{entriesInGroup(group.id).map(m=>{
      const art = m.illustration === null ? null : m.illustration ?? `product-${m.slug}`;
      return <Link className="media-tile" href={`/explore/${m.slug}`} key={m.slug}>{art ? <Illustration id={art} alt={`Concept: ${m.name}`}/> : <FactPanel model={m} compact/>}<h3>{m.shortName}</h3>{productAvailability[m.slug] && <span className="availability-label">{productAvailability[m.slug]}</span>}<p>{m.purpose}</p><span className="text-link">Explore {m.shortName} <ArrowIcon/></span></Link>;
    })}</div></section>)}
  </main>;
}
