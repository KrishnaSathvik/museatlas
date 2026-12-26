import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSchema } from "@/components/seo/PageSchema";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { exampleMedia } from "@/data/example-media";
import { getProject, projects } from "@/data/projects";
import { PageIntro } from "@/components/guide/Visuals";
import { ProjectArt } from "@/components/guide/ProjectArt";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; if (!getProject(slug)) notFound(); return pageMetadata(`/examples/${slug}`); }

export default async function ExamplePage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const media = exampleMedia[slug];
  const screenshot = project.illustration !== null && media?.isResult;
  return <main id="main" className="guide container-wide"><PageSchema path={`/examples/${slug}`} name={project.title}/>
    <Link href="/examples" className="back-link"><ArrowIcon direction="left"/> All examples</Link>
    <div className="scenario-hero">
      <div><PageIntro title={project.title}>{project.summary}</PageIntro><div className="actions"><a className="primary-link" href={project.sourceHref} target="_blank" rel="noopener noreferrer">Get Meta’s code on GitHub <ArrowIcon direction="external"/></a></div></div>
      <ProjectArt project={project} priority/>
    </div>
    <section className="guide-section reading-section"><h2>What it does</h2><p>{project.whatItDoes}</p></section>
    {screenshot && <section className="guide-section"><h2>{media.after ? "Before and after" : "The result"}</h2><div className="example-screenshots">
      <figure className="example-screenshot"><div className="screenshot-frame"><Image src={media.src} alt={media.after ? "The Save and Cancel bar covers the new username" : `Screenshot from Meta’s example: ${project.title}`} width={media.width} height={media.height} sizes="(max-width: 760px) 94vw, 960px"/></div><figcaption>{media.after ? "Before: the buttons cover the new username" : "Screenshot from Meta’s example"}</figcaption></figure>
      {media.after && <figure className="example-screenshot"><div className="screenshot-frame"><Image src={media.after.src} alt="The same window with the new username visible" width={media.after.width} height={media.after.height} sizes="(max-width: 760px) 94vw, 960px"/></div><figcaption>After: everything is visible. Screenshots from Meta’s example.</figcaption></figure>}
    </div></section>}
    <section className="guide-section"><h2>How it works</h2><ol className="example-journey">{project.steps.map((step, i) => <li key={step.title}><span className="step-number">{i + 1}</span><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></section>
    <section className="guide-section"><h2>Made with</h2><ul className="plain-list">{project.madeWith.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section className="guide-section"><h2>Good to know</h2><ul className="plain-list">{project.goodToKnow.map(item => <li key={item}>{item}</li>)}</ul></section>
  </main>;
}
