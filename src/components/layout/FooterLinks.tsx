"use client";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { useRef } from "react";

type Source = { label: string; href: string };

export function FooterLinks({ sources }: { sources: readonly Source[] }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return <div>
      <button className="footer-link" onClick={() => dialog.current?.showModal()}>Meta’s own pages <ArrowIcon/></button>
    <dialog ref={dialog} className="source-drawer" aria-labelledby="footer-source-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="drawer-content">
        <div className="drawer-heading"><h2 id="footer-source-title">Meta’s own pages</h2><button onClick={() => dialog.current?.close()} aria-label="Close">×</button></div>
        <ol>{sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <ArrowIcon direction="external"/></a></li>)}</ol>
      </div>
    </dialog>
  </div>;
}
