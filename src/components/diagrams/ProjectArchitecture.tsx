import { DiagramImage } from "@/components/guide/DiagramImage";
export function ProjectArchitecture({ slug, architecture, generated = true }: { slug: string; architecture: string; generated?: boolean }) {
  if (generated) return <DiagramImage id={slug} alt={architecture} caption={architecture} />;
  const stages = architecture.split("→").map(stage => stage.trim());
  return <figure className="text-diagram">
    <ol aria-label="Architecture">{stages.map(stage => <li key={stage}>{stage}</li>)}</ol>
    <figcaption>{architecture}</figcaption>
  </figure>;
}
