# Nestlancer client portal — complete **spec-only handoff**

**As of 26 December 2026:** this directory contains **no frontend application or UI source**. It is an archive-portable implementation brief for a **different LLM agent**. The requester selected a **fixture-driven prototype for all 20 historical client screen families (F03–F22)**, **no live API**, and a **refined portal-blue** visual direction. They then asked to deliver **handoff files only** here, as a downloadable ZIP, rather than build the UI in this directory. Production brand, auth, stack and API integration are **not** approved by that prototype choice.

Nestlancer is **one studio working with separate clients**, not a freelancer marketplace or internal admin console. The client journey is request → studio quote → deliberate terms/acceptance → deposit → studio-provisioned project and milestones → deliverable review/revisions → payment/completion.

## Quick start for the next agent

```sh
unzip nestlancer-ui-client-handoff.zip
cd nestlancer-ui-client
node --version                  # Node 20+ recommended
npm run validate:spec-only     # no npm install, frontend or network required
```

**Expected:** fixture integrity, 20 unique F03–F22 manifest entries, 37 synthetic reference PNGs, portable documentation links, a valid skill header, JSON-Schema references, contrast-safe token pairs **and a check that no app source/dependencies slipped into the archive**. `npm run validate` performs the reusable data/docs checks without enforcing that last spec-only boundary; use it again after adding an app. There is intentionally **no `npm run dev`, `src/`, Vite config or compiled app**. If you need a runnable UI, implement it from [the build brief](docs/BUILD-BRIEF.md); after adding source/dependencies, update this README with **commands that actually work**.

### Start with these five artifacts

1. [**Build brief**](docs/BUILD-BRIEF.md) — copy-ready next-agent task, sequence and acceptance criteria.
2. [**Definitive prototype visual reference**](docs/VISUAL-REFERENCE.md) + [machine tokens](design/tokens.json) — selected refined blue, shell geometry, responsive rules and accessibility notes.
3. [**All 20 page skeletons**](docs/PAGE-SKELETONS.md) + [screen manifest](design/screen-manifest.json) — target routes, ordered content blocks, actions, states and reference captures.
4. [**Synthetic data dictionary**](docs/DATA-DICTIONARY.md) + [fixture](design/fixtures/client-demo.json) + [JSON Schema](design/fixtures/client-demo.schema.json) — relationships, money units, status anchors, privacy boundaries and local-simulation rules.
5. [**Decision register**](docs/DECISIONS.md) + [API/action map](docs/API-ACTION-MAP.md) — prototype selections versus open production approvals and server permission caveats.

## Contents and purpose

| Path | What it provides |
| --- | --- |
| `design/refs/` | **37 PNGs of fictional exploratory UI**: 20 desktop F03–F22 families, 8 representative phone pages, 8 alternate states and a screen index. `captures.json` records routes/viewport. **These are visual reference images, not source code or a running app.** |
| `design/screen-manifest.json` | Machine-readable F03–F22 target routes, layout archetypes, fixture IDs and filenames for each reference. |
| `design/tokens.json` | Semantic light color/status pairs, typography recommendation, spacing, shell dimensions and responsive thresholds. |
| `design/fixtures/client-demo.json` | Generic client; **7 requests, 5 quotes, 4 projects, 10 milestones, 5 deliverables, 9 payments, 5 invoices, 4 threads, 8 notifications and 9 file-metadata records**. No real client details, bank account or binary documents. |
| `design/fixtures/client-demo.schema.json` | JSON Schema 2020-12 describing this **snapshot**, not a full backend/OpenAPI response contract. |
| `docs/PAGE-SKELETONS.md` | Each family’s anatomy, client goal, responsive layout, action gating and empty/loading/error/pending requirements. |
| `docs/SCREEN-MAP.md` | Historical F03–F22 to original screenshot-ID inventory; original private screenshots are **not bundled**. |
| `docs/UI-RESOURCE-ANALYSIS.md` / `docs/DESIGN-DIRECTION.md` | Inspected UI systems and design rationale; older proposal language is subordinate to the selected prototype visual reference. |
| `docs/IMPLEMENTATION-PLAN.md` | **Later gated production/integration path**; the no-API prototype’s immediate execution plan is `docs/BUILD-BRIEF.md`. |
| `CLAUDE.md` / `.claude/skills/nestlancer-client-ui/SKILL.md` | Project-wide guardrails and a project-local Claude Code skill. Other agents can read them as ordinary Markdown. |
| `scripts/validate-*.mjs` | Offline Node-only validation of data joins, money, references, links and tokens. `validate:spec-only` additionally checks no frontend/dependency tree is bundled. |

## What is selected, and what is not

- **Selected for the next prototype:** all **20** F03–F22 client families; fictional linked fixtures; refined blue light visual system; no live API. Desktop reference for every family plus selected phone and state examples are bundled. F01/F02 auth and F23 public Explore are **outside this prototype**.
- **Not claimed:** approved production branding/font/dark mode, production stack, login/session strategy, staging access, runtime contract, legal acceptance, provider payment, a real file PDF, backend authorization or production accessibility sign-off. The reference images were captured from an exploratory, in-memory render; **its app source is deliberately not in the ZIP**.
- **Not included or required:** `../nestlancer-api-public` (optional backend mirror/source), `../ui-designing-client-dashboard` (historical previews and **private** originals), `../nestlancer-ui` (separate public landing/sign-in kit), paid Shadcnblocks code, secrets or credentials. The summary docs provide enough context for a no-API build even when those siblings are absent.

For later authorized API work, the running gateway `GET /docs-all-json` supersedes the older committed mirror summarized in [API-ACTION-MAP.md](docs/API-ACTION-MAP.md). Both the mirror's server URL and path keys contain `/api/v1`; do not double-prefix. A demo button or API path does not confer client permission. Request budgets are **rupees**; quote/payment totals often use integer **paise**; a submitted bank transfer can await verification and must not be shown as Paid.

## Using this as a repository

This handoff is provided as a **ZIP**. The workspace directory has **no `.git` metadata or configured remote**, so “git clone this repo” will only be possible **after you place the extracted files in a Git repository and publish it**. Do not include private screenshots, `node_modules`, `dist`, `.env` or real user data when committing. The ZIP itself can be passed to another LLM agent now; the agent should start with `README.md` and `docs/BUILD-BRIEF.md`, run `npm run validate`, then implement the app in its own working copy if asked.

`npm run validate:spec-only` verifies this archive's **no-UI boundary**; `npm run validate` keeps checking fixtures/docs after a future app is added. Neither is an application build, browser test, proof of API compatibility or production QA. Document any subsequent implementation’s exact build, browser, accessibility and permission checks separately. No sibling repository was modified to prepare this archive.
