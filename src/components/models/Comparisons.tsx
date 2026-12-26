import Link from "next/link";
import { getEntry, formatRate as usd } from "@/data/catalog";
import type { MuseModel } from "@/data/models";

function ComparisonTable({ entries, current, rows }: { entries: MuseModel[]; current: string; rows: { label: string; values: string[] }[] }) {
  return <div className="comparison-table side-by-side"><table>
    <thead><tr><td></td>{entries.map(e => <th scope="col" key={e.slug}>{e.slug === current ? e.shortName : <Link href={`/explore/${e.slug}`}>{e.shortName}</Link>}</th>)}</tr></thead>
    <tbody>{rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, i) => <td key={entries[i].slug} data-label={entries[i].shortName}>{value}</td>)}</tr>)}</tbody>
  </table></div>;
}

/** Wonder, Spark and Ember, built from their API records. */
export function ReasoningComparison({ current }: { current: string }) {
  const entries = ["wonder", "spark", "ember"].map(getEntry).filter((e): e is MuseModel => !!e?.api);
  const row = (label: string, value: (e: MuseModel) => string) => ({ label, values: entries.map(value) });
  const best: Record<string, string> = { wonder: "The hardest and longest jobs", spark: "Most coding and multi-step work", ember: "Small jobs you repeat many times" };
  return <><ComparisonTable entries={entries} current={current} rows={[
    row("Best for", e => best[e.slug]),
    row("Price per million tokens in", e => usd(e.api!.standard.input)),
    row("Price per million tokens out", e => usd(e.api!.standard.output)),
    row("Name to use in your code", e => e.api!.modelIds[0]),
  ]}/><p className="table-note">Tokens are small pieces of text. A million is roughly 750,000 words. All three can read text, images, video, audio and PDFs.</p></>;
}

/** Meta's two downloadable models, which need very different hardware. */
export function OpenWeightComparison({ current }: { current: string }) {
  const entries = ["glimmer", "spark-open"].map(getEntry).filter((e): e is MuseModel => !!e);
  return <ComparisonTable entries={entries} current={current} rows={[
    { label: "Runs on", values: ["A good laptop or desktop", "A data-center server"] },
    { label: "Download size", values: ["About 16 to 60 GB", "About 537 GB to 1.65 TB"] },
    { label: "Reads", values: ["Text, images and video", "Text, images, video and audio"] },
    { label: "License", values: ["Apache 2.0", "Muse Model License"] },
    { label: "Best for", values: ["Private work at home or in a small team", "Companies that must keep data in-house"] },
  ]}/>;
}
