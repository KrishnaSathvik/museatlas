export type ModelKind = "hosted" | "open-weight" | "media" | "speech" | "vision" | "upcoming" | "device";

/** Where an entry sits on /explore. */
export type CatalogGroup = "reasoning" | "open-weight" | "media" | "software" | "device";

export type Source = { label: string; href: string };

/** Per-million-token prices in US dollars. */
export type TokenPrice = { input: number; cachedInput: number; output: number };

/**
 * Structured Meta Model API facts for token-billed models. These drive the
 * specification rows, the model comparison table and (later) the pricing
 * calculator, so a price change is made once, here.
 */
export type ApiFacts = {
  modelIds: string[];
  contributorIds?: string[];
  contextWindow: number;
  maxOutput?: number;
  reasoningEffort: string;
  standard: TokenPrice;
  contributor?: TokenPrice;
  /** Higher rates once a request's input exceeds `aboveInputTokens`. */
  longContext?: TokenPrice & { aboveInputTokens: number };
  rateLimit: string;
  endpoints: string;
  /** An older model ID that stays available at different prices, e.g. Ember 1.0. */
  olderVersion?: { modelId: string; standard: TokenPrice; longContext?: TokenPrice & { aboveInputTokens: number }; rateLimit: string };
};

/** A non-token price, e.g. $2.50 per 1,000 images. Drives the pricing calculator. */
export type Meter = { label: string; unit: string; price: number; per: number; minimumPerRequest?: number };

/** A subscription plan, e.g. a Muse Code tier. */
export type Plan = { name: string; monthly: number; usage: string; adds?: string };

export type MuseModel = {
  slug: string;
  name: string;
  shortName: string;
  kind: ModelKind;
  group: CatalogGroup;
  /** Display date of the first public release, when Meta has stated one. */
  released?: string;
  /** ISO date (YYYY-MM-DD) when every fact on the record was last checked against its sources. */
  verifiedAt: string;
  /**
   * Concept illustration in /public/illustrations. Defaults to `product-<slug>`.
   * `null` renders a fact panel instead of borrowing art that would mislead.
   */
  illustration?: string | null;
  purpose: string;
  summary: string;
  howItWorks: string;
  bestFor: string[];
  capabilities: string[];
  useCases: string[];
  limitations: string[];
  api?: ApiFacts;
  meters?: Meter[];
  plans?: Plan[];
  specs: { label: string; value: string }[];
  sources: Source[];
};

export const WEB_SEARCH_PRICE_PER_1000 = 2.5;
const WEB_SEARCH_NOTE = "Web search grounding is billed separately at $2.50 per 1,000 queries.";
const PRICING: Source = { label: "API pricing and rate limits", href: "https://dev.meta.ai/docs/pricing-rate-limits" };
const CHOOSE: Source = { label: "Choose a model (Meta)", href: "https://dev.meta.ai/docs/choose-a-model" };

export const models: MuseModel[] = [
  {
    slug: "spark",
    name: "Muse Spark",
    shortName: "Spark",
    kind: "hosted",
    group: "reasoning",
    released: "April 8, 2026 (first version); Spark 1.3 on September 2, 2026",
    verifiedAt: "2026-12-14",
    purpose: "Meta's model for agentic and coding work at scale, at a lower cost than Wonder.",
    summary:
      "Muse Spark is Meta's cloud-hosted model for agentic and coding work at scale: software development, computer use, tool calling and long multi-step tasks. Meta's December 2026 launch materials describe the consumer Muse agent as powered by Muse Spark, and it is one of the models available in Muse Code. Developers call it through Meta Model API, an interface that lets their software send requests to the model.",
    howItWorks:
      "Spark runs through Meta Model API and Muse Code. Applications send requests to Meta's hosted service, where the model can plan, call tools, read multimodal inputs and continue across long contexts. Wonder, Spark and Ember accept the same request body on the same endpoints, so moving a workload between them is a model ID change.",
    bestFor: [
      "Software development",
      "Computer use",
      "A lower-cost main loop for agents",
      "Long tasks",
      "Text, image and document processing",
    ],
    capabilities: [
      "Parallel and streamed tool calls",
      "Reasoning that carries across turns",
      "Image, document and video understanding",
      "Search grounding and structured output",
      "OpenAI- and Anthropic-compatible API surfaces",
    ],
    useCases: [
      "Coding agents and repository work",
      "Research and report generation",
      "Browser and desktop automation",
      "Multi-step business workflows",
    ],
    limitations: [
      "Runs in the cloud — requests are processed by Meta. In Standard mode your content is not used for training; Contributor-mode variants are cheaper in exchange for permission to train. No-training is not the same as zero retention.",
      "Meta notes that audio response quality on Spark 1.3 may be degraded; use Spark 1.2 for audio understanding or Voice Transcribe for speech-to-text.",
      "\"max\" reasoning effort is not available on muse-spark-1.2, muse-spark-1.1 or muse-spark-1.3-contributor.",
      "Useful results still depend on good tooling, approvals and review",
    ],
    api: {
      modelIds: ["muse-spark-1.3", "muse-spark-1.2", "muse-spark-1.1"],
      contributorIds: ["muse-spark-1.3-contributor", "muse-spark-1.2-contributor"],
      contextWindow: 1_048_576,
      reasoningEffort: "\"minimal\" to \"max\" on muse-spark-1.3; default \"high\"",
      standard: { input: 1.25, cachedInput: 0.15, output: 4.25 },
      contributor: { input: 0.1, cachedInput: 0.002, output: 0.2 },
      rateLimit: "3,000 requests and 4,000,000 tokens per minute (Contributor variants: 150 RPM, 3,000,000 TPM)",
      endpoints: "Responses, Chat Completions and Messages",
    },
    specs: [
      { label: "Recommended version", value: "muse-spark-1.3" },
      { label: "Availability", value: "Meta Model API · Muse Code · Muse" },
      { label: "Base URL", value: "https://api.meta.ai/v1" },
    ],
    sources: [
      { label: "Introducing Muse Spark (Meta Newsroom)", href: "https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/" },
      { label: "Muse in the EU, powered by Muse Spark", href: "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/" },
      { label: "Developer overview", href: "https://dev.meta.ai/docs/overview/" },
      { label: "Spark 1.3 announcement", href: "https://research.meta.ai/blog/introducing-muse-spark-1-3" },
      { label: "Model capabilities and limitations", href: "https://dev.meta.ai/docs/models" },
      CHOOSE,
      PRICING,
      { label: "Muse Spark model page", href: "https://dev.meta.ai/models/muse-spark" },
      { label: "Meta Model API examples", href: "https://github.com/meta-models/meta-model-cookbook" },
    ],
  },
  {
    slug: "wonder",
    name: "Muse Wonder",
    shortName: "Wonder",
    kind: "hosted",
    group: "reasoning",
    released: "October 12, 2026",
    verifiedAt: "2026-12-08",
    purpose: "Meta's most capable model, for complex software engineering and long-horizon agent work.",
    summary:
      "Muse Wonder is Meta's most capable model, built for complex software engineering and long-horizon agentic work: changes made and verified across many files in a real repository, multi-hour runs that delegate to sub-agents, and parallel tool calls with recovery from errors. It is in preview on Meta Model API and in Muse Code. A higher-capability variant, Muse Wonder Full, is available only inside Muse Code on the Power Usage and Maximum Usage plans.",
    howItWorks:
      "Wonder takes the same requests as Muse Spark on the same Meta Model API endpoints, so switching is a model ID change. Meta introduced two capabilities with the Wonder series: Active Memory, which carries useful information across conversations, and Active Focus, which keeps the model working through hard tasks, trying alternatives and checking in before important actions.",
    bestFor: [
      "Multi-file changes in a real repository",
      "Multi-hour agent runs and sub-agent orchestration",
      "The main loop of a coding agent",
      "Computer use",
    ],
    capabilities: [
      "Reasoning effort from \"minimal\" to \"max\"",
      "Image, video, audio and PDF understanding",
      "Tool calling, structured output and search grounding",
      "Native computer use tool",
      "Delegation to sub-agents with parallel tool calls",
    ],
    useCases: [
      "Run an agent's main loop and hand bounded subtasks to Ember",
      "Plan and carry out a large code migration",
      "Trace a hard bug across many files",
    ],
    limitations: [
      "In preview on Meta Model API.",
      "Standard mode only on Model API: there is no discounted Contributor-mode variant on pay-as-you-go.",
      "Muse Wonder Full cannot be selected through the API — setting reasoning effort to \"max\" on muse-wonder-1.0 does not select it.",
      "Muse Wonder and Wonder Full are not currently available in South Korea.",
      "The highest per-token price of the Muse reasoning models; Meta suggests it when capability matters more than cost.",
    ],
    api: {
      modelIds: ["muse-wonder-1.0"],
      contextWindow: 1_048_576,
      reasoningEffort: "\"minimal\" to \"max\"; default \"max\" (start with \"high\" for agentic coding)",
      standard: { input: 4, cachedInput: 0.2, output: 20 },
      rateLimit: "3,000 requests and 4,000,000 tokens per minute",
      endpoints: "Responses, Chat Completions and Messages",
    },
    specs: [
      { label: "Status", value: "Preview" },
      { label: "Variants", value: "Muse Wonder (Model API and Muse Code) · Muse Wonder Full (Muse Code Power Usage and Maximum Usage plans only)" },
      { label: "Availability", value: "Meta Model API · Muse Code. Meta says Wonder will soon power more of the Muse app, starting with subscribers." },
      { label: "Safety evaluation", value: "Meta's model card rates the unmitigated model \"moderate or lower\" for cybersecurity and loss-of-control risk, with safety post-training and system-level classifiers applied." },
    ],
    sources: [
      { label: "Muse Wonder announcement (Meta AI Research)", href: "https://research.meta.ai/blog/muse-wonder" },
      { label: "Introducing Muse Wonder (Meta Newsroom)", href: "https://about.fb.com/news/2026/10/introducing-muse-wonder-models/" },
      { label: "Muse Wonder documentation", href: "https://dev.meta.ai/docs/muse-wonder" },
      { label: "Muse Wonder model card", href: "https://research.meta.ai/static/muse-wonder-model-card" },
      CHOOSE,
      PRICING,
    ],
  },
  {
    slug: "ember",
    name: "Muse Ember",
    shortName: "Ember",
    kind: "hosted",
    group: "reasoning",
    released: "November 9, 2026; version 1.1 on December 8, 2026",
    verifiedAt: "2026-12-14",
    purpose: "Meta's smallest, most efficient model, for high-volume and repeated work.",
    summary:
      "Muse Ember is the efficient execution model in the Muse family. It is built for bounded work that repeats many times: the sub-agent tasks, tool calls and routing inside larger agent workflows, and the same task run across thousands of images, files or records. Meta pairs it with Spark or Wonder — the larger model plans, and Ember handles the volume. Version 1.1, released December 8, 2026, is Meta's recommended version: it improves agentic tasks, coding subtasks and document and image understanding over 1.0, costs 30% less per input and output token, and charges the same rate at any context length.",
    howItWorks:
      "Ember accepts the same request body as Muse Spark on the same Meta Model API endpoints. Each request picks its model with the model field, so one agent can run Wonder or Spark on its main loop and Ember on sub-agents. Moving from muse-ember-1.0 to muse-ember-1.1 is a model ID change. Ember 1.1 has no long-context rates; Ember 1.0 still bills requests with more than 200K input tokens at higher rates.",
    bestFor: [
      "Sub-agent tasks from a main agent",
      "Tight tool loops and latency-sensitive turns",
      "Classification and routing",
      "Batch work across large collections",
    ],
    capabilities: [
      "Reasoning effort from \"minimal\" to \"max\"",
      "Text, image, video, audio and PDF input",
      "Tool calling, structured output and search grounding",
      "Computer use",
      "Up to 524,288 output tokens",
    ],
    useCases: [
      "Caption and sort a photo library",
      "Extract fields from many documents",
      "Classify and route support tickets",
    ],
    limitations: [
      "For hard single-shot coding problems, knowledge-heavy questions or visual coding, Meta recommends Spark or Wonder.",
      "On muse-ember-1.0, requests over 200K input tokens cost three times more per token for the whole request; muse-ember-1.1 has no such tier.",
      "Standard mode only on Model API; neither version has a Contributor-mode variant.",
      "Benchmark figures are Meta-reported results on Artificial Analysis evaluations; check them against your own tasks.",
    ],
    api: {
      modelIds: ["muse-ember-1.1", "muse-ember-1.0"],
      contextWindow: 1_048_576,
      maxOutput: 524_288,
      reasoningEffort: "\"minimal\" to \"max\"; default \"max\"",
      standard: { input: 0.07, cachedInput: 0.002, output: 0.35 },
      rateLimit: "150 requests and 3,000,000 tokens per minute for muse-ember-1.1 (as of December 14, 2026); 3,000 requests and 4,000,000 tokens per minute for muse-ember-1.0",
      endpoints: "Responses, Chat Completions and Messages",
      olderVersion: {
        modelId: "muse-ember-1.0",
        standard: { input: 0.1, cachedInput: 0.004, output: 0.5 },
        longContext: { aboveInputTokens: 200_000, input: 0.3, cachedInput: 0.012, output: 1.5 },
        rateLimit: "3,000 requests and 4,000,000 tokens per minute",
      },
    },
    specs: [
      { label: "Recommended version", value: "muse-ember-1.1 (December 8, 2026). muse-ember-1.0 (November 9, 2026) remains available." },
      { label: "Availability", value: "Meta Model API · Muse Code pay-as-you-go and every subscription plan · also offered through Google Cloud, Cloudflare, Oracle, OpenCode, OpenRouter, Vercel and Box" },
      { label: "Introductory offer", value: "Meta made muse-ember-1.1 free on Model API from December 8 until 11:59pm Pacific Time on December 15, 2026, rate-limited to 150 requests and 3M tokens per minute. Meta’s developer blog gives the window as December 8–14; the regular rates above apply after it ends." },
      { label: "Published benchmark", value: "Meta reports 40.8 on the Artificial Analysis Intelligence Index for Ember 1.1, at about $0.077 per Index task at maximum reasoning effort, up from 36.1 at about $0.136 for Ember 1.0." },
    ],
    sources: [
      { label: "Muse Ember 1.1 (Meta AI Research)", href: "https://research.meta.ai/blog/muse-ember-1-1" },
      { label: "Build with Muse Ember 1.1 (Meta developer blog)", href: "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1" },
      { label: "Introducing Muse Ember (Meta AI Research)", href: "https://research.meta.ai/blog/muse-ember" },
      { label: "Start building with Muse Ember", href: "https://dev.meta.ai/resources/blog/build-with-muse-ember" },
      { label: "Muse Ember documentation", href: "https://dev.meta.ai/docs/muse-ember" },
      CHOOSE,
      PRICING,
    ],
  },
  {
    slug: "glimmer",
    name: "Muse Glimmer",
    shortName: "Glimmer",
    kind: "open-weight",
    group: "open-weight",
    released: "August 2026",
    verifiedAt: "2026-12-08",
    purpose: "A 30B open-weight model you can run on your own hardware for private and local AI tasks.",
    summary:
      "Muse Glimmer is Meta's 30-billion-parameter open-weight model: its model files are available to download and run yourself. It understands text and images, is distilled from Spark—trained using the larger model—and is released under Apache 2.0 for workflows on your own hardware.",
    howItWorks:
      "Unlike Spark, Glimmer is downloaded and run on your own hardware using a runtime, the software that runs the model (for example vLLM, SGLang, llama.cpp or ExecuTorch). It is not called through Meta Model API.",
    bestFor: [
      "Local AI",
      "Private files and code",
      "Local coding workflows",
      "Tool use on-device",
      "Custom deployments",
    ],
    capabilities: [
      "Multimodal understanding with tool calling",
      "Self-hosted inference",
      "Official local agent examples from Meta",
      "Apache 2.0 open weights",
    ],
    useCases: [
      "Private document assistants",
      "Always-on local agents",
      "Offline-capable tool loops",
      "Workstation and edge deployments",
    ],
    limitations: [
      "Smaller than Spark — not a drop-in replacement for its capabilities on complex tasks",
      "Requires suitable hardware and serving setup",
      "You own security, updates and evaluation for production use",
    ],
    specs: [
      { label: "Size", value: "30B parameters, multimodal (text and image input)" },
      { label: "Context length", value: "131,072+ tokens in the model card; practical capacity depends on runtime and available memory" },
      { label: "Downloads", value: "BF16 weights, GGUF quantizations, ExecuTorch builds, and a 3B companion checkpoint the Hugging Face collection lists as a DFlash drafter" },
      { label: "License", value: "Apache 2.0" },
      { label: "Serving", value: "Your hardware via local runtimes — not via Meta Model API" },
    ],
    sources: [
      { label: "Glimmer documentation", href: "https://dev.meta.ai/docs/muse-glimmer" },
      { label: "Glimmer on Hugging Face", href: "https://huggingface.co/collections/meta-models/muse-glimmer" },
      { label: "Open-source examples", href: "https://github.com/meta-models/meta-oss-cookbook" },
    ],
  },
  {
    slug: "spark-open",
    name: "Muse Spark Open",
    shortName: "Spark Open",
    kind: "open-weight",
    group: "open-weight",
    released: "October 15, 2026",
    verifiedAt: "2026-12-08",
    purpose: "The open-weight release of Muse Spark: 816B parameters for self-hosted agentic and coding work.",
    summary:
      "Muse Spark Open is the open-weight release of Muse Spark, Meta's agentic and coding model. It is a natively multimodal sparse mixture-of-experts model with 816B total parameters, 42B of them active per token, and a 1M-token context window. You can serve it on your own GPUs so every prompt and response stays inside your infrastructure, or call it through a hosted provider.",
    howItWorks:
      "Each token is routed to a small subset of experts, so compute per token tracks the 42B active parameters. Serving still loads all 816B weights into GPU memory, which sets the hardware footprint. Meta documents self-hosting with SGLang or vLLM, and lists hosted inference providers for teams without GPUs.",
    bestFor: [
      "Self-hosted agentic and coding work",
      "Keeping data inside your infrastructure",
      "Post-training and research on a frontier-scale model",
    ],
    capabilities: [
      "Text, image, video and audio input; text output",
      "1,048,576-token context window",
      "Tool calling and reasoning (see Meta's prompting guide)",
      "Trained on data from more than 100 languages",
    ],
    useCases: [
      "Private coding agents on in-house GPUs",
      "Fine-tuning for a specialist domain",
      "Running through an inference provider or gateway",
    ],
    limitations: [
      "Data-center hardware: the full-precision checkpoint needs about 2 TB of GPU memory. This is not a laptop model — see Glimmer for that.",
      "Released under the Muse Model License and Acceptable Use Policy, not Apache 2.0 like Glimmer. Read the license terms before deploying.",
      "No Meta Model API endpoint; use Muse Spark on Model API for a Meta-hosted equivalent.",
      "You own security, updates and evaluation when you self-host.",
    ],
    specs: [
      { label: "Parameters", value: "816B total, 42B active" },
      { label: "Architecture", value: "Sparse mixture-of-experts transformer with built-in perception encoders" },
      { label: "Context window", value: "1,048,576 tokens" },
      { label: "BF16 checkpoint", value: "About 1.65 TB of weights; serves on eight GPUs such as 8 × B300. Budget roughly 2 TB of VRAM including cache and overhead." },
      { label: "NVFP4 checkpoint", value: "About 537 GB of weights (mostly 4-bit); serves on a single 4-GPU NVIDIA Blackwell node." },
      { label: "License", value: "Muse Model License, plus Meta's Acceptable Use Policy" },
      { label: "Hugging Face IDs", value: "meta-models/Muse-Spark-Open-816B-A42B · meta-models/Muse-Spark-Open-816B-A42B-NVFP4" },
      { label: "Hosted providers at launch", value: "Model catalogs from Amazon SageMaker AI, Google Cloud and Microsoft Foundry; inference from Baseten, Fireworks AI, Groq, Modal, Nebius and Together AI; OpenRouter as a gateway" },
    ],
    sources: [
      { label: "Introducing Muse Spark Open (Meta AI Research)", href: "https://research.meta.ai/blog/muse-spark-open" },
      { label: "Muse Spark Open documentation", href: "https://dev.meta.ai/docs/muse-spark-open" },
      { label: "Muse Spark Open model card", href: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B" },
      { label: "Muse Model License", href: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B/blob/main/LICENSE.md" },
      { label: "Muse Spark Open cookbook (GitHub)", href: "https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-spark" },
    ],
  },
  {
    slug: "image",
    name: "Muse Image",
    shortName: "Image",
    kind: "media",
    group: "media",
    released: "July 7, 2026",
    verifiedAt: "2026-12-08",
    purpose: "Image generation and editing for applications and creative workflows.",
    summary:
      "Muse Image generates and edits images through Meta Model API, an interface that lets software request model outputs, including refinement across multiple requests.",
    howItWorks:
      "Applications call Meta Model API image endpoints with the same authentication as Spark. Results can be refined across turns.",
    bestFor: [
      "Product and marketing imagery",
      "Iterative visual editing",
      "Programmatic image pipelines",
      "UI and mock concepts",
    ],
    capabilities: [
      "Text-to-image generation",
      "Image editing",
      "Multi-turn refinement with multiple reference images",
      "Automatic reference search and code-assisted layouts, with controls to restrict tools",
      "Shared auth and base URL with Spark",
    ],
    useCases: [
      "Ad and product variants",
      "Story or character continuity",
      "Application-generated assets",
    ],
    limitations: [
      "Not a substitute for a design system or brand guidelines",
      "Output rights and data use depend on API terms",
      "Meta notes Muse Image is not currently available in India, including in Muse Code subscriptions.",
    ],
    meters: [{ label: "Images", unit: "image", price: 0.01, per: 1 }],
    specs: [
      { label: "Model ID", value: "muse-image-1.0" },
      { label: "API pricing", value: "$0.01 per successfully generated and returned image, including built-in web and image search. Images removed by safety filtering are not billed." },
      { label: "Rate limit", value: "150 requests per minute" },
      { label: "Availability", value: "Meta Model API · Muse Code subscriptions · Meta AI apps" },
      { label: "Endpoints", value: "Responses and image generation" },
    ],
    sources: [
      { label: "Image generation guide", href: "https://dev.meta.ai/docs/image-generation" },
      { label: "Introducing Muse Image", href: "https://about.fb.com/news/2026/07/introducing-muse-image-meta-ai/" },
      PRICING,
    ],
  },
  {
    slug: "voice",
    name: "Muse Voice",
    shortName: "Voice",
    kind: "speech",
    group: "media",
    verifiedAt: "2026-12-08",
    purpose: "Speech recognition for applications, meetings and voice interfaces.",
    summary:
      "Muse Voice Transcribe is Meta's speech-to-text model. Applications access it through Model API, an interface for sending audio and receiving text, with streaming and file transcription, speaker labels and detection of speech turns.",
    howItWorks:
      "Audio is sent to Meta Model API over realtime WebSocket or file upload endpoints. The model returns transcript text with turn-level timing and optional speaker labels.",
    bestFor: [
      "Voice interfaces",
      "Meeting transcription",
      "Call and contact-center transcripts",
      "Live captioning and dictation",
    ],
    capabilities: [
      "Streaming and recorded-file transcription",
      "Speaker diarization",
      "Voice activity detection and endpointing",
      "Keyword and context biasing",
      "Multiple languages with code-switching",
    ],
    useCases: [
      "Agent voice input",
      "Searchable meeting notes",
      "Accessibility captioning",
    ],
    limitations: [
      "Speech-to-text only — no text-to-speech in this model",
      "Turn-level timestamps, not word-level",
      "Separate from the voice conversations and expressive avatars in the Muse app, which have no developer API",
    ],
    meters: [{ label: "Audio", unit: "hour", price: 0.18, per: 1 }],
    specs: [
      { label: "Model ID", value: "muse-voice-transcribe-1.0" },
      { label: "API pricing", value: "$0.18 per hour of processed audio; streaming and file transcription share the rate." },
      { label: "Limits", value: "256 concurrent streams; 16,000 streams per hour" },
      { label: "Availability", value: "Meta Model API" },
    ],
    sources: [
      { label: "Speech-to-text guide", href: "https://dev.meta.ai/docs/speech-to-text" },
      { label: "Developer overview", href: "https://dev.meta.ai/docs/overview/" },
      PRICING,
    ],
  },
  {
    slug: "sam",
    name: "Segment Anything Model 3.1",
    shortName: "SAM 3.1",
    kind: "vision",
    group: "media",
    released: "September 18, 2026 (on Meta Model API)",
    verifiedAt: "2026-12-08",
    purpose: "Find, segment and track objects in images and video through Meta Model API.",
    summary:
      "Segment Anything Model (SAM) is Meta's segmentation model family, originally released as open research models. Its latest version, SAM 3.1, is hosted on Meta Model API alongside the Muse models, though it is not part of the Muse brand. Send an image or video with a short phrase such as \"yellow school bus\", and it returns every match as a box and a pixel mask; or mark objects with boxes, points or masks and it tracks them through a video.",
    howItWorks:
      "SAM 3.1 uses the same Responses API, base URL and Bearer key as the reasoning models. One request names one concept. It returns geometry, not descriptions, so Meta suggests pairing it with a reasoning model: let Wonder, Spark or Ember interpret a scene and decide what to segment, then send that phrase to SAM 3.1 for the masks.",
    bestFor: [
      "Image editing masks",
      "Counting and measuring objects",
      "Tracking objects across video",
    ],
    capabilities: [
      "Text-phrase prompts or box, point and mask prompts",
      "Images and video in one model",
      "Tracking forward, backward or both ways through a clip",
      "Streaming results frame by frame",
    ],
    useCases: [
      "Remove, blur or replace a background",
      "Measure area or count instances in photos and scans",
      "Build highlight or redaction features for video",
    ],
    limitations: [
      "One concept per request; send several requests to segment several object types.",
      "Returns boxes and masks — use a reasoning model for captions or answers about a scene.",
      "Each video request is billed for at least 50 frames.",
    ],
    meters: [
      { label: "Images", unit: "image", price: 2.5, per: 1000 },
      { label: "Video frames", unit: "frame", price: 0.2, per: 1000, minimumPerRequest: 50 },
    ],
    specs: [
      { label: "Model ID", value: "sam-3.1" },
      { label: "Endpoint", value: "POST /v1/responses on https://api.meta.ai/v1" },
      { label: "Input", value: "Short noun phrase, or boxes, points and masks; image, or MP4/MOV video encoded with H.264, H.265 or MPEG-4" },
      { label: "Output", value: "Boxes and pixel masks, with tracks across video frames" },
      { label: "API pricing", value: "$2.50 per 1,000 images; $0.20 per 1,000 video frames (minimum 50 frames per video request)" },
      { label: "Rate limit", value: "3,000 requests per minute" },
    ],
    sources: [
      { label: "Segmentation with SAM (Meta docs)", href: "https://dev.meta.ai/docs/sam/overview" },
      { label: "SAM 3.1 on Meta Model API (Meta for Developers)", href: "https://x.com/MetaforDevs/status/2100993422865944967" },
      PRICING,
    ],
  },
  {
    slug: "video",
    name: "Muse Video",
    shortName: "Video",
    kind: "upcoming",
    group: "media",
    released: "Previewed July 7, 2026",
    verifiedAt: "2026-12-08",
    purpose: "Video-generation technology with native audio in Meta's Muse media family.",
    summary:
      "Meta previewed Muse Video with native audio on July 7, 2026. That announcement describes a planned creator capability; as of December 8, 2026 Meta has not announced a public launch or a developer API.",
    howItWorks:
      "The preview describes audiovisual generation. Confirm current access and integration options before planning a product around it.",
    bestFor: ["Creator media planning", "Future audiovisual applications"],
    capabilities: ["High-fidelity video (announced)", "Native audio (announced)"],
    useCases: ["Creative previews when generally available"],
    limitations: [
      "Current access is not established by the preview announcement",
      "Not listed among the models on Meta Model API",
    ],
    specs: [
      { label: "Status", value: "Preview / roadmap" },
      { label: "Family", value: "Muse media models" },
    ],
    sources: [
      { label: "Image and Video announcement", href: "https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/" },
      { label: "Models on Meta Model API", href: "https://dev.meta.ai/docs/models" },
    ],
  },
];

export function getModel(slug: string): MuseModel | undefined {
  return models.find((m) => m.slug === slug);
}

export { WEB_SEARCH_NOTE };
