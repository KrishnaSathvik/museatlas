import type { MuseUpdate } from "@/data/security-updates";

/** Parses "December 7, 2026" or a month-only "August 2026" (as the 1st) to a UTC date. */
export function updateDate(update: Pick<MuseUpdate, "date">): Date {
  const match = update.date.match(/^([A-Z][a-z]+)(?: (\d{1,2}),)? (\d{4})$/);
  if (!match) throw new Error(`Unrecognised update date: ${update.date}`);
  const month = new Date(`${match[1]} 1, 2000`).getMonth();
  return new Date(Date.UTC(Number(match[3]), month, Number(match[2] ?? 1), 12));
}

const publishers: Record<string, string> = {
  "about.fb.com": "Meta", "ai.meta.com": "Meta", "research.meta.ai": "Meta", "dev.meta.ai": "Meta", "www.meta.com": "Meta", "muse.ai": "Meta",
  "huggingface.co": "Hugging Face", "techcrunch.com": "TechCrunch", "macrumors.com": "MacRumors", "www.thurrott.com": "Thurrott",
  "www.israelhayom.com": "Israel Hayom", "tokenpost.com": "TokenPost", "www.khaleejtimes.com": "Khaleej Times",
  "br.ibtimes.com": "IBTimes Brasil", "mexiconewsdaily.com": "Mexico News Daily",
};

/** Who published an update's source, for the link text. */
export function sourceName(href: string): string {
  const name = publishers[new URL(href).hostname];
  if (!name) throw new Error(`Add a publisher name for ${href}`);
  return name;
}
