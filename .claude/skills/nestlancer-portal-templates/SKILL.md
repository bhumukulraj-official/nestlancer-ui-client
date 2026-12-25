---
name: nestlancer-portal-templates
description: Build, continue, review or audit the Nestlancer client-portal UI templates — 20 static shadcn-styled HTML screens (dashboard, requests, quotes, projects, billing, messages, notifications, settings) in the nestlancer-ui-client kit, built to a 9/10 craft rubric. Use when asked to build or rate any F03–F22 family template, run the kit's master prompt, or improve the portal's design quality.
license: MIT
metadata:
  author: Nestlancer kit owner
  version: "2.0"
  source-kit: nestlancer-ui-client
---

# Nestlancer client-portal templates

Build 20 self-contained **static HTML templates** (families F03–F22) of the Nestlancer client portal in the shadcn design language. Templates only — no application, no framework code, no network requests, works from `file://` after unzip. The quality bar is the **9/10 rubric** below; the previous 3/10 run failed on missing reference anatomy, not on stack.

## Where the truth lives (read in this order, relative to the kit root)

1. `design/PROMPT.md` — the master brief. It wins over everything else.
2. `design/TEMPLATE-ANALYSIS.md` — page-by-page anatomy of the three shadcn references (from their source code). **Read twice.**
3. `design/DESIGN-SOURCES.md` — curated online craft sources (Gate T) to consult per family.
4. `design/COLOR-SYSTEM.md` — locked tokens. Never invent hues, never fork.
5. `2-QUESTIONNAIRE.md` — ANSWERED. Governing directive: UI templates only (decision D6).
6. `design/fixtures/client-dataset.json` + `payment-plans.json` — the seed story, pinned to Mon 5 Oct 2026, every number reconciles (proven).
7. `design/refs/screenshots/` — the 45 baseline screenshots; `refs/README.md` maps families → screenshots, Swagger specs, HTML snapshots, prior lab winners.

## Workflow (one approval stop, then straight through)

1. **Read** the seven sources above. If you cannot view images, stop and say so.
2. **Write** `design/DESIGN.md` (component contracts) and `design/COPY.md` (every state's wording).
3. **Build** `templates/tokens.css` (COLOR-SYSTEM verbatim) + `templates/base.css` + `templates/partials/shell.html` + the shell and the proof screen **F03 dashboard**, light + dark, 1440 + 390 px. **STOP for approval.**
4. **Build the rest** family by family (default order: money first — F11, F16, F14, then F05–F10, F12–F13, F17–F22). Before each: its Swagger spec + screenshots + TEMPLATE-ANALYSIS mapping. After each: look at it, apply the rubric, score it in `design/PROGRESS.md`. Below 9 → one more craft pass.
5. **Second opinion** (screenshots only, twice, P0–P3). Fix all P0/P1 + top three P2.
6. **Audit + handoff**: run the audit, write `design/HANDOFF.md` with per-family rubric scores.

## Hard constraints

- Money is **paise** in fixtures; render en-IN ₹ (`₹1,48,000`, never `$`).
- "Now" is pinned **2026-10-05 IST**; relative times agree with it everywhere.
- Render gating flags from fixtures (`canPay`, `isLocked`, `lockReason`, `canReviewDelivery`) — never re-derive.
- Milestone `COMPLETED` = **"waiting for your approval"** (+ 7-day countdown), never "Done".
- `REVISED` quote: "Being revised", no Accept button.
- Banned: "escrow", "money-back", "marketplace", "freelancers", "talent", invented proof, client-to-client messaging, actions clients cannot perform ("New project", "New direct message").
- Offline-only: no CDN, no external fonts/images/icons; inline SVG; embedded font subsets with `latin-ext` so `₹` renders.
- Vanilla JS only (palette, tabs, dialogs/sheets, filter chips, sort indicators, theme toggle, `?state=` toggles).
- Demo-labelled "Preview" chip on anything without a real endpoint.

## Component contracts (summary — full detail in PROMPT.md §4)

- **PageHeader** on every page: H1 display 32–40px + meta badges + **numeric context line** ("2 things are waiting · ₹69,120 to pay · next due 8 Oct") + actions, primary last.
- **Widget frame** for every card: icon-tile header · action link or real ⋮ menu (Download CSV must work) · **PeriodHeader comparatives** (current/previous/year-ago, each with delta + denominator + caption) · movement strip (mono tabular) · fixed-height body · footer legend.
- **List shell** for all six lists: saved-view tabs **with descriptions** → faceted filters with counts → table with designed per-band column hiding → bulk bar where real → "Showing 1–8 of 23" footer → row click opens the **record sheet beside the table** with "Open full page ↗" (same detail as the full page).
- **Four states everywhere**: loading (skeletons that fade), empty (icon + one line + next-action CTA), error (sample `requestId` + Try again + Message the studio), offline banner — all reachable via `?state=`.
- **Keyboard layer**: ⌘K palette (entity groups with counts, accurate actions), `G`+key jumps, `?` help, `D` theme — hints printed in the UI.
- **Status = icon + colour + text**, from the one enum map; AA tokens only.

## The 9/10 rubric (score every family; a bare number or blank state is a bug)

1 Same PageHeader frame as every page · 2 No unexplained numbers · 3 Widget anatomy everywhere · 4 List shell discipline · 5 Sheet ↔ full-page parity · 6 All four states designed · 7 Status truth (enum map, lock explainers, auto-approve countdown) · 8 Money/time correctness (en-IN, tabular, totals = rows) · 9 Keyboard + palette accurate, axe-clean · 10 Voice (graceful microcopy, no banned words).

## Audit

From `design/`: `npm run setup` once, then `node audit.mjs <url> [light|dark]` — 1440/768/390 px screenshots, overflow + axe WCAG A/AA + design-tell checks. All FAILs must be fixed on the shell and the three money screens (F11, F14, F16).
