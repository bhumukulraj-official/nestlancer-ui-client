# Nestlancer Client Portal — Master Build Prompt

> **What this is.** A single, self-contained prompt. Hand it to an AI coding agent (Cursor, Claude Code,
> Codex) or run it in Arena Agent Mode, inside this `nestlancer-ui-client/` folder. It guides an LLM to
> **hand-author** a brand-consistent, accessible, client-centric client dashboard — grounded in the real API
> (`1-CLIENT-PORTAL-API-ANALYSIS.md`) and the decisions in `DECISIONS.md` / `questionnaire.md`.
>
> **Authoring method (HARD RULE).** You (the LLM) **build every screen by hand, one at a time** — writing
> the HTML, CSS and minimal JS directly, with craft and intention. Do **not** use any code-generation script,
> scaffolder, template engine, or automated variant generator, and do **not** emit the screens in a loop.
> Each `screens/*.html` is a deliberately composed page: real spacing, real copy, real empty/pending/error
> states. This is hand-authored design work, not batch generation.
>
> **Before you start (gates).** Read `1-CLIENT-PORTAL-API-ANALYSIS.md`, `design/COLOR-SYSTEM.md`,
> `design/tokens.json`, `design/COMPONENTS.md`, and `design/FILL-IN.md`. Do not invent endpoints. If a
> screen needs data the API does not expose, build it as a clearly-labelled **"planned / not yet
> available"** surface — never fake a working one.

---

## §0 Client context & non-invention constraints (hard rules)

- **Who it's for:** the studio's *customers* (the `USER` role), not the studio (admin). One studio, many clients.
- **Brand:** Nestlancer. Deep teal `#0B7169` + ink navy `#10283F` + soft-white canvas. The portal must feel
  like the same product as the marketing site. Do **not** introduce an unrelated "enterprise" palette.
- **Money:** INR, en-IN grouping, paise stored. Razorpay + bank/UPI transfer with proof.
- **Anti-invention ledger (do NOT build as real):** org switching, SSO/SCIM, seats/invites, SLA %, uptime
  history, compliance badges, client-side "dispute payment", any "escrow" wording, late-fee *collected
  online*. Where the UX wants these, show "Planned / not yet available" or route to "Report a problem" → message.
- **Honesty about state:** the API returns `null` for many dashboard-summary fields on fresh accounts and
  during processing. Every such field needs a real empty / pending / error state — never a broken layout.

## §1 Target user & jobs-to-be-done

- **Primary user:** a non-technical business owner who hired the studio for a website/app/brand, visits
  weekly-ish, on phone or computer.
- **The one question the home must answer:** *"What do I need to do next, and by when?"*
- **Secondary questions, one click away:** Is my project on track? What have I paid / what's left? What is the
  studio telling me?
- **Highest-leverage pattern (HoneyBook):** split every queue into **"I must act"** vs **"waiting on the
  studio"**, grouped **by project**. Make accountability visible.

## §2 Information architecture & navigation

- **Sidebar, 240–280px, collapsible to 64px icon rail.** Grouped nav:
  `Overview · Requests · Quotes · Projects · Billing · Messages`. Account (Profile, Settings, Files,
  Notifications, Sign out) lives in the **user menu** (top-right), not the primary nav.
- **Top bar (56–64px):** page title/breadcrumb, global search (⌘K command palette), notification bell with
  unread count, user menu, theme toggle. Fixed on scroll, solid background.
- **Top-level limit:** 6 primary areas. Notifications = bell; Files = inside each Project + a global area in
  Account. Do not exceed 7 nav items; defer rare surfaces to search/command palette.
- **Active state:** not color alone — fill + left accent + `aria-current="page"`.

## §3 Design language system

Pull exact values from `design/COLOR-SYSTEM.md` and `design/tokens.json`. Highlights:

- **Color = state only.** Success/Paid `#13734F` on `#E6F5EE`; Warning/Due `#875400` on `#FFF4D6`;
  Error/Overdue `#B42318` on `#FEF3F2`; Neutral/Pending `#425466` on `#F7F9FB`;
  Info/Awaiting `#0B5C8A` on `#E7F1F8`. Every status = **icon + label + color**.
- **Type:** clean grotesque (Inter / Geist / Schibsted Grotesk). Dashboard base **14px**; marketing-style
  empty-state hero up to `clamp(2rem,4vw,3rem)`. Tabular numerals for all figures. Sentence case.
- **Money:** right-aligned tabular figures, `₹` lighter than the value (0.8em, `text-secondary`), 2-decimal
  en-IN grouping (`₹1,48,000.00`).
- **Density:** comfortable default (rows 52px, card padding 20–24px, gap 24px) **+ a compact toggle**
  (rows 38px, padding 14–16px, gap 16px), persisted in the user menu.
- **Dark mode:** full parity, verified at AA on real 40-row tables. Teal lightens to `#39B39A` on dark.
- **Motion:** functional (150–280ms) + 1–2 signature moments (count-up on a payment total, drawer spring).
  Respect `prefers-reduced-motion`.
- **Icons:** one 24px optical-grid set, no illustration. (Inline SVG; self-hosted, zero network.)

## §4 Page families & scope (20 screens)

Build these as static, self-contained HTML/CSS/JS screens sharing one shell (sidebar + top bar + footer).
Each maps to a real area and the original screenshots:

| Family | Screens (file) | Source screens |
|---|---|---|
| Overview | `F01-dashboard-overview` | 030–033 |
| Search | `F02-global-search-command-palette` (⌘K) | 037 |
| Requests | `F03-requests-list`, `F04-request-new`, `F05-request-details` | 023, 024, 041, 045 |
| Quotes | `F06-quotes-list`, `F07-quote-details` (accept/decline inline) | 021, 022, 044 |
| Projects | `F08-projects-list`, `F09-project-details` (tabs: Overview·Milestones·Deliverables·Files·Messages·Progress) | 014–020, 043 |
| Billing | `F10-billing-center`, `F11-payment-methods`, `F12-checkout`, `F13-payment-status`, `F14-invoices-archive` | 001,002,003,009–011,031,042 |
| Messages | `F15-messages-home`, `F16-message-thread` (project chat + direct-to-studio) | 004–008,018,038–040 |
| Account | `F17-notifications-center`, `F18-profile`, `F19-settings`, `F20-files` | 008,012,013,025–029,027,034–036 |

## §5 Dashboard home (the hero — design this first, get approval)

Layout (top → bottom):
1. **Greeting + one-line status** ("2 projects in progress · 1 payment due Friday").
2. **"Next up"** — stacked list of the client's open actions, **grouped by project**:
   - Approve Milestone 2 · due 14 Mar · [Review delivery]
   - Pay ₹22,500 · due Fri · [Pay now]
   - Reply to Nadia · Quote QT-0148 · [Open]
   Each row: project, action, due/context, one primary button. Sort by urgency.
3. **"In progress / awaiting studio"** — secondary grouped section: last-update time, what's happening,
   [Message studio] nudge. Makes "whose court is the ball in" explicit.
4. **KPI strip (3–5 cards max):** Active projects · Pending approvals · Upcoming payments · Unread messages —
   each = number + label + one action. (Optional; never more than 5.)
5. **Empty / new-client state:** illustrated journey Request → Quote → Project → Payment with "Start a
   request" CTA. No broken panels when `dashboard-summary` returns `null`.

## §6 Per-area specifications

- **Requests:** plain stepper (Draft→Submitted→Quoted→Accepted), big "New request" entry, form with the
  real limits (title 5–100, description 20–5,000, 10 categories, budget min/max rupees, dates, ≤20 requirements,
  ≤10 files, Turnstile bot-check). Show submission + attachment states.
- **Quotes:** list with status chips; detail shows line items, **payment schedule**, **expiry countdown**, and
  **inline accept** (terms + typed-name signature) / decline (reason + "send revised quote?") / request-changes.
  A `REVISED` quote shows "Being revised", Accept hidden.
- **Projects:** one hub, tabs as above. **Milestones** show the **7-day approval countdown**; approve /
  request-revision actions use the API flags. **Deliverables** approve/reject. **Progress** tab = timeline.
  `COMPLETED` milestone = "waiting for your approval" (not a green done).
- **Billing:** running **paid vs remaining per project**; deposit-first logic surfaced in plain language; due
  dates; Razorpay checkout + **bank/UPI proof upload** with **"Awaiting verification"** state; printable
  invoices; honest late-fee note (applied, settled with studio — not faked as paid).
- **Messages:** two spaces — **project chat** (gated by project status) and **direct-to-studio** (always open);
  typing indicators, unread badges, search, group-member panel (studio-created). Socket events treated as
  untrusted (validate vs REST).
- **Files:** per-project area + global library; upload limits shown; **scan / quarantined** states honest;
  previews; SVG refused message.
- **Notifications:** center with read/group/filter; preferences. **Settings:** grouped by goal (Account,
  Security/2FA, Notifications, Files, Sessions) — not by data type. 2FA shows `otpauth://` QR drawn in-frontend,
  backup codes shown once, impersonation banner + exit if admin-impersonated.

## §7 States & craft (every component, every screen)

Default · hover · active · disabled · **empty · loading (skeleton, not spinner for structural blocks) ·
error (specific + honest) · pending/in-flight · zero-results · overflow (10k rows → pagination)**. Mobile:
card-rows for tables (top 2–3 columns + expand), hide detail tables behind "View detailed dashboard".

## §8 Build constraints & handoff

- **Manual authoring only (HARD RULE).** Every `screens/*.html`, `assets/*.css` and `assets/*.js` file is
  **written by you, by hand**, one screen at a time, with craft. No code generators, scaffolding tools,
  template engines, or any script that produces the designs. Do not loop over the 20 families to emit them.
- **Stack:** vanilla HTML + CSS + small JS. **Zero external requests** — self-host fonts and icons (base64 or
  local files). Runs from `python3 -m http.server` with no network.
- **Tokens:** consume `design/tokens.json` → CSS variables (light + dark, comfortable + compact).
- **Components:** build from `design/COMPONENTS.md`; reuse one shell across all 20 screens, but **write the
  markup for each screen yourself** rather than generating it from a template.
- **Sample content:** from `design/FILL-IN.md` (anonymised). Label clearly as sample where needed.
- **Review gates (human pauses, NOT scripts):** build a batch, then **stop and wait** for the human to review.
  - **Gate 1:** tokens + `F01-dashboard-overview` + `F09-project-details` (the two hero screens) — pause for approval.
  - **Gate 2:** the remaining 18 screens, then run `audit.mjs` and write `REPORT.md`.

## §9 Accessibility & verification (prove it, don't claim it)

- Target **WCAG 2.2 AA + AAA on body text + full keyboard + landmarks + reduced-motion**.
- Run `design/audit.mjs` (axe-core + pixel-contrast) on every screen at 1440 and 1920, light + dark.
- Real headless-Chromium screenshots at 375 / 768 / 1024 / 1280 / 1440 / 1920; check reflow + text resize.
- Never color-alone status; visible focus rings; `aria-current` on nav; dialogs trap focus; reduced-motion.

## §10 Output structure (what to produce in this folder)

```
nestlancer-ui-client/
  index.html                      # hand-written screen menu/shell (like final-product/index.html)
  screens/F01..F20-*.html         # the 20 screens — each hand-authored by you, one at a time
  assets/shell.css                # tokens + shell (sidebar/topbar/footer) — hand-written
  assets/tokens.css               # from tokens.json — hand-written
  assets/app.js                   # theme toggle, ⌘K, nav, density toggle, popovers — hand-written
  design/PROMPT.md                # this file
  design/COLOR-SYSTEM.md
  design/tokens.json
  design/COMPONENTS.md
  design/FILL-IN.md
  design/audit.mjs  +  package.json
  REPORT.md                      # a11y + contrast + before/after evidence
```

**Authoring order (hand, one at a time — never a script or generation loop):**
1. `assets/tokens.css` + `assets/shell.css` + `assets/app.js` — the shared shell.
2. `F01-dashboard-overview` and `F09-project-details` → **stop, get approval (Gate 1)**.
3. The remaining screens one by one, reusing the shell but writing each page's markup yourself.
4. `index.html` menu, then `design/audit.mjs` run → `REPORT.md`.

Every screen is composed by hand: real spacing, real copy, all states. No batch emission of families.
