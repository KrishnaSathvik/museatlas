import { formatRate as usd, getEntry } from "./catalog";
import type { MuseModel, Source } from "./models";

export type CodeSample = { label: string; language: string; code: string };
export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  steps?: string[];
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
const spec = (slug: string, label: string) => {
  const value = entry(slug).specs.find(row => row.label === label)?.value;
  if (!value) throw new Error(`Guide references missing spec ${slug}/${label}`);
  return value;
};
const price = (slug: string) => {
  const api = entry(slug).api!;
  return `${usd(api.standard.input)} input and ${usd(api.standard.output)} output per million tokens`;
};

const QUICKSTART: Source = { label: "Quickstart (Meta Model API)", href: "https://dev.meta.ai/docs/quickstart" };
const AUTH: Source = { label: "Authentication (Meta Model API)", href: "https://dev.meta.ai/docs/authentication" };
const PRICING: Source = { label: "API pricing and rate limits", href: "https://dev.meta.ai/docs/pricing-rate-limits" };
const CHOOSE: Source = { label: "Choose a model (Meta)", href: "https://dev.meta.ai/docs/choose-a-model" };

const spark = entry("spark"), wonder = entry("wonder"), ember = entry("ember");

export const guides: Guide[] = [
  {
    slug: "using-muse",
    audience: "using",
    title: "Getting started with the Muse app",
    summary: "Where Muse is available, where you can use it, what it costs and how to stay in control of what it does.",
    seoTitle: "How to Use Meta Muse: Availability, Apps, Cost & Controls",
    seoDescription: "A practical guide to the Muse app: which countries it is in, the apps and devices it runs on, what is free, voice and Spaces, and the approvals that keep you in control.",
    verifiedAt: entry("muse").verifiedAt,
    sections: [
      { heading: "Check that Muse is available to you", paragraphs: [spec("muse", "Where it is available"), "Features roll out by country, so something announced in the US can take weeks or months to reach other regions."] },
      { heading: "Pick where to use it", paragraphs: [spec("muse", "Apps and surfaces")] },
      { heading: "Know what it costs", paragraphs: [spec("muse", "Consumer pricing"), `Muse Charm, a pocket device for talking to your Muse, is sold separately: ${spec("charm", "Price")}, in the US only.`] },
      { heading: "Try the main features", list: [
        "Give it a goal: describe the outcome you want, such as planning a trip, and Muse works through the steps, using its own cloud computer and the accounts you connect.",
        `Talk to it: ${spec("muse", "Voice and avatars")}`,
        `Build a space: ${spec("muse", "Spaces")}`,
        "Review what it remembers: you can see activity history and edit saved memory.",
      ] },
      { heading: "Stay in control", paragraphs: [`${spec("muse", "Control")}. Connect only the accounts a task needs, read what Muse proposes before you approve it, and check important results yourself.`, "The Safety page explains the workspace, credentials and approvals in more detail."] },
    ],
    sources: entry("muse").sources.filter(source => /about\.fb\.com|ai\.meta\.com|introducing\.muse/.test(source.href)),
    next: [{ href: "/explore/muse", label: "Everything about Muse" }, { href: "/safety", label: "Privacy and permissions" }, { href: "/explore/charm", label: "Muse Charm" }],
  },
  {
    slug: "quickstart",
    audience: "building",
    title: "Make your first Meta Model API request",
    summary: "Get a key, send a request to Muse Spark with curl, Python or TypeScript, and switch models by changing one string.",
    seoTitle: "Meta Model API Quickstart: First Muse Spark Request",
    seoDescription: "Make your first Meta Model API call: create a key, set MODEL_API_KEY and call muse-spark-1.3 with curl, the OpenAI Python SDK or TypeScript, then switch to Wonder or Ember.",
    verifiedAt: "2026-12-14",
    sections: [
      { heading: "What you need", list: [
        "A Model API account and an API key from the Model API dashboard (API keys → Create API key).",
        "curl, Python 3.9 or later, or Node.js 18 or later.",
        `The base URL ${spec("spark", "Base URL")} and a model ID such as ${spark.api!.modelIds[0]}.`,
      ] },
      { heading: "Store your key", paragraphs: ["Keep the key out of your code by exporting it as an environment variable. Every request sends it as a Bearer token."], code: [
        { label: "Shell", language: "bash", code: "export MODEL_API_KEY=\"your-key\"" },
      ] },
      { heading: "Send a request", paragraphs: ["Meta Model API is compatible with the OpenAI Responses and Chat Completions formats, so the OpenAI SDKs work once you point them at Meta’s base URL."], code: [
        { label: "curl", language: "bash", code: `curl -X POST "https://api.meta.ai/v1/responses" \\
  -H "Authorization: Bearer $MODEL_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "muse-spark-1.3",
    "input": "What is the capital of France?"
  }'` },
        { label: "Python", language: "python", code: `import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.meta.ai/v1",
    api_key=os.environ["MODEL_API_KEY"],
)

response = client.responses.create(
    model="muse-spark-1.3",
    input="What is the capital of France?",
)
print(response.model_dump_json(indent=2))` },
        { label: "TypeScript", language: "typescript", code: `import OpenAI from "openai";

const apiKey = process.env.MODEL_API_KEY;
if (!apiKey) throw new Error("MODEL_API_KEY is not set");

const client = new OpenAI({ baseURL: "https://api.meta.ai/v1", apiKey });

const response = await client.responses.create({
  model: "muse-spark-1.3",
  input: "What is the capital of France?",
});
console.log(JSON.stringify(response, null, 2));` },
      ], note: "Adapted from Meta’s quickstart; install the SDK first with pip install openai or npm install openai. The OpenAI SDK does not read MODEL_API_KEY on its own, so pass it explicitly. Muse Atlas has not run these against a live account." },
      { heading: "Switch models", paragraphs: [
        `${wonder.name}, ${spark.name} and ${ember.name} accept the same request on the same endpoints (${spark.api!.endpoints}), so changing models is a change to the model field: ${wonder.api!.modelIds[0]}, ${spark.api!.modelIds[0]} or ${ember.api!.modelIds[0]}. Only Spark has Contributor-mode IDs, such as ${spark.api!.contributorIds![0]}; Wonder and Ember run in Standard mode only.`,
        "Tools built for Anthropic’s Messages format can use the Messages endpoint instead, pointed at https://api.meta.ai with the same key.",
      ] },
      { heading: "Use it from a coding agent", paragraphs: ["Most coding agents and frameworks that accept an OpenAI-compatible provider need three values: the base URL https://api.meta.ai/v1, your MODEL_API_KEY and a model ID. Meta lists LangChain, LlamaIndex, Vercel AI SDK and Continue among the tools this works with."] },
    ],
    sources: [QUICKSTART, AUTH, { label: "Build with Muse Spark (Meta AI developers blog)", href: "https://developer.meta.com/ai/resources/blog/build-with-muse-spark/" }],
    next: [{ href: "/guides/choose-a-model", label: "Choose the right model" }, { href: "/pricing", label: "Estimate your costs" }],
  },
  {
    slug: "choose-a-model",
    audience: "building",
    title: "Choose a Muse model",
    summary: "A short decision guide: hosted or self-hosted, then capability against cost, then the media models for images, speech and segmentation.",
    seoTitle: "Which Muse Model Should I Use? Wonder vs Spark vs Ember",
    seoDescription: "Decide between Muse Wonder, Spark and Ember, Glimmer and Spark Open, and the Image, Voice and SAM models, with current prices and the tradeoffs that matter.",
    verifiedAt: "2026-12-14",
    sections: [
      { heading: "First: hosted or on your own hardware?", paragraphs: [
        "Use Meta Model API when you want Meta to run the model and bill per use. Download open weights when data must stay inside your infrastructure, you need to fine-tune, or you want no per-token bill.",
        `For your own hardware, ${entry("glimmer").shortName} (${spec("glimmer", "Size").split(",")[0]}, ${spec("glimmer", "License")}) fits a workstation; ${entry("spark-open").shortName} (${spec("spark-open", "Parameters")}, ${spec("spark-open", "License").split(",")[0]}) needs data-center GPUs or a hosted provider.`,
      ] },
      { heading: "Hosted: pick by capability and cost", list: [
        `${wonder.name} — Meta’s most capable model, for complex software engineering and long-horizon agent work. ${price("wonder")}. In preview.`,
        `${spark.name} — the general choice for agentic and coding work at scale. ${price("spark")}, or less in Contributor mode.`,
        `${ember.name} — the smallest and cheapest, for sub-agents, routing and high-volume repeated tasks. ${price("ember")} on ${ember.api!.modelIds[0]}, at any input length.`,
      ], paragraphs: ["A common pattern is to start on Spark, move the hardest steps to Wonder, and move repetitive steps to Ember once you can measure quality on them."] },
      { heading: "Media, speech and vision", list: [
        `Generate or edit images: ${entry("image").name} — ${spec("image", "API pricing").split(";")[0].split(",")[0]}.`,
        `Turn speech into text: ${entry("voice").name} — ${spec("voice", "API pricing").split(";")[0]}.`,
        `Find, cut out or track objects: ${entry("sam").name} — ${spec("sam", "API pricing")}.`,
        `Generate video: ${entry("video").name} is announced but has no public API yet.`,
      ] },
      { heading: "Not building anything?", paragraphs: ["If you want an assistant rather than an API, use the Muse app; for coding in a terminal, use Muse Code, which lets you choose between Wonder, Spark and Ember inside one tool."] },
    ],
    sources: [CHOOSE, PRICING],
    next: [{ href: "/comparison", label: "Compare every model" }, { href: "/guides/agent-architecture", label: "Combine models in one agent" }],
  },
  {
    slug: "control-costs",
    audience: "building",
    title: "Control your Model API costs",
    summary: "Seven levers that change the bill the most: model choice, Contributor mode, caching, the Ember version, reasoning effort, web search and rate limits.",
    seoTitle: "Reduce Meta Model API Costs: Caching, Contributor Mode & Ember",
    seoDescription: "Practical ways to cut Meta Model API costs: route work to Ember, use Spark Contributor mode, reuse cached prefixes, move to Ember 1.1, tune reasoning effort and watch web search.",
    verifiedAt: "2026-12-14",
    sections: [
      { heading: "1. Send each step to the cheapest model that does it well", paragraphs: [`Output tokens cost ${usd(wonder.api!.standard.output)} per million on Wonder, ${usd(spark.api!.standard.output)} on Spark and ${usd(ember.api!.standard.output)} on Ember. Measure quality per step, and move steps down a tier when the cheaper model holds up.`] },
      { heading: "2. Consider Contributor mode for Spark", paragraphs: [`The -contributor model IDs (${spark.api!.contributorIds!.join(", ")}) cost ${usd(spark.api!.contributor!.input)} input and ${usd(spark.api!.contributor!.output)} output per million tokens, in exchange for permission for Meta to train future models on your prompts, files and responses. Do not use it for data you are not allowed to share. Contributor variants have lower rate limits, and Contributor mode is not offered for Wonder or Ember on Model API.`] },
      { heading: "3. Reuse prompt prefixes", paragraphs: ["When the start of a prompt matches a cached prefix, those tokens bill at the cached-input rate — a fraction of the normal input price. Put stable content such as instructions, tool definitions and reference documents first and the changing part last. The cached_tokens field in each response shows how many tokens came from the cache."] },
      { heading: "4. Move Ember work to Ember 1.1", paragraphs: [`${ember.api!.modelIds[0]} costs ${usd(ember.api!.standard.input)} input and ${usd(ember.api!.standard.output)} output per million tokens at any input length. The older ${ember.api!.olderVersion!.modelId} bills a request with more than ${ember.api!.olderVersion!.longContext!.aboveInputTokens / 1000}K input tokens at its long-context rates (${usd(ember.api!.olderVersion!.longContext!.input)} input, ${usd(ember.api!.olderVersion!.longContext!.output)} output) for the whole request, cached tokens included, and a conversation continued with previous_response_id counts its history as input. Both versions take the same request body, so switching is a model ID change. Wonder and Spark have no long-context premium either.`] },
      { heading: "5. Tune reasoning effort", paragraphs: [`Reasoning effort runs from "minimal" to "max". Wonder and Ember default to "max" and Spark to "high"; lower effort usually means fewer output tokens and faster answers for simple steps.`] },
      { heading: "6. Count web searches", paragraphs: ["Web search grounding is billed at $2.50 per 1,000 queries on top of tokens. An agent that searches on every turn can spend more on search than on tokens."] },
      { heading: "7. Plan around rate limits", paragraphs: [`Limits are per team, not per key: ${spark.api!.rateLimit} for Spark. Retry rejected requests with backoff, and read the rate-limit headers before you scale up.`] },
    ],
    sources: [PRICING],
    next: [{ href: "/pricing", label: "Try the calculator" }, { href: "/guides/agent-architecture", label: "Planner and worker agents" }],
  },
  {
    slug: "agent-architecture",
    audience: "building",
    title: "Combine Muse models in one agent",
    summary: "A planner-and-workers architecture: a capable model plans and checks, a cheap model runs the repeated steps, and specialist models handle images, speech and masks.",
    seoTitle: "Muse Agent Architecture: Wonder Plans, Ember Executes",
    seoDescription: "How to structure an agent on Meta Model API: Wonder or Spark on the main loop, Ember for sub-agents and tool calls, and Image, Voice Transcribe or SAM 3.1 as specialist tools.",
    verifiedAt: "2026-12-14",
    sections: [
      { heading: "The pattern", steps: ["Receive the goal", "Plan with Wonder or Spark", "Fan out steps to Ember", "Call specialist models as tools", "Check results with the planner", "Ask a person before consequential actions"], paragraphs: ["Because the reasoning models share one request format, the model field is the only thing that changes between the planner and its workers. Meta describes this split for Ember: the larger model plans, and Ember handles the volume."] },
      { heading: "Main loop: Wonder or Spark", paragraphs: [`Use ${wonder.shortName} when the task is long and failure is expensive — multi-file changes, long runs, recovery from errors. Use ${spark.shortName} when the plan is routine or the budget matters more. Both have a ${spark.api!.contextWindow.toLocaleString("en-US")}-token context window.`] },
      { heading: "Workers: Ember", paragraphs: [`Give ${ember.shortName} bounded, checkable jobs: summarise one file, classify one record, call one tool and report back. It can return up to ${ember.api!.maxOutput!.toLocaleString("en-US")} output tokens. Use ${ember.api!.modelIds[0]}, which charges the same rate at any input length; the older ${ember.api!.olderVersion!.modelId} costs three times more per token once a request passes ${ember.api!.olderVersion!.longContext!.aboveInputTokens / 1000}K input tokens.`] },
      { heading: "Specialists as tools", list: [
        `${entry("sam").shortName} returns boxes and masks, not descriptions — let the planner decide what to segment and send that phrase to SAM.`,
        `${entry("voice").shortName} Transcribe turns audio into text the planner can read; it does not speak.`,
        `${entry("image").shortName} generates and edits images when the plan needs one.`,
      ] },
      { heading: "Keep a person in the loop", paragraphs: ["Treat web pages, files and tool output as untrusted input that may contain instructions. Give each worker only the tools it needs, and require approval before actions that send, spend or delete. Muse Code applies the same idea with approvals and an OS sandbox."] },
    ],
    sources: [CHOOSE, { label: "Muse Ember announcement (Meta AI Research)", href: "https://research.meta.ai/blog/muse-ember" }, { label: "Segmentation with SAM (Meta docs)", href: "https://dev.meta.ai/docs/sam/overview" }],
    next: [{ href: "/how-it-works", label: "How Muse works" }, { href: "/examples/multi-agent-product-studio", label: "Multi-agent example" }],
  },
  {
    slug: "self-host-open-weights",
    audience: "building",
    title: "Run Muse open weights yourself",
    summary: "What Glimmer and Spark Open need, how their licenses differ, and when a hosted provider is the better choice.",
    seoTitle: "Self-Hosting Muse Glimmer and Spark Open: Hardware & Licenses",
    seoDescription: "Hardware, checkpoints and licenses for Meta’s open-weight Muse models: Glimmer 30B on a workstation, Spark Open 816B on data-center GPUs, and hosted providers.",
    verifiedAt: "2026-12-08",
    sections: [
      { heading: "Glimmer: a workstation model", list: [spec("glimmer", "Size"), `Downloads: ${spec("glimmer", "Downloads")}.`, `License: ${spec("glimmer", "License")}.`, spec("glimmer", "Serving")] },
      { heading: "Spark Open: a data-center model", list: [`${spec("spark-open", "Parameters")} — compute per token follows the active parameters, but all weights must be loaded into GPU memory.`, `BF16: ${spec("spark-open", "BF16 checkpoint")}`, `NVFP4: ${spec("spark-open", "NVFP4 checkpoint")}`, `License: ${spec("spark-open", "License")}. Read it before you deploy; it is not Apache 2.0.`] },
      { heading: "Or let someone else host it", paragraphs: [`${spec("spark-open", "Hosted providers at launch")}. For a Meta-hosted equivalent, call ${spark.name} on Meta Model API instead.`] },
      { heading: "What you take on", list: ["Security patches, monitoring and access control for the serving stack.", "Your own evaluation: quality depends on the checkpoint, quantization and runtime you choose.", "Capacity planning: context length and concurrency both need GPU memory beyond the weights."] },
    ],
    sources: [...entry("glimmer").sources, ...entry("spark-open").sources],
    next: [{ href: "/explore/glimmer", label: "Muse Glimmer" }, { href: "/explore/spark-open", label: "Muse Spark Open" }],
  },
];

export function getGuide(slug: string) {
  return guides.find(guide => guide.slug === slug);
}
