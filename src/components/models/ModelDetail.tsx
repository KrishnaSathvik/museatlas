import Link from "next/link";
import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { MuseModel } from "@/data/models";
import { productGuide } from "@/data/product-guide";
import { productAvailability } from "@/data/availability";
import { projects } from "@/data/projects";
import { formatVerified, specRows } from "@/data/catalog";
import { PageIntro, ExampleCard } from "@/components/guide/Visuals";
import { QuickFacts, FactTable } from "@/components/guide/Facts";
import { PageSections } from "@/components/guide/PageSections";
import { Sources } from "@/components/guide/Sources";
import { Illustration } from "@/components/guide/Illustration";
import { GetStartedSection } from "./GetStartedSection";
import { getStarted } from "@/data/get-started";
import { OpenWeightComparison, ReasoningComparison } from "./Comparisons";

export function ModelDetail({ model }: { model: MuseModel }) {
  const guide = productGuide[model.slug];
  const examples = guide.examples.flatMap(slug => projects.filter(project => project.slug === slug));
  const comparison = ["spark", "wonder", "ember"].includes(model.slug) ? <ReasoningComparison current={model.slug}/>
    : ["glimmer", "spark-open"].includes(model.slug) ? <OpenWeightComparison current={model.slug}/> : null;
  const plans = model.plans;
  return <main id="main" className="guide container-wide"><PageSchema path={`/explore/${model.slug}`} name={model.name}/>
    <Link className="back-link" href="/explore"><ArrowIcon direction="left"/> All models and products</Link>
    <div className="product-hero">
      <div>
        {productAvailability[model.slug] && <span className="availability-label">{productAvailability[model.slug]}</span>}
        <PageIntro title={model.name}>{model.headline}</PageIntro>
        <QuickFacts facts={model.facts}/>
        <p className="verified-note">Checked on {formatVerified(model.verifiedAt)}</p>
      </div>
      <Illustration id={model.illustration ?? `product-${model.slug}`} alt={`Drawing of ${model.name}`} priority/>
    </div>

    <section className="guide-section reading-section"><h2>What is {model.name}?</h2>{model.summary.map(text => <p key={text}>{text}</p>)}</section>

    <section className="guide-section"><h2>What you can do with it</h2><div className="ability-grid">{model.canDo.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>

    {model.sections && <PageSections sections={model.sections}/>}

    {plans && <section className="guide-section" id="plans"><h2>Plans</h2>
      <div className="comparison-table"><table>
        <thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">How much you can use</th><th scope="col">Extra</th></tr></thead>
        <tbody>{plans.map(plan => <tr key={plan.name}><th scope="row">{plan.name}</th><td data-label="Price">${plan.monthly} a month</td><td data-label="Use">{plan.usage}</td><td data-label="Extra">{plan.adds ?? "None"}</td></tr>)}</tbody>
      </table></div>
    </section>}

    {getStarted[model.slug] && <GetStartedSection model={model.slug}/>}

    {comparison && <section className="guide-section"><h2>How it compares</h2>{comparison}</section>}

    {examples.length > 0 && <section className="guide-section"><h2>Examples from Meta</h2><div className={`example-grid ${examples.length < 3 ? "two" : ""}`}>{examples.map(project => <ExampleCard key={project.slug} project={project}/>)}</div></section>}

    <section className="guide-section"><h2>Good to know</h2><ul className="plain-list">{model.limitations.map(text => <li key={text}>{text}</li>)}</ul></section>

    <section id="specifications" className="guide-section"><h2>Details</h2><FactTable rows={specRows(model)}/></section>

    <section className="guide-section"><h2>Keep reading</h2><div className="related-links">
      {guide.related.map(link => <Link key={link.href} href={link.href}><h3>{link.title} <ArrowIcon/></h3><p>{link.description}</p></Link>)}
      <Link href={guide.task.href}><h3>{guide.task.label} <ArrowIcon/></h3><p>Example requests you can copy.</p></Link>
    </div></section>

    <Sources sources={model.sources}/>
  </main>;
}
