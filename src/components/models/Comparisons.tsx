import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { getEntry, formatTokens } from "@/data/catalog";
import type { MuseModel, TokenPrice } from "@/data/models";

const usd = (n: number) => `$${n < 0.01 ? n.toFixed(3) : n.toFixed(2)}`;
const per = (p: TokenPrice) => `${usd(p.input)} in / ${usd(p.output)} out`;
const spec = (entry: MuseModel, label: string) => entry.specs.find(row => row.label === label)?.value ?? "—";

function Header({ entries, current }: { entries: MuseModel[]; current: string }) {
  return <tr><th scope="col">Consideration</th>{entries.map(e => <th scope="col" key={e.slug}>{e.slug === current ? e.shortName : <Link href={`/explore/${e.slug}`}>{e.shortName} <ArrowIcon/></Link>}</th>)}</tr>;
}

/** Wonder, Spark and Ember share endpoints and request bodies; this table is built from their API records. */
export function ReasoningComparison({ current }: { current: string }) {
  const entries = ["wonder", "spark", "ember"].map(getEntry).filter((e): e is MuseModel => !!e?.api);
  const builtFor: Record<string, string> = {
    wonder: "Complex software engineering and long-horizon agent work",
    spark: "Agentic and coding work at scale",
    ember: "High-volume, repeated work such as sub-agents and routing",
  };
  const rows: [string, (e: MuseModel) => string][] = [
    ["Built for", e => builtFor[e.slug]],
    ["Model ID", e => e.api!.modelIds[0]],
    ["Standard price per 1M tokens", e => `${per(e.api!.standard)}${e.api!.longContext ? ` (up to ${e.api!.longContext.aboveInputTokens / 1000}K input)` : ""}`],
    ["Discounted Contributor mode", e => e.api!.contributor ? per(e.api!.contributor) : "Not available"],
    ["Context window", e => formatTokens(e.api!.contextWindow)],
    ["Default reasoning effort", e => e.api!.reasoningEffort.match(/default "(\w+)"/)?.[1] ?? "—"],
  ];
  return <div className="comparison-table"><table><caption>Wonder, Spark and Ember on Meta Model API</caption>
    <thead><Header entries={entries} current={current}/></thead>
    <tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{entries.map(e => <td key={e.slug}>{value(e)}</td>)}</tr>)}</tbody>
  </table><p className="table-note">Prices are Standard-mode list prices. All three accept text, image, video, audio and PDF input on the Responses, Chat Completions and Messages endpoints, so switching is a model ID change.</p></div>;
}

/** Meta's two open-weight releases differ by two orders of magnitude in hardware and by license. */
export function OpenWeightComparison({ current }: { current: string }) {
  const glimmer = getEntry("glimmer"), open = getEntry("spark-open");
  if (!glimmer || !open) return null;
  const entries = [glimmer, open];
  const rows: [string, string, string][] = [
    ["Size", spec(glimmer, "Size"), spec(open, "Parameters")],
    ["Input", "Text and image", "Text, image, video and audio"],
    ["Runs on", "A workstation or edge device, via local runtimes", "Data-center GPUs (about 537 GB of weights at NVFP4), or a hosted provider"],
    ["License", spec(glimmer, "License"), spec(open, "License")],
    ["Hosted by Meta?", "No", "No — use Muse Spark on Meta Model API"],
  ];
  return <div className="comparison-table"><table><caption>Meta’s open-weight models</caption>
    <thead><Header entries={entries} current={current}/></thead>
    <tbody>{rows.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
  </table></div>;
}
