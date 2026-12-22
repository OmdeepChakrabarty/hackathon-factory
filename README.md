# hackathon-factory

A reusable, open-source template for autonomous hackathon building. Open it in GitHub Codespaces, describe an idea and rubric, pick a repo-backed build path, and let the `stitcher` agent graft, verify, QA, and deploy a Next.js app to Vercel.

## What's inside

| Piece | What it does |
|---|---|
| `app/` | Golden starter: Next.js 16 App Router + Tailwind CSS 4 shell with shared design tokens. |
| `/hack <idea + rubric>` | Read-only planning command. Uses `gh search` and Repomix (`compress: true`) to propose 3 repo-backed paths, then waits. |
| `stitcher` agent | Primary OpenCode agent with a 45-step budget that executes the selected path end to end. |
| `repo-stitcher` skill | Graft minimal modules → check docs with Context7 → record notices → typecheck/build → browser QA → deploy → live check → update docs. |
| `opencode.jsonc` | OpenCode 2 config with 3 core MCP servers and allow/deny permission rules. |
| `.devcontainer/` | Node 22, Python 3.12, `gh`, OpenCode, Vercel CLI, CodeGraph, and `agent-browser` (Chrome for Testing). |
| `agent-browser` | CLI browser automation for exploratory QA. No MCP server, no Playwright dependency. |

Verified with OpenCode 2.6.6, agent-browser 0.45.1, CodeGraph 1.6.7, Vercel CLI 69.7.0, and Next.js 16.5.3.

## Quick start (Codespaces)

1. Push this repo to GitHub, then choose **Code → Codespaces → Create codespace**.
2. Wait for `postCreateCommand` to finish. It installs OpenCode, Vercel CLI, CodeGraph, and agent-browser, then downloads Chrome for Testing.
3. Add repository or Codespaces secrets for the variables below.
4. Run `opencode` in the repo root, connect a model provider with `/connect`, then run `/hack <idea + rubric>`.
5. Pick one of the 3 proposed paths.
6. Switch to the `stitcher` agent (agent picker or Tab) and tell it the chosen path. It writes `BUILD_PLAN.md`, builds in `app/`, runs QA, deploys to Vercel, and updates the docs.

### Environment variables and secrets

Set these as Codespaces secrets or in your shell environment. Never commit them; `.env` and `.env.*` are gitignored.

| Variable | Needed for | Notes |
|---|---|---|
| `GITHUB_PAT` | GitHub remote MCP | Personal access token sent as `Authorization: Bearer …` to `https://api.githubcopilot.com/mcp/`. A fine-grained token with the repo read scopes is enough. |
| `VERCEL_TOKEN` | Vercel deploy | Vercel CLI reads it from the environment. Never pass `--token`. |
| `VERCEL_ORG_ID` | Vercel deploy | Team or account ID from Vercel settings. |
| `VERCEL_PROJECT_ID` | Vercel deploy | Project ID. Required when `app/.vercel/project.json` does not exist (it is gitignored). |
| `CONTEXT7_API_KEY` | Context7 (optional) | Only if you want to send a Context7 key. The server URL works without it. |
| Model provider key | OpenCode model | Set through `/connect` or your provider's environment variable. No model is pinned in `opencode.jsonc`. |

`gh` is authenticated automatically inside Codespaces. For the GitHub MCP, set `GITHUB_PAT` explicitly.

## MCP servers

`opencode.jsonc` configures exactly 3 active servers:

| Server | Type | Config |
|---|---|---|
| `github` | remote | `https://api.githubcopilot.com/mcp/` with `Authorization: Bearer {env:GITHUB_PAT}` and `oauth: false` |
| `repomix` | local | `npx -y repomix --mcp` |
| `context7` | remote | `https://mcp.context7.com/mcp` |

The devcontainer runs `codegraph install --target=opencode --yes`, which adds a global `codegraph` MCP entry. `opencode.jsonc` overrides it with `disabled: true` so the project keeps 3 active MCP servers. The `codegraph` CLI still works locally: run `codegraph init` once at the repo root.

No Playwright or agent-browser MCP server is configured. Use the `agent-browser` CLI instead: it saves context tokens. Its discovery skill lives at `.agents/skills/agent-browser/SKILL.md`.

## Repository layout

```text
.
├── .agents/skills/agent-browser/   # agent-browser discovery stub (from npx skills add)
├── .devcontainer/                  # Codespaces/devcontainer setup
├── .opencode/
│   ├── agents/stitcher.md          # autonomous builder agent (45 steps)
│   ├── commands/hack.md            # /hack read-only planner
│   ├── instructions/hackathon-rules.md
│   └── skills/repo-stitcher/SKILL.md
├── app/                            # Next.js + Tailwind golden starter
├── AGENTS.md                       # always-on repo map and rules
├── BUILD_PLAN.md                   # selected path and acceptance checks
├── THIRD_PARTY_NOTICES.md          # license log for grafted/adapted code
├── opencode.jsonc                  # OpenCode 2 config
└── skills-lock.json                # lock data for the agent-browser skill
```

## Manual commands

```bash
# App
npm --prefix app run dev        # http://localhost:3000
npm --prefix app run typecheck
npm --prefix app run build
npm --prefix app run start

# Code graph
codegraph init
codegraph status

# Browser QA (load the guide first)
agent-browser skills get core
agent-browser open http://localhost:3000
agent-browser snapshot -i
agent-browser console
agent-browser errors
agent-browser close

# Deploy from app/
cd app && vercel deploy --prod --yes
```

## Making it yours

- Change the palette, type, and layout in `app/globals.css` and `app/page.tsx`. Reuse the tokens (`bg-background`, `text-foreground`, `bg-accent`, `bg-surface`, `text-muted`, `border-border`) so stitched modules share one system.
- Tune the edit scope, shell allowlist, and deny rules in `opencode.jsonc` to match your hackathon.
- Add optional MCP servers under `mcp.servers`, keep them `"disabled": true` while unused, and remove the `codegraph` override only if you want the CodeGraph MCP active.
- Update the rubric-specific checks in `.opencode/skills/repo-stitcher/SKILL.md`.

## License and credits

See `THIRD_PARTY_NOTICES.md` for adapted instructions from everything-claude-code (MIT) and the agent-browser discovery skill (Apache-2.0). Add your own project license before publishing.
