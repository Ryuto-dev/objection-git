# Contributing to Objection.git ⚖️

Thank you for helping make code reviews dramatically more entertaining (and safer)!

## Development Setup

```bash
pnpm install
pnpm dev        # Launch Vite dev server for @objection-git/web
pnpm test       # Run Vitest test suite across packages
pnpm typecheck  # Strict TypeScript check for core, web, and cli
pnpm build      # Build all packages & sync web dist into CLI
```

## Ways to Contribute

### 1. Add a New Forensic Code Rule (Most Popular!)
Open `packages/core/src/forensicRules.ts` and add a new `LineRuleDefinition` entry to `LINE_RULES`:
- Pick a clear `id`, `category`, and `severity` (`critical` | `major` | `minor`).
- Write a sharp, low-false-positive `pattern` (plus `excludePattern` if needed).
- Craft witty bilingual (`en` and `zh`) copy for `title`, `summary`, `prosecutorArgument`, `defenseExcuse`, and a genuinely helpful `remediation`.
- Add unit tests in `packages/core/tests/forensicAndOffline.test.ts`.

### 2. Add a Featured Preset Case
Add a classic software engineering disaster (or clean-code redemption story) in `packages/core/src/presetCases.ts`.

### 3. Pixel Art & Audio Polish
- Character sprites & poses live in `packages/web/src/pixel/sprites.ts`.
- Courtroom backdrops & desks live in `packages/web/src/pixel/backgrounds.ts`.
- Procedural Web Audio chiptune sequences live in `packages/web/src/audio/chiptuneEngine.ts`.

> Please ensure all art and audio contributions are **100% original** (no copyrighted assets ripped from third-party games).

## Pull Request Checklist
- `pnpm typecheck` passes with 0 errors
- `pnpm test` passes with 100% green tests
- `pnpm build` succeeds cleanly
- Bonus: run `node packages/cli/dist/index.js --markdown` on your own PR and paste the verdict!
