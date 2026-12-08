import type { MuseModel } from "@/data/models";
import { specRows } from "@/data/catalog";

/** Hero for entries without a concept illustration: verified facts instead of borrowed art. */
export function FactPanel({ model, compact = false }: { model: MuseModel; compact?: boolean }) {
  const rows = specRows(model).filter(row => row.label !== "Released" && row.value.length <= 90).slice(0, compact ? 2 : 4);
  return <div className={`fact-panel${compact ? " compact" : ""}`} aria-label={`Key facts: ${model.name}`}>
    <p className="fact-panel-name">{model.name}</p>
    <dl>{rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
  </div>;
}
