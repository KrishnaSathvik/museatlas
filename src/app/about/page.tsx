import Link from "next/link";
import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/PageSchema";
import { PageIntro } from "@/components/guide/Visuals";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { formatVerified, oldestVerified } from "@/data/catalog";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/about");

export default function AboutPage() {
  return <main id="main" className="guide container-wide"><PageSchema path="/about"/>
    <PageIntro title="About Muse Atlas">A plain guide to Meta’s Muse, made by someone who doesn’t work for Meta.</PageIntro>
    <section className="reading-section about-page">
      <p>“Muse” can mean an app, a coding tool, a pocket device or one of several AI models, and prices and countries change often. Muse Atlas puts it all in one place and in plain words.</p>
      <h2>Not made by Meta</h2>
      <p>Meta doesn’t make, pay for or check this site. Before you buy something or build on it, check Meta’s own pages. Each page here links to them.</p>
      <h2>Where the facts come from</h2>
      <p>Prices, countries and features come from Meta’s news posts, help pages and documentation. When only a news site has reported something, the page says so. Everything was last checked on {formatVerified(oldestVerified())}.</p>
      <p>The drawings are AI-made and don’t show real Muse screens.</p>
    </section>
    <nav className="reading-next" aria-label="Continue exploring">
      <Link href="/updates">See what’s new <ArrowIcon/></Link>
      <Link href="/explore">See everything called Muse <ArrowIcon/></Link>
    </nav>
  </main>;
}
