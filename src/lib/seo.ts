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
  muse: { title: "Meta Muse: Countries, Price and How to Get It", description: "Meta’s Muse app in plain words: every country that has it, what is free, the $20 and $100 plans, how to get it on your phone or computer and what it can do." },
  charm: { title: "Muse Charm: $299 Price, Where to Buy, Canada and Europe", description: "Muse Charm is Meta’s $299 pocket device for talking to Muse. How to buy one, why it is US only, the 5G plan after 12 months, screen, cameras and battery." },
  spark: { title: "Muse Spark 1.3: What It Is, Price and How to Use It", description: "Muse Spark is Meta’s main AI model for coding and long jobs. See the price ($1.25 in, $4.25 out per million tokens), what it can read and when to pick Wonder or Ember." },
  wonder: { title: "Muse Wonder and Wonder Full: Price and How to Get Them", description: "Muse Wonder is Meta’s strongest AI model. What it costs, how it differs from Wonder Full, which Muse Code plans include Wonder Full and when it is worth it." },
  ember: { title: "Muse Ember 1.1: Meta’s Cheapest AI Model and Its Price", description: "Muse Ember 1.1 costs $0.07 in and $0.35 out per million tokens. See what it is good at, where it falls short and how it compares with Spark and Wonder." },
  glimmer: { title: "Muse Glimmer 1.5: Run Meta’s AI on Your Own Computer", description: "Muse Glimmer 1.5 is free to download and works offline. What Mac or PC you need, how to install it, how big it is and what it can and can’t do." },
  "spark-open": { title: "Muse Spark Open: Download Size, Servers and License", description: "Muse Spark Open is the version of Spark you can run on your own servers. How big it is, what hardware it needs, who hosts it and what the license allows." },
  image: { title: "Muse Image 2: Make and Edit Pictures, Price and Limits", description: "Muse Image 2 makes and edits pictures in Muse, Meta AI, Instagram and Meta’s API. What is new, what it won’t make and what it costs developers." },
  video: { title: "Muse Video 2: Make Clips With Sound, Price and Limits", description: "Muse Video 2 makes clips of 4 to 30 seconds with sound. Where to use it, what it costs ($0.08 a second on the API), how to edit a clip and what it refuses." },
  voice: { title: "Muse Voice: Speech to Text and Realtime Voice, With Prices", description: "Meta’s two Muse voice models: Transcribe turns speech into text for $0.18 an hour, and Realtime Voice talks back in 11 languages for $0.02 a minute." },
  sam: { title: "SAM 3.1: Find and Cut Out Objects in Photos and Video", description: "SAM 3.1 finds any object you name in a photo or video and outlines it. What you can build with it, what it costs on Meta’s API and what to watch for." },
  code: { title: "Muse Code: Plans From $5, How to Install It and Models", description: "Muse Code is Meta’s coding assistant for the terminal. Compare the four plans, install it on Mac, Linux or Windows and see which models each plan includes." },
};

const exampleCopy: Record<string, string> = Object.fromEntries(projects.map(project => [project.slug, `${project.title} With Muse`]));

// Generated illustrations are all 1448×1086; declare it so share previews can lay out before fetching.
const ILLUSTRATION_SIZE = { imageWidth: 1448, imageHeight: 1086 };

export const seoPages: SeoPage[] = ([
  { path: "/", title: "Muse Atlas: Meta’s Muse Explained Simply", description: "A plain guide to Meta’s Muse: what it is, which countries have it, what it costs, the devices it works with, and the latest news. Independent, with sources.", image: "/og/overview.jpg", imageAlt: "Muse Atlas, a guide to Meta’s Muse", imageWidth: 1200, imageHeight: 630 },
  { path: "/explore", title: "Every Meta Muse App, Device and Model Explained", description: "Muse is an app, a coding tool, a pocket device and a family of AI models. See what each one is for and what it costs, from Muse and Charm to Spark and Glimmer.", image: "/og/explore.jpg", imageAlt: "Muse Atlas: everything called Muse", imageWidth: 1200, imageHeight: 630 },
  { path: "/how-it-works", title: "How Does Meta Muse Work? Four Simple Steps", description: "What happens after you ask Muse to do something: how it plans, where the work happens, what it remembers and when it asks you first.", image: "/og/how-it-works.jpg", imageAlt: "Muse Atlas: how Muse works", imageWidth: 1200, imageHeight: 630 },
  { path: "/use-cases", title: "What Can You Do With Meta Muse? Ideas and Requests", description: "Example requests to copy for trips, research, small business, pictures, coding and more, and which part of Muse to use for each.", image: "/og/use-cases.jpg", imageAlt: "Muse Atlas: what you can do with Muse", imageWidth: 1200, imageHeight: 630 },
  { path: "/examples", title: "Meta Muse Examples With Free Code to Try", description: "Fifteen things built with Muse models, from a kart game to sorting 10,000 photos. See how each works and get Meta’s code on GitHub.", image: "/og/examples.jpg", imageAlt: "Muse Atlas: examples", imageWidth: 1200, imageHeight: 630 },
  { path: "/safety", title: "Is Meta Muse Safe? Privacy, Permissions and Settings", description: "What Muse can see and do, what it asks you first, how to stop it sharing your interests with Facebook and Instagram, and how to turn off training.", image: "/og/safety.jpg", imageAlt: "Muse Atlas: safety and privacy", imageWidth: 1200, imageHeight: 630 },
  { path: "/updates", title: "Meta Muse News: New Countries, Features and Models", description: "The latest on Meta’s Muse, newest first: Muse Network, India and Israel, glasses, the Windows app, Muse Video 2 and more, each with a link to the source.", image: "/illustrations/product-muse.png", imageAlt: "Drawing of a person using Muse at a desk" },
  { path: "/comparison", title: "Compare Meta Muse Models: Wonder vs Spark vs Ember", description: "Every Muse app, device and model in one table: what it is for, where you can use it and what it costs. Plus Wonder, Spark and Ember side by side.", image: "/og/explore.jpg", imageAlt: "Muse Atlas: everything called Muse", imageWidth: 1200, imageHeight: 630 },
  { path: "/pricing", title: "Meta Muse Pricing: App, Charm, Muse Code and API Costs", description: "What Muse costs: the free app and its $20 and $100 plans, Muse Charm, Muse Code from $5 a month and API prices, with a calculator for developers.", image: "/og/explore.jpg", imageAlt: "Muse Atlas: everything called Muse", imageWidth: 1200, imageHeight: 630 },
  { path: "/guides", title: "Meta Muse Guides: Get Started, Pick a Model, Save Money", description: "Short how-tos: getting started with the Muse app, making your first API request, choosing a model, spending less and running Muse on your own hardware.", image: "/og/how-it-works.jpg", imageAlt: "Muse Atlas: guides", imageWidth: 1200, imageHeight: 630 },
  { path: "/about", title: "About Muse Atlas, an Independent Guide to Meta Muse", description: "What Muse Atlas is, where its facts come from and why it has nothing to do with Meta.", image: "/og/overview.jpg", imageAlt: "Muse Atlas, a guide to Meta’s Muse", imageWidth: 1200, imageHeight: 630 },
  ...guides.map(guide => ({ path: `/guides/${guide.slug}`, title: guide.seoTitle, description: guide.seoDescription, image: "/og/how-it-works.jpg", imageAlt: "Muse Atlas: guides", imageWidth: 1200, imageHeight: 630 })),
  ...catalog.map(product => {
    const art = product.illustration === null ? null : product.illustration ?? `product-${product.slug}`;
    return {
      path: `/explore/${product.slug}`,
      ...productCopy[product.slug],
      image: art ? `/illustrations/${art}.png` : "/og/explore.jpg",
      imageAlt: art ? `Drawing of ${product.name}` : "Muse Atlas: everything called Muse",
      ...(art ? {} : { imageWidth: 1200, imageHeight: 630 }),
    };
  }),
  ...useCases.map(useCase => ({
    path: `/use-cases/${useCase.id}`,
    title: useCase.seoTitle,
    description: useCase.seoDescription,
    image: `/illustrations/${useCase.illustration}.png`,
    imageAlt: `Drawing: ${useCase.title.toLowerCase()}`,
  })),
  ...projects.map(project => ({
    path: `/examples/${project.slug}`,
    title: exampleCopy[project.slug],
    description: `${project.summary} See the steps and get Meta’s free code.`,
    image: project.illustration === null ? exampleMedia[project.slug].src : `/illustrations/${project.slug}.png`,
    imageAlt: `Drawing: ${project.title.toLowerCase()}`,
  })),
] as SeoPage[]).map(page => page.image.startsWith("/illustrations/") && !page.imageWidth ? { ...page, ...ILLUSTRATION_SIZE } : page);

export function getSeoPage(path: string) {
  return seoPages.find(page => page.path === path);
}
