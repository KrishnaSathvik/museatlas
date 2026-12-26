import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import { Symbol } from "@/components/guide/Visuals";
import { QuickFacts } from "@/components/guide/Facts";
import { Illustration } from "@/components/guide/Illustration";
import { Choices } from "@/components/guide/Choices";
import { getEntry } from "@/data/catalog";
import { pageMetadata } from "@/lib/site";
import { updates } from "@/data/security-updates";
export const metadata = pageMetadata("/");

const models = ["code", "spark", "wonder", "ember", "glimmer", "image", "video", "voice"];

export default function HomePage() {
  const muse = getEntry("muse")!;
  const facts = muse.facts.map(fact => ({ ...fact, href: fact.href && `/explore/muse${fact.href}` }));
  return <main id="main" className="guide overview-compact container-wide"><PageSchema path="/"/>
    <section className="hero-editorial"><div><p className="intro-label">An independent guide, not made by Meta</p><h1>Meta’s Muse, explained simply.</h1><p className="hero-description">What it is, where you can get it, what it costs and what’s new.</p><div className="actions"><Link className="primary-link" href="/explore/muse">What is Muse? <ArrowIcon/></Link><Link className="text-link" href="/updates">See what’s new <ArrowIcon/></Link></div></div><Illustration id="product-muse" alt="Drawing of a person at a desk while an assistant sorts their messages, web pages and to-do list" priority/></section>

    <section id="what-is-muse" className="guide-section"><h2>An assistant that does the work</h2><p className="section-lede">Muse is Meta’s personal AI assistant. Tell it to plan a trip, watch a price or fill in a form, and it opens the websites and does it. It asks before it sends or buys anything.</p><QuickFacts facts={facts}/></section>

    <section className="guide-section"><h2>Ways to use it</h2><div className="feature-grid">
      <Link className="media-tile" href="/explore/muse"><Illustration id="use-personal-productivity" alt=""/><h3>The Muse app</h3><p>On your phone, computer or WhatsApp. Free to start.</p></Link>
      <Link className="media-tile" href="/explore/charm"><Illustration id="product-charm" alt=""/><h3>Muse Charm</h3><p>A $299 pocket device for talking to Muse. US only.</p></Link>
      <Link className="media-tile" href="/use-cases/smart-devices"><Illustration id="use-voice" alt=""/><h3>Glasses, watch and car</h3><p>Where Muse works away from your phone.</p></Link>
    </div></section>

    <section className="guide-section" aria-labelledby="latest"><div className="section-heading"><h2 id="latest">What’s new</h2><Link href="/updates" className="text-link">All news <ArrowIcon/></Link></div><div className="news-list">{updates.slice(0, 6).map(u => <Link href={`/updates#${u.id}`} key={u.id}><span>{u.date}</span><h3>{u.title}</h3><ArrowIcon/></Link>)}</div></section>

    <section className="guide-section"><div className="section-heading"><h2>What do you want to do?</h2><Link href="/use-cases" className="text-link">All ideas <ArrowIcon/></Link></div><Choices limit={6} compact/></section>

    <section className="guide-section"><div className="section-heading"><h2>For developers</h2><Link href="/explore" className="text-link">All models <ArrowIcon/></Link></div><p className="section-lede">Muse is also a family of AI models you can build with or download.</p><div className="product-highlights">{models.map(slug => getEntry(slug)!).map(p => <Link href={`/explore/${p.slug}`} key={p.slug}><Symbol kind={p.slug}/><h3>{p.shortName}</h3><p>{p.purpose}</p></Link>)}</div>
      <div className="related-links"><Link href="/guides/choose-a-model"><h3>Which model should I use? <ArrowIcon/></h3><p>A quick answer for each kind of job.</p></Link><Link href="/pricing"><h3>Prices and calculator <ArrowIcon/></h3><p>Work out what your app would cost each month.</p></Link><Link href="/guides/quickstart"><h3>Make your first request <ArrowIcon/></h3><p>Copy a working example and run it.</p></Link></div></section>

    <section className="safety-statement"><div><h2>Is it safe?</h2><p>Muse can use your accounts, so it helps to know what it can see and how to limit it.</p></div><Link className="text-link" href="/safety">Safety and privacy <ArrowIcon/></Link></section>
  </main>;
}
