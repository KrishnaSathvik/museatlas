import { Choices } from "@/components/guide/Choices";
import { PageIntro } from "@/components/guide/Visuals";
export function UseCasesPage() {
  return <main id="main" className="guide container-wide"><PageIntro title="What can you do with Muse?">Pick a topic to see example requests you can copy and which part of Muse to use.</PageIntro><h2 className="sr-only">Topics</h2><Choices/></main>;
}
