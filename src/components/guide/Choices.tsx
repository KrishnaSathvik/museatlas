import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import { useCases } from "@/data/use-cases";
import { Symbol } from "./Visuals";

const symbols: Record<string, string> = { "smart-devices": "charm", images: "image", voice: "voice", "computer-automation": "code", "software-development": "code", "local-ai": "glimmer" };

export function Choices({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  return <div className={`choice-grid ${compact ? "compact-choices" : ""}`}>{useCases.slice(0, limit).map(u =>
    <Link className="choice-tile" href={`/use-cases/${u.id}`} key={u.id}>
      <Symbol kind={symbols[u.id]}/><div><h3>{u.title}</h3>{!compact && <p>{u.summary}</p>}</div><ArrowIcon/>
    </Link>)}</div>;
}
