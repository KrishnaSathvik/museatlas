import { formatRate as usd, getEntry } from "./catalog";
import type { Fact, MuseModel, Source } from "./models";

export type CodeSample = { label: string; language: string; code: string };
export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  steps?: string[];
  rows?: Fact[];
  code?: CodeSample[];
  /** Short note shown under code samples. */
  note?: string;
};
export type Guide = {
  slug: string;
  audience: "using" | "building";
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  verifiedAt: string;
  sections: GuideSection[];
  sources: Source[];
  next: { href: string; label: string }[];
};

function entry(slug: string): MuseModel {
  const found = getEntry(slug);
  if (!found) throw new Error(`Guide references unknown catalog entry: ${slug}`);
  return found;
}
const price = (slug: string) => {
  const api = entry(slug).api!;
  return `${usd(api.standard.input)} in and ${usd(api.standard.output)} out per million tokens`;
};
const section = (slug: string, id: string) => {
  const found = entry(slug).sections?.find(item => item.id === id);
  if (!found) throw new Error(`Guide references missing section ${slug}/${id}`);
  return found;
};

const QUICKSTART: Source = { label: "Quickstart (Meta)", href: "https://dev.meta.ai/docs/quickstart" };
const AUTH: Source = { label: "API keys (Meta)", href: "https://dev.meta.ai/docs/authentication" };
const PRICING: Source = { label: "API prices and limits (Meta)", href: "https://dev.meta.ai/docs/pricing-rate-limits" };
const CHOOSE: Source = { label: "Choose a model (Meta)", href: "https://dev.meta.ai/docs/choose-a-model" };

const spark = entry("spark"), wonder = entry("wonder"), ember = entry("ember"), older = ember.api!.olderVersion!;

export const guides: Guide[] = [
  {
    slug: "using-muse",
    audience: "using",
    title: "Getting started with Muse",
    summary: "How to get the app, what to ask first and which settings to check.",
    seoTitle: "How to Use Meta Muse: Get the App, First Tasks, Settings",
    seoDescription: "Start using Meta’s Muse app: how to get it on your phone, computer or WhatsApp, what to ask first, what is free and which privacy settings to check.",
    verifiedAt: entry("muse").verifiedAt,
    sections: [
      { heading: "Get the app", steps: section("muse", "get-it").steps },
      { heading: "Start with something small", paragraphs: ["Pick a job where a mistake doesn’t matter, so you can see how it works. For example:"], list: [
        "“Find three quiet cafes near me that open before 8.”",
        "“Turn this recipe into a shopping list for six people.”",
        "“Look at my calendar and suggest two evenings for dinner with Sam.”",
      ] },
      { heading: "Say what you want and where to stop", paragraphs: ["Muse does better with a clear goal and a limit. “Find flights to Denver under $300 and show me before you book” works better than “help with my trip”."] },
      { heading: "Know what is free", paragraphs: ["The free version has a weekly limit. When you reach it, wait for the next week or pay $20 or $100 a month for more. You can see how much you have left in the app’s settings."] },
      { heading: "Check these settings on day one", rows: section("muse", "your-data").rows },
    ],
    sources: entry("muse").sources.filter(source => /launch \(Meta\)|website|Help Center|Interests/.test(source.label)),
    next: [{ href: "/explore/muse", label: "Prices and countries" }, { href: "/use-cases/personal-productivity", label: "More things to ask" }, { href: "/safety", label: "Safety and privacy" }],
  },
  {
    slug: "quickstart",
    audience: "building",
    title: "Make your first API request",
    summary: "Get a key, send a request to Muse Spark and switch to another model.",
    seoTitle: "Meta Model API Quickstart: Your First Muse Spark Request",
    seoDescription: "Call Meta’s Muse Spark from your own code in a few minutes. Get an API key, copy a curl, Python or TypeScript example and switch to Wonder or Ember.",
    verifiedAt: "2026-12-26",
    sections: [
      { heading: "What you need", list: [
        "An account on dev.meta.ai and an API key. Create the key in the dashboard under API keys.",
        "curl, Python 3.9 or later, or Node.js 18 or later.",
      ] },
      { heading: "Save your key", paragraphs: ["Keep the key out of your code. Store it in your terminal like this:"], code: [
        { label: "Shell", language: "bash", code: "export MODEL_API_KEY=\"your-key\"" },
      ] },
      { heading: "Send a request", paragraphs: ["Meta’s API works with the OpenAI libraries, so you only change the address and the model name."], code: [
        { label: "curl", language: "bash", code: `curl -X POST "https://api.meta.ai/v1/responses" \\
  -H "Authorization: Bearer $MODEL_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "muse-spark-1.3",
    "input": "What is the capital of France?"
  }'` },
        { label: "Python", language: "python", code: `# pip install openai
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.meta.ai/v1",
    api_key=os.environ["MODEL_API_KEY"],
)

response = client.responses.create(
    model="muse-spark-1.3",
    input="What is the capital of France?",
)
print(response.output_text)` },
        { label: "TypeScript", language: "typescript", code: `// npm install openai
import OpenAI from "openai";

const apiKey = process.env.MODEL_API_KEY;
if (!apiKey) throw new Error("MODEL_API_KEY is not set");

const client = new OpenAI({ baseURL: "https://api.meta.ai/v1", apiKey });

const response = await client.responses.create({
  model: "muse-spark-1.3",
  input: "What is the capital of France?",
});
console.log(response.output_text);` },
      ], note: "Based on Meta’s own quickstart." },
      { heading: "Switch models", paragraphs: [
        "Spark, Wonder and Ember take the same request. Change the model name and nothing else:",
      ], rows: [spark, wonder, ember].map(model => ({ label: model.api!.modelIds[0], value: `${model.name}: ${price(model.slug)}` })) },
      { heading: "Use it in a coding tool", paragraphs: ["Most coding tools that accept an “OpenAI-compatible” provider ask for three things: the address https://api.meta.ai/v1, your key and a model name. Tools made for Anthropic’s format can use https://api.meta.ai with the same key."] },
    ],
    sources: [QUICKSTART, AUTH, PRICING],
    next: [{ href: "/guides/choose-a-model", label: "Which model should I use?" }, { href: "/pricing", label: "Work out your costs" }],
  },
  {
    slug: "choose-a-model",
    audience: "building",
    title: "Which Muse model should I use?",
    summary: "A quick answer for each kind of job, with prices.",
    seoTitle: "Which Muse Model Should I Use? Wonder, Spark or Ember",
    seoDescription: "Start with Muse Spark, move up to Wonder for the hardest work, or use Ember for cheap repeated jobs. Plus the models for images, video, voice and home use.",
    verifiedAt: "2026-12-26",
    sections: [
      { heading: "The short answer", paragraphs: ["Start with Spark. If the results aren’t good enough, try Wonder. If they are good and the bill is too high, try Ember."], rows: [
        { label: "Spark", value: `Most coding and multi-step work. ${price("spark")}.`, href: "/explore/spark" },
        { label: "Wonder", value: `The hardest and longest jobs. ${price("wonder")}.`, href: "/explore/wonder" },
        { label: "Ember", value: `Simple jobs you repeat many times. ${price("ember")}.`, href: "/explore/ember" },
      ] },
      { heading: "To keep everything on your own machine", rows: [
        { label: "Glimmer", value: "Free. Runs on a good laptop or desktop.", href: "/explore/glimmer" },
        { label: "Spark Open", value: "Free to download, but needs a server with several data-center graphics cards.", href: "/explore/spark-open" },
      ] },
      { heading: "For pictures, video and voice", rows: [
        { label: "Make or edit pictures", value: "Muse Image, $0.01 each", href: "/explore/image" },
        { label: "Make or edit video", value: "Muse Video, $0.08 a second", href: "/explore/video" },
        { label: "Turn speech into text", value: "Muse Voice Transcribe, $0.18 an hour", href: "/explore/voice" },
        { label: "Build an app that talks", value: "Muse Realtime Voice, $0.02 a minute", href: "/explore/voice" },
        { label: "Find objects in a photo", value: "SAM 3.1, $2.50 per 1,000 images", href: "/explore/sam" },
      ] },
      { heading: "Not a developer?", paragraphs: ["You don’t need to pick a model. Use the Muse app for everyday tasks, or Muse Code if you want help with a coding project."] },
    ],
    sources: [CHOOSE, PRICING, { label: "All models (Meta)", href: "https://dev.meta.ai/docs/models" }],
    next: [{ href: "/comparison", label: "Compare every model" }, { href: "/guides/quickstart", label: "Make your first request" }],
  },
  {
    slug: "control-costs",
    audience: "building",
    title: "Spend less on the API",
    summary: "Five ways to lower your bill, starting with the ones that save the most.",
    seoTitle: "How to Lower Your Meta Model API Bill: Six Ways",
    seoDescription: "Five ways to spend less on Meta’s Muse API: use Ember for simple steps, reuse the start of your prompt, move to Ember 1.1, turn down thinking and watch web searches.",
    verifiedAt: "2026-12-26",
    sections: [
      { heading: "1. Use the cheapest model that does the job", paragraphs: [`For every million tokens of output, Wonder costs ${usd(wonder.api!.standard.output)}, Spark ${usd(spark.api!.standard.output)} and Ember ${usd(ember.api!.standard.output)}. Try each step of your app on Ember first, and move up only where the answers aren’t good enough.`] },
      { heading: "2. Keep the start of your prompt the same", paragraphs: [`When a request starts with the same text as an earlier one, Meta charges much less for that part. On Spark it is ${usd(spark.api!.standard.cachedInput)} instead of ${usd(spark.api!.standard.input)} per million tokens. Put instructions and documents first, and the part that changes last.`] },
      { heading: "3. Move from Ember 1.0 to 1.1", paragraphs: [`Version 1.1 costs 30% less. Version 1.0 also charges three times more once a request is over 200,000 tokens. Change ${older.modelId} to ${ember.api!.modelIds[0]} and leave the rest of your code as it is.`] },
      { heading: "4. Turn down the thinking level", paragraphs: ["Wonder and Ember think as hard as they can unless you tell them not to, and you pay for that thinking. For simple steps, set the reasoning effort to “low” or “minimal”."] },
      { heading: "5. Count web searches", paragraphs: ["Each 1,000 searches cost $2.50 on top of tokens. An app that searches on every message can spend more on searches than on the model."] },
      { heading: "What happened to contributor pricing", paragraphs: ["Meta used to offer cheaper versions of Spark if you let it train on your requests. They left the API on December 16, 2026, and calls to them fail. Meta suggests Ember 1.1 instead."] },
    ],
    sources: [PRICING, { label: "Muse Ember 1.1 (Meta)", href: "https://research.meta.ai/blog/muse-ember-1-1" }],
    next: [{ href: "/pricing", label: "Try the calculator" }, { href: "/guides/choose-a-model", label: "Which model should I use?" }],
  },
  {
    slug: "agent-architecture",
    audience: "building",
    title: "Use a big model and a cheap one together",
    summary: "Let Wonder or Spark plan the work and Ember do the repeated steps.",
    seoTitle: "Combine Muse Models in One App: Wonder Plans, Ember Works",
    seoDescription: "How to build an app where Muse Wonder or Spark plans and checks the work while Ember handles the small steps for less, plus image, voice and object models.",
    verifiedAt: "2026-12-26",
    sections: [
      { heading: "How it works", steps: [
        "Your app sends the goal to Wonder or Spark.",
        "That model breaks it into small, clear steps.",
        "Ember does each step, many at the same time.",
        "Wonder or Spark checks the results and fixes what is wrong.",
        "A person approves anything that sends, spends or deletes.",
      ], paragraphs: ["All three models take the same request, so your code only changes the model name."] },
      { heading: "Which one should plan?", paragraphs: ["Use Wonder when the job is long and mistakes are expensive. Use Spark when the plan is simple or you want to spend less."] },
      { heading: "What to give Ember", paragraphs: ["Give it jobs you can check, such as “sum up this file” or “which of these five groups does this message belong to?”. Avoid open questions that need judgment."] },
      { heading: "Adding pictures, voice and objects", rows: [
        { label: "SAM 3.1", value: "Finds and outlines something in a photo. Let the planning model decide what to look for.", href: "/explore/sam" },
        { label: "Muse Voice", value: "Turns speech into text for the planning model, or talks to the user.", href: "/explore/voice" },
        { label: "Muse Image", value: "Makes a picture when the plan needs one.", href: "/explore/image" },
      ] },
      { heading: "Stay safe", paragraphs: ["Web pages, emails and files can contain hidden instructions. Give each model only the access it needs, and ask a person before anything that can’t be undone."] },
    ],
    sources: [CHOOSE, { label: "Muse Ember (Meta)", href: "https://research.meta.ai/blog/muse-ember" }],
    next: [{ href: "/examples/photo-library-subagents", label: "Example: sorting 10,000 photos" }, { href: "/examples/parallel-code-porting", label: "Example: moving code to a new language" }],
  },
  {
    slug: "self-host-open-weights",
    audience: "building",
    title: "Run Muse on your own hardware",
    summary: "What you need for Glimmer at home or Spark Open on a server.",
    seoTitle: "Run Muse Locally: Hardware for Glimmer 1.5 and Spark Open",
    seoDescription: "What you need to run Meta’s downloadable Muse models: Glimmer 1.5 on a Mac or PC, or Spark Open on data-center servers. Sizes, memory, licenses and setup.",
    verifiedAt: "2026-12-26",
    sections: [
      { heading: "Which one is for you?", rows: [
        { label: "Glimmer 1.5", value: "For a laptop, desktop or small server. Free, under the Apache 2.0 license.", href: "/explore/glimmer" },
        { label: "Spark Open", value: "For a company with data-center servers. Free to download, under Meta’s own license.", href: "/explore/spark-open" },
      ] },
      { heading: "What Glimmer needs", rows: [
        { label: "Mac", value: "Apple silicon with macOS 26.2 or later" },
        { label: "Linux", value: "An NVIDIA or AMD graphics card" },
        { label: "Windows", value: "Works through llama.cpp" },
        { label: "Memory", value: "Meta says 32 GB is enough for its compressed version, even with very long documents" },
        { label: "Disk space", value: "About 20 GB" },
      ], note: "Install steps are on the Muse Glimmer page." },
      { heading: "What Spark Open needs", rows: [
        { label: "Smaller version", value: "537 GB. One server with four NVIDIA Blackwell cards." },
        { label: "Full version", value: "1.65 TB. Eight cards such as the NVIDIA B300, with about 2 TB of graphics memory." },
        { label: "On Macs", value: "Two or four linked Mac Studios. See Meta’s example.", href: "/examples/spark-open-on-mac" },
      ] },
      { heading: "Or let someone host it", paragraphs: ["Baseten, Fireworks AI, Groq, Modal, Nebius and Together AI run Spark Open for you. If you don’t need the download at all, normal Spark on Meta’s API is simpler."] },
      { heading: "What you take on", list: ["Keeping the software up to date and secure.", "Checking that the answers are good enough for your use.", "Buying more memory if several people use it at once."] },
    ],
    sources: [...entry("glimmer").sources, ...entry("spark-open").sources],
    next: [{ href: "/explore/glimmer", label: "Install Glimmer" }, { href: "/examples/local-code-review-with-glimmer", label: "Example: private code review" }],
  },
];

export function getGuide(slug: string) {
  return guides.find(guide => guide.slug === slug);
}
