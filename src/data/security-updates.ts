export type UpdateCategory =
  | "models"
  | "developer-tools"
  | "muse"
  | "research"
  | "devices"
  | "security";

export type MuseUpdate = {
  id: string;
  date: string;
  title: string;
  summary: string;
  category: UpdateCategory[];
  href?: string;
};

export const updates: MuseUpdate[] = [
  {
    id: "asia-pacific-launch",
    date: "December 10, 2026",
    title: "Muse launches in South Korea, Taiwan, Hong Kong and New Zealand",
    summary: "Muse became available in South Korea, Taiwan, Hong Kong and New Zealand on December 10 local time, with local connector partners in each market. In New Zealand it launched on iOS, Android, a Mac app and muse.ai, with voice conversations and spaces from day one.",
    category: ["muse"],
    href: "https://tokenpost.com/news/technology/72045",
  },
  {
    id: "gulf-launch",
    date: "December 10, 2026",
    title: "Muse launches in the UAE, Saudi Arabia and four more Gulf states",
    summary: "Muse reached its first Middle East markets: the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, with Arabic support and local partners for tasks such as groceries and rides. Trackers also report a launch in Norway the same week.",
    category: ["muse"],
    href: "https://thenationalnews.com/future/technology/2026/12/10/meta-launches-muse-personal-ai-agent-in-the-uae",
  },
  {
    id: "messenger-facebook",
    date: "December 9, 2026",
    title: "Muse comes to Messenger and Facebook",
    summary: "Muse became available in the Messenger app and in Messenger on Facebook, adding to WhatsApp and Instagram DMs, so people can hand it tasks from their chats. It still asks before sending messages or buying things.",
    category: ["muse"],
    href: "https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger",
  },
  {
    id: "muse-ember-1-1",
    date: "December 8, 2026",
    title: "Muse Ember 1.1: cheaper, with no long-context surcharge",
    summary: "Meta released Muse Ember 1.1 (muse-ember-1.1) on Meta Model API and in Muse Code. It costs $0.07 input, $0.002 cached input and $0.35 output per million tokens at any context length, 30% less than Ember 1.0, whose higher rate above 200K input tokens it drops. Meta reports better agentic, coding and document understanding results at about half the cost per task. Meta made it free on Model API until 11:59pm PT on December 15, 2026. Ember 1.0 remains available.",
    category: ["models", "developer-tools"],
    href: "https://research.meta.ai/blog/muse-ember-1-1",
  },
  {
    id: "eu-launch",
    date: "December 7, 2026",
    title: "Muse launches in the European Union",
    summary: "Muse became available to people aged 18 and over in the EU on iOS, Android and muse.ai, and in WhatsApp, with local connector partners. Meta says support for its AI glasses is coming in the months ahead. AFP reported that Muse launched in Switzerland the same day, and third-party reports noted a new CarPlay app for voice conversations with Muse.",
    category: ["muse"],
    href: "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/",
  },
  {
    id: "muse-charm",
    date: "December 3, 2026",
    title: "Muse Charm goes on sale in the US",
    summary: "Muse Charm, a $299 pocket device for talking to your Muse, went on sale through the Muse app earlier that week and at Meta Lab stores on December 3. It has a 2-inch OLED screen, Verizon 5G with 12 months of service, cameras and up to 24 hours of battery. US only, ages 18+, limited first run.",
    category: ["devices"],
    href: "https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/",
  },
  {
    id: "brazil-launch",
    date: "December 3, 2026",
    title: "Muse launches in Brazil",
    summary: "Muse launched in Brazil in Portuguese on iOS, Android, muse.ai and WhatsApp for users 18 and over, with more than 20 local partner connectors and a free tier. It is Muse’s second market in Latin America and its first in South America.",
    category: ["muse"],
    href: "https://br.ibtimes.com/meta-muse-ai-agent-brazil-106575",
  },
  {
    id: "uk-launch",
    date: "November 24, 2026",
    title: "Muse launches in the UK",
    summary: "Muse became available to adults aged 18 and over in the UK on iOS, Android, muse.ai and WhatsApp, with AI glasses support to follow.",
    category: ["muse"],
    href: "https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/",
  },
  {
    id: "australia-launch",
    date: "November 17, 2026",
    title: "Muse launches in Australia",
    summary: "Muse became available in Australia on iOS, Android, muse.ai and a Mac app, with AI glasses support to follow.",
    category: ["muse"],
    href: "https://about.fb.com/news/2026/11/muse-is-now-available-in-australia/",
  },
  {
    id: "muse-ember",
    date: "November 9, 2026",
    title: "Muse Ember, Meta’s smallest and most efficient model",
    summary: "Muse Ember (muse-ember-1.0) launched on Meta Model API and in Muse Code for sub-agents, tool calls, routing and high-volume work, at $0.10 input and $0.50 output per million tokens up to 200K input tokens, with a 1,048,576-token context and up to 524,288 output tokens.",
    category: ["models", "developer-tools"],
    href: "https://research.meta.ai/blog/muse-ember",
  },
  {
    id: "mexico-launch",
    date: "November 6, 2026",
    title: "Muse launches in Mexico",
    summary: "Muse arrived in Mexico in Spanish for users over 18 on iOS, Android and muse.ai, its first market in Latin America. WhatsApp access and AI glasses support were announced as coming.",
    category: ["muse"],
    href: "https://mexiconewsdaily.com/business/meta-launches-its-muse-ai-agent-mexico-first-for-latin-american-market",
  },
  {
    id: "spaces-specialized-models",
    date: "November 6, 2026",
    title: "Spaces and specialized models in Muse",
    summary: "Meta introduced spaces, custom experiences Muse builds inside the app from your description, available everywhere Muse is. It also began rolling out specialized versions of its models, trained using Muse Wonder, to Muse and Meta AI.",
    category: ["muse", "models"],
    href: "https://about.fb.com/news/2026/11/introducing-spaces-customize-muse-app/",
  },
  {
    id: "voice-avatars",
    date: "November 5, 2026",
    title: "Voice conversations and expressive avatars",
    summary: "Voice conversations with an expressive, real-time avatar began rolling out in the Muse app in the US, later extended to Canada. Meta Superintelligence Labs described the underlying Muse Realtime Avatar technology in a research post.",
    category: ["muse", "research"],
    href: "https://about.fb.com/news/2026/11/introducing-muse-ai-voice-expressive-avatars/",
  },
  {
    id: "singapore-launch",
    date: "October 27, 2026",
    title: "Muse launches in Singapore",
    summary: "Muse became available in Singapore on iOS, Android and muse.ai, with local connector partners such as Grab, Shopee and Singapore Airlines rolling out progressively.",
    category: ["muse"],
    href: "https://about.fb.com/news/2026/10/muse-is-now-available-in-singapore-the-worlds-first-personal-ai-agent-built-for-everyone/",
  },
  {
    id: "japan-launch",
    date: "October 23, 2026",
    title: "Muse launches in Japan",
    summary: "Muse became available in Japan, its first market outside North America, on iOS, Android and muse.ai.",
    category: ["muse"],
    href: "https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/",
  },
  {
    id: "spark-open",
    date: "October 15, 2026",
    title: "Muse Spark Open weights",
    summary: "Meta released Muse Spark Open, the open-weight release of Muse Spark: 816B total and 42B active parameters, a 1M-token context, BF16 and NVFP4 checkpoints, under the Muse Model License.",
    category: ["models", "research"],
    href: "https://research.meta.ai/blog/muse-spark-open",
  },
  {
    id: "muse-wonder",
    date: "October 12, 2026",
    title: "Muse Wonder and Muse Wonder Full",
    summary: "Meta introduced its most capable models. Muse Wonder (muse-wonder-1.0) is in preview on Meta Model API and in Muse Code; Wonder Full is available only to Muse Code subscribers. Meta says Wonder will power more of Muse, starting with subscribers.",
    category: ["models", "developer-tools"],
    href: "https://research.meta.ai/blog/muse-wonder",
  },
  {
    id: "scaling-framework",
    date: "October 2, 2026",
    title: "Meta Superintelligence Scaling Framework update",
    summary: "Meta revised and renamed its frontier AI safety framework (version 2.1), covering safety during training and evaluation, open-weight releases and its approach to risk assessment and governance.",
    category: ["security"],
    href: "https://research.meta.ai/blog/developing-capable-models-responsibly",
  },
  {
    id: "small-business-2026",
    date: "September 29, 2026",
    title: "Muse for Small Business",
    summary: "Meta added business skills and connectors inside Muse, including Facebook and Instagram business accounts and services such as Shopify, Canva and QuickBooks. Connected campaigns and business tasks remain subject to access and approval controls.",
    category: ["muse", "developer-tools"],
    href: "https://about.fb.com/news/2026/09/introducing-muse-small-business/",
  },
  {
    id: "connect-2026",
    date: "September 23, 2026",
    title: "Meta Connect: Muse on glasses, voice mode, Charm and more connectors",
    summary:
      "Meta announced that Muse is coming to its AI glasses in the coming months, a voice mode for long spoken conversations while Muse works in the background, a dedicated email address for your Muse and more commerce and productivity connectors, and previewed Muse Charm, a pocket device with a real-time voice model.",
    category: ["muse", "devices", "developer-tools"],
    href: "https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/",
  },
  {
    id: "sam-3-1-api",
    date: "September 18, 2026",
    title: "SAM 3.1 on Meta Model API",
    summary: "Meta made Segment Anything Model 3.1 available on Meta Model API for detection, segmentation and video tracking, billed per image and per video frame.",
    category: ["models", "developer-tools"],
    href: "https://dev.meta.ai/docs/sam/overview",
  },
  {
    id: "muse-launch",
    date: "September 8, 2026",
    title: "Muse consumer launch",
    summary:
      "Meta launched Muse, a personal AI agent with Secure VM, connectors, background goals and approval controls.",
    category: ["muse"],
    href: "https://ai.meta.com/muse/",
  },
  {
    id: "spark-1-3",
    date: "September 2, 2026",
    title: "Muse Spark 1.3",
    summary:
      "Muse Spark 1.3 became available for Muse Code and Meta Model API, with a 1,048,576-token context window.",
    category: ["models", "developer-tools"],
    href: "https://research.meta.ai/blog/introducing-muse-spark-1-3",
  },
  {
    id: "glimmer",
    date: "August 2026",
    title: "Muse Glimmer open weights",
    summary:
      "Meta released Muse Glimmer, an open-weight multimodal model for local agent workflows under Apache 2.0.",
    category: ["models", "research"],
    href: "https://huggingface.co/meta-models/Muse-Glimmer-30B",
  },
  {
    id: "image-video",
    date: "July 7, 2026",
    title: "Muse Image launch and Muse Video preview",
    summary:
      "Meta introduced Muse Image and Muse Video as part of its Muse media model family.",
    category: ["models", "research"],
    href: "https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/",
  },
  {
    id: "spark-launch",
    date: "April 8, 2026",
    title: "Muse Spark, the first model from Meta Superintelligence Labs",
    summary: "Meta introduced Muse Spark in Meta AI, the model that later powered Muse Code and the Muse personal agent.",
    category: ["models"],
    href: "https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/",
  },
];

export const updateFilters: { id: UpdateCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "models", label: "Models" },
  { id: "developer-tools", label: "Developer Tools" },
  { id: "muse", label: "Muse" },
  { id: "research", label: "Research" },
  { id: "devices", label: "Devices" },
  { id: "security", label: "Security" },
];

export type SecurityArea = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  flow: string[];
};

export const securityAreas: SecurityArea[] = [
  {
    id: "environment",
    name: "Work Environment",
    summary: "Isolated computer where Muse can browse, store files and run software.",
    detail:
      "Meta describes Muse Secure VM as a persistent, isolated Linux computer with a full browser that you and your agent can use together. You can intervene at any point. The September launch announcement described Confidential VM as a future feature; do not assume current Secure VM data is inaccessible to Meta.",
    flow: ["Muse", "Secure work environment", "Browser / files / code", "Result"],
  },
  {
    id: "credentials",
    name: "Credentials",
    summary: "Secrets kept away from the model whenever possible.",
    detail:
      "Meta says you can disconnect services, opt out of consumer interactions being used for model training, and ask Muse to forget saved information. Logins live in a secure credential store the agent cannot read. For shopping, one-time card numbers can be used so the real card is never exposed to the merchant or the agent.",
    flow: ["Muse", "Permission check", "Credential service", "Approved service"],
  },
  {
    id: "permissions",
    name: "Permissions",
    summary: "Human approval before consequential actions.",
    detail:
      "Muse is designed to ask before actions such as sending messages, making purchases or sharing information with connected apps. Users can allow once, always allow or deny, and review activity and previously approved permissions.",
    flow: ["Proposed action", "Permission check", "User decision", "Allow or deny"],
  },
  {
    id: "external-content",
    name: "External Content",
    summary: "Controls around webpages, documents and other untrusted inputs.",
    detail:
      "Prompt injection is not solved. Meta's approach combines classifiers, permission isolation, restricted credentials and human approvals rather than relying on the model alone.",
    flow: ["External content", "Agent reads content", "Safety checks", "Restricted action or block"],
  },
];

export const primarySources = [
  { label: "Muse launch and consumer privacy controls", href: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/" },
  { label: "How Muse was designed", href: "https://introducing.muse.ai/" },
  { label: "API pricing and data-use tiers", href: "https://dev.meta.ai/docs/pricing-rate-limits" },
  { label: "Meta AI — Muse", href: "https://ai.meta.com/muse/" },
  { label: "Meta Model API documentation", href: "https://dev.meta.ai/docs/overview/" },
  { label: "Meta Model API examples", href: "https://github.com/meta-models/meta-model-cookbook" },
  { label: "Muse Glimmer examples", href: "https://github.com/meta-models/meta-oss-cookbook" },
  {
    label: "Connect 2026 newsroom",
    href: "https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/",
  },
] as const;
