<div align="center">

<h1>⚖️ Objection.git</h1>

<p><strong>把你的屎山代码送上《逆转裁判》像素法庭！</strong></p>
<p>开源<strong>多智能体（Multi-Agent）像素代码法庭</strong>：把任意 Git Commit、Pull Request 或 Vibe Coding 改动送上法庭，由检察官与辩护律师拍桌对线、行号举证、大喊<strong>「异议！」</strong>，并一键导出极具传播力的<strong>高清《最高代码法院·刑事判决书》海报</strong>。</p>

<p>
  <a href="https://a794756267.github.io/objection-git/"><strong>⚖️ 在线秒玩 Demo</strong></a> ·
  <a href="./README.md">English</a> ·
  <a href="#-核心亮点">核心亮点</a> ·
  <a href="#-快速开始">快速开始</a> ·
  <a href="#-cli-与-ci-集成">CLI 与 CI</a> ·
  <a href="#-多智能体架构">多智能体架构</a>
</p>

<p>
  <a href="https://a794756267.github.io/objection-git/"><img src="https://img.shields.io/badge/在线体验-打开即玩-ef4444?style=for-the-badge" alt="在线体验" /></a>
  <a href="https://github.com/a794756267/objection-git/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/a794756267/objection-git/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI Status" /></a>
  <img src="https://img.shields.io/badge/无需_API_Key-打开即玩-16a34a?style=for-the-badge" alt="无需 API Key" />
  <img src="https://img.shields.io/badge/Multi--Agent-4阶段多模型对抗-dc2626?style=for-the-badge" alt="Multi-Agent" />
  <img src="https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge" alt="MIT" />
</p>

<br />

<a href="https://a794756267.github.io/objection-git/">
  <img src="./docs/screenshots/demo.gif" alt="Objection.git 像素法庭动态演示" width="90%" />
</a>
<p><sub>▲ 点击上方动图即可直接进入在线像素法庭体验 — 无需任何 API Key！</sub></p>

</div>

---

## 为什么做 Objection.git？

每个开发者都干过这种事：凌晨三点线上紧急热修、写个空 `catch (e) {}` 把报错吞了、随手留下一句 `// TODO: 上线前修好`，或者把 commit message 写成 `fix` / `final_v2`。枯燥的纯文本 Code Review 没人爱看——**Objection.git 把你的真实代码 Diff 变成一场高燃、爆笑、带 8-bit BGM 的掌机律政法庭剧场**，同时实打实帮你抓出安全、可靠性与 Vibe Coding 暗坑！

### 实机截图预览

| 辩护律师 + 互动法官裁决 | 中文《最高代码法院·刑事判决书》海报 | 英文官方判决书海报 |
| :---: | :---: | :---: |
| ![互动法官](./docs/screenshots/defense-interactive.png) | ![中文判决书](./docs/screenshots/verdict-zh.png) | ![英文判决书](./docs/screenshots/verdict-en.png) |

---

## ✨ 核心亮点

- **🎮 零门槛秒玩（无需 API Key）**
  - 内置 **3 个精雕细琢的双语经典大案**：《凌晨三点的支付热修惨案》《纯 Vibe Coding 鉴权大灾难》《周五五点的“修绿 CI”悬案》。
  - 内置 **20 项本地静态代码法医规则引擎**：支持粘贴任意 `git diff`、直接贴一段源码、或输入公开 GitHub PR 链接，0 Token 成本瞬间编排完整双语庭审剧本。
  - 如果你提交的是真正干净克制的好代码？还会触发**“检察官汗流浃背被当庭反杀”的无罪反转剧情 + 漫天像素彩带**！
- **🤖 真 4-Agent 多模型对抗流水线（支持多模型分庭混战！）**
  - 支持 **OpenAI、Anthropic Claude、Google Gemini、DeepSeek、OpenRouter 及本地 Ollama**。
  - 开启**多模型混战模式**后，可以为检察官、辩护律师、大法官分别指定不同大模型（比如 Claude 负责毒舌起诉、DeepSeek 负责强行洗地、Gemini 负责最终量刑！）。
  - 所有 API Key 仅保存于本机浏览器 `localStorage`，绝不上传至任何第三方服务器。
- **🎨 100% 原创 320×180 像素法庭舞台 + 8-bit 实时合成音乐**
  - 4 位原创高精度像素角色（**成步堂·Vibe**、**林特·御剑**、**图灵大法官**、**Git Blame 神秘证人**），具备眨眼、说话口型同步、指认前臂、双手拍桌、满头冷汗、震惊闪电、红蓝动感速度线与 `异议！` / `等等！` / `看招！` 漫画爆裂弹屏。
  - 零外部 mp3 依赖，基于 **Web Audio API** 实时合成 4 首动态切换的 8-bit 配乐与拍桌/敲法槌/打字机音效。
  - 内置 **纯净录屏模式（按 `C` 键）**，一键隐藏辅助按钮，轻松录制高质量 GIF/短视频分享。
- **📜 一键生成病毒级晒图物料**
  - 高清 `1080×1350` 复古羊皮纸**《最高代码法院·刑事判决书》PNG 海报**（完美适配小红书、朋友圈、X、Reddit、群聊晒图）。
  - 一键复制 **GitHub PR Markdown 判决书评论** 与 **README Shields.io 徽章**。

---

## 🚀 快速开始

### 1. 本地启动像素法庭 Web 端

```bash
git clone https://github.com/a794756267/objection-git.git
cd objection-git
pnpm install
pnpm dev
```

### 2. 用本地 CLI 一行命令审理你自己的 Git 仓库

```bash
# 构建全量包（会自动同步 Web 静态包到 CLI）
pnpm build

# 在任意 Git 仓库目录下运行，自动采集改动并弹起本地像素法庭！
node packages/cli/dist/index.js

# 发布至 npm 后支持一行命令：
npx objection-git
```

### 3. 一键免费部署到 GitHub Pages

仓库已内置 [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml)。推送到你的 GitHub 仓库 `main` 分支后，在 **Settings → Pages → Source** 选择 **GitHub Actions**，即可自动上线属于你的免费在线代码法庭！

---

## 💻 CLI 与 CI 集成

```bash
npx objection-git                         # 自动采集未提交改动（或最新 HEAD）并打开像素法庭
npx objection-git --staged                # 仅审理已暂存改动 (git diff --cached)
npx objection-git --commit HEAD~1         # 审理指定 commit
npx objection-git --range main..HEAD      # 审理整个特性分支改动
npx objection-git --pr owner/repo#42      # 直接传唤任意公开 GitHub PR 上庭
npx objection-git --ci --lang zh          # 纯终端复古彩色 ANSI 法庭速审
npx objection-git --markdown --lang zh    # 输出可直接贴入 PR 的 Markdown 判决书
npx objection-git --ci --fail-on-guilty   # 若判有罪则返回退出码 1（可直接做 CI 卡点！）
```

配合 GitHub CLI 一键给 PR 发表法庭判决书评论：

```bash
gh pr comment 42 --body "$(npx objection-git --range main..HEAD --markdown --lang zh)"
```

---

## 🧠 多智能体架构

```mermaid
flowchart LR
    Diff["Git Diff / PR 链接 / 代码片段"] --> Clerk["1. 法医书记员<br/>(Diff 解析 + 20 项静态法医规则)"]
    Clerk --> Prosecutor["2. 毒舌检察官 Agent<br/>(林特·御剑)"]
    Prosecutor --> Defense["3. 辩护律师 Agent<br/>(成步堂·Vibe)"]
    Defense --> Judge["4. 大法官 Agent<br/>(图灵大法官)"]
    Judge --> Stage["320x180 像素舞台 +<br/>8-Bit 合成器 + 高清判决书海报"]
```

---

## 🤝 参与贡献

欢迎提 Issue 或 PR 新增更多搞笑又实用的代码法医规则、像素角色或语言包！详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

如果 **Objection.git** 逗笑了你（或者帮你拦下了一次周五炸服部署），欢迎点一颗 ⭐ 支持！

## 📄 开源协议

[MIT](./LICENSE) — 全部像素美术、8-bit 合成音频与源码均为 100% 原创。
