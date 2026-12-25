# Decisions

Append-only. One section per decision: what, why, when. The build agent records every choice it makes without approval here. Never delete entries.

## D1 — Stack: Next.js 16 + shadcn/ui (Radix) + TanStack + RHF/zod + nuqs · **locked 2026-12-25**

Owner chose "Next.js 16 + shadcn/ui (Radix)" over Base-UI flavour and Vite/TanStack Router. Reasons: the rest of the Nestlancer frontend (`nestlancer-frontend-public`) is Next.js; Radix flavour has the largest 2026 ecosystem of blocks/patterns; TanStack Table/Query + nuqs give the Chronicle users-table pattern (URL-state filters, saved views) without its Base-UI dependency. Full digest: `TECH-STACK.md`. Override path: questionnaire §1.

## D2 — Process: one design system, built family-by-family · **locked 2026-12-25**

Owner was not satisfied with the previous variant-lab round (115 templates, 50-method rating) and chose a single opinionated system: shell + proof screen → one approval stop → remaining families single-variant. The lab's craft lessons (verdict-first dashboard, attention-queue requests hub, grouped-by-entity palette) are baked into `PROMPT.md` §5–§6 instead of being re-derived per variant. Override path: questionnaire §2.

## D3 — Colour: portal blue ramp locked · **locked 2026-12-25**

Continuity with the current portal and the lab winners (F03 §5.2 tokens, already AA-tuned): `--brand-500 #465fff` ramp mapped onto shadcn tokens; Deep Teal Studio remains the **marketing** brand and does not enter the portal. Status hues keep their hue with AA-safe darkened text (fix C4). Full token file: `COLOR-SYSTEM.md`. Override path: questionnaire §3.

## D4 — Scope: signed-in portal F03–F22 · **locked 2026-12-25**

Auth (F01/F02) and public Explore (F23) are separate later work; the questionnaire can add them (§4). The 20 in-scope families and their bindings are tabled in `PROMPT.md` §5.

## D5 — Fixtures: screenshot cast, pinned to 2026-10-05 · **locked 2026-12-25**

The seed data keeps the screenshot cast (Ananya Iyer, Priya Nair, Karthik Menon; Riya Kapoor, Vikram Shetty at the studio) and the screenshot amounts (₹14,400 invoiced / ₹19,200 pending; ₹36,000/₹48,000/₹36,000 UPI Switch schedule; ₹20,880 LMS mid-payment) so the redesign stays comparable with the baseline — content lock, as the sibling lab required. All money is stored in paise; totals reconcile (Chronicle discipline).

## D6 — Deliverable: UI templates only, not an application · **2026-12-25, owner directive**

Owner: "we need currently only UI templates not application." Consequences:

- The deliverable is **self-contained static HTML templates** in `nestlancer-ui-client/templates/` — one per family plus shared `tokens.css` / `base.css` / shell partials, mirroring the sibling lab's layout. Templates must open from a static server (or file:// after unzip), work offline, carry fixture data inline, and limit interactions to vanilla JS (palette toggle, tabs, dialogs, filter chips, sort indicators).
- **No Next.js scaffold, no data adapter, no zustand/TanStack/nuqs/realtime/PWA code ships in this pass.** The stack contract (`TECH-STACK.md` §3, `PROMPT.md` §3) describes the **later app phase**; the Chronicle/Ada patterns translate into visual patterns + light vanilla JS (recorded per-question in the answered questionnaire: Q1, Q11, Q13, Q20, Q21, Q24, Q25, Q26).
- Everything else stands: colour system, type, screens table, C/A/K bindings, copy rules, content lock, audit gates.
- Overrides D1's scaffold and `PROMPT.md` stage 3 for this pass only.

## D8 — Second-pass template analysis after the 3/10 test run · **2026-12-25**

The first run of the prompt produced good pages but rated **3/10**. Root cause found: the first-pass research analysed the three references' *write-ups*, not their *pages*. This pass cloned `satnaing/shadcn-admin` and `shadcnstore/chronicle`, read every route and the key source files (overview page, users page + sheet, widget/page-header/stat-card/query-state primitives, tasks table with URL state, settings sub-nav), and wrote `design/TEMPLATE-ANALYSIS.md`: full screen inventories, card-by-card anatomy, the ten DNA rules, and the page-in-page inventory. Consequences:

- `PROMPT.md` rewritten: §4 is now **component contracts** (PageHeader, Widget/PeriodHeader/Delta/Segmented fixed-height, list shell with saved-view tabs + descriptions + faceted filters + bulk bar, sheet↔full-page parity, four designed states, keyboard layer); §5 now specifies each family's **widget composition**; new §10 **Rating-9 rubric** applied per family with scores in PROGRESS/HANDOFF.
- The "every number is explained" rule (comparative + delta + denominator + movement strip) and "the record opens beside the list" (sheet parity) are the two highest-leverage changes from the reference source.

## D7 — Questionnaire self-answered by the agent · **2026-12-25**

On owner instruction ("answer yourself"), all 33 questions were answered in `2-QUESTIONNAIRE.md` under the D6 directive. Defaults kept everywhere except the mechanism answers D6 requires and Q26 (templates location). The HTML form (`2-QUESTIONNAIRE.html`) remains the blank printable version; the `.md` is canonical for answers.

## D9 — Claude skill packaging + curated design sources (Gate T) · **2026-12-25**

Owner asked to (a) research great design/development practice for building these templates with the prompts, and (b) package the kit as a Claude `SKILL.md` (standard professional practice for reusing Claude LLM skills). Added:

- `.claude/skills/nestlancer-portal-templates/SKILL.md` — Agent Skills standard: frontmatter `name` (matches folder) + third-person `description` (what + when, ≤1024 chars), body under 500 lines, progressive disclosure into the kit files. Install paths (project `/.claude/skills/`, personal `~/.claude/skills/`, claude.ai/API upload) documented in the README.
- `design/DESIGN-SOURCES.md` — the Gate-T research file: theme-verification tools (tweakcn contrast checker, shadcn/create presets, Strict Themes' DESIGN.md-for-agents pattern), block libraries (official blocks, shadcnblocks, shadcn.io, Origin UI/COSS, ReUI, Magic UI/Aceternity/Velora), the 2026 theming workflow (OKLCH, `@theme inline`, single `--radius` derivation), eight dev-craft patterns to recreate in vanilla CSS/JS (container queries, `@starting-style` fades, fixed-height view switching, URL-state visuals, designed column bands, pinned/reconciled data, mono tabular numerals, keyboard layer), and a per-family Gate-T shortlist. Rules: read-and-recreate, never link; palette stays locked.
- `PROMPT.md` file table + read order updated to include it.

---

