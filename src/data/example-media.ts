/** Pictures from Meta's examples. `isResult` is false where the picture shows the tool at work, not what it made. */
export type ExampleMedia = { src: string; source: string; isResult: boolean; width: number; height: number; after?: { src: string; width: number; height: number } };

export const exampleMedia: Record<string, ExampleMedia> = {
  "browser-based-website-development": {
    "src": "/examples/browser-based-website-development.png",
    "width": 1280,
    "height": 800,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/03_use_cases/05_web_design/screenshots/11_browser_after_resting.png",
    "isResult": true
  },
  "iterative-game-development": {
    "src": "/examples/iterative-game-development.png",
    "width": 1280,
    "height": 800,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/03_use_cases/06_iterative_game_dev/screenshots/14_browser_final_driving.png",
    "isResult": true
  },
  "multi-agent-product-studio": {
    "src": "/examples/multi-agent-product-studio.png",
    "width": 2208,
    "height": 1552,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/03_use_cases/08_multi_agent_orchestration/assets/08-completed-task-drawer.png",
    "isResult": false
  },
  "computer-use-on-linux": {
    "src": "/examples/computer-use-on-linux.png",
    "width": 1024,
    "height": 768,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/03_use_cases/12_computer_use/screenshots/05_game_board.png",
    "isResult": true
  },
  "screenshot-bug-fixing": {
    "src": "/examples/screenshot-bug-fixing.png",
    "width": 537,
    "height": 561,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/03_use_cases/02_screenshot_bugfix/assets/04-dialog-footer-overlap.png",
    "isResult": true,
    "after": { "src": "/examples/screenshot-bug-fixing-after.png", "width": 499, "height": 537 }
  },
  "scheduled-monitoring": {
    "src": "/examples/scheduled-monitoring.png",
    "width": 1352,
    "height": 340,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/04_muse_code/09_loop_and_cron/assets/01_loop_bug_digest.png",
    "isResult": false
  },
  "parallel-worktrees": {
    "src": "/examples/parallel-worktrees.png",
    "width": 1958,
    "height": 735,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/04_muse_code/06_subagent_fanout/assets/02b_native_isolation.png",
    "isResult": false
  },
  "voice-controlled-application": {
    "src": "/examples/voice-controlled-application.jpg",
    "width": 1920,
    "height": 1080,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/06_muse_voice/02_voice_chess_cua/assets/voice-cua-chess-poster.jpg",
    "isResult": true
  },
  "github-automation": {
    "src": "/examples/github-automation.png",
    "width": 941,
    "height": 660,
    "source": "https://github.com/meta-models/meta-model-cookbook/tree/main/03_use_cases/11_github_repo_agent",
    "isResult": false
  },
  "local-code-review-with-glimmer": {
    "src": "/examples/local-code-review-with-glimmer.png",
    "width": 941,
    "height": 660,
    "source": "https://github.com/meta-models/meta-oss-cookbook/tree/main/muse-glimmer/agentic-fundamentals",
    "isResult": false
  },
  "parallel-code-porting": {
    "src": "/examples/parallel-code-porting.png",
    "width": 861,
    "height": 970,
    "source": "https://github.com/meta-models/meta-model-cookbook/blob/main/08_muse_ember/01_python_to_rust/README.md",
    "isResult": false
  },
  "photo-library-subagents": {
    "src": "/examples/photo-library-subagents.jpg",
    "width": 1600,
    "height": 1464,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/08_muse_ember/02_organizing_images_with_subagents/assets/albums_after.jpg",
    "isResult": true
  },
  "video-sticker-pack": {
    "src": "/examples/video-sticker-pack.png",
    "width": 1600,
    "height": 900,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/07_sam/02_video_to_sticker_pack/assets/00_video_to_sticker_pack.png",
    "isResult": true
  },
  "speaker-captions": {
    "src": "/examples/speaker-captions.png",
    "width": 960,
    "height": 540,
    "source": "https://raw.githubusercontent.com/meta-models/meta-model-cookbook/main/07_sam/03_headlocked_speech_bubble_captions/assets/00_headlocked_captions.png",
    "isResult": true
  },
  "spark-open-on-mac": {
    "src": "/examples/spark-open-on-mac.png",
    "width": 861,
    "height": 620,
    "source": "https://github.com/meta-models/meta-oss-cookbook/blob/main/muse-spark/recipes/muse-spark-open-mac/README.md",
    "isResult": false
  }
};
