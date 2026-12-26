"use client";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { useRef, useState } from "react";

type Source = { label: string; href: string };

export function FooterLinks({ sources }: { sources: readonly Source[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"resources" | "about">("resources");

  function open(view: "resources" | "about") {
    setView(view);
    dialog.current?.showModal();
  }

  return <div>
      <button className="footer-link" onClick={() => open("resources")}>Meta’s own pages <ArrowIcon/></button>
      <button className="footer-link" onClick={() => open("about")}>About this guide <ArrowIcon/></button>
    <dialog ref={dialog} className="source-drawer" aria-labelledby="footer-source-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="drawer-content">
        <div className="drawer-heading"><h2 id="footer-source-title">{view === "resources" ? "Meta’s own pages" : "About this guide"}</h2><button onClick={() => dialog.current?.close()} aria-label="Close sources">×</button></div>
        {view === "resources" ? <ol>{sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <ArrowIcon direction="external"/></a></li>)}</ol> : <>
          <p>Muse Atlas is not made by Meta. The facts come from Meta’s own pages where possible. When only a news site has reported something, the page says so and links to it.</p>
          <p>Every product page and guide lists its sources and the day they were checked. Prices and countries change, so check with Meta before you buy or build anything.</p>
          <p>The drawings are AI-made and don’t show real Muse screens. Screenshots on example pages come from Meta’s published examples.</p>
        </>}
      </div>
    </dialog>
  </div>;
}
