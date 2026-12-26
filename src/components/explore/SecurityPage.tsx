import { getEntry } from "@/data/catalog";
import { securityAreas } from "@/data/security-updates";
import { PageIntro } from "@/components/guide/Visuals";
import { FactTable } from "@/components/guide/Facts";
import { Illustration } from "@/components/guide/Illustration";
import { Sources } from "@/components/guide/Sources";

export function SecurityPage() {
  const muse = getEntry("muse")!;
  const data = muse.sections!.find(section => section.id === "your-data")!;
  return <main id="main" className="guide container-wide"><PageIntro title="Is Muse safe?">What Muse can see and do, what it asks you first and the settings worth changing.</PageIntro>
    <div className="safety-panel-grid">{securityAreas.map(area => <section className="safety-panel" id={area.id} key={area.id}><Illustration id={`safety-${area.asset}`} alt=""/><h2>{area.title}</h2><p className="safety-summary">{area.summary}</p><p>{area.detail}</p></section>)}</div>
    <section className="guide-section" id="settings"><h2>Settings to check</h2><FactTable rows={data.rows!.slice(1)}/></section>
    <section className="guide-section"><h2>Four habits that help</h2><ul className="plain-list">
      <li>Connect only the accounts a task needs, and disconnect them when you are done.</li>
      <li>Read what Muse is about to send or buy before you say yes.</li>
      <li>Be careful with “always allow”. Save it for things that can’t hurt.</li>
      <li>Use Muse Glimmer on your own computer for files you don’t want to send to Meta.</li>
    </ul></section>
    <section className="guide-section" id="developers"><h2>If you build with Meta’s API</h2><p className="section-lede">Meta says it doesn’t use what you send through the API to train its models. Muse Code subscriptions are different: training is on by default, and you can turn it off in settings.</p></section>
    <Sources checked={muse.verifiedAt} sources={[
      { label: "Muse launch and privacy controls (Meta)", href: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/" },
      { label: "How Muse was designed (Meta)", href: "https://introducing.muse.ai/" },
      { label: "Interests and ads (Meta)", href: "https://muse.ai/blog/muse-interests-connector" },
      { label: "Turning off Interests and training (All About Cookies)", href: "https://allaboutcookies.org/meta-muse-ai-ad-targeting" },
      { label: "How the API uses your data (Meta)", href: "https://dev.meta.ai/docs/pricing-rate-limits" },
    ]}/>
  </main>;
}
