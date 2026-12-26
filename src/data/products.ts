import type { MuseModel, Plan } from "./models";

/** Muse Code subscription tiers; usage multiples are relative to Everyday Usage. */
const codePlans: Plan[] = [
  { name: "Everyday Usage", monthly: 5, usage: "Starting amount" },
  { name: "High Usage", monthly: 15, usage: "5 times Everyday", adds: "Higher-quality 3D models" },
  { name: "Power Usage", monthly: 50, usage: "20 times Everyday", adds: "Muse Wonder Full" },
  { name: "Maximum Usage", monthly: 200, usage: "80 times Everyday", adds: "Muse Wonder Full" },
];

export const additionalProducts: MuseModel[] = [
  {
    slug: "muse", name: "Muse", shortName: "Muse", kind: "hosted", group: "software",
    released: "September 8, 2026", verifiedAt: "2026-12-26",
    price: "Free, or $20 or $100 a month for more",
    purpose: "Meta’s personal AI assistant. It does tasks for you, not just answers.",
    headline: "Meta’s personal AI assistant. Tell it what you want done, and it does the work.",
    facts: [
      { label: "Price", value: "Free, with a weekly limit. $20 or $100 a month for more.", href: "#cost" },
      { label: "Where", value: "The US, Canada, the UK, the EU, India, Japan, Brazil and more", href: "#countries" },
      { label: "How to get it", value: "iPhone, Android, Mac, Windows, muse.ai or WhatsApp", href: "#get-it" },
      { label: "Age", value: "18 and over" },
    ],
    summary: [
      "You give Muse a goal, such as planning a trip or finding a better phone plan. It opens websites, fills in forms and works with the accounts you connect, then shows you what it did. It keeps going after you close the app, and asks before it sends a message or buys something.",
      "Muse is also the name Meta uses for its whole family of AI models and tools. This page is about the app.",
    ],
    canDo: [
      { title: "Finish everyday jobs", detail: "Plan trips, book tables, fill in forms, track prices and sort your email." },
      { title: "Talk out loud", detail: "Have a spoken conversation with a character you choose. It started in the US, then Canada." },
      { title: "Build your own spaces", detail: "Ask for a trip planner, gift list or school dashboard and Muse makes it. You can share it." },
      { title: "Work with family and friends", detail: "Connect your Muse with theirs to plan a dinner or a school run together. You choose what it shares." },
    ],
    sections: [
      {
        id: "get-it", title: "How to get Muse",
        steps: [
          "Go to muse.ai, or download “Muse from Meta” from the App Store or Google Play. On a PC, it is in the Microsoft Store in some countries.",
          "Sign in with a Meta account. You can use Facebook, Instagram, an email address or a phone number.",
          "Connect only the accounts you want help with, such as your calendar or email.",
          "Tell it what you want done.",
        ],
        rows: [
          { label: "Phone", value: "iPhone and Android" },
          { label: "Computer", value: "muse.ai in a browser, plus apps for Mac and Windows" },
          { label: "Messages", value: "WhatsApp, Instagram, Messenger and Facebook" },
          { label: "On the go", value: "Apple Watch, Wear OS watches, CarPlay, Meta’s AI glasses (US beta) and Muse Charm (US)", href: "/use-cases/smart-devices" },
        ],
      },
      {
        id: "countries", title: "Countries that have Muse",
        rows: [
          { label: "North America", value: "The US (September 8), Canada (September), Mexico (November 6)" },
          { label: "South America", value: "Brazil (December 3)" },
          { label: "Europe", value: "The UK (November 24), all EU countries and Switzerland (December 7)" },
          { label: "Asia and the Pacific", value: "Japan (October 23), Singapore (October 27), Australia (November 17), South Korea, Taiwan, Hong Kong and New Zealand (December 10), India (December 16)" },
          { label: "Middle East", value: "The UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain (December 10), Israel (December 17)" },
        ],
        note: "All dates are 2026. In India, Muse is on iPhone and WhatsApp; Meta says the Android app is coming soon. Meta doesn’t publish one full list, so the dates for Mexico, Brazil, Switzerland, Israel, the Gulf and the December 10 Asia launches come from news reports. If your country isn’t here, open muse.ai to check.",
      },
      {
        id: "cost", title: "What Muse costs",
        rows: [
          { label: "Free", value: "Use it up to a weekly limit. Meta doesn’t say how much that is." },
          { label: "Power, $20 a month", value: "500 million Muse tokens a week and 10 phone calls a day" },
          { label: "Maximum, $100 a month", value: "3 billion Muse tokens a week and 20 phone calls a day" },
        ],
        note: "Tokens are how Meta counts usage. Phone calls are for paying users in the US, and only to US businesses. Plans renew each month and you can cancel any time. Prices can differ by region, and Muse Code has its own separate plans.",
      },
      {
        id: "your-data", title: "Your information",
        rows: [
          { label: "Before it acts", value: "Muse asks before it sends a message, buys something or shares your information. You can allow it once, always, or not at all." },
          { label: "Interests and ads", value: "Since December 18, Muse can share a summary of your interests with Facebook and Instagram. It is on by default for new users. Meta says it won’t use it for ads before March 31, 2027. To stop it, go to Settings, Connectors, Interests, then Disconnect." },
          { label: "Training", value: "To stop Meta using your chats to improve its AI, go to Settings, Data controls, and turn off “Help improve our AI models”." },
        ],
      },
    ],
    limitations: [
      "It can make mistakes. Check bookings, payments and anything important yourself.",
      "New features usually reach the US first.",
      "It can only use the websites and accounts you let it use.",
    ],
    specs: [
      { label: "Runs on", value: "Muse Spark, Meta’s main AI model" },
      { label: "Where the work happens", value: "On a private computer in Meta’s cloud that is set up for you" },
    ],
    sources: [
      { label: "Muse launch (Meta)", href: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/" },
      { label: "Muse website", href: "https://muse.ai/" },
      { label: "Muse plans and prices (Meta Help Center)", href: "https://www.meta.com/help/subscriptions/1021145227643680/" },
      { label: "Phone calls with Muse (Meta Help Center)", href: "https://www.meta.com/help/superintelligence/1355022073359111/" },
      { label: "Muse Network and shared spaces (Meta)", href: "https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/" },
      { label: "Interests and ads (Meta)", href: "https://muse.ai/blog/muse-interests-connector" },
      { label: "Turning off Interests and training (All About Cookies)", href: "https://allaboutcookies.org/meta-muse-ai-ad-targeting" },
      { label: "Voice and avatars (Meta)", href: "https://about.fb.com/news/2026/11/introducing-muse-ai-voice-expressive-avatars/" },
      { label: "Spaces (Meta)", href: "https://about.fb.com/news/2026/11/introducing-spaces-customize-muse-app/" },
      { label: "Newer models in Muse (Meta)", href: "https://research.meta.ai/blog/specialized-models-for-muse-and-metaai" },
      { label: "India (Meta)", href: "https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/" },
      { label: "The EU (Meta)", href: "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/" },
      { label: "The UK (Meta)", href: "https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/" },
      { label: "Australia (Meta)", href: "https://about.fb.com/news/2026/11/muse-is-now-available-in-australia/" },
      { label: "Singapore (Meta)", href: "https://about.fb.com/news/2026/10/muse-is-now-available-in-singapore-the-worlds-first-personal-ai-agent-built-for-everyone/" },
      { label: "Japan (Meta, in Japanese)", href: "https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/" },
      { label: "Israel (Israel Hayom)", href: "https://www.israelhayom.com/2026/12/17/meta-launches-its-ai-agent-in-israel-including-on-whatsapp/" },
      { label: "Mexico (Mexico News Daily)", href: "https://mexiconewsdaily.com/business/meta-launches-its-muse-ai-agent-mexico-first-for-latin-american-market" },
      { label: "Brazil (IBTimes Brasil)", href: "https://br.ibtimes.com/meta-muse-ai-agent-brazil-106575" },
      { label: "Switzerland (Belga, in French)", href: "https://www.dhnet.be/dernieres-depeches/2026/12/07/muse-lassistant-ia-de-meta-arrive-dans-lunion-europeenne-R72SW3LFAVAARK7PPMKAKYQS3U/" },
      { label: "South Korea, Taiwan, Hong Kong and New Zealand (TokenPost)", href: "https://tokenpost.com/news/technology/72045" },
      { label: "The Gulf (Khaleej Times)", href: "https://www.khaleejtimes.com/tech/meta-muse-ai-assistant-rolled-out-gulf-countries" },
      { label: "Local services in the UAE (The National)", href: "https://thenationalnews.com/future/technology/2026/12/10/meta-launches-muse-personal-ai-agent-in-the-uae" },
      { label: "Messenger and Facebook (TechCrunch)", href: "https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger" },
      { label: "Windows app (Thurrott)", href: "https://www.thurrott.com/a-i/344983/meta-launches-muse-app-for-windows" },
    ],
  },
  {
    slug: "code", name: "Muse Code", shortName: "Code", kind: "hosted", group: "software",
    verifiedAt: "2026-12-26",
    plans: codePlans,
    purpose: "Meta’s coding assistant. It works on your project from the terminal.",
    headline: "Meta’s coding assistant. It reads your project, makes changes and runs the tests.",
    facts: [
      { label: "Price", value: "$5 to $200 a month, or pay for what you use" },
      { label: "Runs on", value: "Mac, Linux and Windows, in the terminal" },
      { label: "Models", value: "Spark, Wonder and Ember. Wonder Full on the $50 and $200 plans." },
    ],
    summary: [
      "Muse Code runs in a terminal, the window where developers type commands. Tell it what you want in plain words and it edits your files, runs commands and shows you what changed. It asks before risky steps.",
      "It can also make pictures with Muse Image 2, videos with Muse Video 2 and 3D models, all within the same plan.",
    ],
    canDo: [
      { title: "Fix a bug", detail: "Find the cause, change the code and run the tests." },
      { title: "Add a feature", detail: "Follow the way your project is already written." },
      { title: "Explain old code", detail: "Ask how something works before you touch it." },
      { title: "Make images and video", detail: "Create art, clips and 3D models for a game or website." },
    ],
    limitations: [
      "Subscriptions let Meta train on your code by default. Turn it off in /settings, under Model, Contributor mode. Do it on every computer you use.",
      "Passing tests don’t prove a change is right. Read it before you keep it.",
      "Wonder and Wonder Full are not available in South Korea, and Muse Image is not available in India.",
    ],
    specs: [
      { label: "Paying per use", value: "Use an API key instead of a plan and pay the normal API prices" },
      { label: "Limits", value: "Each plan has a five-hour limit and a weekly limit" },
      { label: "Default model", value: "muse-spark-1.2" },
      { label: "Newest version", value: "1.5.5, December 23, 2026: reads PDFs and adds themes" },
    ],
    sources: [
      { label: "Muse Code documentation", href: "https://dev.meta.ai/docs/muse-code" },
      { label: "Muse Code plans", href: "https://dev.meta.ai/docs/muse-code/subscriptions" },
      { label: "Prices and regional limits (help page)", href: "https://dev.meta.ai/help/subscriptions/what-is-a-muse-code-subscription" },
      { label: "What changed in each version", href: "https://dev.meta.ai/docs/muse-code/changelog" },
    ],
  },
  {
    slug: "charm", name: "Muse Charm", shortName: "Charm", kind: "device", group: "software",
    released: "December 3, 2026", verifiedAt: "2026-12-26",
    price: "$299",
    purpose: "A pocket device for talking to Muse without your phone.",
    headline: "A small $299 device for talking to Muse without taking out your phone.",
    facts: [
      { label: "Price", value: "$299, including 12 months of Verizon 5G" },
      { label: "Where", value: "Sold in the US only", href: "#outside-us" },
      { label: "How to buy", value: "Ask your Muse, or visit a Meta Lab store", href: "#buy" },
      { label: "Age", value: "18 and over" },
    ],
    summary: [
      "Muse Charm is a pocket-sized gadget with a 2-inch screen, a button, cameras and its own 5G connection. Press the button, say what you need or show it something, and your Muse takes care of it.",
      "It uses the same Muse you have on your phone, with the same name, look and voice. It is not a phone, and it doesn’t work without Muse.",
    ],
    canDo: [
      { title: "Hand over a task", detail: "Say “add milk to my list” or “find me a table for four tonight”." },
      { title: "Show it something", detail: "Point the camera at an outfit, a sign or a product and ask about it." },
      { title: "Leave your phone behind", detail: "It has its own 5G and Wi-Fi, and works with earbuds or AI glasses." },
    ],
    sections: [
      {
        id: "buy", title: "How to buy Muse Charm",
        steps: [
          "Open Muse and ask it to get you a Charm, or go to a Meta Lab store.",
          "Pay $299. A carry strap is in the box. Cases are sold separately and arrive early next year.",
          "Use the included Verizon 5G for 12 months. After that you need a paid plan to use it away from Wi-Fi.",
        ],
        note: "Meta calls this a limited first run, sold while supplies last.",
      },
      {
        id: "outside-us", title: "Can I buy it in Canada, the UK or Europe?",
        intro: "No. Charm is sold only in the US, and its 5G works only there. Meta hasn’t announced a date for any other country. You can still use Muse itself on your phone, computer or WhatsApp.",
      },
    ],
    limitations: [
      "The battery lasts up to 24 hours, and less with heavy use.",
      "The cameras take a picture only when you ask Muse to or tap the screen.",
    ],
    specs: [
      { label: "Screen", value: "2-inch OLED" },
      { label: "Connection", value: "Verizon 5G, Wi-Fi and Bluetooth" },
      { label: "Cameras", value: "5 megapixels on the front, 9 on the back" },
      { label: "Battery", value: "Up to 24 hours" },
      { label: "Unlock", value: "Fingerprint sensor in the button" },
      { label: "Case colors", value: "Charcoal, Coral, Mint, Denim and Ivory" },
    ],
    sources: [
      { label: "Meet Muse Charm (Meta)", href: "https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/" },
      { label: "First look at Meta Connect 2026", href: "https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/" },
    ],
  },
];
