import type { CodeSample } from "./guides";
import type { Source } from "./models";

/** Hands-on setup steps for products you install or run yourself. Checked against Meta's docs on December 14, 2026. */
export type GetStarted = { heading: string; lede: string; code: CodeSample[]; points: string[]; sources: Source[] };

export const getStarted: Record<string, GetStarted> = {
  code: {
    heading: "Install Muse Code",
    lede: "Meta’s one-line installer puts a native muse binary on your path. Piping a remote script into a shell runs it with your permissions, so read the script at dev.meta.ai first and try Muse Code in a non-critical repository.",
    code: [
      { label: "macOS or Linux", language: "bash", code: "curl -fsSL https://dev.meta.ai/install.sh | bash" },
      { label: "Windows (PowerShell)", language: "powershell", code: "irm https://dev.meta.ai/install.ps1 | iex" },
    ],
    points: [
      "Run muse in a project directory. On first run it asks whether to trust the workspace, which loads its skills, rules and hooks, then signs you in through the browser or with an API key. In CI, set META_API_KEY instead. Meta’s documentation lists muse-spark-1.2 as the default model.",
      "On Windows, agent commands run in PowerShell, the sandbox may show a User Account Control prompt the first time it starts, and voice input and session messaging are unavailable.",
      "Subscriptions default to Contributor mode, which gives more usage in exchange for letting Meta train on your content. Turn it off in /settings under Model → Contributor mode, or for a single run with --contributor-mode off or MUSE_CONTRIBUTOR_MODE=0. On a new computer, the first interactive session turns it on again, so check the setting on each machine.",
      "Pay-as-you-go billing has no Contributor-mode setting: you choose a -contributor model ID or you don’t.",
    ],
    sources: [
      { label: "Muse Code documentation", href: "https://dev.meta.ai/docs/muse-code" },
      { label: "Muse Code subscriptions and Contributor mode", href: "https://dev.meta.ai/docs/muse-code/subscriptions" },
    ],
  },
  glimmer: {
    heading: "Run Glimmer locally",
    lede: "Glimmer is a dense 30B model. The full-precision BF16 weights are about 60 GB and need about 72 GB of GPU memory to serve; the published quantized builds are 17 to 20 GB. Download the weights and dependencies before you go offline.",
    code: [
      { label: "Ollama", language: "bash", code: "ollama run muse-glimmer\n\n# Apple Silicon, with Ollama's MLX engine (DFlash and image input):\nollama run muse-glimmer:30b-mlx" },
      { label: "llama.cpp", language: "bash", code: "llama serve -hf meta-models/Muse-Glimmer-30B-GGUF \\\n  --hf-file Muse-Glimmer-30B-KQuant-17GB-Q4_K_M.gguf \\\n  -a muse-glimmer -ngl 99 -c 131072 -np 1" },
      { label: "vLLM (Docker)", language: "bash", code: "docker run --rm --gpus all --ipc=host -p 8000:8000 \\\n  -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  vllm/vllm-openai:muse-glimmer \\\n  meta-models/Muse-Glimmer-30B \\\n  --served-model-name muse-glimmer \\\n  --tensor-parallel-size 1 \\\n  --enable-auto-tool-choice \\\n  --tool-call-parser muse_glimmer \\\n  --reasoning-parser muse_glimmer \\\n  --generation-config auto" },
    ],
    points: [
      "Quantized builds: the 17 GB K-quant file is the one Meta suggests for llama.cpp, and a dynamic K-quant build is about 20 GB. The vision projector (about 1.4 GB) downloads with the text model.",
      "llama.cpp needs build b10353 or newer; older builds stop with “unknown model architecture: 'muse-glimmer'”.",
      "vLLM serves the full model from Meta’s Docker image, which needs NVIDIA drivers for CUDA 13.0 and about 72 GB of GPU memory on one card or several. The parser names use underscores; with them, reasoning comes back in message.reasoning and the answer in message.content.",
      "Glimmer reasons step by step before it answers. Use the published sampling settings (temperature 1.0, top_p 0.95, top_k 64) and avoid temperature 0.",
      "Running it yourself means you own security, updates and evaluation.",
    ],
    sources: [
      { label: "Run Muse Glimmer (Meta deployment guide)", href: "https://dev.meta.ai/docs/muse-glimmer/deploy" },
      { label: "Muse Glimmer weights and model card (Hugging Face)", href: "https://huggingface.co/meta-models/Muse-Glimmer-30B" },
      { label: "Muse Glimmer GGUF builds (Hugging Face)", href: "https://huggingface.co/meta-models/Muse-Glimmer-30B-GGUF" },
      { label: "muse-glimmer in the Ollama library", href: "https://ollama.com/library/muse-glimmer" },
    ],
  },
};
