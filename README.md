# Nestlancer UI — Client Portal design kit

A design kit for rebuilding the **Nestlancer client portal** on the shadcn/ui stack, in the same spirit as the sibling `nestlancer-ui` kit (public website): one backend analysis, one questionnaire, one design folder whose `PROMPT.md` is the master brief an AI agent (or a designer) executes.

**What this kit is for:** the client dashboard a paying client of the studio uses every week — requests, quotes, projects, milestones, payments, invoices, messages, notifications, profile, settings. The marketing website and the studio admin are **out of scope** here.

---

## The flow (same as `nestlancer-ui`)

1. **Read** `1-BACKEND-ANALYSIS.md` — what the backend really offers the portal (statuses, payment gating, message rules, endpoint map, gaps).
2. **Fill** `2-QUESTIONNAIRE.md` (or open `2-QUESTIONNAIRE.html`) — tick boxes, skip freely. Every question has a *suggested* answer; questions marked **needed** shape the result most. Four decisions are already locked (see `design/DECISIONS.md`).
3. **Run** `design/PROMPT.md` as the task for an AI coding agent (Arena Agent Mode, Claude Code, Cursor, Codex). It reads the analysis, the questionnaire answers, the screenshots in `design/refs/`, the Swagger specs and the fixtures, then builds the portal family by family, stopping once for your approval.
4. **Check** the result with `design/audit.mjs` and the checks in `PROMPT.md` §8, then read `design/HANDOFF.md`.

---

## What's in the kit

| Path | What it is |
|---|---|
| `1-BACKEND-ANALYSIS.md` | The client-portal cut of the backend: verified statuses, rules that shape screens, endpoint map, what the API cannot do yet |
| `2-QUESTIONNAIRE.md` / `.html` | The questionnaire (same questions, plain + printable form) |
| `design/PROMPT.md` | **The master build prompt** — this wins over everything else in the repo |
| `design/TEMPLATE-ANALYSIS.md` | Page-by-page anatomy of the three shadcn references (from their source code): screen inventories, the ten DNA rules, the page-in-page inventory |
| `design/DESIGN-SOURCES.md` | Curated online design/development sources (Gate T): theme-verification tools, block libraries, dev-craft patterns, per-family shortlist |
| `design/TECH-STACK.md` | The shadcn research digest (3 references analysed) + the locked stack contract |
| `design/COLOR-SYSTEM.md` | The locked colour system: portal blue ramp mapped to shadcn tokens, light + dark, AA-safe statuses |
| `design/FILL-IN.md` | Facts only the owner can fill in. Blanks stay off the pages |
| `design/DECISIONS.md` | Decisions already made, with reasons. The agent appends its own |
| `design/fixtures/` | Seed data shaped like the real API records, pinned to **Mon 5 Oct 2026**, where every number adds up |
| `design/refs/` | The 45 original client-portal screenshots (the current UI, verbatim) + a map to the HTML snapshots, research report and Swagger specs in the sibling repo |
| `design/audit.mjs` | Playwright + axe audit at 1440 / 768 / 390 px, light or dark, with screenshots |
| `design/package.json` | `npm run setup` installs what `audit.mjs` needs |

---

## The five decisions already locked

Recorded with reasons in `design/DECISIONS.md`; the questionnaire lets you override any of them:

1. **Deliverable:** **UI templates only, not an application** (2026-12-25) — self-contained static HTML templates in `templates/`, one per family, offline-capable, vanilla-JS interactions. The Next.js app phase comes later (D6).
2. **Stack (target app phase):** Next.js 16 (App Router) + shadcn/ui (classic Radix flavour) + TanStack Table/Query + Recharts + react-hook-form + zod + nuqs.
3. **Process:** one opinionated design system built family-by-family (no variant lab).
4. **Colour:** the portal blue ramp (`#465fff`) mapped onto proper shadcn tokens with AA-safe status text.
5. **Scope:** the signed-in client portal only (families F03–F22 of the sibling lab; auth screens F01/F02 and public Explore F23 are separate later work).

The questionnaire was **self-answered** on the owner's instruction (2026-12-25) under the templates-only directive — see `2-QUESTIONNAIRE.md`.

---

## Install the Claude skill

The kit is packaged per the **Agent Skills open standard** (a folder with a `SKILL.md`: YAML `name` + `description` frontmatter, instructions body under 500 lines, progressive disclosure into the kit's own files). Claude loads only the metadata at startup and reads the full skill when the task matches, or when invoked directly.

| Where | How |
|---|---|
| Claude Code (this project) | Already in place: `.claude/skills/nestlancer-portal-templates/SKILL.md`. Start Claude Code in the repo root; it loads when relevant, or type `/nestlancer-portal-templates`. |
| Claude Code (any project) | Copy the `nestlancer-portal-templates/` folder into that project's `.claude/skills/` — or into `~/.claude/skills/` to make it personal across all projects. |
| claude.ai / Claude API | Zip the skill folder and upload it through Settings → Capabilities/Skills, or the `/v1/skills` endpoint. |

The skill compresses the kit: read order, workflow with the one approval stop, hard constraints (paise/IST/gating/`COMPLETED` semantics/banned words), the component contracts, and the 9/10 rubric — everything else it points at lives here in the kit.

---

## Where the inputs came from

| Source | Used for |
|---|---|
| `nestlancer-api-public` @ `b7516e8` (2026-10-04) | Every rule, status, endpoint and form limit in the analysis |
| `ui-designing-client-dashboard` (45 screenshots, 57 HTML snapshots, Swagger specs, research report C1–C20 / A1–A15 / KEEP) | The current-UI baseline, the fix list and the content lock |
| `nestlancer-ui` (public-site kit) | The kit structure, the questionnaire style and the craft bar |
| shadcn.io / satnaing-shadcn-admin · shadcnstore Chronicle · shadcnblocks Admin Kit | The stack decision and the 2026 dashboard patterns (see `design/TECH-STACK.md`) |

Do not share client or admin data publicly. The screenshots and fixtures are a historical, non-production snapshot; no form, payment or account action was submitted during capture.
