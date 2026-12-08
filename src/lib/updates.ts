import type { MuseUpdate } from "@/data/security-updates";

/** Parses "December 7, 2026" or a month-only "August 2026" (as the 1st) to a UTC date. */
export function updateDate(update: Pick<MuseUpdate, "date">): Date {
  const match = update.date.match(/^([A-Z][a-z]+)(?: (\d{1,2}),)? (\d{4})$/);
  if (!match) throw new Error(`Unrecognised update date: ${update.date}`);
  const month = new Date(`${match[1]} 1, 2000`).getMonth();
  return new Date(Date.UTC(Number(match[3]), month, Number(match[2] ?? 1), 12));
}
