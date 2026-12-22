---
description: Research repo-backed build paths for a hackathon idea (read-only)
agent: plan
---

# /hack — Repo-Backed Build Paths

Idea and rubric:

$ARGUMENTS

This is a READ-ONLY planning command. Do not create or edit files. Do not install packages or deploy. Research, propose paths, then WAIT for the user to choose.

## 1. Read the idea and rubric

- Extract the target user, the demo, the constraints, and the scoring criteria.
- If the idea or rubric is missing, ask one short clarifying question and stop.

## 2. Search GitHub (live)

- Run `gh auth status` first. If it is not authenticated, report that and use web search only as a fallback.
- Search repos:
  `gh search repos "<keywords>" --limit 20 --json fullName,description,url,stargazersCount,license,isArchived,updatedAt,language`
- Search code for reusable modules:
  `gh search code "<keywords>" --limit 20 --json repository,path,url`
- Exclude archived repos (`isArchived: true`). Prefer MIT, Apache-2.0, or BSD licenses. Flag copyleft or missing licenses.
- Keep the 3–5 strongest candidates. Note stars, last update, stack, and license.

## 3. Compress candidates with Repomix

- Use the Repomix MCP tools (`pack_remote_repository` / `pack_codebase`) with `compress: true` to inspect only the candidate repos you need.
- If the Repomix MCP is unavailable, use `npx -y repomix --remote <owner/repo> --compress --include "<paths>"` and read only what you need.
- Do not paste large packed outputs into the conversation. Summarize the reusable modules, entry points, and integration surface.

## 4. Verify APIs

- For any SDK, framework, or API the path depends on, check current docs with Context7 before you recommend the approach.

## 5. Propose exactly 3 paths

Present one comparison table and three short cards:

| Path | Repo(s) + license | What we graft | Why it scores | Effort | Main risk |
|---|---|---|---|---|---|
| Fastest Demo | | | | Low | |
| Technical Signal | | | | Medium | |
| UX Polish | | | | Medium | |

For each path, include:

- Concrete repo URL(s), commit or default branch, and license.
- Exact modules or files to graft into `app/`. Never the whole repo.
- 3–5 build steps, each with its verification check.
- How it maps to the rubric criteria.

## 6. Stop and wait

End with:

"Pick a path (1, 2, or 3), or mix parts. I will then hand off to the `stitcher` agent to write `BUILD_PLAN.md` and build it."

Do not start building or editing.
