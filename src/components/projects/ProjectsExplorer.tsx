"use client";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/projects";
import { PageIntro, ExampleCard } from "@/components/guide/Visuals";

const filters: { label: string; id?: ProjectCategory }[] = [{ label: "All" }, { label: "Coding", id: "coding" }, { label: "Pictures, video and voice", id: "media" }, { label: "Computer tasks", id: "computer" }, { label: "On your own computer", id: "local" }];

export function ProjectsExplorer() {
  const [active, setActive] = useState(0);
  const id = filters[active].id;
  const visible = projects.filter(p => !id || p.category.includes(id));
  return <main id="main" className="guide container-wide"><PageIntro title="Examples from Meta">Things people have built with Muse models. Each one links to Meta’s free code, so you can try it yourself.</PageIntro>
    <div className="filter-bar" role="group" aria-label="Show examples about">{filters.map((f, i) => <button key={f.label} aria-pressed={i === active} onClick={() => setActive(i)}>{f.label}</button>)}</div>
    <h2 className="sr-only">Examples</h2><div className="example-grid" aria-live="polite">{visible.map(p => <ExampleCard key={p.slug} project={p}/>)}</div>
  </main>;
}
