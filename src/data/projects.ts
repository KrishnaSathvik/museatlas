export type ProjectCategory = "coding" | "computer" | "local" | "media";

export type MuseProject = {
  slug: string;
  title: string;
  summary: string;
  whatItDoes: string;
  steps: { title: string; detail: string }[];
  madeWith: string[];
  goodToKnow: string[];
  category: ProjectCategory[];
  /** Meta's published code for the example. */
  sourceHref: string;
  /** null until an illustration exists; pages use the screenshot from Meta's example. */
  illustration?: null;
};

const COOKBOOK = "https://github.com/meta-models/meta-model-cookbook/tree/main";
const OPEN_COOKBOOK = "https://github.com/meta-models/meta-oss-cookbook/tree/main";

export const projects: MuseProject[] = [
  {
    slug: "browser-based-website-development",
    title: "Build a website and check it in a browser",
    summary: "Muse Spark writes a web page, opens it, looks at the result and fixes what is wrong.",
    whatItDoes: "Most AI tools stop once the code is written. This one opens the page in a real browser, takes screenshots and keeps correcting the layout until it matches the request. Meta’s example makes a retro-style site for a made-up company in about 30 minutes.",
    steps: [
      { title: "Describe the page", detail: "Say what it is for, who will use it and how it should look." },
      { title: "Write the code", detail: "Spark creates the files for the page." },
      { title: "Open it", detail: "The page runs in a browser so Spark can see it." },
      { title: "Compare", detail: "Spark checks the screenshot against your request." },
      { title: "Fix and look again", detail: "It changes what is off and repeats until the page looks right." },
    ],
    madeWith: ["Muse Spark", "OpenCode, a coding tool", "A browser it can control"],
    goodToKnow: ["It can check a layout, but it can’t tell you if the design is any good."],
    category: ["coding"],
    sourceHref: `${COOKBOOK}/03_use_cases/05_web_design`,
  },
  {
    slug: "iterative-game-development",
    title: "Build a racing game and play-test it",
    summary: "Muse Spark writes a 3D kart game, drives the kart itself and fixes the problems it finds.",
    whatItDoes: "Spark writes the game, starts it, uses the controls and watches what happens. When something breaks, it changes the code and plays again. Meta’s example is a kart race around a glowing sun.",
    steps: [
      { title: "Describe the game", detail: "Set out the controls, the rules and how a player wins." },
      { title: "Write a first version", detail: "Spark builds the scene, the controls and the rules." },
      { title: "Play it", detail: "It runs the game in a browser and tries the controls." },
      { title: "Find what is wrong", detail: "It notes where movement, rules or graphics are off." },
      { title: "Fix and play again", detail: "It makes one change at a time and replays that part." },
    ],
    madeWith: ["Muse Spark", "OpenCode, a coding tool", "Three.js", "Free 3D models from Kenney"],
    goodToKnow: ["Many rounds of testing can get expensive.", "A person still has to decide if the game is fun."],
    category: ["coding"],
    sourceHref: `${COOKBOOK}/03_use_cases/06_iterative_game_dev`,
  },
  {
    slug: "multi-agent-product-studio",
    title: "Build an app with a team of four AI roles",
    summary: "One AI acts as product manager and three others build the app, the screens and the guide.",
    whatItDoes: "You give a one-line idea. The product manager writes the plan and splits it into tasks on a shared board. Two engineers and a writer pick up the tasks, leave comments for each other and hand in their work for checking.",
    steps: [
      { title: "Write the plan", detail: "The product manager asks a few questions and writes a short brief." },
      { title: "Split the work", detail: "It puts tasks on a shared board and marks which ones depend on others." },
      { title: "Build side by side", detail: "Two engineers and a writer work on their own tasks." },
      { title: "Answer questions", detail: "Anyone who is stuck leaves a comment and the product manager decides." },
      { title: "Check the result", detail: "The product manager compares everything with the brief." },
    ],
    madeWith: ["Muse Spark", "Hermes, an agent tool", "A shared task board"],
    goodToKnow: ["One AI decides what is good enough, so its judgment shapes the whole result.", "Four roles cost more than one."],
    category: ["coding"],
    sourceHref: `${COOKBOOK}/03_use_cases/08_multi_agent_orchestration`,
  },
  {
    slug: "github-automation",
    title: "A GitHub helper that reviews and fixes",
    summary: "A bot that sorts new issues, reviews code changes and writes a fix when you ask.",
    whatItDoes: "Each time something happens in your GitHub project, Muse Spark takes a look. It labels issues, asks for missing details, reviews changes against your style guide and answers questions. When a maintainer asks, it writes a fix with a test.",
    steps: [
      { title: "Something happens", detail: "Someone opens an issue, sends a change or leaves a comment." },
      { title: "Sort it", detail: "The bot labels it and asks for details if they are missing." },
      { title: "Review the code", detail: "It reads the changed files and comments on problems." },
      { title: "Suggest a fix", detail: "If a maintainer asks, it writes the fix and a test." },
      { title: "A person decides", detail: "Nothing goes into the project until someone approves it." },
    ],
    madeWith: ["Muse Spark", "OpenCode", "GitHub Actions"],
    goodToKnow: ["Give it only the GitHub permissions it needs.", "It never closes an issue or approves its own fix."],
    category: ["coding"],
    sourceHref: `${COOKBOOK}/03_use_cases/11_github_repo_agent`,
  },
  {
    slug: "screenshot-bug-fixing",
    title: "Fix a bug from a screenshot",
    summary: "Show Muse Spark a picture of the problem and it finds and repairs the code.",
    whatItDoes: "You don’t have to describe the bug in words. Spark looks at the screenshot, works out which part of the code draws that piece of the screen, fixes it and checks the new version. Meta’s example repairs a bar of buttons that hid part of a form in a real open-source project.",
    steps: [
      { title: "Take a screenshot", detail: "Make sure the problem is easy to see." },
      { title: "Say what is wrong", detail: "Spark describes the fault and what it should look like." },
      { title: "Find the code", detail: "It traces the problem to the right file." },
      { title: "Fix it", detail: "It makes a small change." },
      { title: "Check again", detail: "It looks at the screen again, including the parts nearby." },
    ],
    madeWith: ["Muse Spark", "OpenCode, a coding tool"],
    goodToKnow: ["It works best when the code is tidy enough to match a screen to a file."],
    category: ["coding", "media"],
    sourceHref: `${COOKBOOK}/03_use_cases/02_screenshot_bugfix`,
  },
  {
    slug: "parallel-worktrees",
    title: "Make several code changes at the same time",
    summary: "Muse Code gives each helper its own copy of the project so they don’t get in each other’s way.",
    whatItDoes: "Instead of doing changes one after another, Muse Code starts a helper for each. In Meta’s example, six helpers add five features to a small game and fix a bug, each in its own copy of the project. You can check on them, redirect one or stop it while the others carry on.",
    steps: [
      { title: "Split the work", detail: "Break it into changes that don’t depend on each other." },
      { title: "Start the helpers", detail: "Each gets one task and its own copy of the project." },
      { title: "Work side by side", detail: "No helper can overwrite another’s files." },
      { title: "Combine", detail: "Bring the changes together and sort out any clashes." },
      { title: "Test everything", detail: "Changes that work alone can still fail together." },
    ],
    madeWith: ["Muse Code", "Git worktrees, a way to keep several copies of a project"],
    goodToKnow: ["Many helpers at once can slow your computer down.", "You still need to review how the changes fit together."],
    category: ["coding"],
    sourceHref: `${COOKBOOK}/04_muse_code/06_subagent_fanout`,
  },
  {
    slug: "scheduled-monitoring",
    title: "Check something on a schedule",
    summary: "Muse Code looks at something every so often and tells you when it changes.",
    whatItDoes: "You set what to check, how often and what counts as news. Muse Code wakes up, looks, does the job and then waits for the next time. Meta’s example reads a bug list every morning at 8 and writes a short summary.",
    steps: [
      { title: "Set it up", detail: "Choose what to check, how often and when to tell you." },
      { title: "Look", detail: "Muse Code wakes up at the set time and checks." },
      { title: "Tell you", detail: "It lets you know if something changed, or does the one thing you allowed." },
      { title: "Wait", detail: "It goes quiet until the next check." },
    ],
    madeWith: ["Muse Code"],
    goodToKnow: [
      "Muse Code has to stay open on your computer.",
      "A repeating check stops after seven days.",
      "This is for developers. For everyday reminders, use the Muse app.",
    ],
    category: ["computer"],
    sourceHref: `${COOKBOOK}/04_muse_code/09_loop_and_cron`,
  },
  {
    slug: "computer-use-on-linux",
    title: "Let Muse play Minesweeper on a desktop",
    summary: "Muse Spark looks at a Linux screen, finds the game, opens it and plays.",
    whatItDoes: "Spark gets one goal: find Minesweeper, open it and play. It sees the screen as a picture, picks the next click or key press, and looks again before it goes on. Everything runs on a throwaway desktop, so it never touches your own files.",
    steps: [
      { title: "Look", detail: "Spark takes a screenshot and works out what is open." },
      { title: "Decide", detail: "It picks the next step toward the goal." },
      { title: "Act", detail: "It clicks, types or scrolls." },
      { title: "Check", detail: "It takes another screenshot to see if that worked." },
    ],
    madeWith: ["Muse Spark", "OpenCode, a coding tool", "Cua, a throwaway Linux desktop"],
    goodToKnow: ["Don’t sign in to your own accounts on that desktop. Text on a screen can try to trick it.", "A small change in an app’s layout can confuse it."],
    category: ["computer"],
    sourceHref: `${COOKBOOK}/03_use_cases/12_computer_use`,
  },
  {
    slug: "local-code-review-with-glimmer",
    title: "Private code review on your own computer",
    summary: "Muse Glimmer reads your code, writes a review and saves it, all without the internet.",
    whatItDoes: "Your code never leaves your machine. Glimmer opens the files you point it to, looks for problems and writes a report you can read later.",
    steps: [
      { title: "Pick the files", detail: "Choose what Glimmer may read." },
      { title: "Read", detail: "It opens each file on your computer." },
      { title: "Review", detail: "It looks for mistakes and marks anything it isn’t sure about." },
      { title: "Save a report", detail: "You get a file with its findings and where they are." },
    ],
    madeWith: ["Muse Glimmer"],
    goodToKnow: ["How fast it runs depends on your computer.", "Glimmer misses more than Spark does on hard problems."],
    category: ["local", "coding"],
    sourceHref: `${OPEN_COOKBOOK}/muse-glimmer/agentic-fundamentals`,
  },
  {
    slug: "spark-open-on-mac",
    title: "Run Spark Open on linked Macs",
    summary: "Join two or four Mac Studios with cables and run Meta’s biggest free model on them.",
    whatItDoes: "Spark Open is too big for one Mac. This example splits it across several, joined with Thunderbolt 5 cables, so they act as one server that your own apps can call.",
    steps: [
      { title: "Connect the Macs", detail: "Run a Thunderbolt 5 cable between every pair." },
      { title: "Install the software", detail: "Put mlx-lm and the model on each Mac." },
      { title: "List them", detail: "Write down each Mac’s address in one settings file." },
      { title: "Start it", detail: "One command starts the server on all of them." },
      { title: "Try it", detail: "Send a test question from your app." },
    ],
    madeWith: ["Muse Spark Open", "mlx-lm"],
    goodToKnow: [
      "You need two Mac Studios with M5 Ultra and 512 GB each, or four with 256 GB each, on macOS 26.2 or later.",
      "Every Mac stores the full model.",
      "Meta says to allow about four hours.",
    ],
    category: ["local"],
    sourceHref: `${OPEN_COOKBOOK}/muse-spark/recipes/muse-spark-open-mac`,
  },
  {
    slug: "parallel-code-porting",
    title: "Move code from Python to Rust",
    summary: "Muse Wonder plans and checks while 16 copies of Muse Ember rewrite the code.",
    whatItDoes: "Meta used this to move 16 parts of a Python project to Rust, a faster language. Wonder made the plan, and Ember did the rewriting, one part each. In Meta’s own run, every part gave the same results as the original on 62 test files the models had never seen.",
    steps: [
      { title: "Build a checker", detail: "A tool that runs the old and new code and compares the results." },
      { title: "Make a plan", detail: "Wonder writes clear instructions for each helper." },
      { title: "Rewrite", detail: "Sixteen Ember helpers each take one part." },
      { title: "Combine", detail: "One helper joins the parts and runs every check." },
      { title: "Test on new files", detail: "The finished code is tried on files nobody used before." },
    ],
    madeWith: ["Muse Wonder", "Muse Ember", "Muse Code"],
    goodToKnow: [
      "It works when the job splits into separate files and you have the original to compare with.",
      "It runs without stopping to ask, so try it on a project you can throw away.",
      "The results come from Meta’s own runs. Yours may differ.",
    ],
    category: ["coding"],
    sourceHref: `${COOKBOOK}/08_muse_ember/01_python_to_rust`,
  },
  {
    slug: "photo-library-subagents",
    title: "Sort 10,000 photos",
    summary: "Muse Wonder picks the albums, then 16 copies of Muse Ember caption and file every photo.",
    whatItDoes: "Wonder looks at a few photos to choose the albums and writes the sorting script. Ember then works through the rest, eight photos at a time to save money. In Meta’s run, every photo was filed and about 86% landed in the album you would expect.",
    steps: [
      { title: "Look at a sample", detail: "Ember describes a few photos." },
      { title: "Choose albums", detail: "Wonder reads the descriptions and names the albums." },
      { title: "Write the script", detail: "Wonder tests it on one photo first." },
      { title: "Share out the work", detail: "Sixteen Ember helpers each take a pile of photos." },
      { title: "Check", detail: "Wonder makes sure every photo is filed and reports the totals." },
    ],
    madeWith: ["Muse Wonder", "Muse Ember", "Muse Code"],
    goodToKnow: [
      "The helpers run commands and use your API key without asking, so run it in its own folder.",
      "Album names change from one run to the next.",
    ],
    category: ["media", "computer"],
    sourceHref: `${COOKBOOK}/08_muse_ember/02_organizing_images_with_subagents`,
  },
  {
    slug: "video-sticker-pack",
    title: "Turn a video into animated stickers",
    summary: "Name an animal in your video and get three moving stickers with no background.",
    whatItDoes: "SAM 3.1 finds the animal you name and follows it through the clip. The example cuts it out of each frame, picks the liveliest moments and saves three stickers.",
    steps: [
      { title: "Pick a video", detail: "Any clip with an animal in it." },
      { title: "Name the animal", detail: "Type “dog” or “cat” and SAM 3.1 finds it in every frame." },
      { title: "Cut it out", detail: "The background is removed." },
      { title: "Choose moments", detail: "It picks three parts with the most movement." },
      { title: "Save the stickers", detail: "You get three animated files ready to use." },
    ],
    madeWith: ["SAM 3.1", "FFmpeg", "Python"],
    goodToKnow: ["If there are several animals, it follows the one on screen the longest unless you choose another."],
    category: ["media"],
    sourceHref: `${COOKBOOK}/07_sam/02_video_to_sticker_pack`,
  },
  {
    slug: "speaker-captions",
    title: "Speech bubbles for each speaker",
    summary: "Upload a conversation and get captions that sit next to whoever is talking.",
    whatItDoes: "Muse Voice works out who is speaking and what they said. SAM 3.1 tracks where each person is. The app puts a speech bubble beside the right person without covering anyone.",
    steps: [
      { title: "Upload a video", detail: "Use a clip with two or more people talking." },
      { title: "Find voices and people", detail: "Muse Voice and SAM 3.1 work at the same time." },
      { title: "Match them up", detail: "Listen to each voice and click the person it belongs to." },
      { title: "Preview", detail: "See the bubbles move with each speaker." },
      { title: "Save the video", detail: "You get a new video with captions and the original sound." },
    ],
    madeWith: ["Muse Voice", "SAM 3.1", "React", "FFmpeg"],
    goodToKnow: ["You match voices to people yourself.", "It works on saved videos, not live ones."],
    category: ["media"],
    sourceHref: `${COOKBOOK}/07_sam/03_headlocked_speech_bubble_captions`,
  },
  {
    slug: "voice-controlled-application",
    title: "Play chess by voice",
    summary: "Say “Move E2 to E4” and the piece moves in Apple’s Chess app.",
    whatItDoes: "Muse Voice turns what you say into text. A small program on your Mac checks that it is a proper move, then clicks the board for you. The same idea works for any app with a short list of commands.",
    steps: [
      { title: "Speak", detail: "Say a move, such as “Move E2 to E4”." },
      { title: "Turn it into text", detail: "Muse Voice writes down what you said." },
      { title: "Check it", detail: "The app looks for a move it understands and ignores the rest." },
      { title: "Play it", detail: "The piece moves on the board." },
    ],
    madeWith: ["Muse Voice", "A Mac with Apple’s Chess app", "Python"],
    goodToKnow: ["It plays the move right away without asking you to confirm.", "It only understands moves said in that exact form."],
    category: ["media", "computer"],
    sourceHref: `${COOKBOOK}/06_muse_voice/02_voice_chess_cua`,
  },
];

export function getProject(slug: string): MuseProject | undefined {
  return projects.find((p) => p.slug === slug);
}
