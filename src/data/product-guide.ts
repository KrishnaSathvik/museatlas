/** Hand-picked next steps for each product page. */
type RelatedLink = { title: string; href: string; description: string };
type ProductGuide = {
  examples: string[];
  related: RelatedLink[];
  task: { label: string; href: string };
};
export const productGuide: Record<string, ProductGuide> = {
  spark: {
    examples: ["browser-based-website-development", "iterative-game-development", "multi-agent-product-studio"],
    related: [
      { title: "Muse Wonder", href: "/explore/wonder", description: "Stronger, and costs more. For the hardest jobs." },
      { title: "Muse Ember", href: "/explore/ember", description: "Much cheaper. For small jobs you repeat." },
      { title: "Muse Spark Open", href: "/explore/spark-open", description: "Spark to download and run on your own servers." },
    ],
    task: { label: "Using Muse to build software", href: "/use-cases/software-development" },
  },
  glimmer: {
    examples: ["local-code-review-with-glimmer"],
    related: [{ title: "Muse Spark Open", href: "/explore/spark-open", description: "Meta’s other free download. Much bigger, and needs a server." }],
    task: { label: "Running AI on your own computer", href: "/use-cases/local-ai" },
  },
  code: {
    examples: ["parallel-worktrees", "scheduled-monitoring"],
    related: [
      { title: "Muse Wonder", href: "/explore/wonder", description: "The strongest model you can pick in Muse Code." },
      { title: "Muse Spark", href: "/explore/spark", description: "The model Muse Code uses unless you change it." },
      { title: "Muse Ember", href: "/explore/ember", description: "The cheapest one, for simple repeated tasks." },
    ],
    task: { label: "Using Muse to build software", href: "/use-cases/software-development" },
  },
  image: {
    examples: [],
    related: [
      { title: "Muse Video", href: "/explore/video", description: "Turn a picture into a clip with sound." },
      { title: "SAM 3.1", href: "/explore/sam", description: "Cut an object out of a photo." },
    ],
    task: { label: "Making and editing pictures and video", href: "/use-cases/images" },
  },
  voice: {
    examples: ["voice-controlled-application", "speaker-captions"],
    related: [{ title: "Muse Spark", href: "/explore/spark", description: "Can act on what someone said." }],
    task: { label: "Working with voice", href: "/use-cases/voice" },
  },
  video: {
    examples: [],
    related: [
      { title: "Muse Image", href: "/explore/image", description: "Make the characters and first frames for a clip." },
      { title: "Prices", href: "/pricing#calculator", description: "Work out what your clips would cost." },
    ],
    task: { label: "Making and editing pictures and video", href: "/use-cases/images" },
  },
  muse: {
    examples: [],
    related: [
      { title: "Muse on devices", href: "/use-cases/smart-devices", description: "Glasses, watches, the car and Muse Charm." },
      { title: "Muse Charm", href: "/explore/charm", description: "A $299 pocket device for talking to Muse. US only." },
      { title: "Safety and privacy", href: "/safety", description: "What Muse can see and do, and how to limit it." },
    ],
    task: { label: "Everyday tasks to try", href: "/use-cases/personal-productivity" },
  },
  wonder: {
    examples: ["parallel-code-porting", "photo-library-subagents"],
    related: [
      { title: "Muse Spark", href: "/explore/spark", description: "Try this first. It costs less than a third as much." },
      { title: "Muse Ember", href: "/explore/ember", description: "Let Wonder plan and Ember do the simple steps." },
      { title: "Muse Code", href: "/explore/code", description: "The only place to get Wonder Full." },
    ],
    task: { label: "Using several models together", href: "/use-cases/multi-agent" },
  },
  ember: {
    examples: ["parallel-code-porting", "photo-library-subagents"],
    related: [
      { title: "Muse Spark", href: "/explore/spark", description: "Better for hard coding and tricky questions." },
      { title: "Muse Wonder", href: "/explore/wonder", description: "Plans the work that Ember carries out." },
    ],
    task: { label: "Using several models together", href: "/use-cases/multi-agent" },
  },
  "spark-open": {
    examples: ["spark-open-on-mac"],
    related: [
      { title: "Muse Spark", href: "/explore/spark", description: "The same family, run by Meta. No servers needed." },
      { title: "Muse Glimmer", href: "/explore/glimmer", description: "Small enough for a good laptop or desktop." },
    ],
    task: { label: "Running AI on your own computer", href: "/use-cases/local-ai" },
  },
  sam: {
    examples: ["video-sticker-pack", "speaker-captions"],
    related: [
      { title: "Muse Image", href: "/explore/image", description: "Make or change the picture itself." },
      { title: "Muse Ember", href: "/explore/ember", description: "Ask what is in a picture at a low price." },
    ],
    task: { label: "Making and editing pictures and video", href: "/use-cases/images" },
  },
  charm: {
    examples: [],
    related: [
      { title: "Muse", href: "/explore/muse", description: "The assistant inside Charm, and where you can get it." },
      { title: "Muse on other devices", href: "/use-cases/smart-devices", description: "Glasses, watches and the car." },
    ],
    task: { label: "Everyday tasks to try", href: "/use-cases/personal-productivity" },
  },
};
