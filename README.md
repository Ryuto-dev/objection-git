<div align="center">

<h1>⚖️ Objection.git</h1>

<p><strong>Put your spaghetti code on trial.</strong></p>
<p>An Ace Attorney-style <strong>Multi-Agent pixel courtroom</strong> that cross-examines Git commits, Pull Requests, and vibe-coded diffs — complete with original 8-bit chiptune drama, interactive judge rulings, and shareable <strong>Official Verdict Posters</strong>.</p>

<p>
  <a href="https://a794756267.github.io/objection-git/"><strong>⚖️ Live Online Demo</strong></a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-multi-agent-architecture">Multi-Agent Architecture</a> ·
  <a href="#-cli--ci-usage">CLI & CI</a>
</p>

<p>
  <a href="https://a794756267.github.io/objection-git/"><img src="https://img.shields.io/badge/Live_Demo-Play_Now-ef4444?style=for-the-badge" alt="Live Demo" /></a>
  <a href="https://github.com/a794756267/objection-git/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/a794756267/objection-git/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI Status" /></a>
  <img src="https://img.shields.io/badge/Zero_API_Key-Play_Instantly-16a34a?style=for-the-badge" alt="Zero API Key" />
  <img src="https://img.shields.io/badge/Multi--Agent-4--Stage_Clash-dc2626?style=for-the-badge" alt="Multi-Agent" />
  <img src="https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge" alt="MIT License" />
</p>

<br />

<a href="https://a794756267.github.io/objection-git/">
  <img src="./docs/screenshots/demo.gif" alt="Objection.git Live Pixel Courtroom Demo — OBJECTION!, Cross-Examination & Official Verdict Poster" width="90%" />
</a>
<p><sub>▲ Click the courtroom above to launch the live browser demo — zero API key required!</sub></p>

</div>

---

## Why Objection.git?

Every developer has pushed a 3:14 AM hotfix with an empty `catch (e) {}`, a hardcoded token, or a commit message that just says `fix`. Plain-text code reviews are boring. **Objection.git turns your diffs into dramatic handheld courtroom theater** — and actually catches real security, reliability, and vibe-coding bugs along the way.

### Showcase

| Interactive Defense & Judge Ruling | Official Verdict Poster (EN) | Official Verdict Poster (中文) |
| :---: | :---: | :---: |
| ![Defense Interactive](./docs/screenshots/defense-interactive.png) | ![Verdict EN](./docs/screenshots/verdict-en.png) | ![Verdict ZH](./docs/screenshots/verdict-zh.png) |

---

## ✨ Features

- **🎮 Zero-Friction Instant Play (No API Key Needed)**
  - Includes **3 handcrafted viral courtroom cases** (*The 3:14 AM Payment Hotfix*, *The Vibe-Coded Auth Disaster*, *The Friday 5 PM "CI Fix"*).
  - Powered by a **20-rule Local Static Forensic Engine** that parses real unified diffs (or raw pasted snippets) and builds dramatic cross-examinations completely offline at \$0 cost.
  - Submit genuinely clean code? Trigger a **Surprise NOT GUILTY Plot Twist** complete with courtroom confetti!
- **🤖 True 4-Agent Adversarial LLM Mode (+ Multi-Model Clash!)**
  - Connect **OpenAI, Anthropic Claude, Google Gemini, DeepSeek, OpenRouter, or local Ollama**.
  - Enable **Multi-Model Clash Mode** to assign *different models* to different courtroom roles (e.g., Claude prosecutes, DeepSeek defends, Gemini delivers the final sentence!).
  - API keys stay 100% in your browser `localStorage` and are never uploaded to any third-party backend.
- **🎨 100% Original 320×180 Pixel Art Stage & 8-Bit Chiptune Synthesizer**
  - 4 original animated courtroom characters (**Vibe Wright**, **Lint Edgeworth**, **Judge Turing**, **Git Blame Witness**) with blinking, talking lip-sync, desk slams, sweating, shock lightning, speedlines, and `OBJECTION!` / `HOLD IT!` / `TAKE THAT!` comic cut-ins.
  - Zero external audio assets — all 4 dynamic chiptune tracks (*Lobby*, *Cross-Examination*, *Pursuit*, *Verdict*) and retro SFX are synthesized live via the **Web Audio API**.
  - Built-in **Cinema Mode (`C`)** hides auxiliary controls for crisp 16:9 GIF/video recording.
- **📜 Viral Shareable Artifacts**
  - Auto-generates a high-resolution (`1080×1350`) vintage parchment **Official Code Verdict PNG Poster** ready for X/Twitter, Reddit, Discord, or Slack.
  - One-click copy for **GitHub PR Markdown Verdict Comments** and **README Shields.io Badges**.
- **🌐 Bilingual (`English` / `简体中文`)** & **⚡ Web + Local CLI (`npx objection-git`)**.

---

## 🚀 Quick Start

### 1. Run Locally (Web Courtroom)

```bash
git clone https://github.com/a794756267/objection-git.git
cd objection-git
pnpm install
pnpm dev
```

Open the local URL printed by Vite and start your first trial in 2 seconds!

### 2. Local CLI — Put Your Real Git Repo on Trial

```bash
# Build all packages once in the workspace
pnpm build

# Put your current uncommitted git diff (or latest HEAD commit) on trial in browser
node packages/cli/dist/index.js

# Or once published to npm:
npx objection-git
```

### 3. Deploy Free Online Demo to GitHub Pages

This repo ships with [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml). Simply push to `main` and enable **Settings → Pages → Source: GitHub Actions** — your live interactive courtroom deploys automatically!

---

## 💻 CLI & CI Usage

```bash
npx objection-git                         # Auto-detect working tree diff (or HEAD commit) & launch courtroom
npx objection-git --staged                # Trial staged changes (git diff --cached)
npx objection-git --commit HEAD~1         # Trial a specific commit
npx objection-git --range main..HEAD      # Trial an entire feature branch
npx objection-git --pr owner/repo#42      # Summon any public GitHub PR directly
npx objection-git --ci --lang en          # Retro ANSI courtroom verdict right inside your terminal
npx objection-git --markdown              # Output a GitHub PR-ready Markdown Verdict Table
npx objection-git --ci --fail-on-guilty   # Exit code 1 if verdict is GUILTY (for CI gates!)
```

Example GitHub PR comment pipe with GitHub CLI:

```bash
gh pr comment 42 --body "$(npx objection-git --range main..HEAD --markdown)"
```

---

## 🧠 Multi-Agent Architecture

```mermaid
flowchart LR
    Diff["Git Diff / PR URL / Snippet"] --> Clerk["1. Forensic Clerk<br/>(Unified Diff + 20 Static Rules)"]
    Clerk --> Prosecutor["2. Prosecutor Agent<br/>(Lint Edgeworth)"]
    Prosecutor --> Defense["3. Defense Agent<br/>(Vibe Wright)"]
    Defense --> Judge["4. Judge Agent<br/>(Judge Turing)"]
    Judge --> Stage["Pixel Courtroom Stage +<br/>8-Bit Chiptune + Verdict Poster"]
```

When LLM mode is enabled, each agent receives structured context from the previous stage and outputs validated JSON beats. If any upstream provider fails or rate-limits, the engine gracefully falls back to the deterministic local forensic director so the courtroom never crashes.

---

## 🔍 Built-in Static Forensic Rules (Zero-Key Engine)

| Category | Examples Flagged Automatically |
| :--- | :--- |
| **Security (Critical)** | Hardcoded API keys/tokens, SQL string interpolation, `eval()` / `new Function`, `dangerouslySetInnerHTML` / `innerHTML`, disabled TLS verification (`rejectUnauthorized: false`), auth bypass smells, wildcard CORS `*` |
| **Reliability** | Empty `catch (e) {}` exception swallowing, `@ts-ignore` / `@ts-nocheck`, `as unknown as` / chained `!.` type fraud, unprotected `JSON.parse`, blocking sync I/O / `while (true)`, magic `setTimeout` race band-aids |
| **Testing & Vibe Sins** | `test.skip` / `it.only`, mass deletion of test assertions, blanket `eslint-disable`, explicit `any` sprawl, leftover `console.log` / `debugger`, eternal `TODO`/`FIXME`, 500+ line mega-diffs, cryptic commit messages (`fix`, `final_v2`, `pls work`) |

---

## 🛠️ Monorepo Structure

```text
objection-git/
├── packages/
│   ├── core/   # @objection-git/core — Diff parser, 20 forensic rules, offline & Multi-Agent engines, formatters
│   ├── web/    # @objection-git/web  — React 19 + Vite + 320x180 Pixel Canvas + Web Audio 8-bit synth + Poster PNG
│   └── cli/    # objection-git       — Local Git collector, HTTP courtroom host, CORS LLM proxy, ANSI terminal court
└── .github/workflows/                # Automated CI tests + GitHub Pages deployment
```

---

## 🤝 Contributing

Want to add a hilarious new forensic rule (e.g. regex backtracking bombs, nested ternaries from hell), a new pixel character, or a new language pack? Check out [CONTRIBUTING.md](./CONTRIBUTING.md) or open a **New Forensic Rule** issue!

If **Objection.git** made you laugh (or saved your Friday deploy), please consider giving it a ⭐!

## 📄 License

[MIT](./LICENSE) — 100% original pixel art, procedural chiptune audio, and source code.
