import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/guides");

const tools = [
  { href: "/comparison", title: "Compare models", description: "Every model, product and device in one table." },
  { href: "/pricing", title: "Pricing calculator", description: "Estimate a monthly API bill and compare plans." },
  { href: "/how-it-works", title: "How Muse works", description: "Models, tools, context and approvals, step by step." },
  { href: "/updates", title: "Updates", description: "Dated Muse announcements, newest first, with links to the sources." },
];

const officialDocs = [
  { href: "https://dev.meta.ai/docs", label: "Meta Model API documentation" },
  { href: "https://dev.meta.ai/docs/pricing-rate-limits", label: "Pricing and rate limits" },
  { href: "https://dev.meta.ai/docs/muse-code", label: "Muse Code documentation" },
  { href: "https://github.com/meta-models/meta-model-cookbook", label: "Meta Model API cookbook (GitHub)" },
  { href: "https://github.com/meta-models/meta-oss-cookbook", label: "Open-weight models cookbook (GitHub)" },
];

export default function GuidesPage() {
  const groups = [
    { id: "using", title: "Using Muse", lede: "For people using the Muse app and devices." },
    { id: "building", title: "Building with Muse", lede: "For developers on Meta Model API, Muse Code or open weights. Short guides that link to Meta’s documentation for the full reference." },
  ] as const;
  return <main id="main" className="guide container-wide"><PageSchema path="/guides"/>
    <PageIntro title="Guides">Practical, sourced guides for using Muse and building with it, plus the tools to compare models and estimate costs.</PageIntro>
    {groups.map(group => <section className="guide-section" id={group.id} key={group.id}>
      <h2>{group.title}</h2><p className="section-lede">{group.lede}</p>
      <div className="related-links">{guides.filter(guide => guide.audience === group.id).map(guide => <Link key={guide.slug} href={`/guides/${guide.slug}`}><h3>{guide.title} <ArrowIcon/></h3><p>{guide.summary}</p></Link>)}</div>
    </section>)}
    <section className="guide-section" id="tools"><h2>Tools</h2><div className="related-links">{tools.map(tool => <Link key={tool.href} href={tool.href}><h3>{tool.title} <ArrowIcon/></h3><p>{tool.description}</p></Link>)}</div></section>
    <section className="guide-section" id="official"><h2>Official documentation</h2><p className="section-lede">Muse Atlas is an independent guide. For complete API references, use Meta’s own documentation.</p>
      <ul className="plain-list">{officialDocs.map(doc => <li key={doc.href}><a className="text-link" href={doc.href} target="_blank" rel="noopener noreferrer">{doc.label} <ArrowIcon direction="external"/></a></li>)}</ul></section>
  </main>;
}
