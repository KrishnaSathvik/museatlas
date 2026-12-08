export type ProjectBadge = "official-meta" | "open-source" | "community" | "research";

export type ProjectCategory =
  | "software-development"
  | "web"
  | "research"
  | "automation"
  | "local-ai"
  | "voice"
  | "images"
  | "computer-use"
  | "multi-agent";

export type MuseProject = {
  slug: string;
  title: string;
  summary: string;
  whatItDoes: string;
  whyUseful: string;
  architecture: string;
  stack: string[];
  process: string[];
  category: ProjectCategory[];
  badges: ProjectBadge[];
  sourceHref?: string;
  sourceLabel?: string;
  limitations: string[];
  /** null until the editorial illustration exists; pages fall back to the recipe screenshot. */
  illustration?: null;
  /** null until the architecture diagram exists; pages fall back to a text flow. */
  diagram?: null;
};

export const badgeLabels: Record<ProjectBadge, string> = {
  "official-meta": "Official Meta",
  "open-source": "Open Source",
  community: "Community Project",
  research: "Research",
};

export const projects: MuseProject[] = [
  {
    slug: "browser-based-website-development",
    title: "Browser-Based Website Development",
    summary:
      "An AI workflow that creates a website, opens it in a browser, inspects the result and makes corrections.",
    whatItDoes:
      "Builds a user interface, launches it in a browser, takes screenshots or visual checks, and iterates until the layout matches the intended result.",
    whyUseful:
      "Closes the gap between generating code and verifying that the running product looks and behaves correctly.",
    architecture: "Model writes code → browser opens the result → visual inspection → corrections",
    stack: ["Muse Spark", "Browser tools", "Vision"],
    process: [
      "Receive task",
      "Generate code",
      "Run application",
      "Inspect result",
      "Identify issues",
      "Make corrections",
      "Validate output",
    ],
    category: ["software-development", "web", "computer-use"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/05_web_design",
    sourceLabel: "Meta Model API examples",
    limitations: [
      "Visual checks depend on tooling quality",
      "Does not replace product design judgment",
    ],
  },
  {
    slug: "iterative-game-development",
    title: "Iterative Game Development",
    summary:
      "Builds a game, runs it, playtests through a browser and improves based on observed failures.",
    whatItDoes:
      "Creates game code, launches it, interacts with the running game, detects problems and patches them in a loop.",
    whyUseful:
      "Treats the running product as ground truth rather than stopping at generated source files.",
    architecture: "Generate → execute → interact → detect issues → modify → rerun",
    stack: ["Muse Spark", "Browser tools", "Three.js"],
    process: [
      "Receive task",
      "Generate game code",
      "Launch in browser",
      "Playtest",
      "Detect failures",
      "Patch",
      "Rerun",
    ],
    category: ["software-development", "web"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/06_iterative_game_dev",
    sourceLabel: "Meta Model API examples",
    limitations: ["Long loops can be costly", "Game quality still needs human taste"],
  },
  {
    slug: "multi-agent-product-studio",
    title: "Multi-Agent Product Studio",
    summary:
      "A four-role Hermes team turns a one-line idea into a working app and launch package, coordinating on a shared Kanban board.",
    whatItDoes:
      "A product manager writes the brief and a runbook, then splits the work into Kanban tasks for a backend engineer, a frontend engineer and a technical writer. Every cross-role decision is a comment on a task, and the product manager settles questions and judges the result against the brief.",
    whyUseful:
      "Shows Muse as a coordination problem across roles, not a single chat turn.",
    architecture: "Product manager writes the brief → tasks on a shared Kanban board → backend, frontend and writer work them → product manager judges the result",
    stack: ["Muse Spark", "Hermes", "Kanban board"],
    process: [
      "Define brief",
      "Plan work",
      "Build in parallel",
      "Review",
      "Document",
      "Validate",
    ],
    category: ["software-development", "multi-agent"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/08_multi_agent_orchestration",
    sourceLabel: "Meta Model API examples",
    limitations: ["Coordination overhead", "The product manager is the only arbiter, so its judgement shapes the result"],
    diagram: null,
  },
  {
    slug: "github-automation",
    title: "GitHub Automation",
    summary: "A GitHub bot that triages issues, reviews pull requests and, when a maintainer asks, opens a fix for human review.",
    whatItDoes:
      "GitHub Actions workflows hand each repository event to an OpenCode agent running on Muse Spark. It labels issues and asks for reproductions, reviews changed files against the style guide, answers questions with citations, and on a maintainer's request writes a fix with a test and opens a pull request.",
    whyUseful: "Shows a repository agent built from standard parts — GitHub Actions, OpenCode and Muse Spark — with human gates on every write.",
    architecture: "GitHub event → GitHub Actions → OpenCode agent on Muse Spark → triage, review or fix → pull request a person merges",
    stack: ["Muse Spark", "OpenCode", "GitHub Actions"],
    process: ["Receive event", "Triage", "Review", "Propose fix", "Validate"],
    category: ["software-development", "automation"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/11_github_repo_agent",
    sourceLabel: "Meta Model API examples",
    limitations: ["Needs least-privilege tokens; the recipe never closes issues and a person merges every fix", "Review quality varies by task"],
    diagram: null,
  },
  {
    slug: "computer-use-on-linux",
    title: "Computer Use on Linux",
    summary: "Operates a Linux desktop from screenshots and interface actions.",
    whatItDoes:
      "Observes the graphical interface, plans actions such as clicks and typing, then verifies the result.",
    whyUseful: "Extends agents beyond APIs into real graphical software.",
    architecture: "Observe interface → plan → act → verify",
    stack: ["Muse Spark", "Computer-use tooling"],
    process: ["Observe", "Plan", "Act", "Verify"],
    category: ["computer-use", "automation"],
    badges: ["official-meta", "research"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/12_computer_use",
    sourceLabel: "Meta computer-use documentation",
    limitations: [
      "Interface changes can break workflows",
      "On-screen content can contain hostile instructions",
    ],
  },
  {
    slug: "local-code-review-with-glimmer",
    title: "Local Code Review with Glimmer",
    summary:
      "A fully local workflow where Glimmer reads source files, reviews them and writes a report to disk.",
    whatItDoes:
      "Runs without Meta Model API: the local model calls filesystem tools, inspects code and produces a written review.",
    whyUseful:
      "Lets you review selected code in your own environment and keep the resulting report on your machine.",
    architecture: "Local model → filesystem tools → review → report on disk",
    stack: ["Muse Glimmer", "Filesystem tools", "Local runtime"],
    process: ["Reason", "Read files", "Review", "Write report"],
    category: ["local-ai", "software-development"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/agentic-fundamentals",
    sourceLabel: "Meta open-source examples",
    limitations: ["Hardware dependent", "Weaker than Spark on difficult tasks"],
  },
  {
    slug: "screenshot-bug-fixing",
    title: "Screenshot Bug Fixing",
    summary: "From a UI screenshot: diagnose the problem, locate code and repair it.",
    whatItDoes:
      "Uses visual input to find UI issues, maps them to code, applies a fix and validates.",
    whyUseful: "Turns a screenshot into a concrete engineering workflow.",
    architecture: "Screenshot → diagnose → locate code → patch → validate",
    stack: ["Muse Spark", "Vision", "Repository tools"],
    process: ["Capture screenshot", "Diagnose", "Locate code", "Patch", "Validate"],
    category: ["software-development", "images"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/02_screenshot_bugfix",
    sourceLabel: "Meta Model API examples",
    limitations: ["Needs a reliable mapping from UI to code"],
  },
  {
    slug: "scheduled-monitoring",
    title: "Scheduled Monitoring",
    summary: "Recurring checks while a Muse Code session stays running.",
    whatItDoes:
      "Wakes on a schedule, inspects a target, acts or alerts, then waits for the next run.",
    whyUseful: "Saves repeated manual checks and brings changes to your attention when they matter.",
    architecture: "Schedule → wake → inspect → act or alert → sleep",
    stack: ["Muse Spark", "Schedulers", "Muse Code workflows"],
    process: ["Schedule", "Wake", "Inspect", "Act or alert", "Sleep"],
    category: ["automation"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/04_muse_code/09_loop_and_cron",
    sourceLabel: "Meta Model API examples",
    limitations: ["Muse Code must remain running; jobs belong to the current session and recurring jobs expire after seven days", "Continuous runs have cost", "Repeating a check should not accidentally repeat a purchase, message or other consequential action"],
  },
  {
    slug: "parallel-worktrees",
    title: "Parallel Work Across Git Worktrees",
    summary:
      "Multiple agents work in isolated Git worktrees—separate working copies of a repository—so parallel changes do not overwrite each other.",
    whatItDoes:
      "Splits tasks, assigns workers to separate worktrees, then merges and validates results.",
    whyUseful: "A practical pattern Meta emphasizes for Muse Code multi-agent work.",
    architecture: "Split tasks → isolated workers → merge → validate",
    stack: ["Muse Code", "Git worktrees", "Muse Spark"],
    process: ["Split", "Spawn workers", "Isolate worktrees", "Merge", "Validate"],
    category: ["software-development", "multi-agent"],
    badges: ["official-meta"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/04_muse_code/06_subagent_fanout",
    sourceLabel: "Muse Code documentation",
    limitations: ["Merges still need judgment", "Parallel workers can compete for the same computing resources"],
  },
  {
    slug: "voice-controlled-application",
    title: "Voice-Controlled Application",
    summary: "Speech recognition connected to an interactive application.",
    whatItDoes:
      "Streams speech, interprets intent and drives application actions such as game moves.",
    whyUseful: "Lets people control a chess application with supported spoken commands.",
    architecture: "Speech → transcription → intent → application action",
    stack: ["Muse Voice Transcribe", "Interactive application"],
    process: ["Speak", "Transcribe", "Parse intent", "Act", "Confirm"],
    category: ["voice"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/06_muse_voice/02_voice_chess_cua",
    sourceLabel: "Meta Model API examples",
    limitations: ["Only supported command patterns are accepted; other transcripts are rejected", "Accepted commands act automatically without a separate confirmation prompt"],
  },
  {
    slug: "parallel-code-porting",
    title: "Porting Code with Wonder and Ember",
    summary:
      "Muse Wonder plans and checks the work while Muse Ember workers port 16 Pygments lexers from Python to Rust in parallel.",
    whatItDoes:
      "Wonder briefs a worker to build a checker that compares Python and Rust token streams, writes the plan and handoffs, then starts 16 Ember porters, one language each in its own worktree. A merge worker combines the ports and Wonder runs the benchmarks.",
    whyUseful:
      "Shows the split Meta recommends: the larger model makes the few decisions that need judgment, and the cheaper model does the bounded, repeated coding. In Meta’s recorded run every port matched the Python reference on 62 held-out files.",
    architecture: "Wonder plans → Ember builds the checker → 16 Ember porters in worktrees → merge → Wonder checks and benchmarks",
    stack: ["Muse Wonder", "Muse Ember", "Muse Code", "Git worktrees", "Rust"],
    process: ["Build the checker", "Map the code", "Plan and hand off", "Port in parallel", "Merge", "Score held-out files"],
    category: ["software-development", "multi-agent"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/08_muse_ember/01_python_to_rust",
    sourceLabel: "Meta Model API examples",
    limitations: [
      "Works when tasks split by file and a reference implementation exists to compare against; use one agent when tasks share files",
      "Runs unattended, so Meta recommends a disposable sample project",
      "Models are non-deterministic; Meta’s figures come from its own runs",
    ],
    illustration: null,
    diagram: null,
  },
  {
    slug: "photo-library-subagents",
    title: "Sorting a Photo Library with Subagents",
    summary:
      "One prompt in Muse Code: Muse Wonder writes a photo pipeline and 16 Muse Ember subagents caption, rename and sort 10,000 photos.",
    whatItDoes:
      "Wonder captions a small sample to choose the albums, writes one pipeline script, splits the photos into 16 shards and spawns 16 Ember subagents. Each runs the script, which sends 8 photos per Ember request at 512 px with minimal reasoning effort.",
    whyUseful:
      "The settings in the prompt matter for cost. In Meta’s runs, batching photos cut 11,477 requests to 1,269 and output tokens from 4.99 million to 0.47 million. Every photo was filed, and about 86% landed in the album the dataset’s own labels suggest.",
    architecture: "Wonder samples and writes the pipeline → 16 Ember subagents run it on their shards → Wonder checks and reports",
    stack: ["Muse Wonder", "Muse Ember", "Muse Code", "Python", "Vision"],
    process: ["Sample photos", "Choose albums", "Write the pipeline", "Fan out to 16 workers", "Caption and file", "Check and report"],
    category: ["images", "multi-agent", "automation"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/08_muse_ember/02_organizing_images_with_subagents",
    sourceLabel: "Meta Model API examples",
    limitations: [
      "The recipe auto-approves the agents’ shell commands and lets them read the API key, so use a key you can share and run it only in the recipe’s folder",
      "Album names and file layout change from run to run",
      "A key with a low rate limit can hit 429 errors; ask for fewer subagents",
    ],
    illustration: null,
    diagram: null,
  },
  {
    slug: "video-sticker-pack",
    title: "Animated Stickers from a Video",
    summary:
      "SAM 3.1 tracks a named animal through a video, and the recipe turns the cutout into three transparent animated stickers.",
    whatItDoes:
      "Uploads a video with a noun such as dog or cat, parses the streamed masks, keeps the longest-lived track, removes the background frame by frame and exports 512 × 512 animated WebP stickers with a tray icon and a pack manifest.",
    whyUseful:
      "SAM supplies the object identity across frames and the pixel masks; everything after that is ordinary image processing with no other model call. Saved responses can be replayed while you adjust the output.",
    architecture: "Video + noun → SAM 3.1 tracks and masks → longest track → cutout → three animated stickers",
    stack: ["SAM 3.1", "@meta-sam/parser", "FFmpeg", "Python"],
    process: ["Prepare the video", "Request the object", "Pick the longest track", "Cut out each frame", "Choose three moments", "Export the pack"],
    category: ["images"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/07_sam/02_video_to_sticker_pack",
    sourceLabel: "Meta Model API examples",
    limitations: [
      "When several matching animals appear, it picks the one present in the most frames unless you pass a track ID",
      "Videos are uploaded and processed as files, not analysed live",
    ],
    illustration: null,
    diagram: null,
  },
  {
    slug: "speaker-captions",
    title: "Speech-Bubble Captions for Each Speaker",
    summary:
      "Muse Voice separates who spoke when, SAM 3.1 tracks the people, and the app places each caption beside the right speaker.",
    whatItDoes:
      "Runs Muse Voice diarization and a SAM request for people in parallel on an uploaded video. You listen to each voice sample and pick the matching person, preview speech bubbles that avoid covering anyone, then render an MP4 with the original audio.",
    whyUseful:
      "Combines two Meta Model API services on one key: one answers who is speaking, the other where that person is in each frame.",
    architecture: "Upload → Muse Voice diarization ∥ SAM 3.1 people tracks → you match voices to people → captioned MP4",
    stack: ["Muse Voice Transcribe", "SAM 3.1", "React", "FFmpeg"],
    process: ["Upload a video", "Transcribe and track", "Match voices to people", "Preview captions", "Render the video"],
    category: ["voice", "images"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-model-cookbook/tree/main/07_sam/03_headlocked_speech_bubble_captions",
    sourceLabel: "Meta Model API examples",
    limitations: [
      "A person matches each voice to a speaker; the app does not decide it alone",
      "Works on uploaded files, not live video",
      "The render is at the analysis size, 960 pixels on the longest edge by default",
    ],
    illustration: null,
    diagram: null,
  },
  {
    slug: "spark-open-on-mac",
    title: "Running Spark Open on Mac Studios",
    summary:
      "Serves the open-weight Muse Spark Open across two or four Thunderbolt-linked Mac Studios with an OpenAI-compatible API.",
    whatItDoes:
      "mlx.launch starts the same mlx-lm server on every Mac over SSH. Each Mac loads its share of the NVFP4 checkpoint, and the Macs exchange intermediate results over RDMA on Thunderbolt 5.",
    whyUseful:
      "A documented path to self-hosting Spark Open without data-center GPUs, for teams that want the weights on hardware they control.",
    architecture: "Primary Mac → mlx.launch over SSH → each Mac loads a share → RDMA over Thunderbolt 5 → API on port 8080",
    stack: ["Muse Spark Open", "mlx-lm", "MLX", "Thunderbolt 5"],
    process: ["Link the Macs", "Install mlx-lm", "Write the hostfile", "Start the server", "Send a test prompt"],
    category: ["local-ai"],
    badges: ["official-meta", "open-source"],
    sourceHref: "https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-spark/recipes/muse-spark-open-mac",
    sourceLabel: "Meta open-source cookbook",
    limitations: [
      "Needs two Mac Studios with M5 Ultra and 512 GB each, or four with 256 GB each, on macOS 26.2 or later",
      "Every pair of Macs needs a direct Thunderbolt 5 link, and each Mac stores the full checkpoint",
      "Meta estimates about four hours to complete",
    ],
    illustration: null,
    diagram: null,
  },
];

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "software-development", label: "Software Development" },
  { id: "web", label: "Web" },
  { id: "research", label: "Research" },
  { id: "automation", label: "Automation" },
  { id: "local-ai", label: "Local AI" },
  { id: "voice", label: "Voice" },
  { id: "images", label: "Images" },
  { id: "computer-use", label: "Computer Use" },
  { id: "multi-agent", label: "Multi-Agent" },
];

export function getProject(slug: string): MuseProject | undefined {
  return projects.find((p) => p.slug === slug);
}
