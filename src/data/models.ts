export type ModelKind = "hosted" | "open-weight" | "media" | "speech" | "vision" | "device";

/** Where an entry sits on /explore. */
export type CatalogGroup = "reasoning" | "open-weight" | "media" | "software";

export type Source = { label: string; href: string };
export type Fact = { label: string; value: string; href?: string };

/** Per-million-token prices in US dollars. */
export type TokenPrice = { input: number; cachedInput: number; output: number };

/**
 * Structured Meta Model API facts for token-billed models. These drive the
 * detail rows, the comparison tables and the pricing calculator, so a price
 * change is made once, here.
 */
export type ApiFacts = {
  modelIds: string[];
  contextWindow: number;
  maxOutput?: number;
  /** Thinking levels the model accepts, and the one it uses unless you set another. */
  thinking: { range: string; default: string; note?: string };
  standard: TokenPrice;
  /** Higher rates once a request's input exceeds `aboveInputTokens`. */
  longContext?: TokenPrice & { aboveInputTokens: number };
  rateLimit: string;
  endpoints: string;
  /** An older model ID that stays available at different prices, e.g. Ember 1.0. */
  olderVersion?: { modelId: string; standard: TokenPrice; longContext?: TokenPrice & { aboveInputTokens: number } };
};

/** A non-token price, e.g. $2.50 per 1,000 images. Drives the pricing calculator. */
export type Meter = {
  label: string; unit: string; price: number; per: number;
  minimumPerRequest?: number;
  /** Amount the calculator starts with; 0 for optional extras. */
  start: number;
};

/** A subscription plan, e.g. a Muse Code tier. */
export type Plan = { name: string; monthly: number; usage: string; adds?: string };

/** An extra block on a product page, e.g. "How to get it". */
export type PageSection = {
  id: string;
  title: string;
  intro?: string;
  steps?: string[];
  rows?: Fact[];
  list?: string[];
  note?: string;
};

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
  /** One line for cards, tables and search. */
  purpose: string;
  /** Short price for cards and tables, when the numbers below would read badly. */
  price?: string;
  /** The line under the page title. */
  headline: string;
  /** Answers people look for first: price, where, how to get it. */
  facts: Fact[];
  /** What it is, in one or two short paragraphs. */
  summary: string[];
  canDo: { title: string; detail: string }[];
  sections?: PageSection[];
  /** Things to know before relying on it. */
  limitations: string[];
  api?: ApiFacts;
  meters?: Meter[];
  plans?: Plan[];
  specs: Fact[];
  sources: Source[];
};

export const WEB_SEARCH_PRICE_PER_1000 = 2.5;
export const WEB_SEARCH_NOTE = "Web searches the model runs cost $2.50 per 1,000 on top.";
const PRICING: Source = { label: "API prices and limits", href: "https://dev.meta.ai/docs/pricing-rate-limits" };
const CHOOSE: Source = { label: "Choose a model (Meta)", href: "https://dev.meta.ai/docs/choose-a-model" };
const MODELS: Source = { label: "All models (Meta)", href: "https://dev.meta.ai/docs/models" };
const CHECKED = "2026-12-26";
const LIMIT = "3,000 requests and 4,000,000 tokens per minute";
const ENDPOINTS = "Responses, Chat Completions and Messages";

export const models: MuseModel[] = [
  {
    slug: "spark",
    name: "Muse Spark",
    shortName: "Spark",
    kind: "hosted",
    group: "reasoning",
    released: "April 8, 2026; version 1.3 on September 2, 2026",
    verifiedAt: CHECKED,
    purpose: "Meta’s main model for coding and multi-step work. Cheaper than Wonder.",
    headline: "Meta’s main model for coding and multi-step work, and the one behind the Muse app.",
    facts: [
      { label: "Price", value: "$1.25 in and $4.25 out per million tokens" },
      { label: "Where to use it", value: "Meta’s API and Muse Code; it also runs the Muse app" },
      { label: "Latest version", value: "1.3 (muse-spark-1.3)" },
    ],
    summary: [
      "Muse Spark is the model most of Muse is built on. It writes and fixes code, reads images, video, audio and PDFs, uses tools, and keeps going through long jobs with many steps.",
      "You can call it from your own app through Meta’s API or pick it inside Muse Code. If you just use the Muse app, it is already doing the work for you.",
    ],
    canDo: [
      { title: "Write and fix code", detail: "Read a project, make a change and run the tests." },
      { title: "Use a computer", detail: "Look at a screen, then click and type to get a job done." },
      { title: "Search the web", detail: "Look things up while it answers." },
      { title: "Read files and media", detail: "Work from images, video, audio and PDFs as well as text." },
    ],
    limitations: [
      "It runs on Meta’s servers. Meta says content sent through the API is not used to train its models.",
      "The cheaper “contributor” versions of Spark, which let Meta train on your requests, left the API on December 16, 2026. Requests to them now fail; use the normal version, or Ember if you need a lower price.",
      "For working with audio, Meta suggests version 1.2 rather than 1.3.",
    ],
    api: {
      modelIds: ["muse-spark-1.3", "muse-spark-1.2", "muse-spark-1.1"],
      contextWindow: 1_048_576,
      thinking: { range: "minimal to max", default: "high", note: "“max” works on version 1.3 only" },
      standard: { input: 1.25, cachedInput: 0.15, output: 4.25 },
      rateLimit: LIMIT,
      endpoints: ENDPOINTS,
    },
    specs: [
      { label: "API address", value: "https://api.meta.ai/v1" },
    ],
    sources: [
      { label: "Introducing Muse Spark (Meta)", href: "https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/" },
      { label: "Muse Spark 1.3 (Meta)", href: "https://research.meta.ai/blog/introducing-muse-spark-1-3" },
      { label: "Meta’s 2026 highlights: Spark powers Muse", href: "https://about.fb.com/news/2026/12/meta-2026-highlights-ai-glasses-data-centers-muse-youth-well-being/" },
      { label: "Muse Spark model page", href: "https://dev.meta.ai/models/muse-spark" },
      MODELS,
      CHOOSE,
      PRICING,
    ],
  },
  {
    slug: "wonder",
    name: "Muse Wonder",
    shortName: "Wonder",
    kind: "hosted",
    group: "reasoning",
    released: "October 12, 2026",
    verifiedAt: CHECKED,
    purpose: "Meta’s most capable model, for the hardest and longest jobs.",
    headline: "Meta’s most capable model, for big code changes and jobs that run for hours.",
    facts: [
      { label: "Price", value: "$4 in and $20 out per million tokens" },
      { label: "Where to use it", value: "Meta’s API (preview) and Muse Code" },
      { label: "Wonder Full", value: "Only in Muse Code, on the $50 and $200 plans" },
    ],
    summary: [
      "Muse Wonder is the strongest model Meta offers. It is made for work where a mistake is expensive: changing many files in a real project, planning a long job, handing parts of it to smaller models and checking the result.",
      "Muse Wonder Full is a stronger version again. You can’t call it from the API. It comes only with the two bigger Muse Code plans.",
    ],
    canDo: [
      { title: "Change a large project", detail: "Edit many files, follow detailed instructions and check its own work." },
      { title: "Run for hours", detail: "Plan a long job and hand smaller parts to other models." },
      { title: "Recover from mistakes", detail: "Notice a failed step and try another way." },
      { title: "Use a computer", detail: "Work from screenshots with clicks and typing." },
    ],
    limitations: [
      "It is still a preview on the API, so details can change.",
      "It costs the most. Try Spark first and move up only if the results fall short.",
      "Setting its thinking level to “max” does not turn it into Wonder Full.",
      "Wonder and Wonder Full are not available in South Korea.",
    ],
    api: {
      modelIds: ["muse-wonder-1.0"],
      contextWindow: 1_048_576,
      thinking: { range: "minimal to max", default: "max", note: "Meta suggests starting with “high” for coding" },
      standard: { input: 4, cachedInput: 0.2, output: 20 },
      rateLimit: LIMIT,
      endpoints: ENDPOINTS,
    },
    specs: [
      { label: "In the Muse app", value: "Meta says Wonder will power more of the app over time, starting with paying subscribers." },
    ],
    sources: [
      { label: "Muse Wonder announcement (Meta)", href: "https://research.meta.ai/blog/muse-wonder" },
      { label: "Introducing Muse Wonder (Meta Newsroom)", href: "https://about.fb.com/news/2026/10/introducing-muse-wonder-models/" },
      { label: "Muse Wonder documentation", href: "https://dev.meta.ai/docs/muse-wonder" },
      { label: "Muse Wonder safety report (model card)", href: "https://research.meta.ai/static/muse-wonder-model-card" },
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
    verifiedAt: CHECKED,
    purpose: "Meta’s cheapest model, for small jobs you repeat many times.",
    headline: "Meta’s cheapest model, for small jobs you repeat thousands of times.",
    facts: [
      { label: "Price", value: "$0.07 in and $0.35 out per million tokens" },
      { label: "Where to use it", value: "Meta’s API and every Muse Code plan" },
      { label: "Latest version", value: "1.1 (muse-ember-1.1)" },
    ],
    summary: [
      "Muse Ember is small, fast and cheap. Use it for clear, short jobs: sorting messages, pulling fields out of documents, captioning photos, or doing the simple steps a bigger model hands over.",
      "Version 1.1 costs 30% less than 1.0 and charges the same rate however long the request is.",
    ],
    canDo: [
      { title: "Sort and label", detail: "Put thousands of messages, photos or records into groups." },
      { title: "Pull out details", detail: "Read invoices, forms or PDFs and return the fields you need." },
      { title: "Do the small steps", detail: "Take simple tasks from Wonder or Spark so they cost less." },
      { title: "Handle long documents", detail: "Read very long inputs without a higher price on version 1.1." },
    ],
    limitations: [
      "For hard coding problems or questions that need deep knowledge, Meta suggests Spark or Wonder.",
      "Version 1.0 is still available but costs more, and three times more again for requests over 200,000 tokens.",
    ],
    api: {
      modelIds: ["muse-ember-1.1", "muse-ember-1.0"],
      contextWindow: 1_048_576,
      maxOutput: 524_288,
      thinking: { range: "minimal to max", default: "max" },
      standard: { input: 0.07, cachedInput: 0.002, output: 0.35 },
      rateLimit: LIMIT,
      endpoints: ENDPOINTS,
      olderVersion: {
        modelId: "muse-ember-1.0",
        standard: { input: 0.1, cachedInput: 0.004, output: 0.5 },
        longContext: { aboveInputTokens: 200_000, input: 0.3, cachedInput: 0.012, output: 1.5 },
      },
    },
    specs: [],
    sources: [
      { label: "Muse Ember 1.1 (Meta)", href: "https://research.meta.ai/blog/muse-ember-1-1" },
      { label: "Introducing Muse Ember (Meta)", href: "https://research.meta.ai/blog/muse-ember" },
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
    released: "August 2026; version 1.5 on December 18, 2026",
    verifiedAt: CHECKED,
    purpose: "A free model you download and run on your own computer.",
    headline: "A free Muse model you download and run on your own computer.",
    facts: [
      { label: "Price", value: "Free to download and use" },
      { label: "What you need", value: "A Mac with Apple silicon, or a PC with a recent graphics card" },
      { label: "Latest version", value: "1.5, released December 18, 2026" },
    ],
    summary: [
      "Muse Glimmer runs on your machine instead of Meta’s servers, so your files stay with you and there is no bill per request. Once it is downloaded, it works offline.",
      "Version 1.5 can read video as well as text and images, and can take in about a million tokens at once, or roughly eight novels of text. Version 1.0 is still available.",
    ],
    canDo: [
      { title: "Keep files private", detail: "Ask about documents, code or photos without sending them anywhere." },
      { title: "Work offline", detail: "Use it on a plane or on a network with no internet." },
      { title: "Help you code", detail: "Connect it to Muse Code, OpenCode and other coding tools." },
      { title: "Build on it freely", detail: "The Apache 2.0 license allows commercial use and changes." },
    ],
    limitations: [
      "It is smaller than Spark and Wonder, so expect weaker answers on hard tasks.",
      "Meta says a compressed version can use its full memory on a machine with 32 GB of RAM. Its own demo used a 64 GB MacBook Pro.",
      "Reading images in llama.cpp or vLLM needs a patch for version 1.5. Meta’s own app, Muse Inference, needs none.",
      "You look after updates and security yourself.",
    ],
    specs: [
      { label: "Size", value: "30 billion parameters" },
      { label: "Reads", value: "Text, images and video (1.5); text and images (1.0)" },
      { label: "Context window", value: "1,048,576 tokens (1.5); 131,072 tokens by default (1.0)" },
      { label: "Download size", value: "About 16 to 19 GB compressed, or 60 GB at full size" },
      { label: "License", value: "Apache 2.0" },
      { label: "Runs with", value: "Muse Inference, llama.cpp, vLLM, SGLang and Hugging Face Transformers" },
    ],
    sources: [
      { label: "Muse Glimmer 1.5 (Meta)", href: "https://research.meta.ai/blog/muse-glimmer-1-5" },
      { label: "Muse Glimmer documentation", href: "https://dev.meta.ai/docs/muse-glimmer" },
      { label: "Run it with Muse Inference", href: "https://dev.meta.ai/docs/muse-glimmer/muse-inference" },
      { label: "Downloads and sizes", href: "https://dev.meta.ai/docs/muse-glimmer/get-the-model" },
      { label: "Glimmer on Hugging Face", href: "https://huggingface.co/collections/meta-models/muse-glimmer" },
    ],
  },
  {
    slug: "spark-open",
    name: "Muse Spark Open",
    shortName: "Spark Open",
    kind: "open-weight",
    group: "open-weight",
    released: "October 15, 2026",
    verifiedAt: CHECKED,
    purpose: "The downloadable version of Spark, for companies with their own servers.",
    headline: "The downloadable version of Spark, for companies with their own servers.",
    facts: [
      { label: "Price", value: "Free to download; you pay for the servers" },
      { label: "What you need", value: "A server with at least four data-center graphics cards" },
      { label: "License", value: "Muse Model License, with Meta’s usage rules" },
    ],
    summary: [
      "Muse Spark Open lets a company run Spark on its own servers, so nothing it sends to the model leaves the building. It reads text, images, video and audio.",
      "It is far too big for a laptop or a single desktop. If you want a model at home, use Glimmer. If you don’t want to run servers, several cloud providers host Spark Open for you.",
    ],
    canDo: [
      { title: "Keep data in-house", detail: "Every request and answer stays on servers you control." },
      { title: "Read more than text", detail: "Take in images, video and audio along with written input." },
      { title: "Train it further", detail: "Adapt the model to your own field with your own data." },
    ],
    limitations: [
      "The smaller download is about 537 GB; the full one is about 1.65 TB and needs roughly 2 TB of graphics memory.",
      "The license is not the same as Glimmer’s Apache 2.0. Read it before you use the model in a product.",
      "You look after updates, security and testing yourself.",
    ],
    specs: [
      { label: "Size", value: "816 billion parameters, 42 billion used at a time" },
      { label: "Context window", value: "1,048,576 tokens" },
      { label: "Full download (BF16)", value: "About 1.65 TB; runs on eight cards such as the NVIDIA B300" },
      { label: "Smaller download (NVFP4)", value: "About 537 GB; runs on one machine with four NVIDIA Blackwell cards" },
      { label: "License", value: "Muse Model License, plus Meta’s Acceptable Use Policy" },
      { label: "Hosted by", value: "Baseten, Fireworks AI, Groq, Modal, Nebius and Together AI; also listed by Amazon SageMaker AI, Google Cloud, Microsoft Foundry and OpenRouter" },
    ],
    sources: [
      { label: "Introducing Muse Spark Open (Meta)", href: "https://research.meta.ai/blog/muse-spark-open" },
      { label: "Muse Spark Open documentation", href: "https://dev.meta.ai/docs/muse-spark-open" },
      { label: "Muse Model License", href: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B/blob/main/LICENSE.md" },
      { label: "Download page (Hugging Face)", href: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B" },
    ],
  },
  {
    slug: "image",
    name: "Muse Image",
    shortName: "Image",
    kind: "media",
    group: "media",
    released: "July 7, 2026; version 2 on December 16, 2026",
    verifiedAt: CHECKED,
    purpose: "Makes and edits pictures, with words you can read in them.",
    headline: "Make a picture from a description, or change one you already have.",
    facts: [
      { label: "Price", value: "$0.01 per image on the API" },
      { label: "Where to use it", value: "Muse, Meta AI, Instagram, WhatsApp, Messenger, Muse Code and the API" },
      { label: "Latest version", value: "Muse Image 2, released December 16, 2026" },
    ],
    summary: [
      "Muse Image 2 is Meta’s newest picture model. It is better at spelling words inside an image, and it keeps the same person or product looking the same from one picture to the next.",
      "Describe what you want, or give it up to 10 pictures and say how to combine or change them.",
    ],
    canDo: [
      { title: "Create from words", detail: "Photos, posters, diagrams and pictures for websites or products." },
      { title: "Edit a photo", detail: "Say what to change and the rest stays the same." },
      { title: "Combine pictures", detail: "Put the person from one image in the place from another." },
      { title: "Prepare a video", detail: "Design characters and first frames for Muse Video 2." },
    ],
    limitations: [
      "It refuses pictures of A-list celebrities, national politicians and well-known film characters.",
      "Version 2 doesn’t remember earlier requests on the API. Send the edited picture back with your next change.",
      "Meta’s help page says Muse Image is not available in Muse Code subscriptions in India.",
    ],
    meters: [{ label: "Images", unit: "image", price: 0.01, per: 1, start: 1000 }],
    specs: [
      { label: "Model ID", value: "muse-image-2.0 (muse-image-1.0 is still available)" },
      { label: "API pricing", value: "$0.01 per image returned, for both versions" },
      { label: "Rate limit", value: "150 requests per minute" },
      { label: "Largest size", value: "About 4.6 million pixels, such as 2848 × 1600" },
      { label: "Pictures per request", value: "1 to 10" },
      { label: "Endpoints", value: "Image generations and image edits. Version 1 also works on Responses." },
    ],
    sources: [
      { label: "Muse Image 2 and Video 2 announcement (Meta)", href: "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/" },
      { label: "Muse Image guide", href: "https://dev.meta.ai/docs/muse-image" },
      PRICING,
    ],
  },
  {
    slug: "video",
    name: "Muse Video",
    shortName: "Video",
    kind: "media",
    group: "media",
    released: "December 16, 2026 (Muse Video 2)",
    verifiedAt: CHECKED,
    purpose: "Makes and edits short videos with sound.",
    headline: "Make short videos with sound from a description, pictures or another clip.",
    facts: [
      { label: "Price", value: "$0.08 per second of video on the API" },
      { label: "Where to use it", value: "The Muse app, Instagram, Edits, Muse Code and the API" },
      { label: "Clip length", value: "4 to 30 seconds, with sound" },
    ],
    summary: [
      "Meta showed Muse Video in July. Version 2, from December 16, is the first one people can use. It makes clips with speech, sound effects and music, and can keep the same character from one clip to the next.",
      "A 10-second clip costs $0.80 on the API and usually takes one to four minutes to make.",
    ],
    canDo: [
      { title: "Create a clip", detail: "Describe the scene, or give it up to 20 pictures to follow." },
      { title: "Continue a clip", detail: "Pick up from the last frame to build a longer story." },
      { title: "Edit a video", detail: "Change the style, add or remove something, or move the camera." },
      { title: "Use a voice or song", detail: "Match a voice or reuse a piece of audio you provide." },
    ],
    limitations: [
      "The API makes 720p video only.",
      "It refuses A-list celebrities, national politicians and well-known film characters.",
      "Voices can change a little from one clip to the next.",
      "Videos and pictures made in Muse or Meta AI carry an invisible mark, so Meta’s apps can label them as made with AI.",
      "Meta keeps a finished video for 30 days, so download it before then.",
    ],
    meters: [
      { label: "Video made", unit: "second", price: 0.08, per: 1, start: 300 },
      { label: "Your own video sent in", unit: "second", price: 0.08, per: 1, start: 0 },
    ],
    specs: [
      { label: "Model ID", value: "muse-video-2.0" },
      { label: "API pricing", value: "$0.08 per second of video made. If you send in a video to edit or continue, each second of it costs $0.08 too. Sound and pictures are included." },
      { label: "Shapes", value: "16:9, 9:16, 4:3, 3:4, 1:1 and 21:9" },
      { label: "File", value: "MP4 at 24 frames per second" },
      { label: "Rate limit", value: "20 requests per minute" },
      { label: "Endpoint", value: "Videos. You start a job, check it, then download the clip." },
    ],
    sources: [
      { label: "Muse Image 2 and Video 2 announcement (Meta)", href: "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/" },
      { label: "Muse Video 2 and Image 2 (Meta research)", href: "https://research.meta.ai/blog/muse-video2-and-image2" },
      { label: "Muse Video guide", href: "https://dev.meta.ai/docs/muse-video" },
      PRICING,
    ],
  },
  {
    slug: "voice",
    name: "Muse Voice",
    shortName: "Voice",
    kind: "speech",
    group: "media",
    released: "Realtime Voice on December 17, 2026",
    verifiedAt: CHECKED,
    price: "$0.18 an hour for speech to text, $0.02 a minute to talk back",
    purpose: "Two voice models: one turns speech into text, one talks back.",
    headline: "Two voice models for apps: one writes down what people say, one talks back.",
    facts: [
      { label: "Speech to text", value: "$0.18 per hour of audio" },
      { label: "Talking back", value: "$0.02 per minute of conversation" },
      { label: "Where to use it", value: "Meta’s API. The Muse app has its own voice mode." },
    ],
    summary: [
      "Muse Voice Transcribe turns live speech or a recording into text and can label who is speaking. It handles 25 languages.",
      "Muse Realtime Voice is newer, from December 17. It holds a spoken conversation in 11 languages with a choice of more than 200 voices, and can pass a request to your own software while it keeps talking.",
    ],
    canDo: [
      { title: "Write up a meeting", detail: "Get text with each speaker marked A, B and so on." },
      { title: "Caption live speech", detail: "Show words on screen while someone is talking." },
      { title: "Answer calls", detail: "Let customers talk to your service and get spoken replies." },
      { title: "Learn your words", detail: "Give it product names or places so it spells them right." },
    ],
    limitations: [
      "Transcribe gives the time of each turn, not of each word.",
      "Realtime Voice charges for the whole time a call is connected, silence included.",
      "On its own, Realtime Voice can’t look things up, so it can make up live details such as the weather. Connect it to a search or your own system for that.",
    ],
    meters: [
      { label: "Speech to text", unit: "hour", price: 0.18, per: 1, start: 100 },
      { label: "Talking back", unit: "minute", price: 0.02, per: 1, start: 1000 },
    ],
    specs: [
      { label: "Model IDs", value: "muse-voice-transcribe-1.0 and muse-realtime-voice-1.0" },
      { label: "API pricing", value: "Transcribe: $0.18 per hour of audio, live or recorded. Realtime Voice: $0.02 per minute connected, plus the normal price of any other model it calls." },
      { label: "Transcribe limits", value: "256 streams at once and 16,000 an hour" },
      { label: "Realtime Voice languages", value: "English, French, German, Spanish, Portuguese, Italian, Mandarin, Japanese, Korean, Hindi and Malay" },
    ],
    sources: [
      { label: "Muse Realtime Voice (Meta)", href: "https://research.meta.ai/blog/muse-realtime-voice" },
      { label: "Realtime Voice guide", href: "https://dev.meta.ai/docs/muse-realtime-voice" },
      { label: "Speech-to-text guide", href: "https://dev.meta.ai/docs/speech-to-text" },
      PRICING,
    ],
  },
  {
    slug: "sam",
    name: "Segment Anything Model 3.1",
    shortName: "SAM 3.1",
    kind: "vision",
    group: "media",
    released: "September 18, 2026 (on Meta’s API)",
    verifiedAt: CHECKED,
    purpose: "Finds and outlines objects in photos and video.",
    headline: "Name an object, and it finds and outlines every one in a photo or video.",
    facts: [
      { label: "Price", value: "$2.50 per 1,000 images; $0.20 per 1,000 video frames" },
      { label: "Where to use it", value: "Meta’s API" },
      { label: "Model ID", value: "sam-3.1" },
    ],
    summary: [
      "SAM 3.1 is Meta’s tool for picking objects out of a picture. Send a photo with a phrase such as “yellow school bus” and it returns the exact outline of each one. In video, it follows them from frame to frame.",
      "It isn’t part of the Muse name, but it uses the same API and key, and works well next to the Muse models.",
    ],
    canDo: [
      { title: "Cut out a subject", detail: "Remove, blur or replace the background of a photo." },
      { title: "Count and measure", detail: "Count items on a shelf or measure an area in a scan." },
      { title: "Follow something in video", detail: "Track a person or object to highlight or hide it." },
    ],
    limitations: [
      "Ask for one kind of object per request.",
      "It gives you outlines, not descriptions. Use Spark or Ember to ask what is in a picture.",
      "Each video request is billed for at least 50 frames.",
    ],
    meters: [
      { label: "Images", unit: "image", price: 2.5, per: 1000, start: 1000 },
      { label: "Video frames", unit: "frame", price: 0.2, per: 1000, minimumPerRequest: 50, start: 0 },
    ],
    specs: [
      { label: "Video files", value: "MP4 or MOV" },
      { label: "API pricing", value: "$2.50 per 1,000 images; $0.20 per 1,000 video frames, with at least 50 frames billed per video" },
      { label: "Rate limit", value: "3,000 requests per minute" },
      { label: "Endpoint", value: "Responses" },
    ],
    sources: [
      { label: "SAM 3.1 guide (Meta)", href: "https://dev.meta.ai/docs/sam/overview" },
      PRICING,
    ],
  },
];

export function getModel(slug: string): MuseModel | undefined {
  return models.find((m) => m.slug === slug);
}
