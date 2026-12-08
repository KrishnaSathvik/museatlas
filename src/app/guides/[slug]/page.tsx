import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro, Process } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { CodeTabs } from "@/components/guides/CodeTabs";
import { formatVerified } from "@/data/catalog";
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
    <p className="verified-note">{guide.audience === "building" ? "For developers. " : ""}Checked against Meta sources on {formatVerified(guide.verifiedAt)}.</p>
    <article className="guide-article">
      {guide.sections.map(section => <section key={section.heading}>
        <h2>{section.heading}</h2>
        {section.steps && <div className="product-flow"><Process steps={section.steps}/></div>}
        {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {section.list && <ul className="plain-list">{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
        {section.code && <CodeTabs samples={section.code}/>}
        {section.note && <p className="table-note">{section.note}</p>}
      </section>)}
    </article>
    <section className="visible-specs"><div className="spec-sources"><h3>Sources</h3><p>Checked on {formatVerified(guide.verifiedAt)}. APIs and prices change; confirm with Meta’s documentation before you rely on them.</p><ul>{guide.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></div></section>
    <nav className="reading-next" aria-label="Continue">{guide.next.map(link => <Link key={link.href} href={link.href}>{link.label} <ArrowIcon/></Link>)}</nav>
  </main>;
}
