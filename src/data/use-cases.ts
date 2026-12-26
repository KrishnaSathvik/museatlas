import type { PageSection, Source } from "./models";

export type UseCase = {
  id: string;
  title: string;
  /** Shown under the title and on cards. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  illustration: string;
  /** Things to ask for, in the words a person would use. */
  asks: { title: string; request: string; result: string }[];
  /** Replaces "asks" where a page needs its own content. */
  sections?: PageSection[];
  products: { name: string; role: string; href: string }[];
  projectSlugs: string[];
  goodToKnow: string[];
  sources?: Source[];
};

export const useCases: UseCase[] = [
  {
    id: "personal-productivity",
    title: "Everyday tasks",
    summary: "Trips, bookings, reminders, shopping and the small jobs that pile up.",
    seoTitle: "What Can Meta Muse Do? Everyday Tasks to Try",
    seoDescription: "Everyday jobs you can hand to Meta’s Muse app: planning a trip, booking a table, tracking a price or sorting email, with example requests to copy.",
    illustration: "use-personal-productivity",
    asks: [
      { title: "Plan a trip", request: "Turn my booking emails into an itinerary and tell me if anything clashes.", result: "One day-by-day plan, with problems pointed out." },
      { title: "Watch a price", request: "Tell me when flights from Chicago to Lisbon in May drop below $600.", result: "A message when it happens, even if the app is closed." },
      { title: "Book something", request: "Find a table for four on Friday around 7 and show me before you book.", result: "A few choices, and a booking once you say yes." },
      { title: "Clear your inbox", request: "Show me the emails from this week that need an answer.", result: "A short list, with replies ready for you to check." },
    ],
    products: [{ name: "Muse", role: "The app that does all of this. Free with a weekly limit.", href: "/explore/muse" }],
    projectSlugs: [],
    goodToKnow: [
      "Muse can only see the accounts you connect.",
      "It asks before it sends, books or buys. Read what it shows you before you approve.",
      "Phone calls work only for paying users in the US, to US businesses.",
    ],
  },
  {
    id: "smart-devices",
    title: "Muse on devices",
    summary: "Where Muse works away from your phone: AI glasses, your watch, the car and Muse Charm.",
    seoTitle: "Muse on Meta Glasses, Apple Watch, CarPlay and Muse Charm",
    seoDescription: "Which devices work with Meta’s Muse: AI glasses (US beta), Apple Watch and Wear OS, CarPlay and the $299 Muse Charm. How to turn each one on, and what doesn’t work yet.",
    illustration: "product-charm",
    asks: [],
    sections: [
      {
        id: "devices", title: "What works today",
        rows: [
          { label: "Meta’s AI glasses", value: "Test version. The US only, except Illinois and Texas." },
          { label: "Muse Charm", value: "$299 pocket device. The US only.", href: "/explore/charm" },
          { label: "Apple Watch and Wear OS", value: "Available since November 10." },
          { label: "CarPlay", value: "Available since December 7. Needs an iPhone." },
          { label: "Meta Ray-Ban Display", value: "Not yet, according to 9to5Google." },
        ],
      },
      {
        id: "glasses", title: "Muse on Meta’s AI glasses",
        intro: "Ask about what you are looking at, hand over a task or set a reminder without touching your phone. You need to be 18 or over, use English, and have both the Meta AI app and the Muse app.",
        steps: [
          "Open the Meta AI app and tap Glasses.",
          "Tap Device settings, then AI assistant.",
          "Choose Muse.",
          "Say “Hey Meta” or, on some models, “Hey Muse” or a name you pick.",
        ],
        rows: [
          { label: "Which glasses", value: "Meta Glasses, Ray-Ban Meta (Gen 2 and Gen 3), Ray-Ban Meta Audio, and Oakley Meta HSTN and Vanguard. This list comes from 9to5Google." },
          { label: "What doesn’t work yet", value: "WhatsApp, Instagram and Messenger calls, Apple Music, Amazon Music, Audible, Shazam, Strava and live AI. Switch back to Meta AI in the same menu to use them." },
          { label: "Limits", value: "Questions on your glasses count toward the same weekly limit as the app." },
        ],
      },
      {
        id: "watch-car", title: "On your watch and in the car",
        rows: [
          { label: "Watch", value: "Install Muse on an Apple Watch or Wear OS watch to talk to it, send a message or dictate a note." },
          { label: "Car", value: "Update Muse on your iPhone and open it on the CarPlay screen. Tap to start a voice chat. It can’t control the car’s music, maps or climate." },
        ],
      },
    ],
    products: [
      { name: "Muse", role: "The assistant behind all of these. See which countries have it.", href: "/explore/muse" },
      { name: "Muse Charm", role: "What it does, what it costs and how to buy it.", href: "/explore/charm" },
    ],
    projectSlugs: [],
    goodToKnow: [
      "Tell people around you before you use a camera or microphone.",
      "Glasses and Charm are sold and supported country by country, so check before you buy one abroad.",
    ],
    sources: [
      { label: "How to use Muse on your AI glasses (Meta Help Center)", href: "https://www.meta.com/help/ai-glasses/1391796469223757/" },
      { label: "Which glasses work (9to5Google)", href: "https://9to5google.com/2026/12/16/muse-is-finally-rolling-out-to-meta-ai-glasses-and-its-giving-meta-ai-a-big-upgrade/" },
      { label: "Muse on Apple Watch and Wear OS (TechCrunch)", href: "https://techcrunch.com/2026/11/10/metas-ai-agent-muse-lands-on-apple-watch-and-wear-os" },
      { label: "Muse in CarPlay (iGeeksBlog)", href: "https://www.igeeksblog.com/meta-muse-carplay/" },
      { label: "Muse Charm (Meta)", href: "https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/" },
    ],
  },
  {
    id: "research",
    title: "Research a question",
    summary: "Compare products, understand a long report or get to the bottom of something.",
    seoTitle: "Using Meta Muse for Research: Compare, Summarize, Check",
    seoDescription: "How to use Meta’s Muse to compare products, sum up a long report or research a question, with example requests and what to check before you trust the answer.",
    illustration: "use-research",
    asks: [
      { title: "Compare before you buy", request: "Compare these three laptops for video editing under $1,500.", result: "A side-by-side list, with links to where each fact came from." },
      { title: "Read a long report for me", request: "What are the main points of this PDF, and what backs them up?", result: "A one-page summary with page numbers to check." },
      { title: "Settle a question", request: "Do heat pumps save money in Minnesota? Show both sides.", result: "The case for each side and what is still unclear." },
    ],
    products: [
      { name: "Muse", role: "Ask in the app. It searches the web and reads files you give it.", href: "/explore/muse" },
      { name: "Muse Glimmer", role: "For private documents you want to keep on your own computer.", href: "/explore/glimmer" },
    ],
    projectSlugs: [],
    goodToKnow: [
      "Open the links before you rely on an answer. A source doesn’t always say what the summary claims.",
      "Ask for dates. Prices and rules change.",
      "Muse can’t read pages behind a login or paywall unless you give it access.",
    ],
  },
  {
    id: "business-workflows",
    title: "Run a small business",
    summary: "Posts, orders, customer messages and paperwork, using the tools you already have.",
    seoTitle: "Muse for Small Business: What It Does and What It Connects To",
    seoDescription: "What Meta’s Muse for Small Business can do, which tools it connects to, such as Shopify, Canva and HubSpot, where it is available and what it asks before doing.",
    illustration: "use-business-workflows",
    asks: [
      { title: "Plan next week’s posts", request: "Look at my Shopify sales and draft three Instagram posts for my best sellers.", result: "Drafts to approve. Nothing goes out until you say yes." },
      { title: "Get ready for a meeting", request: "Pull together the notes and open questions for my call with the supplier.", result: "A one-page brief you can correct." },
      { title: "Keep an eye on stock", request: "Tell me each morning which products are running low.", result: "A short daily message." },
    ],
    products: [
      { name: "Muse", role: "Small business tools are part of the normal Muse app.", href: "/explore/muse" },
      { name: "Muse Image", role: "Make product pictures and posts.", href: "/explore/image" },
    ],
    projectSlugs: [],
    goodToKnow: [
      "It connects to Facebook and Instagram business accounts, Shopify, Canva, QuickBooks, HubSpot, Xero and others. The list depends on your country.",
      "Australia got it on December 10.",
      "Muse asks before it publishes, sends or spends.",
    ],
    sources: [
      { label: "Muse for Small Business (Meta)", href: "https://about.fb.com/news/2026/09/introducing-muse-small-business/" },
      { label: "Launch in Australia (Meta)", href: "https://about.fb.com/news/2026/12/muse-for-small-business-launches-in-australia/" },
      { label: "Meta’s 2026 highlights", href: "https://about.fb.com/news/2026/12/meta-2026-highlights-ai-glasses-data-centers-muse-youth-well-being/" },
    ],
  },
  {
    id: "images",
    title: "Make pictures and video",
    summary: "Create an image, change a photo or turn an idea into a short clip with sound.",
    seoTitle: "Make Images and Videos With Meta Muse: Examples and Prices",
    seoDescription: "Create and edit pictures with Muse Image 2 and make clips up to 30 seconds with Muse Video 2. Example requests, where to find them and what they cost.",
    illustration: "use-images",
    asks: [
      { title: "Make a poster", request: "A retro travel poster of Lisbon at dusk with the word “Lisboa” in bold letters.", result: "A finished poster with the word spelled right." },
      { title: "Fix a photo", request: "Remove the trash can on the left and make the sky clearer. Keep everything else.", result: "The same photo with only those changes." },
      { title: "Make a clip", request: "Turn this picture of my cafe into a 10-second video with rain and soft music.", result: "A short video with sound." },
    ],
    products: [
      { name: "Muse Image", role: "Pictures: make, edit and combine. $0.01 each for developers.", href: "/explore/image" },
      { name: "Muse Video", role: "Clips of 4 to 30 seconds with sound. $0.08 a second for developers.", href: "/explore/video" },
      { name: "Muse", role: "Ask for either one in the app.", href: "/explore/muse" },
    ],
    projectSlugs: ["video-sticker-pack"],
    goodToKnow: [
      "It won’t make pictures of famous actors, politicians or well-known film characters.",
      "Check hands, small print and faces before you share.",
      "Pictures and videos made in Muse carry an invisible mark that shows they were made with AI.",
    ],
  },
  {
    id: "voice",
    title: "Work with voice",
    summary: "Turn recordings into text, add captions, or build an app people can talk to.",
    seoTitle: "Meta Muse Voice: Transcribe Speech or Build a Voice App",
    seoDescription: "Turn meetings into text for $0.18 an hour or build an app that talks back for $0.02 a minute with Meta’s two Muse voice models. Examples and limits.",
    illustration: "use-voice",
    asks: [
      { title: "Write up a meeting", request: "Transcribe this recording and show who said what.", result: "Text with each speaker labeled." },
      { title: "Caption a live talk", request: "Show the words on screen as people speak.", result: "Live captions that correct themselves." },
      { title: "Answer the phone", request: "Let customers ask about opening hours and bookings by voice.", result: "A spoken helper that passes harder requests to your own system." },
    ],
    products: [
      { name: "Muse Voice", role: "Both voice models, with prices and languages. For developers.", href: "/explore/voice" },
      { name: "Muse", role: "Just want to talk to an assistant? The app has a voice mode.", href: "/explore/muse" },
    ],
    projectSlugs: ["voice-controlled-application", "speaker-captions"],
    goodToKnow: [
      "Ask people before you record them.",
      "Noise, accents and people talking over each other lead to mistakes.",
    ],
  },
  {
    id: "computer-automation",
    title: "Get work done on a computer",
    summary: "Let Muse click, type and fill things in for you on websites and in apps.",
    seoTitle: "Let Meta Muse Use a Computer for You: What It Can Do",
    seoDescription: "How Muse can click, type and fill in forms for you on websites and in apps, what it asks before it acts, and which version to use.",
    illustration: "use-computer-automation",
    asks: [
      { title: "Fill in a form", request: "Fill in this application from my notes, but let me check it before you send it.", result: "A finished form waiting for you." },
      { title: "Copy details into a table", request: "Put the price and size of every apartment on this page into a table.", result: "A table you can check against the page." },
      { title: "Tidy a folder", request: "Sort my downloads into folders by project.", result: "A tidy folder and a list of what moved." },
    ],
    products: [
      { name: "Muse", role: "Works in its own browser. The Mac and Windows apps can also use files on your computer if you allow it.", href: "/explore/muse" },
      { name: "Muse Spark", role: "For developers building their own version.", href: "/explore/spark" },
    ],
    projectSlugs: ["computer-use-on-linux", "browser-based-website-development"],
    goodToKnow: [
      "Websites change, and Muse can press the wrong button. Watch it the first time.",
      "Never approve a payment or a deletion you haven’t read.",
    ],
  },
  {
    id: "software-development",
    title: "Build software",
    summary: "Fix bugs, add features and understand code you didn’t write.",
    seoTitle: "Coding With Meta Muse: Muse Code, Spark and Wonder",
    seoDescription: "Use Muse Code to fix bugs, add features and explain unfamiliar code. Example requests, which model to pick and what to check before you merge.",
    illustration: "use-software-development",
    asks: [
      { title: "Fix a bug", request: "Checkout fails after someone enters an address. Find out why and fix it.", result: "A small change with tests for you to review." },
      { title: "Understand a project", request: "Show me where this app handles sign-in.", result: "The files that matter and how they connect." },
      { title: "Add a feature", request: "Let people sort this table by date.", result: "A change that matches the rest of the code." },
    ],
    products: [
      { name: "Muse Code", role: "The coding assistant. Start here. From $5 a month.", href: "/explore/code" },
      { name: "Muse Wonder", role: "Pick this model for the hardest changes.", href: "/explore/wonder" },
      { name: "Muse Glimmer", role: "Keep your code on your own computer.", href: "/explore/glimmer" },
    ],
    projectSlugs: ["browser-based-website-development", "multi-agent-product-studio", "github-automation"],
    goodToKnow: [
      "Read every change before you keep it, above all around sign-in and payments.",
      "Passing tests don’t prove the code is right.",
    ],
  },
  {
    id: "local-ai",
    title: "Run AI on your own computer",
    summary: "Use Muse Glimmer for free, offline, with files that never leave your machine.",
    seoTitle: "Run Meta Muse Locally: Glimmer 1.5, What You Need and How",
    seoDescription: "Run Meta’s Muse Glimmer 1.5 on your own Mac or PC for free. What hardware you need, how to install it and what it can do offline.",
    illustration: "use-local-ai",
    asks: [
      { title: "Check private code", request: "Review this project for mistakes and write up what you find.", result: "Notes saved on your computer." },
      { title: "Search your own notes", request: "Where did I write about the boiler warranty?", result: "The answer and the file it came from." },
      { title: "Work without internet", request: "Sum up these six PDFs.", result: "A summary, even on a plane." },
    ],
    products: [
      { name: "Muse Glimmer", role: "The model to download, with install steps.", href: "/explore/glimmer" },
      { name: "Muse Spark Open", role: "A far bigger one, for companies with their own servers.", href: "/explore/spark-open" },
    ],
    projectSlugs: ["local-code-review-with-glimmer", "spark-open-on-mac"],
    goodToKnow: [
      "You need a Mac with Apple silicon or a PC with a recent graphics card, and about 20 GB of free space.",
      "The model stays on your computer, but any tool you connect to it can still go online.",
      "The Muse app itself can’t run offline. Only the downloadable models can.",
    ],
  },
  {
    id: "multi-agent",
    title: "Use several models together",
    summary: "Let a strong model plan and cheaper ones do the repeated work.",
    seoTitle: "Use Several Muse Models Together: Wonder Plans, Ember Works",
    seoDescription: "Split a big job between Muse models: Wonder or Spark plans and checks, Ember does the repeated steps for less. Real examples from Meta, with code.",
    illustration: "multi-agent-product-studio",
    asks: [
      { title: "Build a small app as a team", request: "One of you plans, one builds the screens, one builds the server, one writes the guide.", result: "A first version, with each part checked against the plan." },
      { title: "Sort 10,000 photos", request: "Caption every photo and put it in the right album.", result: "Finished albums. Many small jobs run at the same time." },
      { title: "Make several code changes at once", request: "Do these five fixes in separate copies so they don’t clash.", result: "Five changes to review and combine." },
    ],
    products: [
      { name: "Muse Wonder", role: "Plans the job and checks the result.", href: "/explore/wonder" },
      { name: "Muse Ember", role: "Does the many small steps cheaply.", href: "/explore/ember" },
      { name: "Muse Code", role: "Runs them together on a coding project.", href: "/explore/code" },
    ],
    projectSlugs: ["multi-agent-product-studio", "parallel-code-porting", "photo-library-subagents"],
    goodToKnow: [
      "More models at once can cost more. Try a small part of the job first.",
      "Changes made side by side can still clash, so test the combined result.",
    ],
  },
];

export function getUseCase(id: string): UseCase | undefined {
  return useCases.find((u) => u.id === id);
}
