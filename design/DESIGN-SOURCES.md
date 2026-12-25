# Design sources — great design & development references for this build (Gate T)

**Status:** curated 2026-12-25 from live research. These are the sources the agent consults **while building each family** (PROMPT.md §1 step 1) and re-checks at Gate T. Rules of engagement:

1. **Composition references only, never features** — the screens' content is locked by PROMPT.md §5 and the fixtures.
2. **Read and re-create, never link** — templates are offline (no CDN, no external fonts/assets). What you take from these libraries is pattern knowledge, transcribed into our tokens.
3. Our **colour system stays locked** (COLOR-SYSTEM.md). Theme tools below are for *verification* (contrast, radius maths), not for choosing a palette.

---

## 1. Theme & token craft (verify, don't choose)

| Source | What it gives this build |
|---|---|
| **tweakcn** — tweakcn.com | The most-used shadcn theme editor (40+ presets, live component preview, **built-in contrast checker**). Use: paste our COLOR-SYSTEM tokens, confirm every status/background pair passes WCAG AA in both modes before building. |
| **shadcn/create** (official, replaced ui.shadcn.com/themes) + shadcn CLI v4 presets | How official themes now ship: a preset bundles colours, radius, fonts, icons; `npx shadcn@latest apply --preset` / `--only theme`. Use: understand the token bundle shape our `tokens.css` mirrors. |
| **Strict Themes** — strictthemes.com | 13 MIT design systems that ship a **DESIGN.md for AI coding agents + five ready page prompts** — the exact pattern this kit uses. Use: study one of their DESIGN.md files as the bar for our `DESIGN.md`. |
| **shadcnblocks themes** (39 free) · **shadcn.io** (59 presets) | Light+dark token sets to sanity-check our dark-mode contrast formula (status tints 12–16% over `--card`). |

**The 2026 theming workflow to follow** (Tailwind v4 era): tokens are OKLCH by default; one `--radius` base derives every `rounded-*` step; an `@theme inline` block maps each token to its utility. Our vanilla templates mirror the *output*: CSS variables + one radius base + status pairs — so keep radius arithmetic consistent (10 base → 6 chips, 14 cards) and verify pairs in tweakcn.

## 2. Block & pattern libraries (composition inspiration)

| Source | Best for | Gate-T use per family |
|---|---|---|
| **Official shadcn blocks** — ui.shadcn.com/blocks | dashboard-01 (sidebar + KPI cards + chart + data table), sidebar variants, login screens | F03 shell composition, F08/F05/F10 list shells |
| **shadcn.io** — 6,000+ AI-native blocks, 59 themes | breadth: billing/transaction tables, settings pages | F14, F18, F21 |
| **shadcnblocks.com** — 1,429 blocks, 14 templates | premium app blocks; the Admin Kit's payments app write-up (transactions, invoices, subscription-health views) | F14 billing work-queue, F15, F16, F17 |
| **Origin UI (rebranded COSS, 2026)** — 484 advanced primitives | timelines, rich dialogs, custom inputs, input groups — things core shadcn doesn't ship | F07 status timeline, F22 preview dialog, F06 dropzone, F16 proof uploader |
| **ReUI** — 1,000+ components, dual Radix/Base-UI, free UI kit | data-table + form patterns with Copybook usage guidance | F05/F10/F18 table anatomy, F06 form anatomy |
| **Magic UI · Aceternity · Velora UI** | motion polish (staggered lists, animated steppers) | use sparingly; questionnaire Q18 locked *quiet* motion (≤280ms, reduced-motion honoured) |
| **awesome-shadcn-ui** (GitHub: birobirobiro) | the index of everything above + more | discovery when a family needs a pattern not listed here |

## 3. Development-craft patterns worth copying (from the cloned references)

These are the *development* behaviours behind the 9/10 look — recreate them in vanilla CSS/JS:

1. **Container queries for card type**: Chronicle's `StatCard` sizes its number `text-2xl → @[250px]/card:text-3xl` via `@container/card` — in templates: container queries on widget shells so KPI numerals scale with the card, not the viewport.
2. **Fade-in, don't flash**: Chronicle widgets mount with `starting:opacity-0 → transition-opacity` — templates: `@starting-style` + transition on `.widget`, and skeletons that fade into content.
3. **Fixed-height view switching**: both views of a widget render into one fixed height so toggling never shifts the page (`Segmented`).
4. **URL-state mental model**: shadcn-admin syncs filters/search/page/sorting to the address bar; Chronicle keeps saved views in the URL. Templates: the *visuals* of URL chips (readable filter summaries above the table) + `?state=`/hash toggles for the four states.
5. **Responsive column bands, designed per band**: Chronicle hides columns with CSS on first paint but keeps the column menu truthful after hydration — templates: define narrow/medium/wide visible sets per list explicitly.
6. **Seeded, pinned, reconciled data**: Chronicle pins "now" (`lib/clock.ts`) and tests that MRR = sum of accounts; our fixtures do the same (reconciliation block + audit). Keep it true when demo-mutating.
7. **Mono tabular numerals for everything numeric** (money, deltas, counts, timestamps) — Chronicle's movement strips and period headers are mono/tabular; copy that discipline.
8. **Keyboard as a layer**: ⌘K + `G`-then-key + `?` help + `D` dark, hints printed (Chronicle shortcuts kit; shadcn-admin's command menu). Templates: vanilla-JS palette + help sheet.

## 4. Per-family Gate-T shortlist

| Family | Consult |
|---|---|
| F03 dashboard | official dashboard-01 block; Chronicle overview anatomy (TEMPLATE-ANALYSIS §2.1) |
| F04 palette | shadcn-admin command menu; Chronicle command kit (groups + counts + hints) |
| F05/F08/F10 lists | Chronicle users page (saved views, facets, seat meter); ReUI data tables |
| F06/F07 request forms/details | Origin UI input groups + timelines; shadcn-admin settings forms discipline |
| F09 project details | Chronicle user-detail ↔ sheet parity; shadcn-admin dashboard tabs |
| F11/F16/F17 money screens | shadcnblocks payments write-up (invoice composers, workflow); Razorpay checkout patterns (trust strips, method tabs) |
| F12/F13 messages | shadcn-admin chats; Chronicle mail/chat (list-keeps-place + composer) |
| F14/F15/F18 billing/invoices | shadcn.io + shadcnblocks transaction/invoice tables; work-queue pattern (A5) |
| F19 notifications | Chronicle notification kit; grouping + deep links |
| F20/F21 settings | shadcn-admin settings sub-nav (sidebar → mobile Select); Chronicle settings |
| F22 files | shadcn-admin apps grid; Origin UI preview dialogs; file-state honesty (processing/quarantined) |

## 5. What to ignore

- Marketing-site blocks (heroes/pricing) — out of scope.
- Any theme that would replace COLOR-SYSTEM.md — the palette is locked.
- Heavy animation libraries — Q18 locked quiet motion.
- Anything requiring a server, API key, or network request at view time.
