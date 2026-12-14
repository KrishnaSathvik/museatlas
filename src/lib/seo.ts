import { catalog } from "@/data/catalog";
import { projects } from "@/data/projects";
import { exampleMedia } from "@/data/example-media";
import { useCases } from "@/data/use-cases";
import { guides } from "@/data/guides";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
};

const productCopy: Record<string, { title: string; description: string }> = {
  muse: { title: "Meta Muse AI Agent: Availability, Features & Controls", description: "Meta Muse as a personal AI agent: where it’s available, voice and spaces, connected tools, its cloud workspace and the approvals that control what it does." },
  spark: { title: "Muse Spark 1.3: Capabilities, Pricing & Use Cases", description: "Explore Muse Spark’s reasoning, coding and multimodal capabilities, API pricing, Contributor mode and how it compares with Wonder and Ember." },
  wonder: { title: "Muse Wonder & Wonder Full: Meta’s Most Capable Model", description: "Muse Wonder specs, $4/$20 per million token pricing, reasoning effort, the Muse Code–only Wonder Full variant, availability limits and when to use it." },
  ember: { title: "Muse Ember: Meta’s Efficient Model, Pricing & Uses", description: "Muse Ember 1.1 for sub-agents, tool loops and high-volume work: $0.07/$0.35 per million tokens at any context length, 524K output and when to pick Spark." },
  "spark-open": { title: "Muse Spark Open: 816B Open Weights, Hardware & License", description: "Muse Spark Open’s 816B-total, 42B-active architecture, BF16 and NVFP4 checkpoints, GPU requirements, hosted providers and the Muse Model License." },
  sam: { title: "SAM 3.1 on Meta Model API: Segmentation & Pricing", description: "Segment Anything Model 3.1 on Meta Model API: phrase and point prompts, image and video tracking, per-image and per-frame pricing, and limits." },
  charm: { title: "Muse Charm: Meta’s $299 Pocket Device for Muse", description: "What Muse Charm does, its 2-inch OLED screen, 5G, cameras and battery, where to buy it in the US, and how it connects to your Muse." },
  glimmer: { title: "Muse Glimmer: 30B Local AI, Hardware & Use Cases", description: "Understand Meta’s open-weight Glimmer model, local hardware considerations, runtime setup, code-review workflows and tradeoffs against hosted Spark." },
  code: { title: "Muse Code Explained: Plans, Models & Coding Agent", description: "How Muse Code uses Wonder, Spark and Ember to inspect repositories, edit files and run checks, plus its four subscription plans and Contributor mode." },
  image: { title: "Muse Image: Image Generation, Editing & Use Cases", description: "Follow Muse Image from a prompt to a generated image, targeted edits and review. Explore its API specifications, practical uses and limitations." },
  voice: { title: "Muse Voice Transcribe: Speech Recognition & Applications", description: "Understand Muse Voice Transcribe, including streaming and file transcription, speaker attribution, turn timestamps and speech-to-text limitations." },
  video: { title: "Muse Video Preview: Native Audio & Announced Capabilities", description: "Explore Meta’s Muse Video preview, its announced video and native-audio direction, an illustrative storyboard and what remains unverified about access." },
};

// Generated illustrations are all 1448×1086; declare it so share previews can lay out before fetching.
const ILLUSTRATION_SIZE = { imageWidth: 1448, imageHeight: 1086 };

export const seoPages: SeoPage[] = ([
  { path: "/", title: "Muse Atlas — A Visual Guide to Meta Muse", description: "An independent visual guide to Meta Muse: the personal agent, Wonder, Spark and Ember, open-weight models, Muse Code and media models, with sources.", image: "/og/overview.jpg", imageAlt: "Muse Atlas: Overview — Understand Meta Muse clearly", imageWidth: 1200, imageHeight: 630 },
  { path: "/explore", title: "Meta Muse Models & Products: Wonder, Spark, Ember & More", description: "Every Muse model and product: Wonder, Spark and Ember on the API, Glimmer and Spark Open weights, media models, Muse Code and Muse Charm.", image: "/og/explore.jpg", imageAlt: "Muse Atlas: Explore — See the Muse product family", imageWidth: 1200, imageHeight: 630 },
  { path: "/how-it-works", title: "How Meta Muse Works: Models, Tools & Architecture", description: "Follow a request through Muse’s model, context, tools and work environment. Visual explanations cover execution, memory, permissions and review.", image: "/og/how-it-works.jpg", imageAlt: "Muse Atlas: How It Works — How Muse understands, works, and checks results", imageWidth: 1200, imageHeight: 630 },
  { path: "/use-cases", title: "Meta Muse Use Cases: Software, Research & Everyday Tasks", description: "Start with a task: building software, researching information, automating computer work or running AI locally. See relevant products and practical limits.", image: "/og/use-cases.jpg", imageAlt: "Muse Atlas: Use Cases — What Muse can help with", imageWidth: 1200, imageHeight: 630 },
  { path: "/examples", title: "Meta Muse Examples: Workflows With Spark, Glimmer & Code", description: "Documented Muse workflows from Meta’s cookbook, including web development, code porting, computer use and captions, with step-by-step walkthroughs.", image: "/og/examples.jpg", imageAlt: "Muse Atlas: Examples — See real Muse workflows", imageWidth: 1200, imageHeight: 630 },
  { path: "/safety", title: "Meta Muse Safety: Privacy, Permissions & Security Controls", description: "Understand Muse’s isolated workspace, credential handling, approval controls and treatment of untrusted content, with clear explanations of remaining risks.", image: "/og/safety.jpg", imageAlt: "Muse Atlas: Safety — Understand privacy, permissions, and control", imageWidth: 1200, imageHeight: 630 },
  { path: "/updates", title: "Meta Muse Updates: Product Releases & Announcements", description: "Dated Meta Muse announcements from the Muse Spark launch to the December 2026 EU rollout: new models, open weights, devices, features and safety updates.", image: "/illustrations/product-muse.png", imageAlt: "Concept illustration of the Muse platform" },
  { path: "/comparison", title: "Compare Meta Muse Models: Wonder, Spark, Ember & More", description: "Every Muse model, product and device side by side: what each is for, where you can use it, API and subscription prices, context windows and license terms.", image: "/og/explore.jpg", imageAlt: "Muse Atlas: Explore — See the Muse product family", imageWidth: 1200, imageHeight: 630 },
  { path: "/pricing", title: "Meta Muse Pricing Calculator: API, Muse Code & App Costs", description: "Estimate monthly Meta Model API costs for Wonder, Spark, Ember, Image, Voice and SAM 3.1, and compare Muse Code subscriptions and consumer pricing.", image: "/og/explore.jpg", imageAlt: "Muse Atlas: Explore — See the Muse product family", imageWidth: 1200, imageHeight: 630 },
  { path: "/guides", title: "Meta Muse Guides: Using Muse & Building With Model API", description: "Practical, sourced guides: getting started with the Muse app, your first Model API request, choosing a model, controlling costs, agent architecture and self-hosting.", image: "/og/how-it-works.jpg", imageAlt: "Muse Atlas: How It Works — How Muse understands, works, and checks results", imageWidth: 1200, imageHeight: 630 },
  { path: "/about", title: "About Muse Atlas: An Independent Guide to Meta Muse", description: "Who Muse Atlas is for, how its facts are checked against Meta’s documentation and newsroom, and why it is an independent guide, not affiliated with Meta.", image: "/og/overview.jpg", imageAlt: "Muse Atlas: Overview — Understand Meta Muse clearly", imageWidth: 1200, imageHeight: 630 },
  ...guides.map(guide => ({ path: `/guides/${guide.slug}`, title: guide.seoTitle, description: guide.seoDescription, image: "/og/how-it-works.jpg", imageAlt: "Muse Atlas: How It Works — How Muse understands, works, and checks results", imageWidth: 1200, imageHeight: 630 })),
  ...catalog.map(product => {
    const art = product.illustration === null ? null : product.illustration ?? `product-${product.slug}`;
    return {
      path: `/explore/${product.slug}`,
      ...productCopy[product.slug],
      image: art ? `/illustrations/${art}.png` : "/og/explore.jpg",
      imageAlt: art ? `Concept illustration of ${product.name}` : "Muse Atlas: Explore — See the Muse product family",
      ...(art ? {} : { imageWidth: 1200, imageHeight: 630 }),
    };
  }),
  ...useCases.map(useCase => ({
    path: `/use-cases/${useCase.id}`,
    title: `${useCase.title} | Meta Muse Use Cases`,
    description: useCase.summary,
    image: `/illustrations/${useCase.id === "smart-devices" ? "product-muse" : useCase.id === "multi-agent" ? "multi-agent-product-studio" : `use-${useCase.id}`}.png`,
    imageAlt: `Concept illustration: ${useCase.title.toLowerCase()}`,
  })),
  ...projects.map(project => ({
    path: `/examples/${project.slug}`,
    title: `${project.title} | Muse Workflow Example`,
    description: project.summary,
    image: project.illustration === null ? exampleMedia[project.slug].src : `/illustrations/${project.slug}.png`,
    imageAlt: `Illustrative workflow: ${project.title}`,
  })),
] as SeoPage[]).map(page => page.image.startsWith("/illustrations/") && !page.imageWidth ? { ...page, ...ILLUSTRATION_SIZE } : page);

export function getSeoPage(path: string) {
  return seoPages.find(page => page.path === path);
}
