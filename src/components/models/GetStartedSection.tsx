import { CodeTabs } from "@/components/guides/CodeTabs";
import { getStarted } from "@/data/get-started";

export function GetStartedSection({ model }: { model: string }) {
  const section = getStarted[model];
  return <section className="guide-section get-started" id="get-started">
    <h2>{section.heading}</h2>
    <p className="section-lede">{section.lede}</p>
    <CodeTabs samples={section.code}/>
    <ul className="plain-list">{section.points.map(point => <li key={point}>{point}</li>)}</ul>
    <p className="get-started-sources">From {section.sources.map((source, i) => <span key={source.href}>{i ? (i === section.sources.length - 1 ? " and " : ", ") : ""}<a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></span>)}.</p>
  </section>;
}
