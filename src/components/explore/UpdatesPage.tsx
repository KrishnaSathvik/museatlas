"use client";
import { useState } from "react";
import { updates, type UpdateCategory } from "@/data/security-updates";
import { sourceName } from "@/lib/updates";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

const filters: { label: string; id?: UpdateCategory }[] = [{ label: "All" }, { label: "Muse app", id: "muse" }, { label: "Devices", id: "devices" }, { label: "Models", id: "models" }, { label: "Developers", id: "developer-tools" }, { label: "Safety", id: "security" }];

export function UpdatesPage() {
  const [active, setActive] = useState(0);
  const id = filters[active].id;
  const visible = updates.filter(u => !id || u.category.includes(id));
  return <main id="main" className="guide container-wide"><PageIntro title="What’s new in Muse">New countries, features, devices and models, newest first.</PageIntro>
    <div className="filter-bar" role="group" aria-label="Show news about">{filters.map((f, i) => <button key={f.label} aria-pressed={active === i} onClick={() => setActive(i)}>{f.label}</button>)}</div>
    <div className="timeline" aria-live="polite">{visible.map(u => <article id={u.id} key={u.id}><time>{u.date}</time><div><h2>{u.title}</h2><p>{u.summary}</p><a className="text-link" href={u.href} target="_blank" rel="noopener noreferrer">Read it at {sourceName(u.href)} <ArrowIcon direction="external"/></a></div></article>)}</div>
  </main>;
}
