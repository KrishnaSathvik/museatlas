import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import type { MuseModel } from "@/data/models";
import { productGuide } from "@/data/product-guide";
import { productAvailability } from "@/data/availability";
import { projects } from "@/data/projects";
import { productStories } from "@/data/product-stories";
import { formatVerified, specRows } from "@/data/catalog";
import { PageIntro, ExampleCard, FactRow, Process } from "@/components/guide/Visuals";
import { Illustration } from "@/components/guide/Illustration";
import { ProductDemo } from "@/components/guide/ProductDemo";
import { Architecture } from "@/components/guide/Architecture";
import { FactPanel } from "./FactPanel";
import { OpenWeightComparison, ReasoningComparison } from "./Comparisons";

/** Entries whose hosted or local flow matches the existing architecture diagrams. */
const DIAGRAM: Record<string, "main" | "local"> = { spark: "main", muse: "main", code: "main", glimmer: "local" };

export function ModelDetail({ model }: { model: MuseModel }) {
  const story = productStories[model.slug];
  const guide = productGuide[model.slug];
  const related = guide.examples.flatMap(slug => {
    const example = projects.find(project => project.slug === slug);
    return example ? [example] : [];
  });
  const art = model.illustration === null ? null : model.illustration ?? `product-${model.slug}`;
  const comparison = ["spark", "wonder", "ember"].includes(model.slug) ? <ReasoningComparison current={model.slug}/>
    : ["glimmer", "spark-open"].includes(model.slug) ? <OpenWeightComparison current={model.slug}/> : null;
  return <main id="main" className={`guide product-experience product-${model.slug} container-wide`}><PageSchema path={`/explore/${model.slug}`} name={model.name}/>
    <Link className="back-link" href="/explore"><ArrowIcon direction="left"/> Explore Muse</Link>
    <div className="product-hero"><div>{productAvailability[model.slug] && <span className="availability-label">{productAvailability[model.slug]}</span>}<PageIntro title={model.name}>{story.headline}</PageIntro>{model.slug==="video"&&<p className="availability-note">Preview / roadmap in the source material. This is not a live video-generation tool.</p>}<p className="verified-note">{model.released ? `Released ${model.released}. ` : ""}Facts checked against Meta sources on {formatVerified(model.verifiedAt)}.</p></div>{art ? <Illustration id={art} alt={`Concept illustration of ${model.name}`} priority/> : <FactPanel model={model}/>}</div>
    <section className="product-definition"><h2>{story.definition ?? `Meet ${model.shortName}.`}</h2><p>{model.summary}</p></section>
    <section className="guide-section"><h2>What {model.shortName} is good at</h2><div className={`ability-grid abilities-${model.slug}`}>{story.abilities.map((a,i)=><article key={a.title}><div className={`ability-glyph glyph-${i}`} aria-hidden="true"><i/><i/><i/></div><h3>{a.title}</h3><p>{a.detail}</p></article>)}</div></section>
    {story.scenario && <section className="guide-section"><div className="section-heading"><div><h2>{story.scenario}</h2><p className="section-lede">{story.task}</p></div><span className="concept-label">Illustrative scenario</span></div><ProductDemo kind={model.slug}/></section>}
    {model.slug==="glimmer"&&<section className="guide-section"><h2>What hardware do you need?</h2><p className="section-lede">Start with the model variant and runtime. Memory must hold the model weights and working context; longer inputs and concurrent tasks need more headroom. Quantization stores model values at lower precision to use less memory, with tradeoffs in quality and speed.</p><div className="related-links"><div><h3>Memory</h3><p>Check the runtime’s requirements for your chosen model and context length before downloading.</p></div><div><h3>Compute</h3><p>Supported acceleration and available memory affect how quickly the model responds.</p></div><div><h3>Offline readiness</h3><p>Download the model and dependencies first. Check whether any configured tools still need the network.</p></div></div></section>}
    <section className="guide-section product-fit"><h2>Where it fits in Muse</h2>{comparison ?? <div className="fit-explanation"><p>{guide.fit}</p></div>}{guide.related.length > 0 && <div className="related-links">{guide.related.map(link => <Link key={link.href} href={link.href}><h3>{link.title} <ArrowIcon/></h3><p>{link.description}</p></Link>)}</div>}</section>
    <section className="guide-section"><h2>{related.length?(model.slug === "code" ? "Muse Code examples" : "Real examples"):"Explore further"}</h2>{related.length?<div className={`example-grid ${related.length<3?"two":""}`}>{related.map(p=><ExampleCard key={p.slug} project={p}/>)}</div>:<div className="example-context"><p>{model.slug==="video"?"Video is presented as a preview in this guide. Check the announcement and availability limits before planning around it.":"This guide does not yet include a dedicated example for this product. Start with a task to see how the workflow could fit your needs."}</p><Link className="text-link" href={guide.task.href}>{guide.task.label} <ArrowIcon/></Link></div>}</section>
    <section className="guide-section"><h2>{model.kind === "device" ? "How it works" : "Technical architecture"}</h2><p className="section-lede">{model.howItWorks}</p>{DIAGRAM[model.slug]?<Architecture local={DIAGRAM[model.slug]==="local"}/>:<div className="product-flow"><Process steps={story.flow}/></div>}</section>
    <section id="specifications" className="visible-specs"><h2>Specifications and limitations</h2><div className="spec-columns"><dl>{specRows(model).map(s=><FactRow key={s.label} label={s.label}>{s.value}</FactRow>)}</dl><div><h3>Keep in mind</h3><ul className="plain-list">{model.limitations.map(l=><li key={l}>{l}</li>)}</ul></div></div>
      <div className="spec-sources"><h3>Sources</h3><p>Checked on {formatVerified(model.verifiedAt)}. Prices and availability change; confirm with Meta before you rely on them.</p><ul>{model.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></div>
    </section>
    <nav className="reading-next" aria-label="Continue exploring">{related.length > 0 && <Link href={guide.task.href}>{guide.task.label} <ArrowIcon/></Link>}<Link href="/how-it-works">Understand the complete workflow <ArrowIcon/></Link></nav>
  </main>;
}
