import { updates } from "@/data/security-updates";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { updateDate } from "@/lib/updates";

export const dynamic = "force-static";

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 feed of the Updates timeline, newest first. */
export function GET() {
  const items = updates.map(update => {
    const page = absoluteUrl(`/updates#${update.id}`);
    return `<item><title>${escape(update.title)}</title><link>${escape(update.href ?? page)}</link><guid isPermaLink="false">${escape(`muse-atlas-update-${update.id}`)}</guid><pubDate>${updateDate(update).toUTCString()}</pubDate><description>${escape(update.summary)}</description>${update.category.map(category => `<category>${escape(category)}</category>`).join("")}</item>`;
  }).join("");
  const latest = updates.map(updateDate).sort((a, b) => b.getTime() - a.getTime())[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escape(`${SITE_NAME} — Meta Muse updates`)}</title><link>${escape(absoluteUrl("/updates"))}</link><atom:link href="${escape(absoluteUrl("/updates/feed.xml"))}" rel="self" type="application/rss+xml"/><description>Dated Meta Muse announcements: models, products, devices and safety updates, with links to the original sources.</description><language>en-us</language><lastBuildDate>${latest.toUTCString()}</lastBuildDate>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
