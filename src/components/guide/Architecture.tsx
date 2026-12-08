import { DiagramImage } from "./DiagramImage";
export function Architecture({ local = false }: { local?: boolean }) {
  return <DiagramImage id={local ? "architecture-local" : "architecture-main"}
    alt={local ? "Your request passes to Glimmer, context and planning, local browser, file and code tools, then result and review. External services require permissions." : "Your request goes to a model — Wonder, Spark or Ember — which understands and plans; software runs the browser, file and code tools, with connected services only by permission; you review the result, and inspection feeds back to the model."}
    caption="Conceptual flow. The model proposes work; software executes tools and enforces configured controls. Steps may repeat." />;
}
