# Build the new Nestlancer client portal templates on the shadcn design language

You are the designer and front-end developer for the **Nestlancer client portal** — the signed-in dashboard a paying client of a small Indian studio (2–5 people) uses to follow requests, quotes, projects, milestones, payments and messages. Nestlancer makes websites, web apps, online shops, UI/UX design, branding, marketing and SEO for clients in India and abroad.

Build **UI templates**: static, finished-looking screens with realistic sample data. Nothing connects to a backend; no framework ships. **The templates succeed when a rater gives them 9/10** — and the difference between 3 and 9 is defined, measurable, and written down in this kit (`TEMPLATE-ANALYSIS.md` §4 DNA, §10 rubric of `PROMPT.md`).

You are in the `nestlancer-ui-client` kit. This folder, `design/`, holds your material:

| File | Use |
|---|---|
| `PROMPT.md` | This brief. It wins over anything else in the repo |
| `design/TEMPLATE-ANALYSIS.md` | **Read twice.** Page-by-page anatomy of the three shadcn references, from their source code: every screen they ship, the widget/table/sheet patterns, the ten DNA rules, the page-in-page inventory. This is what the last run missed |
| `design/DESIGN-SOURCES.md` | Curated online design/development sources (Gate T): theme-verification tools, block libraries, dev-craft patterns, per-family shortlist |
| `TECH-STACK.md` | The research digest + the locked stack contract (the later app phase) |
| `COLOR-SYSTEM.md` | The locked colour system (portal blue ramp, shadcn tokens, light + dark). Use these; do not invent hues |
| `FILL-IN.md` | Facts from the owner. May still be blank — blanks stay off the pages |
| `DECISIONS.md` | Decisions already made, with reasons. Append yours there, never delete |
| `fixtures/client-dataset.json` | The one coherent seed dataset, pinned to **Mon 5 Oct 2026**, where every number adds up (proven by script) |
| `fixtures/payment-plans.json` | Payment-split presets and the seven gating test cases the screens must satisfy |
| `refs/screenshots/*.webp` | The 45 current-UI screenshots (the baseline you are redesigning) |
| `refs/README.md` | Map: screenshots → families; where the HTML snapshots, research report and Swagger specs live |
| `audit.mjs` | Automatic check. Run `npm run setup` in `design/` once |
| answers in `2-QUESTIONNAIRE.md` | **ANSWERED (2026-12-25)** — governing directive: UI templates only, not an application |

---

## 1. How to work

**Stop for approval exactly once: after stage 3 (shell + proof screen).** At every other choice, decide, write the decision and reason in `design/DECISIONS.md`, and continue. After approval, work to the end without stopping.

1. **Read, in this order:** `1-BACKEND-ANALYSIS.md` → **`TEMPLATE-ANALYSIS.md` (twice — once before, once after the screenshots)** → `DESIGN-SOURCES.md` (consult per family at Gate T) → `COLOR-SYSTEM.md` → the questionnaire answers → `fixtures/payment-plans.json` → the `refs/README.md` map → **every screenshot in `refs/screenshots/`** → the Swagger spec for a family right before you build that family. If you cannot view images, say so now: this work cannot be judged from code.
2. **Write down the system.** Create `design/DESIGN.md` from §4 + `COLOR-SYSTEM.md` (component contracts: PageHeader, Widget anatomy, table shell, states, keyboard layer) and `design/COPY.md` from §2 and §7: every state's exact wording, in order. Read the headings of `COPY.md` alone — they must tell the whole story.
3. **Build the shell + proof-screen template** from §5: sidebar + header + ⌘K palette + tokens + dark mode + the Dashboard Overview F03, at 1440 and 390 px, light and dark. Look at all four, fix what is wrong, repeat. **STOP.** Show the screenshots and up to three choices you are unsure about.
4. **Build everything else** in §5, family by family, in the questionnaire's chosen order (default: money first). Before each family: read its Swagger spec + its screenshots + its TEMPLATE-ANALYSIS mapping; after each: look at it at 1440 and 390 px, light and dark, and **apply the rubric (§10) to it before moving on**.
5. **Get a second opinion.** Give the screenshots, and nothing else, to a fresh subagent (or clear your notes and review only the images). It answers: What is this? What should I do first? Where did my eye go? Which screen could belong to any other company? Which number is unexplained? Which state is blank? Rank problems P0 (broken) to P3 (polish). Fix all P0 and P1 and the top three P2. **Do this twice.**
6. **Pass the checks** in §8 and write `design/HANDOFF.md` (§9).

Keep `design/PROGRESS.md` up to date so a new session can continue from it.

### Boundaries

- Build **only** the signed-in client portal (families F03–F22 by default). Do not design the marketing site, the studio admin, or auth screens unless the questionnaire added them.
- Templates live in `nestlancer-ui-client/templates/` — one self-contained HTML file per family plus shared `tokens.css` / `base.css` / shell partials (§0). They must open from a static server or `file://` after unzip, work offline (no CDNs, no external fonts/images), carry fixture data inline, and limit interactions to vanilla JS.
- No real API calls, analytics, or bot-check scripts. Writes mutate in-memory DOM state only, and **never invent features the backend lacks** (`1-BACKEND-ANALYSIS.md` §5).
- Do not modify the inputs: screenshots, fixtures, `COLOR-SYSTEM.md`, `TEMPLATE-ANALYSIS.md`, `TECH-STACK.md`, this file.
- Demo-labelled features (Ask-AI A1, saved views beyond visual state, PWA) exist **only if** the questionnaire turned them on, and carry a visible "Preview" chip.
- Do not push, commit, or branch. Do not deploy.

### Things that will catch you out

- **Money is in paise** in the fixtures (`amountMinor`). Render with en-IN grouping — ₹1,48,000, never `$` or `148000.00` dot-grouped.
- **Dates are Asia/Kolkata.** Pin "today" to **2026-10-05**; relative times ("5d ago") must agree with it everywhere, including thread timestamps.
- **The backend sends gating flags** (`canPay`, `isLocked`, `lockReason`, `canReviewDelivery`, `isPaidAndLocked`). Fixtures precompute them (test cases tc-1…tc-7); never re-derive gating logic in a template — render what the contract says.
- **`₹` needs `latin-ext`** in the embedded font subset or it falls back late.
- **Milestone `COMPLETED` = "waiting for your approval"** with a 7-day auto-approve countdown. Never label it "Done".
- **A `REVISED` quote cannot be accepted** — show "Being revised", hide Accept.
- The gateway wraps responses as `{status, data, metadata}`; errors carry `requestId`. Error states in templates show a sample request ID.
- The current UI's graceful microcopy ("One action will unlock your workspace") is a brand asset — keep its voice, raise its stage.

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
| Features the API lacks (upcoming-events widget, client disputes, statements beyond A10 demo) | `1-BACKEND-ANALYSIS.md` §5 | The real thing it can do, or nothing |
| Actions clients cannot perform ("New project", "New direct message") | C12 | Accurate palette actions only |
| Progress bars or amounts inside the project **list** | `/projects` list payload has none | Status chip only; progress lives on the detail page |
| Invented proof: ratings, client logos, counts | Not in the portal scope | The real project records in the fixtures |
| Client-to-client messaging | Not possible | The existing honest line, kept verbatim |
| **A bare number with no comparative or explanation** | The rating-9 rule (TEMPLATE-ANALYSIS §4.2) | Period caption, delta with denominator, movement breakdown |

---

## 3. Tech stack contract (locked — the later app phase)

The stack, and the reasons, are in `TECH-STACK.md`. **This contract describes the target application phase. For the current templates-only pass (§0), these choices become visual patterns + light vanilla JS inside static HTML templates — no framework code ships now.** The contract:

- **Next.js 16 (App Router) + React 19 + TypeScript, strict** · Tailwind CSS v4 + shadcn/ui (Radix flavour, owned in `components/ui/`) · TanStack Table/Query · react-hook-form + zod · nuqs · Recharts · zustand · lucide-react · next-themes · `lib/data.ts` adapter + `lib/schema.ts` + `lib/realtime.ts` stub.
- No Redux, MUI, Bootstrap, Tailwind CDN, icon fonts, external image CDNs.

### Template layout (this pass)

```
templates/
├── index.html                     # gallery linking every family (light/dark anchors)
├── tokens.css                     # COLOR-SYSTEM.md verbatim + type/motion tokens
├── base.css                       # reset + primitives + shell chrome styles
├── partials/shell.html            # sidebar + header + ⌘K + footer chrome fragment
├── F03-dashboard-overview.html    # …one file per family, named by family code
└── F22-settings-files.html
```

---

## 4. The design system — component contracts (extracted from the templates that rate 9)

`COLOR-SYSTEM.md` is the law for colour and type. This section is the law for **anatomy** — each contract below is extracted from the reference templates' source (see `TEMPLATE-ANALYSIS.md` for the evidence).

### 4.1 PageHeader — the frame of every page

Every page starts with the identical header block. Sameness across 20 families is what makes it feel like one product:

```
┌ PageHeader ─────────────────────────────────────────────────────┐
│  H1 title (display 32–40px)  [meta badge] [meta badge]           │
│  One line of CONTEXT — what state this page is in, in numbers.   │
│  Not filler: "2 things are waiting for you · ₹69,120 to pay"     │
│                                  [ghost action]  [primary action]│
└─────────────────────────────────────────────────────────────────┘
```

Rules: primary action last and brand-filled; ghost/outline for the rest; meta badges carry status (`In progress`, `40% complete`); the context line cites real fixture counts; breadcrumb sits in the shell header above it, never inside it.

### 4.2 The Widget — every card is built from one frame

```
Widget (rounded-2xl card, ring, --card-spacing)
 ├─ WidgetHeader:  icon in tinted tile · title · [action link] · ⋮ menu
 ├─ PeriodHeader:  2–3 comparative columns, each = label + value + Delta + caption
 │     "Oct so far  ₹1,44,000 ↑3%   Net new +₹4,611 this month"
 │     "Sep 2026    ₹1,51,886 ↑7.8% Month end"
 ├─ Movement strip (mono, tabular):  New +₹4.3K · Expansion +₹665 · Churn −₹397
 ├─ Chart / table / list body — FIXED HEIGHT
 └─ Footer legend / footnote
```

- **WidgetHeader ⋮ menus do real things** in-template: "Download CSV" (works via vanilla JS on the widget's own data), "Open billing", "Copy summary". A dead menu is a bug.
- **Delta**: ↑ green / ↓ red; `invert` for metrics where down is good; always with its denominator ("vs ₹1,51,886 last month", "vs 252 the day before").
- **View switches never move the page**: Segmented toggles ("12 months | By plan", "Table | Chart") render into one fixed height.
- **StatCard** for compact KPIs: label, big tabular value (32–40px heroes), change badge, hint line, loading skeleton slot.
- **Skeletons fade into content** (opacity transition), never flash.

### 4.3 The list shell — one table pattern for all six lists

Requests, Quotes, Billing, Invoices, Files, Activity all use the same shell:

1. **Saved-view tabs with descriptions** — the view names the *job*: F05 `All / Awaiting me / Open / Converted`; F10 `Awaiting signature / Being revised / Accepted / Declined / Expired`; F14 `To pay / Awaiting verification / Paid / Overdue`. Under the tabs, one line: what the active view contains.
2. **Faceted filters with counts** (status, project, method, date range) as popover chips + search input.
3. **The table**: sticky header, row status pills (icon + colour + text), money cells tabular right-aligned, row ⋯ actions, sortable column headers with indicators, **responsive band hiding** (narrow: meta cols only / medium / wide — the visible set is designed per band, not an overflow scroll).
4. **Bulk actions bar** appears on selection (Download, Archive) with count + Clear.
5. **Pagination footer**: "Showing 1–8 of 23" + page controls.
6. **Row click opens the record sheet beside the table** (§4.4) — never a modal over the centre.

### 4.4 Page-in-page — the sheet ↔ full-page parity

Every record (request, quote, payment, invoice, file, notification) exists as **one detail component in two containers**:

- **Sheet (right drawer, `max-w-md`)** opened from a list row: header (title + one-line description), scrollable detail, footer **"Open full page ↗"** linking to the family's full template.
- **Full page**: same content, composed into the family layout (F07/F11/F17), deep-linkable.
- The sheet keeps the list's scroll position; the list highlights the open row.

### 4.5 States are components, not afterthoughts

Every list, every widget body, every tab ships **all four**:

| State | Contract |
|---|---|
| Loading | Skeleton rows/bars matching final layout; fades into content |
| Empty | Icon-tile + title + one line + CTA into the next action ("Accept a quote to open your first project →") |
| Error | Icon-tile + "Could not load this" + sample `requestId` + **Try again** + "Message the studio" |
| Offline | Global top banner: "Project data is temporarily unavailable — retrying" (A13, demo-labelled) |

In templates these ship as **static state variants** (questionnaire Q20): each family file contains its designed states reachable via in-page tabs or `?state=` hash toggles with vanilla JS.

### 4.6 The keyboard layer (hints printed in the UI)

⌘K palette (F04): entity-grouped with counts, accurate client actions only (C12), `↑↓ navigate ↵ select esc close` hint row. Plus: `G` then `D/R/P/Q/M/B` page jumps, `?` shortcuts help sheet, `D` toggles theme. In templates: palette + help open via vanilla JS; hints are visible labels.

### 4.7 Status, money, dates — one map each

- **StatusBadge map**: every enum in `1-BACKEND-ANALYSIS.md` §2 → label + icon + status token (§4 of COLOR-SYSTEM). One source of truth; no per-screen recolouring.
- **Money**: heroes 32–40px tabular tracking-tight; cells tabular right-aligned; paise only when non-zero; refunds −prefixed.
- **Dates**: "5 Oct 2026, 3:47 PM IST"; relative "5d ago" only in feeds/threads, never where precision matters.

---

## 5. Screens to build (20 families) — with their widget compositions

Routes, refs and **the exact composition** each template must contain. `S:` = screenshots in `refs/screenshots/`; fixes (C/A/K) in §6; composition vocabulary in §4.

| # | Family · template | Refs | Composition (what the page is made of) |
|---|---|---|---|
| F03 | Dashboard · `F03-dashboard-overview.html` | S: 030–033, 006 | **Greeting hero PageHeader** ("Good afternoon, Ananya" + context line with real counts + verdict "One action will unlock your workspace" + [Complete checkout] primary) · **hero widget "Payments & billing"** (PeriodHeader: Collected ₹14,400 / Pending ₹19,200 with deltas + movement strip New/Late/Upcoming + pipeline chart, labelled bars C3, Segmented fixed-height) · **right rail**: "Awaiting you" action-centre widget (3 rows w/ amounts + arrows) + "Project health" mini-grid (A9) · **second row**: "Invoices" widget (latest 3 + Download CSV menu) + "Quotes awaiting decision" (or instructive empty C14) · **workbench tabs** (vertical or top): Quotes 0 / Pay now 1 / Projects 1 / Inbox 2, each a designed empty or populated state |
| F04 | Global search / ⌘K · `F04-global-search-palette.html` | S: 037 | Palette dialog: grouped entities (Requests/Projects/Quotes/Payments/Messages/Files) **with counts**, recent jumps, action group (New request, New message, Switch theme), keyboard hint footer; demo states for empty + no-results |
| F05 | Requests Work Hub · `F05-requests-work-hub.html` | S: 023, 045 | PageHeader (context: "3 requests · 1 needs review") + [New request] primary · stat strip (Total/Under review/Quoted/Projects) as StatCards with deltas · **saved-view tabs w/ descriptions** · faceted filters + search · **list shell §4.3** · request row → **record sheet** (status timeline preview + "Open full page ↗") · empty/loading/error variants |
| F06 | Request · new form · `F06-request-new-form.html` | S: 041 | PageHeader + progress affordance · two-column form (brief left, tips right): title 5–100 w/ counter, description 20–5,000, category select (10), budget min/max ₹ pair, dates + flexible toggle, requirements repeater (≤20), styled dropzone (≤10 files, sizes, SVG refused) · inline validation states (error under field) · sticky footer [Save draft] [Submit request] |
| F07 | Request details · `F07-request-details.html` | S: 024 | PageHeader (meta status badge + context line) · **status-history timeline (KEEP)** as vertical stepper with events · attachments grid · quoted→quote deep-link card · editable-when-CHANGES_REQUESTED banner · sheet-variant of the same record |
| F08 | Projects list · `F08-projects-list.html` | S: 014 | PageHeader · saved-view tabs (Active/Review/Done/All) · list shell — **status chip + started date only** (API truth: no progress bars in list) · row → sheet w/ progress summary (detail-page data only) · mobile cards |
| F09 | Project details · `F09-project-details.html` | S: 015–020, 043 | PageHeader (meta: In progress + 40% complete + context verdict C2) · action bar (Paynow/Message/View milestones per gating flags) · tabs: **Overview** (status trio cards + verdict) · **Progress** (latest updates feed + daily notes) · **Milestones (KEEP stepper)**: dual delivery/payment status, gated locks with **why-is-this-locked microcopy C19 + unlock deep links A3**, auto-approve countdown on REVIEW items, approve **and** request-revision-with-reason A4 · **Deliverables** (file cards + approve/reject flows) · **Messages** (thread preview) · **Files** (grid + preview dialog C13) · expectation log + digest (A14/A15 demo-labelled if on) |
| F10 | Quotes list · `F10-quotes-list.html` | S: 021 | PageHeader (context: "1 awaiting your signature · expires 12 Oct") · saved-view tabs w/ descriptions · list shell · expiry visible per row · row → sheet (totals + accept CTA) |
| F11 | Quote details · `F11-quote-details.html` | S: 022, 044 | PageHeader (meta: SENT/AWAITING SIGNATURE + expiry) · **3-step accept composition C7**: (1) totals PeriodHeader — line items + schedule table + hero total, (2) terms panel — collapsible, key-3 highlighted, legal text 13–14px, "Your legal name will be used as an e-signature on Agreement NL-CTR-2026-0115", (3) signature block — typed name + date + note ≤1,000 + [Accept & sign] primary · decline-with-reason secondary flow · negotiation thread (A8) · REVISED state variant: "Being revised" banner, no Accept |
| F12 | Messages home · `F12-messages-home.html` | S: 004, 005 | `/messages` renders the inbox directly (C11): conversation queue (unread dots + previews + filter chips Direct/Project/Group) · search · **right pane = latest thread preview** (not blank) · "New message" compose dialog state |
| F13 | Messages thread · `F13-messages-thread.html` | S: 007, 038–040 | 3-pane shell (KEEP): list · thread (day dividers, sender avatars, sent/read ticks, quick-reply chips, mentions, attachments, inline edit state) · right panel (members/search-in-conversation) · composer w/ attach + Send · typing-indicator still + closed-chat state per analysis §3 |
| F14 | Billing Center · `F14-billing-center.html` | S: 009, 010 | PageHeader (context: "₹69,120 pending · next due 8 Oct") · hero row: Total paid / Pending / In dispute StatCards **with deltas and captions** · **work queue A5** ("1 payment awaiting verification", "1 invoice due in 3 days" — each row deep-links) · transaction ledger = list shell (status facets, method filters, mobile cards) · Razorpay trust strip (KEEP) · statement-PDF ⋮ action (A10 demo) |
| F15 | Payment methods · `F15-payment-methods.html` | S: 011 | Method cards (saved card/UPI w/ default badge), add-flow dialog state (A6 demo-labelled), PCI copy verbatim, remove-confirm dialog naming the object |
| F16 | Checkout · `F16-checkout.html` | S: 010, 042 | PageHeader (amount hero + schedule context + gating flags) · **one primary CTA C8**: Pay ₹48,000 online (Razorpay panel: methods row + trust strip); Bank/UPI as secondary tab: instruction panel + styled dropzone C15 (reference number + 1–5 proofs) + PENDING_VERIFICATION no-cancel notice · late-fee notice shown separately (tc-6) · trust strip footer |
| F17 | Payment status · `F17-payment-status.html` | S: 001, 002 | Two variants in one file: **Completed** (receipt card + invoice download + timeline) and **Not due yet** — "what unlocks this" explainer C9/A3: blocking milestone card + [Review the delivery →] deep link + due-on-approval copy · bank-transfer verification state |
| F18 | Invoices · `F18-invoices-archive.html` | S: 003 | PageHeader · saved views (This month/All/Paid/Due) · ledger list shell + GST fields · bulk select → [Download 2 invoices] bar · statement summary row (A10 demo) |
| F19 | Notifications · `F19-notifications-center.html` | S: 008 | **Grouped by entity A7**: per-project cards containing their notification rows + deep links · filter chips (Payments/Projects/Messages/System) · mark-all-read · preferences link · unread/empty variants |
| F20 | Profile · `F20-profile-view-edit.html` | S: 012, 013 | View + Edit variants · visibility honesty C20 (what is public, toggled) · avatar upload w/ file rules · change-password/2FA entry points |
| F21 | Settings · `F21-settings.html` | S: 025–029 | **Sub-nav pattern (page-in-page §5 inventory)**: left nav (Account/Notifications/Security/Activity), mobile Select · Account form · Notifications matrix · Security: 2FA (QR drawn client-side from otpauth://, 10 backup codes shown-once state), sessions list w/ revoke, data-export + delete-account w/ password confirm · **Activity rebuilt C10**: grouped by day, collapsed repeated logins ("Signed in 7 times"), type filter, pagination |
| F22 | Settings · Files · `F22-settings-files.html` | S: 027, 034–036, 043 | Grid/list toggle · list shell w/ kind facets · **preview dialog C13**: PDF inline, image inline, unsupported → designed card (icon, size, "Open in new tab") · quarantine + "still checking" states · archive flow + bulk bar · preview ↔ full-page parity |

Auth (F01/F02) and Explore (F23) are out of scope unless the questionnaire added them.

---

## 6. What to change, add, keep

**CHANGE (C) — implement every item in every screen it names** (source: research report §6.1):

C1 hero+4 KPIs (F03) · C2 verdict lines (F03/F09/F11) · C3 labelled pipeline (F03) · C4 badge contrast (all) · C5 one brand ramp (all) · C6 token cards (all) · C7 quote sign hierarchy (F11) · C8 one primary CTA (F16) · C9 not-due explainer (F17) · C10 activity rebuild (F21) · C11 merge messages routes (F12) · C12 palette actions (F04) · C13 file preview content (F22) · C14 instructive empty tabs (F03) · C15 styled bank/UPI dropzone (F16) · C16 mobile treatments for all six tables · C17 232px sidebar + Explore popover · C18 display type scale · C19 lock microcopy (F09) · C20 profile IA honesty (F20).

**ADD (A) — ship when the questionnaire turned them on; demo-label anything without an endpoint:** A1 Ask-AI · A2 project help hub · A3 unlock explainer + deep links · A4 deliverable reject/revision · A5 billing work queue · A6 payment methods · A7 notification grouping · A8 quote negotiation thread · A9 health mini-grid · A10 statement PDF · A11 PWA · A12 saved views · A13 offline banner · A14 expectation log · A15 activity digest.

**KEEP — present in every screen it touches:** the status-history timeline · the milestone stepper with dual status · the "Awaiting you" idea · the 3-pane messaging shell with quick-replies/mentions/inline-edit · the graceful microcopy voice · Razorpay trust strips · domain honesty ("Client-to-client messaging is not available") · ⌘K with keyboard hints · the token architecture.

---

## 7. Copy rules

- Wording is en-IN, warm and exact; sentences short; "milestone" not "sprint"; "payment stage" not "instalment schedule".
- Money: ₹ with en-IN grouping, paise only when non-zero. Dates: "5 Oct 2026, 3:47 PM IST". Relative: "5d ago".
- Buttons are verbs ("Pay ₹48,000 now", "Approve delivery"); destructive actions confirm in a dialog naming the object.
- Context lines are numeric and true: "2 things are waiting for you · ₹69,120 to pay · next due 8 Oct".
- The full state-by-state wording lives in `design/COPY.md` — write it before the screens.

---

## 8. Checks

1. `npm run setup` in `design/`, then `node audit.mjs <url> [light|dark]` — screenshots 1440/768/390 px, fails on horizontal overflow, axe WCAG 2.x A/AA violations, and design tells (raw cards, small H1s, banned words, icon-only buttons without names, external requests). **All FAILs fixed**, twice, on the shell + three money screens.
2. Manual: every family at 1440 and 390 px, light and dark; keyboard-only walk of request→quote→sign→pay→approve; `prefers-reduced-motion` pass; screen-reader labels on every icon-only control; every list's four states visited for real.
3. Content: every number on screen reconciles with `fixtures/client-dataset.json`; relative times agree with the pinned `NOW`; totals equal the sum of their rows.
4. **Rubric pass (§10) on every family**, recorded in `PROGRESS.md`.

## 9. HANDOFF.md

Write `design/HANDOFF.md`: how to run; template inventory + state variants per family; the enum→StatusBadge map; the C/A/K ledger (what shipped where); demo-labelled features; decisions taken without approval (from `DECISIONS.md`); known gaps and the questionnaire answers that caused them; the rubric scores per family.

## 10. The Rating-9 rubric — apply to every family before you move on

A family is done **only when all ten are true**. A rater (and your second-opinion pass) checks exactly this list:

1. **Frame**: the page opens with the same PageHeader anatomy as every other page — title + meta + numeric context line + actions, primary last.
2. **Explained numbers**: no bare figure anywhere — every value has a comparative, a delta with its denominator, or a movement breakdown/caption.
3. **Widget anatomy**: every card is the Widget frame (icon-tile header, action or real ⋮ menu, fixed-height body, legend/footer) — not an ad-hoc box.
4. **List discipline**: every list is the §4.3 shell — saved-view tabs with descriptions, faceted filters with counts, designed column bands, pagination, bulk bar where real.
5. **Page-in-page**: record rows open the sheet beside the list; sheet footer links "Open full page ↗"; the sheet and the full page show the same detail content.
6. **States**: all four (loading/empty/error/offline-or-busy) designed and reachable — no blank box, no grey placeholder text, no unstylable native control.
7. **Status truth**: every status chip follows the enum map (icon + colour + text, AA tokens); milestones never say "Done" when they mean "awaiting your approval"; locked things say what unlocks them and link there.
8. **Money & time**: en-IN ₹ everywhere, tabular, heroes sized; every relative time agrees with the pinned NOW; totals equal the sum of their rows.
9. **Keyboard & palette**: ⌘K accurate (C12), hints printed, `G`-jumps + `?` help present; focus visible; axe-clean.
10. **Voice**: the graceful microcopy voice throughout; no banned words (§2 table); honest domain lines kept verbatim.

Score each family 0–10 against this rubric in `PROGRESS.md`; anything below 9 gets one more craft pass. The handoff lists the final score per family.
