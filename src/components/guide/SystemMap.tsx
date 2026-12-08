import Link from "next/link";
import { catalogGroups, entriesInGroup } from "@/data/catalog";

/** Short roles for the overview map; any entry without one falls back to its purpose line. */
export const familyRoles: Record<string, string> = {
  wonder: "Hardest, longest-running work",
  spark: "Agentic and coding work at scale",
  ember: "Sub-agents and high volume",
  glimmer: "AI on your own hardware",
  "spark-open": "Spark’s weights, for your GPUs",
  image: "Generate and edit images",
  voice: "Speech to text",
  sam: "Find and track objects",
  video: "Announced video and audio",
  muse: "Your personal agent",
  code: "Build and check software",
  charm: "A pocket device for Muse",
};

/** The Muse family, drawn from the catalog so it never falls behind the product pages. */
export function SystemMap() {
  return <div className="family-map" role="group" aria-label="The Muse family">
    <div className="family-map-hub"><strong>Muse</strong><span>models, software and devices</span></div>
    <div className="family-map-groups">{catalogGroups.map(group => <section key={group.id} className={`family-map-group group-${group.id}`}>
      <h3>{group.title}</h3>
      <ul>{entriesInGroup(group.id).map(entry => <li key={entry.slug}><Link href={`/explore/${entry.slug}`}><strong>{entry.shortName}</strong><span>{familyRoles[entry.slug] ?? entry.purpose}</span></Link></li>)}</ul>
    </section>)}</div>
  </div>;
}
