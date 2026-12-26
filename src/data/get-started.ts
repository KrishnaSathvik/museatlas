import type { CodeSample } from "./guides";
import type { Source } from "./models";

/** Setup steps for products you install yourself. Checked against Meta's docs on December 26, 2026. */
export type GetStarted = { heading: string; lede: string; code: CodeSample[]; points: string[]; sources: Source[] };

export const getStarted: Record<string, GetStarted> = {
  code: {
    heading: "Install Muse Code",
    lede: "Paste one line into your terminal, then type muse inside your project folder. It asks you to sign in the first time.",
    code: [
      { label: "Mac or Linux", language: "bash", code: "curl -fsSL https://dev.meta.ai/install.sh | bash" },
      { label: "Windows (PowerShell)", language: "powershell", code: "irm https://dev.meta.ai/install.ps1 | iex" },
    ],
    points: [
      "Try it first on a project you can afford to break.",
      "To check your plan and how much you have left, type muse usage.",
      "On Windows, voice input isn’t available, and you may see an administrator prompt the first time.",
    ],
    sources: [
      { label: "Muse Code documentation", href: "https://dev.meta.ai/docs/muse-code" },
      { label: "Muse Code plans", href: "https://dev.meta.ai/docs/muse-code/subscriptions" },
    ],
  },
  glimmer: {
    heading: "Install Glimmer 1.5",
    lede: "The quickest way is Muse Inference, Meta’s free app for running Muse models. It picks the right download for your machine.",
    code: [
      { label: "Muse Inference", language: "bash", code: "uv venv --python 3.12 .venv\nsource .venv/bin/activate\nuv pip install muse-inference\n\nmuse-inference pull glimmer_1_5\nmuse-inference serve" },
      { label: "llama.cpp", language: "bash", code: "hf download meta-models/Muse-Glimmer-1.5-30B-GGUF --local-dir ./muse-glimmer-1.5-gguf\ncd muse-glimmer-1.5-gguf\n\nllama-server -m Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf \\\n  --jinja -c 32768 --port 8080" },
      { label: "vLLM (NVIDIA servers)", language: "bash", code: "pip install -U \"vllm>=0.35.0\"\n\nvllm serve meta-models/Muse-Glimmer-1.5-30B \\\n  --reasoning-parser muse \\\n  --tool-call-parser muse \\\n  --enable-auto-tool-choice \\\n  --max-model-len 131072" },
    ],
    points: [
      "Muse Inference works on a Mac with Apple silicon (macOS 26.2 or later) and on Linux with an NVIDIA or AMD graphics card. You need Python 3.11 or later.",
      "To chat in your browser, install Open WebUI and run muse-inference serve open-webui. For coding, run muse-inference serve muse or serve opencode.",
      "On Windows or an older computer, use llama.cpp. The file is 15.7 GB. This command handles text only.",
      "The vLLM version downloads the full 60 GB model and is meant for a server card with 80 GB of memory.",
    ],
    sources: [
      { label: "Muse Inference", href: "https://dev.meta.ai/docs/muse-glimmer/muse-inference" },
      { label: "Other ways to run Glimmer", href: "https://dev.meta.ai/docs/muse-glimmer/deploy" },
    ],
  },
};
