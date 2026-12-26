import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { PageIntro } from "@/components/guide/Visuals";
import { FactTable } from "@/components/guide/Facts";

const stages = [
  { title: "You ask", text: "Say what you want and where to stop, such as “Find a hotel in Denver under $150 a night and show me before you book.”" },
  { title: "Muse makes a plan", text: "It works out the steps and asks you if something is missing, such as the dates." },
  { title: "It does the work", text: "On its own computer in the cloud, it opens websites, compares hotels and uses only the accounts you connected." },
  { title: "It checks with you", text: "You see what it found. It books only after you say yes." },
];

export function HowItWorksPage() {
  return <main id="main" className="guide container-wide"><PageIntro title="How Muse works">From your request to a finished job, in four steps.</PageIntro>
    <section className="guide-section"><h2>What happens when you ask</h2><ol className="example-journey">{stages.map((stage, i) => <li key={stage.title}><span className="step-number">{i + 1}</span><h3>{stage.title}</h3><p>{stage.text}</p></li>)}</ol></section>
    <section className="guide-section"><h2>Common questions</h2><FactTable rows={[
      { label: "Where does it run?", value: "On Meta’s servers, on a private computer set up for you. Your phone can be off." },
      { label: "Does it remember me?", value: "Yes. It saves useful things you tell it. You can see, change or delete them." },
      { label: "Which AI is behind it?", value: "Muse Spark, Meta’s main AI model.", href: "/explore/spark" },
      { label: "What can it get into?", value: "Only the accounts you connect. It can use a login without seeing your password.", href: "/safety" },
      { label: "What is an artifact?", value: "Something Muse makes that you can open and use, such as an itinerary or a budget page." },
      { label: "Can it run on my own computer?", value: "The app can’t. Muse Glimmer, a separate free model, can.", href: "/explore/glimmer" },
    ]}/></section>
    <nav className="reading-next" aria-label="Continue"><Link href="/explore/muse">Get Muse <ArrowIcon/></Link><Link href="/safety">Safety and privacy <ArrowIcon/></Link></nav>
  </main>;
}
