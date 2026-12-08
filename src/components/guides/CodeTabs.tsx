"use client";

import { useState } from "react";
import type { CodeSample } from "@/data/guides";

export function CodeTabs({ samples }: { samples: CodeSample[] }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const sample = samples[active];
  async function copy() {
    try { await navigator.clipboard.writeText(sample.code); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { setCopied(false); }
  }
  return <div className="code-tabs">
    <div className="code-tabs-bar">
      {samples.length > 1 ? <div role="group" aria-label="Language">{samples.map((s, i) => <button key={s.label} type="button" aria-pressed={i === active} onClick={() => { setActive(i); setCopied(false); }}>{s.label}</button>)}</div> : <span>{sample.label}</span>}
      <button type="button" className="code-copy" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
    </div>
    <pre tabIndex={0}><code className={`language-${sample.language}`}>{sample.code}</code></pre>
  </div>;
}
