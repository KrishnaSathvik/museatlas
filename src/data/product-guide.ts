/** Deliberate learning paths, not inferred product associations. */
type RelatedLink = { title: string; href: string; description: string };
type ProductGuide = {
  examples: string[];
  related: RelatedLink[];
  task: { label: string; href: string };
  /** "Where it fits" copy; entries with a comparison table may omit it. */
  fit?: string;
};
export const productGuide: Record<string, ProductGuide> = {
  spark: {
    examples: ["browser-based-website-development", "iterative-game-development", "multi-agent-product-studio"],
    related: [
      { title: "Muse Wonder", href: "/explore/wonder", description: "Meta’s most capable model, when capability matters more than cost per token." },
      { title: "Muse Ember", href: "/explore/ember", description: "The efficient model for sub-agents, tool loops and high-volume work." },
      { title: "Muse Spark Open", href: "/explore/spark-open", description: "The open-weight release of Spark, for self-hosting on your own GPUs." },
    ],
    task: { label: "Explore software-development tasks", href: "/use-cases/software-development" },
  },
  glimmer: {
    examples: ["local-code-review-with-glimmer"],
    related: [{ title: "Muse Spark Open", href: "/explore/spark-open", description: "Meta’s other open-weight model: far larger, for data-center GPUs rather than a workstation." }],
    task: { label: "Explore local AI tasks", href: "/use-cases/local-ai" },
  },
  code: {
    fit: "Code is the software around the model: repository access, commands and a development workflow. Wonder, Spark or Ember supplies the reasoning; you review the resulting changes.",
    examples: ["parallel-worktrees", "scheduled-monitoring"],
    related: [
      { title: "Muse Wonder", href: "/explore/wonder", description: "Available in Muse Code on every plan; Wonder Full only on Power Usage and Maximum Usage." },
      { title: "Muse Spark", href: "/explore/spark", description: "A lower-cost model for Muse Code sessions." },
      { title: "Muse Ember", href: "/explore/ember", description: "The efficient model for sub-agents and repeated tasks." },
    ],
    task: { label: "Explore software-development tasks", href: "/use-cases/software-development" },
  },
  image: {
    fit: "Image creates and edits visuals. Spark can help reason about a brief or inspect inputs; the application manages the generation and editing workflow.",
    examples: ["video-sticker-pack"],
    related: [
      { title: "Muse Spark", href: "/explore/spark", description: "Understands visual inputs and reasons about a brief; distinct from generating an image." },
      { title: "Segment Anything Model 3.1", href: "/explore/sam", description: "Masks objects in images and video — useful for targeted edits." },
      { title: "Muse Video — preview", href: "/explore/video", description: "The announced audiovisual direction, with availability still qualified in this guide." },
    ],
    task: { label: "Explore image use cases", href: "/use-cases/images" },
  },
  voice: {
    fit: "Voice Transcribe turns audio into text. Spark or your application can interpret that text and choose an action. Voice Transcribe itself does not generate speech.",
    examples: ["voice-controlled-application", "speaker-captions"],
    related: [{ title: "Muse Spark", href: "/explore/spark", description: "Can interpret transcript text and plan an action through an application's tools." }],
    task: { label: "Explore voice-input tasks", href: "/use-cases/voice" },
  },
  video: {
    fit: "Video belongs to the media family. Its announced direction differs from the established request-and-response workflows described for Spark, Image and Voice.",
    examples: [],
    related: [{ title: "Muse Image", href: "/explore/image", description: "Image generation and editing with documented developer workflows." }],
    task: { label: "Read about the media announcement", href: "/updates#image-video" },
  },
  muse: {
    fit: "Muse is the connected experience. Models provide intelligence, tools make work possible, and permissions set the boundaries around actions.",
    examples: [],
    related: [
      { title: "Muse Spark", href: "/explore/spark", description: "The model Meta says powers Muse; the surrounding product supplies connected tools and controls." },
      { title: "Muse Charm", href: "/explore/charm", description: "A $299 pocket device for talking to your Muse, sold in the US." },
    ],
    task: { label: "Explore personal tasks", href: "/use-cases/personal-productivity" },
  },
  wonder: {
    examples: ["parallel-code-porting", "photo-library-subagents"],
    related: [
      { title: "Muse Ember", href: "/explore/ember", description: "Pair it with Wonder: Wonder plans on the main loop, Ember runs the sub-agent tasks." },
      { title: "Muse Code", href: "/explore/code", description: "Where Wonder Full, the higher-capability variant, is available." },
      { title: "Muse Spark", href: "/explore/spark", description: "A lower-cost model on the same endpoints." },
    ],
    task: { label: "Explore coordinated AI work", href: "/use-cases/multi-agent" },
  },
  ember: {
    examples: ["parallel-code-porting", "photo-library-subagents"],
    related: [
      { title: "Muse Wonder", href: "/explore/wonder", description: "The larger model Meta pairs with Ember for planning." },
      { title: "Muse Spark", href: "/explore/spark", description: "Use it instead for hard single-shot coding or knowledge-heavy questions." },
    ],
    task: { label: "Explore coordinated AI work", href: "/use-cases/multi-agent" },
  },
  "spark-open": {
    examples: ["spark-open-on-mac"],
    related: [
      { title: "Muse Spark", href: "/explore/spark", description: "The Meta-hosted model on Meta Model API, with no GPUs to run." },
      { title: "Muse Glimmer", href: "/explore/glimmer", description: "A 30B open-weight model under Apache 2.0, small enough for a workstation." },
    ],
    task: { label: "Explore local AI tasks", href: "/use-cases/local-ai" },
  },
  sam: {
    fit: "SAM 3.1 is not a Muse model, but it is hosted on the same Meta Model API with the same key. It returns geometry; Wonder, Spark or Ember can decide what to segment and explain the result.",
    examples: ["video-sticker-pack", "speaker-captions"],
    related: [
      { title: "Muse Image", href: "/explore/image", description: "Generate and edit images; SAM masks can target an edit." },
      { title: "Muse Ember", href: "/explore/ember", description: "A low-cost reasoning model for interpreting many images before segmenting." },
    ],
    task: { label: "Explore image use cases", href: "/use-cases/images" },
  },
  charm: {
    fit: "Charm is another way to reach the same Muse you use in the app or WhatsApp. Your Muse does the work with your connected services and approvals; Charm handles voice, camera and display.",
    examples: [],
    related: [{ title: "Muse", href: "/explore/muse", description: "The personal agent Charm connects to." }],
    task: { label: "Explore Muse on devices", href: "/use-cases/smart-devices" },
  },
};
