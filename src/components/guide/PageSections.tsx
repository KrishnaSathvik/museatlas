import type { PageSection } from "@/data/models";
import { FactTable } from "./Facts";
import { Steps } from "./Visuals";

/** Extra blocks such as "How to get it": an intro, numbered steps, a fact table and a note, each optional. */
export function PageSections({ sections }: { sections: PageSection[] }) {
  return <>{sections.map(section => <section className="guide-section" id={section.id} key={section.id}>
    <h2>{section.title}</h2>
    {section.intro && <p className="section-lede">{section.intro}</p>}
    {section.steps && <Steps items={section.steps}/>}
    {section.rows && <FactTable rows={section.rows}/>}
    {section.list && <ul className="plain-list">{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
    {section.note && <p className="table-note">{section.note}</p>}
  </section>)}</>;
}
