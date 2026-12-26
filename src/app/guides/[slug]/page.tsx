import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro, Steps } from "@/components/guide/Visuals";
import { FactTable } from "@/components/guide/Facts";
import { Sources } from "@/components/guide/Sources";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { CodeTabs } from "@/components/guides/CodeTabs";
import { getGuide, guides } from "@/data/guides";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return guides.map(guide => ({ slug: guide.slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; if (!getGuide(slug)) notFound(); return pageMetadata(`/guides/${slug}`); }

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return <main id="main" className="guide container-wide"><PageSchema path={`/guides/${guide.slug}`} name={guide.title}/>
    <Link className="back-link" href="/guides"><ArrowIcon direction="left"/> Guides</Link>
    <PageIntro title={guide.title}>{guide.summary}</PageIntro>
    <article className="guide-article">
      {guide.sections.map(section => <section key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {section.steps && <Steps items={section.steps}/>}
        {section.rows && <FactTable rows={section.rows}/>}
        {section.list && <ul className="plain-list">{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
        {section.code && <CodeTabs samples={section.code}/>}
        {section.note && <p className="table-note">{section.note}</p>}
      </section>)}
    </article>
    <nav className="reading-next" aria-label="Continue">{guide.next.map(link => <Link key={link.href} href={link.href}>{link.label} <ArrowIcon/></Link>)}</nav>
    <Sources sources={guide.sources} checked={guide.verifiedAt}/>
  </main>;
}
