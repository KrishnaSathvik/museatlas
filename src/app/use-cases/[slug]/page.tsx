import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUseCase, useCases } from "@/data/use-cases";
import { projects } from "@/data/projects";
import { PageIntro, ExampleCard } from "@/components/guide/Visuals";
import { PageSections } from "@/components/guide/PageSections";
import { Sources } from "@/components/guide/Sources";
import { Illustration } from "@/components/guide/Illustration";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return useCases.map(u => ({ slug: u.id })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; if (!getUseCase(slug)) notFound(); return pageMetadata(`/use-cases/${slug}`); }

export default async function UseCaseDetail({ params }: Props) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();
  const examples = useCase.projectSlugs.flatMap(id => projects.filter(project => project.slug === id));
  return <main id="main" className="guide container-wide"><PageSchema path={`/use-cases/${slug}`} name={useCase.title}/>
    <Link className="back-link" href="/use-cases"><ArrowIcon direction="left"/> All ideas</Link>
    <div className="scenario-hero"><PageIntro title={useCase.title}>{useCase.summary}</PageIntro><Illustration id={useCase.illustration} alt="" priority/></div>
    {useCase.sections && <PageSections sections={useCase.sections}/>}
    {useCase.asks.length > 0 && <section className="guide-section"><h2>Things to ask</h2><div className="ask-grid">{useCase.asks.map(ask => <article key={ask.title}><h3>{ask.title}</h3><blockquote>“{ask.request}”</blockquote><p><strong>You get</strong> {ask.result[0].toLowerCase() + ask.result.slice(1)}</p></article>)}</div></section>}
    <section className="guide-section"><h2>What to use</h2><div className="related-links">{useCase.products.map(p => <Link href={p.href} key={p.name}><h3>{p.name} <ArrowIcon/></h3><p>{p.role}</p></Link>)}</div></section>
    {examples.length > 0 && <section className="guide-section"><h2>Examples from Meta</h2><div className={`example-grid ${examples.length < 3 ? "two" : ""}`}>{examples.map(p => <ExampleCard key={p.slug} project={p}/>)}</div></section>}
    <section className="guide-section"><h2>Good to know</h2><ul className="plain-list">{useCase.goodToKnow.map(text => <li key={text}>{text}</li>)}</ul></section>
    {useCase.sources && <Sources sources={useCase.sources}/>}
  </main>;
}
