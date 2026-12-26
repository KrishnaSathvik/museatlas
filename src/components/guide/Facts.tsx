import Link from "next/link";
import type { Fact } from "@/data/models";

function Value({ fact }: { fact: Fact }) {
  return fact.href ? <Link className="fact-link" href={fact.href}>{fact.value}</Link> : <>{fact.value}</>;
}

/** The answers people look for first, at the top of a page. */
export function QuickFacts({ facts }: { facts: Fact[] }) {
  return <dl className="quick-facts">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd><Value fact={fact}/></dd></div>)}</dl>;
}

/** A two-column list of names and what they mean; stacks on phones. */
export function FactTable({ rows }: { rows: Fact[] }) {
  return <dl className="fact-table">{rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd><Value fact={row}/></dd></div>)}</dl>;
}
