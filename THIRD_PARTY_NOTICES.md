# Third-Party Notices

This repository includes adapted instructions and references from the projects below. Their licenses apply to the adapted material.

## everything-claude-code (ECC)

- Repo: <https://github.com/affaan-m/everything-claude-code> (canonical: <https://github.com/affaan-m/ECC>)
- Version: 2.2.3
- Commit: `292c2a2396ab88bf441be853fc5fbcd9a6ac6714` (2026-12-22)
- License: MIT — Copyright (c) 2026 Affaan Mustafa
- Note: Only non-executable guidance was adapted. No ECC hooks, plugins, or scripts were copied into this repo. ECC's bundled `.opencode/opencode.json` uses OpenCode V1 fields and was used only as reference.

### Adapted source paths → target paths

| ECC source path | Target path | What was adapted |
|---|---|---|
| `rules/common/development-workflow.md` | `.opencode/commands/hack.md`, `.opencode/instructions/hackathon-rules.md` | Research-first workflow: `gh search repos` / `gh search code`, Context7 docs, reuse before writing. |
| `commands/plan.md`, `agents/planner.md` | `.opencode/commands/hack.md`, `.opencode/skills/repo-stitcher/SKILL.md`, `BUILD_PLAN.md` | Read-only planning format, wait for confirmation, phase-based plan with checks. |
| `commands/build-fix.md`, `agents/build-error-resolver.md` | `.opencode/instructions/hackathon-rules.md`, `.opencode/skills/repo-stitcher/SKILL.md` | Minimal-diff build/type error loop and stop conditions. |
| `rules/common/security.md`, `rules/web/security.md`, `skills/security-review/SKILL.md` | `.opencode/instructions/hackathon-rules.md` | Concise pre-deploy security checklist: secrets, env vars, input validation, license checks. |
| `skills/verification-loop/SKILL.md` | `.opencode/instructions/hackathon-rules.md`, `.opencode/skills/repo-stitcher/SKILL.md` | Verification phases (build, typecheck, redacted secret scan, diff review) summarized. Browser QA uses `agent-browser`. |
| `skills/browser-qa/SKILL.md` | `.opencode/skills/repo-stitcher/SKILL.md` | QA sequence concept (smoke test, interaction, console/errors) rewritten for `agent-browser`. |
| `rules/web/design-quality.md` | `.opencode/skills/repo-stitcher/SKILL.md` | Short UI polish check via `agent-browser skills get modern-web-guidance`; no full rules copied. |

### ECC items reviewed and not adopted

- Executable hooks under `hooks/` and `scripts/hooks/` (format, typecheck, `console.log` warnings, push reminders, permission auto-approve, shell env injection, and others).
- ECC's OpenCode plugin (`.opencode/plugins/`, `.opencode/index.ts`) and its build payload.
- Multi-stage review ceremonies, mandatory TDD gates, unrelated language stacks, duplicate MCP definitions, and browser/Playwright plugins.

## vercel-labs/agent-browser

- Repo: <https://github.com/vercel-labs/agent-browser>
- CLI version used: agent-browser 0.45.1 (installed globally in the devcontainer)
- Commit for the installed discovery skill: `4afc37cda839e2b6c6811c8967cfea98e8193492`
- License: Apache-2.0
- Vendored file: `.agents/skills/agent-browser/SKILL.md` (discovery stub installed with `npx skills add vercel-labs/agent-browser -a opencode -y`; lock data in `skills-lock.json`)
- Usage: CLI mode only for browser automation and QA. No agent-browser MCP server and no Playwright dependency are configured.

## Skills installer

- `npx skills` from <https://github.com/vercel-labs/skills> (MIT) was used to install the discovery stub above. It is not vendored.

## Starter app dependencies

`app/` uses Next.js, React, Tailwind CSS, TypeScript, and ESLint. Their licenses are listed in `app/package.json` and in each package's own LICENSE file. They are installed from npm and not vendored in this repository.
