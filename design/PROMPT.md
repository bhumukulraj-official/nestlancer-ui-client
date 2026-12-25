# Build the new Nestlancer client portal on shadcn/ui

You are the designer and front-end developer for the **Nestlancer client portal** — the signed-in dashboard a paying client of a small Indian studio (2–5 people) uses to follow requests, quotes, projects, milestones, payments and messages. Nestlancer makes websites, web apps, online shops, UI/UX design, branding, marketing and SEO for clients in India and abroad.

Build a working front-end with realistic sample data. Nothing connects to the live backend yet: every screen reads and writes through one data adapter, so the real API can be swapped in later without touching the screens. **The portal succeeds when a client can answer "what do I need to do next?" within five seconds of signing in.**

You are in the `nestlancer-ui-client` kit. This folder, `design/`, holds your material:

| File | Use |
|---|---|
| `PROMPT.md` | This brief. It wins over anything else in the repo |
| `TECH-STACK.md` | The research digest of three shadcn references and the locked stack contract |
| `COLOR-SYSTEM.md` | The locked colour system (portal blue ramp, shadcn tokens, light + dark). Use these; do not invent hues |
| `FILL-IN.md` | Facts from the owner. May still be blank — blanks stay off the pages |
| `DECISIONS.md` | Decisions already made, with reasons. Append yours there, never delete |
| `fixtures/client-dataset.json` | The one coherent seed dataset, pinned to **Mon 5 Oct 2026**, where every number adds up |
| `fixtures/payment-plans.json` | Payment-split presets and the gating test cases the screens must respect |
| `refs/screenshots/*.webp` | The 45 current-UI screenshots (the baseline you are redesigning) |
| `refs/README.md` | Map: screenshots → families; where the HTML snapshots, research report and Swagger specs live |
| `audit.mjs` | Automatic check. Run `npm run setup` in `design/` once |
| answers to `2-QUESTIONNAIRE.md` | **ANSWERED (2026-12-25)** — the owner's choices, self-answered. Where an answer is missing, use the *suggested* option |

---

## 0. MODE — UI templates only (locked 2026-12-25, DECISIONS.md D6)

The deliverable of this pass is **static UI templates, not an application**:

- Build **self-contained HTML files** in `nestlancer-ui-client/templates/`: one per family (`F03-dashboard-overview.html`, `F09-project-details.html`, …) plus the shared `tokens.css` (§4 + `COLOR-SYSTEM.md`, verbatim), `base.css` (reset + primitives), and shell partials for the sidebar/header/⌘K chrome.
- Templates must open from a static server or `file://` after unzip, **work offline** (no CDNs, no external fonts/images — fonts via system-stack fallbacks or embedded subsets), carry their fixture data **inline**, and limit interactions to **vanilla JS** (palette toggle, tabs, dialogs/sheets, filter chips, sort indicators, mobile nav).
- Framework patterns translate, they don't ship: the TanStack-Table pattern becomes a styled table + filter chips + pagination visuals; nuqs URL state is irrelevant (static files); react-hook-form/zod become markup + `pattern`/limits + inline error states; the adapter's `?state=` switches become **static state variants** (each family ships its empty/loading/error/offline states as designed variants); Socket.IO presence becomes designed stills (typing indicator, read receipts, unread counts).
- `PROMPT.md` §3 and `TECH-STACK.md` §3 describe the **later app phase** — build nothing from them as code. §4's component mapping, §5's screens table, §6's C/A/K bindings, §7's copy rules and §8's checks all still apply to templates.
- Keep the sibling lab's house rules: hand-crafted files only, no generator scripts; every number on a template reconciles with `fixtures/client-dataset.json`; demo-labelled chips on anything without a real endpoint.

---

## 1. How to work

**Stop for approval exactly once: after stage 3 (shell + proof screen).** At every other choice, decide, write the decision and reason in `design/DECISIONS.md`, and continue. After approval, work to the end without stopping.

1. **Read, in this order:** `1-BACKEND-ANALYSIS.md` → `COLOR-SYSTEM.md` → `TECH-STACK.md` → the questionnaire answers → `fixtures/payment-plans.json` → the `refs/README.md` map → **every screenshot in `refs/screenshots/`**. Then read the Swagger spec for a family before you build that family (see `refs/README.md` for the spec list). If you cannot view images, say so now: this work cannot be judged from code.
2. **Write down the system.** Create `design/DESIGN.md` from §4 + `COLOR-SYSTEM.md` (the token file is the law; describe how shadcn components consume it), and `design/COPY.md` from §2 and §6: every state's exact wording, in order. Read the headings of `COPY.md` alone — they must tell the whole story.
3. **Create the template shell** (§0) and **build the shell + proof-screen templates** from §5: sidebar + header + ⌘K palette + tokens + dark mode + the Dashboard Overview F03, at 1440 and 390 px. Look at both, fix what is wrong, repeat. **STOP.** Show the two screenshots and up to three choices you are unsure about.
4. **Build everything else** in §5, family by family, in the questionnaire's chosen order (default: money first). Before each family: read its Swagger spec + its screenshots; after each: look at it at 1440 and 390 px, light and dark.
5. **Get a second opinion.** Give the screenshots, and nothing else, to a fresh subagent (or clear your notes and review only the images). It answers: What is this? What should I do first? Where did my eye go? Which screen could belong to any other company? Which screen is weakest? Rank problems P0 (broken) to P3 (polish). Fix all P0 and P1 and the top three P2. Do this twice.
6. **Pass the checks** in §8 and write `design/HANDOFF.md` (§9).

Keep `design/PROGRESS.md` up to date so a new session can continue from it.

### Boundaries

- Build **only** the signed-in client portal (families F03–F22 by default). Do not design the marketing site, the studio admin, or auth screens unless the questionnaire added them.
- The app lives where the questionnaire §26 decided (default: a standalone Next.js app in `nestlancer-ui-client/portal/`).
- No real API calls, analytics, or bot-check scripts. The data adapter reads `fixtures/client-dataset.json`; writes mutate in-memory state (zustand) so the demo feels alive, and **never** invent features the backend lacks (see the `1-BACKEND-ANALYSIS.md` §5 table).
- Do not modify the inputs: screenshots, fixtures, `COLOR-SYSTEM.md`, `TECH-STACK.md`, this file.
- Demo-labelled features (Ask-AI A1, saved views beyond URL state, PWA) exist **only if** the questionnaire turned them on, and carry a visible "Preview" chip.
- Do not push, commit, or branch. Do not deploy.

### Things that will catch you out

- **Money is in paise** in the fixtures (`amountMinor`). Format with `Intl.NumberFormat("en-IN", {style:"currency",currency:"INR"})` from paise — ₹1,48,000, never $ or 148000.00 with a dot grouping.
- **Dates are Asia/Kolkata.** Pin "today" to **2026-10-05** via a `NOW` constant; relative times ("5d ago") must agree with it everywhere, including the thread timestamps.
- **The backend sends gating flags** (`canPay`, `isLocked`, `lockReason`, `canReviewDelivery`, …). The adapter serves them precomputed in `fixtures/payment-plans.json`'s test cases; never re-derive gating logic in components — render what the adapter says, like the real API contract.
- **`₹` is in the font's `latin-ext` subset.** Load the UI font through `next/font` with `subsets: ["latin","latin-ext"]` or the rupee sign falls back late.
- **Milestone `COMPLETED` = "waiting for your approval"** with a 7-day auto-approve countdown. Never label it "Done".
- **A `REVISED` quote cannot be accepted** — show "Being revised", hide Accept.
- The gateway wraps responses as `{status, data, metadata}`; errors carry `requestId`. The adapter mimics this so error states can surface a request ID.
- shadcn primitives are **owned code**, not a black box: customise inside `components/ui/`, and record any deviation from upstream in `DECISIONS.md`.

---

## 2. Who it is for, and what is true

**The client** has hired the studio, paid a deposit, and now wants two things: to know what happens next, and to get their files and invoices without asking. Some are non-technical small-business owners; some are founders who read every status. Many are paying a studio they have never met, often in another city. They may be anxious about money and silence. Write for the anxious first visit and the impatient tenth.

**How Nestlancer works (facts from the backend; add no others):**

1. The client describes the project in a **request**; the studio sends one **quote** with line items and a payment schedule.
2. The client accepts by typing their name as an e-signature; a contract PDF is created; a **project** opens.
3. Work starts when the **deposit** is paid. The project is split into **milestones**; when one is finished, its files are sent for review.
4. The client approves, or asks for changes (two included). **The next payment opens only after approval**, due 3 days later; 7 days of silence counts as approval.
5. Late payments: overdue on day 3, 5% fee on day 7, suspension on day 14. Payments run through Razorpay, or bank/UPI transfer with proof that the studio verifies.
6. The client messages the studio directly, and inside project chat; only the studio creates groups.

**Say "studio", "we", "your team" and "milestone".** Use "payment stage" only where the quote shows a schedule. Never call Nestlancer a marketplace and never say "freelancers" or "talent".

### Never put these in the portal

| Do not show | Because | Instead |
|---|---|---|
| "Escrow", "protected payment", "money-back" | None exist | "The next payment opens only after you approve" |
| Features the API lacks (upcoming-events widget, client disputes, statements) | `1-BACKEND-ANALYSIS.md` §5 | The real thing it can do, or nothing |
| Actions clients cannot perform ("New project", "New direct message") | C12 | Accurate palette actions only |
| Progress bars or amounts inside the project **list** | `/projects` list payload has none | Status chip only; progress lives on the detail page |
| Invented proof: ratings, client logos, counts | Not in the portal scope | The real project records in the fixtures |
| Client-to-client messaging | Not possible | The existing honest line, kept verbatim |

---

## 3. Tech stack contract (locked — the later app phase)

The stack, and the reasons, are in `TECH-STACK.md`. **This contract describes the target application phase. For the current templates-only pass (§0), these choices become visual patterns + light vanilla JS inside static HTML templates — no framework code ships now.** The contract:

- **Next.js 16 (App Router) + React 19 + TypeScript, strict.** Server components by default; `"use client"` only where interaction needs it.
- **Tailwind CSS v4 + shadcn/ui (Radix flavour).** Own every component's source in `components/ui/`. Do not add a second component library. Icons: `lucide-react` only.
- **State & data:** TanStack Query for loading/caching around the adapter; zustand only for client-side demo mutations and UI state. **One adapter: `lib/data.ts`** — every screen calls the adapter, the adapter reads fixtures and mimics the gateway's `{status, data, metadata}` envelope and latency. Swapping it for the real API must not touch a single screen file.
- **Lists:** TanStack Table inside a shared `DataTable` shell (faceted status filters, column visibility, sorting, pagination) for Requests, Quotes, Billing, Invoices, Files, Activity. URL state via `nuqs` (filters, page, tab). Mobile card-fallback under `sm:` (fix C16).
- **Forms:** react-hook-form + zod schemas mirroring the field limits in `1-BACKEND-ANALYSIS.md` §3 (title 5–100, description 20–5,000, typed signature ≤100, note ≤1,000, files ≤10 with the size/type rules…).
- **Charts:** Recharts, bound to the same fixture records the tables read; one chart type per data shape (line for trend, bar for buckets, big number for one figure).
- **Command palette:** shadcn `Command` in a dialog, ⌘K, with the C12-accurate action list and jump-to entities.
- **Theming:** CSS variables per `COLOR-SYSTEM.md`; `next-themes` class strategy; dark mode is a first-class pass over every screen, not an inversion.
- **Realtime:** a `lib/realtime.ts` stub that emits the five real Socket.IO event names from fixture timers; screens must degrade gracefully when it is off (questionnaire §25).
- No Redux, no MUI, no Bootstrap, no Tailwind CDN, no icon fonts, no external image CDNs. Avatars and file thumbnails come from inline SVG/initials or the fixtures' colours.

### App layout

```
portal/
├── app/
│   ├── (portal)/layout.tsx        # shell: sidebar + header + palette + impersonation slot
│   ├── (portal)/dashboard/        # F03
│   ├── (portal)/requests/         # F05–F07 (+ new form F06)
│   ├── (portal)/projects/         # F08–F09 (tabs: overview, progress, milestones, deliverables, messages, files)
│   ├── (portal)/quotes/           # F10–F11 (accept & sign, decline, changes)
│   ├── (portal)/messages/         # F12–F13
│   ├── (portal)/billing/          # F14 (billing center), F15 (methods), F16 (checkout), F17 (status)
│   ├── (portal)/invoices/         # F18
│   ├── (portal)/notifications/    # F19
│   ├── (portal)/profile/          # F20
│   ├── (portal)/settings/         # F21, F22 (files inside settings)
│   └── providers.tsx
├── components/ui/                 # shadcn primitives (owned, customised)
├── components/portal/             # portal composites (StatusBadge, MoneyCell, MilestoneStepper, GatingNotice…)
├── lib/{data.ts,realtime.ts,format.ts,schema.ts}
└── fixtures/                      # symlink/import of design/fixtures/client-dataset.json
```

---

## 4. The design system

`COLOR-SYSTEM.md` is the law. Its short form:

- **One brand ramp** — the portal blue (`--brand-500 #465fff`, hover `#3641f5`, deep `#2a31d8`, wash `#ecf3ff`) mapped onto shadcn `--primary` / `--ring` / `--sidebar-accent`. Violet, teal and any second brand hue are banned.
- **Status = icon + colour + text**, never colour alone: AA-safe text tokens (`--status-success-text #166534` on `#e5f6ec`, warning `#8a5a00` on `#fdf3e0`, error `#b42318` on `#fdecec`, info `#0c5d8a` on `#e6f4fd`), with the dark-mode equivalents from the token file.
- **Neutrals:** page `#f6f8fb`, card `#fff`, border `#dbe3ec`, ink `#0f1c2e`, sub-ink `#45556b`; dark: `#0b1220` / `#111b2e` / `#24344f` / `#e8eef4` / `#9fb0c3`. Cards never use raw `bg-white`/`gray-200` classes (C6) — they use the tokens.
- **Type:** Outfit (UI + display; display H1 32–40px — C18), IBM Plex Mono for IDs, references, timestamps and money meta. Body 14–16, meta 12, micro 11 (floor).
- **Shape:** base radius 10, cards `--shadow-xs`, sidebars 232px, header 64px, content max 1400px.
- **Motion:** 150/280/500ms tokens, `transform`/`opacity` only, `prefers-reduced-motion` honoured.

**shadcn component mapping** (how the system is consumed):

| Pattern | Component(s) | Rules |
|---|---|---|
| Status chips | `Badge` + custom `StatusBadge` | One map: enum → label, icon, status token. Every enum in analysis §2 has an entry |
| Money | `MoneyCell` | `tabular-nums tracking-tight`; hero amounts 32–40px; paise→en-IN; "-₹" for refunds |
| Lists | `DataTable` | Shared shell; empty/loading/error states designed, not blank; mobile card fallback |
| Detail quick-views | `Sheet` | Payment detail, file preview, notification detail (if questionnaire §13 chose sheets) |
| Forms | `react-hook-form` + zod + shadcn inputs | Errors say what to fix, under the field; Turnstile slot placeholder on register (if in scope) |
| Gating | `GatingNotice` | Renders `lockReason` in plain English + the deep link that unblocks it (A3/C9/C19) |
| Approval loop | `MilestoneStepper` + deliverable cards | Dual delivery/payment status; countdown to auto-approve; approve **and** request-revision (A4) |
| Trust strips | `TrustStrip` | "Secured by Razorpay · 256-bit encryption · PCI-DSS compliant" on every money screen — keep verbatim |
| Empty/error | `EmptyState`, `ErrorCard` | Instructive ("Accept a quote to open your first project →"), `requestId` shown, retry + support CTA (A13) |

---

## 5. Screens to build (20 families)

Routes, refs and per-family binding. `S:` = screenshots in `refs/screenshots/`; fixes (C/A/K) are defined in §6.

| # | Family · route | Refs | What must be true (binding) |
|---|---|---|---|
| F03 | Dashboard Overview · `/dashboard` | S: 030–033, 006 | Verdict line under H1 (C2); 1 hero + 4 secondary KPIs (C1); labelled pipeline bars (C3); "Awaiting you" action centre promoted; instructive empty tabs (C14); project health mini-grid (A9, if on); invoice-ready + pay-now CTAs |
| F04 | Global Search / ⌘K · palette | S: 037 | Grouped by entity (Requests/Projects/Quotes/Payments/Messages); C12-accurate actions; keyboard hints `↑↓ navigate ↵ select esc close` (KEEP) |
| F05 | Requests Work Hub · `/requests` | S: 023, 045 | Total/under-review/quoted/projects stat strip; All/Requests/Projects tabs; DataTable + status facets; saved views (A12, if on); mobile fallback (C16) |
| F06 | Request · new form · `/requests/new` | S: 041 | zod limits from analysis §3; requirements list (≤20); file dropzone (≤10, sizes/types, SVG refused); budget in ₹ with min/max; draft autosave note; submit → status timeline |
| F07 | Request details · `/requests/:id` | S: 024 | Status-history timeline (KEEP — best element today); attachments; quoted→quote deep link; editable when CHANGES_REQUESTED |
| F08 | Projects list · `/projects` | S: 014 | Status chip + started date only (no fake progress bars in the list — API truth); mobile cards |
| F09 | Project details · `/projects/:id` | S: 015–020, 043 | Verdict line (C2); milestone stepper (KEEP); tabs Overview/Progress/Milestones/Deliverables/Messages/Files; "why is this locked" microcopy (C19); deliverable approve **and** reject-with-reason (A4); expectation log + digest (A14/A15, if on); Help tab (A2, if on) |
| F10 | Quotes list · `/quotes` | S: 021 | Sent/Being revised/Accepted/Declined/Expired facets; expiry dates visible; DataTable |
| F11 | Quote details · `/quotes/:id` | S: 022, 044 | 3-step accept flow (C7): numbers → terms → sign; legal text 13–14px + "Your legal name will be used as an e-signature on Agreement NL-CTR-2026-…"; decline with reason + "send me a revised quote"; negotiation thread (A8); REVISED = "Being revised", no Accept |
| F12 | Messages home · `/messages` | S: 004, 005 | Inbox rendered directly at `/messages` (C11); conversation queue w/ unread; filters Direct/Project/Group; search |
| F13 | Messages thread · `/messages/t/:id` | S: 007, 038–040 | 3-pane shell (KEEP); quick-reply chips, mentions, attachments, inline edit (KEEP); typing + read receipts via realtime stub; project chat closed states per analysis §3 |
| F14 | Billing Center · `/billing` | S: 009 | Total paid / pending / disputed hero row; **work queue** ("2 payments awaiting verification", "1 invoice overdue") (A5); transaction ledger DataTable; Razorpay trust strip (KEEP); statement PDF (A10, if on) |
| F15 | Payment methods · `/billing/methods` | S: 011 | Working card/UPI management (A6) demo-labelled; default method; PCI copy verbatim |
| F16 | Checkout · `/billing/checkout/:paymentId` | S: 009? (010), 042 | One primary CTA (C8): Pay online primary, Bank/UPI secondary tab; styled dropzone for proofs (C15); amount, schedule context, gating flags honoured; trust strip |
| F17 | Payment status · `/billing/payments/:id` | S: 001, 002 | Completed receipt w/ invoice download; Not-due-yet explains **what unlocks it** + deep link (C9/A3); bank-transfer PENDING_VERIFICATION state w/ no-cancel notice |
| F18 | Invoices · `/invoices` | S: 003 | Ledger table, download, GST summary fields, status facets; archive/search |
| F19 | Notifications · `/notifications` | S: 008 | Grouped by entity with per-entity cards + deep links (A7); mark-all-read; preferences link |
| F20 | Profile · `/profile` | S: 012, 013 | View/edit; visibility toggle; avatar upload w/ file rules; honesty about what is public (C20) |
| F21 | Settings · `/settings` | S: 025–026, 028–029 | Account / Notifications / Security (2FA QR from `otpauth://` drawn client-side, 10 backup codes shown once, sessions list) / Activity grouped-by-day w/ filters (C10); data-export + delete-account w/ password |
| F22 | Settings · Files · `/settings/files` | S: 027, 034–036, 043 | Grid/list toggle; preview dialog with real content: PDF inline, images inline, unsupported → designed card (C13); quarantine + "still checking" states; archive |

Auth (F01/F02) and Explore (F23) are out of scope unless the questionnaire added them.

---

## 6. What to change, add, keep

**CHANGE (C) — implement every item in every screen it names.** Source: the research report §6.1; the wording below is binding:

C1 hero+4 KPIs (F03) · C2 verdict lines (F03/F09/F11) · C3 labelled pipeline (F03) · C4 badge contrast (all) · C5 one brand ramp (all) · C6 token cards (all) · C7 quote sign hierarchy (F11) · C8 one primary CTA (F16) · C9 not-due explainer (F17) · C10 activity rebuild (F21) · C11 merge messages routes (F12) · C12 palette actions (F04) · C13 file preview content (F22) · C14 instructive empty tabs (F03) · C15 styled bank/UPI dropzone (F16) · C16 mobile treatments for all six tables · C17 232px sidebar + Explore popover · C18 display type scale · C19 lock microcopy (F09) · C20 profile IA honesty (F20).

**ADD (A) — ship when the questionnaire turned them on; demo-label anything without an endpoint:** A1 Ask-AI · A2 project help hub · A3 unlock explainer + deep links · A4 deliverable reject/revision · A5 billing work queue · A6 payment methods · A7 notification grouping · A8 quote negotiation thread · A9 health mini-grid · A10 statement PDF · A11 PWA · A12 saved views · A13 offline banner · A14 expectation log · A15 activity digest.

**KEEP — present in every screen it touches:** the status-history timeline · the milestone stepper with dual status · the "Awaiting you" idea · the 3-pane messaging shell with quick-replies/mentions/inline-edit · the graceful microcopy voice ("One action will unlock your workspace") · Razorpay trust strips · domain honesty ("Client-to-client messaging is not available") · ⌘K with keyboard hints · the token architecture.

**Craft bar (what "good" looked like in the lab winners):** the dashboard leads with a verdict sentence, not a grid; the requests hub reads like an attention queue (what needs you, then what is moving); the palette groups by entity with counts; money figures are heroes with tabular numerals; every gated thing explains what unlocks it and links there.

---

## 7. Copy rules

- Wording is en-IN, warm and exact; sentences short; no jargon ("milestone", not "sprint"; "payment stage", not "instalment schedule").
- Money: ₹ with en-IN grouping, paise only when non-zero. Dates: "5 Oct 2026, 3:47 PM IST". Relative: "5d ago".
- Buttons are verbs ("Pay ₹48,000 now", "Approve delivery"); destructive actions confirm in a dialog naming the object.
- The full state-by-state wording lives in `design/COPY.md` — write it before the screens.

---

## 8. Checks

1. `npm run setup` in `design/`, then `node audit.mjs <url> [light|dark]` — it screenshots 1440/768/390 px, fails on horizontal overflow, axe WCAG 2.x A/AA violations, and design tells. **All FAILs must be fixed**, twice, on the shell and the three money screens.
2. Manual: every screen at 1440 and 390 px, light and dark; keyboard-only walk of request→quote→sign→pay→approve; `prefers-reduced-motion` pass; screen-reader labels on every icon-only control; every list's empty/loading/error state visited for real (the adapter has `?state=` switches).
3. Content: every number on screen reconciles with `fixtures/client-dataset.json` (sums match rows); every relative time agrees with the pinned `NOW`.
4. Tests: a smoke test per family renders with fixture data; a data test asserts the fixtures' totals equal their rows.

## 9. HANDOFF.md

Write `design/HANDOFF.md`: how to run; the adapter's swap-to-API notes; the enum→StatusBadge map; the C/A/K ledger (what shipped where); the demo-labelled features list; decisions taken without approval (from `DECISIONS.md`); known gaps and the questionnaire answers that caused them.
