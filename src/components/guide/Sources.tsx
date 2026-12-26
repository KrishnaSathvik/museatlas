import type { Source } from "@/data/models";
import { formatVerified } from "@/data/catalog";

/** Where a page's facts come from. Closed by default when the list is long. */
export function Sources({ sources, checked }: { sources: Source[]; checked?: string }) {
  const list = <ul>{sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>;
  return <section className="page-sources" id="sources-list">
    <h2>Sources</h2>
    {checked && <p>Checked on {formatVerified(checked)}. Prices and availability can change.</p>}
    {sources.length > 8 ? <details><summary>Show all {sources.length} sources</summary>{list}</details> : list}
  </section>;
}
