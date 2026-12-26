import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/guides");

const officialDocs = [
  { href: "https://www.meta.com/help/1460360485555312/", label: "Muse help pages" },
  { href: "https://dev.meta.ai/docs", label: "API documentation" },
  { href: "https://dev.meta.ai/docs/muse-code", label: "Muse Code documentation" },
  { href: "https://github.com/meta-models/meta-model-cookbook", label: "Code examples for the API" },
  { href: "https://github.com/meta-models/meta-oss-cookbook", label: "Code examples for Glimmer and Spark Open" },
];

export default function GuidesPage() {
  const groups = [
    { id: "using", title: "Using Muse", lede: "For anyone with the Muse app." },
    { id: "building", title: "Building with Muse", lede: "For developers." },
  ] as const;
  return <main id="main" className="guide container-wide"><PageSchema path="/guides"/>
    <PageIntro title="Guides">Short how-tos for using Muse and building with it.</PageIntro>
    {groups.map(group => <section className="guide-section" id={group.id} key={group.id}>
      <h2>{group.title}</h2><p className="section-lede">{group.lede}</p>
      <div className="related-links">{guides.filter(guide => guide.audience === group.id).map(guide => <Link key={guide.slug} href={`/guides/${guide.slug}`}><h3>{guide.title} <ArrowIcon/></h3><p>{guide.summary}</p></Link>)}</div>
    </section>)}
    <section className="guide-section" id="official"><h2>Meta’s own pages</h2>
      <ul className="plain-list">{officialDocs.map(doc => <li key={doc.href}><a className="text-link" href={doc.href} target="_blank" rel="noopener noreferrer">{doc.label} <ArrowIcon direction="external"/></a></li>)}</ul></section>
  </main>;
}
