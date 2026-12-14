import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { catalog, formatVerified, oldestVerified } from "@/data/catalog";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/about");

export default function AboutPage() {
  const newest = catalog.map(entry => entry.verifiedAt).sort().at(-1)!;
  return <main id="main" className="guide container-wide"><PageSchema path="/about"/>
    <PageIntro title="About Muse Atlas">An independent visual guide to Meta Muse: the personal agent, the models around it, the tools and the devices.</PageIntro>
    <section className="reading-section about-page">
      <p>Muse Atlas covers Meta’s Muse family in one place: the Muse personal AI agent; the Wonder, Spark and Ember models on Meta Model API; the open-weight Glimmer and Spark Open; Muse Code; the Image, Voice Transcribe, SAM 3.1 and Video media models; and the Muse Charm device. The lineup is easy to mix up: “Muse” names both the agent and the model family, plan names repeat across the app and Muse Code, and prices change often. This guide explains it in plain language and links to Meta’s own material throughout.</p>
      <h2>Not affiliated with Meta</h2>
      <p>Muse Atlas is not made, endorsed or reviewed by Meta. Muse and related names belong to Meta. Treat this guide as a map: before you build on or budget around anything here, check Meta’s official documentation, which each page links to.</p>
      <h2>How facts are checked</h2>
      <p>Every product page shows the date its facts were last checked. Prices, availability and model details are checked against Meta’s documentation, help center, research posts and newsroom. Where Meta has not published something, such as the size of the Muse app’s free usage limit, the guide says so instead of repeating unofficial figures; launches that Meta has not announced itself are credited to the news outlet that reported them.</p>
      <p>Scenarios and walkthroughs are illustrative: they show how a task could be approached, not a recording of a live run. The concept artwork was made for this guide and does not show official Muse interfaces.</p>
      <p>Product facts were last checked between {formatVerified(oldestVerified())} and {formatVerified(newest)}.</p>
    </section>
    <nav className="reading-next" aria-label="Continue exploring">
      <Link href="/updates">See what changed recently <ArrowIcon/></Link>
      <Link href="/explore">Explore the Muse family <ArrowIcon/></Link>
    </nav>
  </main>;
}
