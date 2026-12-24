# Nestlancer Client Dashboard — Redesign Questionnaire

> **Purpose.** A fresh brief for redesigning the **Nestlancer client portal** (the screens a paying
> client sees after they sign in). This is the input that will later produce a `nestlancer-ui-client`
> folder — mirroring the `nestlancer-ui` repo — containing `1-CLIENT-PORTAL-API-ANALYSIS.md`,
> `design/COLOR-SYSTEM.md`, `design/PROMPT.md`, `design/FILL-IN.md`, and the HTML/component kit.
>
> **Why a new brief.** The previous attempt (`ui-design-client-dashboard`) re-framed the portal as
> *enterprise software for a Fortune-100 procurement review* (org switchers, SSO, SCIM, SLA %, security
> dossiers). That is the wrong bar for a **studio → client** product and is likely why it felt off.
> This brief re-anchors on the real client: a person who hired a studio and wants to know *what happens
> next, what it costs, and whether the work is on track* — designed with the calm craft of Stripe,
> Mercury and HoneyBook, not enterprise theater.
>
> **How to answer.** Put an `x` in the brackets, like `[x]`. Skip any question you like: I will use the
> choice marked *(suggested)*, or decide myself if none is marked. Questions marked **needed** have the
> biggest effect on the result. A blank `questionnaire.answers.md` is provided for your replies.

---

## 0 · Context (what this brief is built on)

**A. The API the portal must work with** — from `nestlancer-api-public` (client-role endpoints only):
- **Dashboard:** `/users/dashboard-summary` — *any field can come back `null`* (design must handle partial data).
- **Requests:** list, detail, submit, attachments.
- **Quotes:** list, detail, `accept` (typed signature), `decline`, `request-changes`, `pdf`, `contract`/`contract/preview`.
- **Projects:** list, detail, `timeline`, `deliverables`, `milestones`, `approve`; milestone/deliverable approve & request-revision.
- **Payments:** `stats`, `projects/:id/milestones` (flags: `isDeposit`, `isLocked`, `lockReason`, `canPay`, `canReviewDelivery`, `canRequestPrePaymentRevision`, `isPaidAndLocked`), `create-intent`, `confirm`, `platform-accounts`, `bank-transfer/submit`.
- **Invoices / documents:** `invoices` + `download`, `documents/mine`, `documents/verify/:n`.
- **Messages:** `conversations`, `threads/:id/messages`, `projects/:id`, `search`, `unread-count` (Socket.IO live: `message:new`, `typing`, `notification:new`, `progress:updated`).
- **Notifications:** list, `read-all`, `read-selected`, `preferences`.
- **Account:** `profile`, `avatar`, `sessions`, `2fa/*`, `data-export`, `delete-account`.
- **Files:** size limits (img 10MB / doc 20MB / archive 100MB / video 500MB), virus-scan + **quarantine** states, SVG refused.

**B. The 45 original screenshots** (in `Nestlancer-clients-screenshots/clients/`) map to these areas:
Dashboard panels (030–033) · Requests (023, 024, 041, 045) · Quotes (021, 022, 044) ·
Projects (014–020, 043) · Payments & invoices (001, 002, 003, 009–011, 031, 042) ·
Messages (004–008, 018, 038–040) · Files (017, 027, 034–036, 043) · Global search (037) ·
Notifications (008) · Profile & settings (012, 013, 025–029).

**C. What the prior `final-product/` upgrade already proved** (keep the good, drop the rest):
Good: consistent sidebar + top bar shell, teal/green calm palette, dark mode, ⌘K search, status badges.
Weak: it still read as a generic SaaS admin; it did not lead with the *client's* next action; money and
"whose court is the ball in" were not made the hero; empty/pending states were thin.

**D. Research signals used for the suggested defaults** (Stripe, Mercury, Linear, Ramp, HoneyBook,
dashboard-IA writing, 2025–2026):
1. **One hero number, top-left.** 3–5 KPI cards max; charts are summaries, tables are truth; right-aligned tabular figures.
2. **Lead with the client's next action / "ball in whose court".** HoneyBook's biggest win was splitting *"things I must do"* from *"things I'm waiting on the studio for"*, grouped **by project**.
3. **Progressive disclosure.** Summary first, detail on demand. Empty, pending and error states are onboarding moments, not afterthoughts (the API returns `null` a lot — design for it).
4. **Money clarity = trust.** Currency symbol lighter than the value, consistent precision, color means *state only* (paid / due / overdue / failed), explicit "processing / awaiting verification" for in-flight money and bank/UPI proof.
5. **Object-based navigation**, 5–7 top items, grouped. Client portal is **client-role only** — do **not** invent org switching, SSO, SCIM, SLA % or compliance badges the API cannot back.

---

## 1 · Scope & goal

### 1.1 What exactly are we redesigning? (needed)
- [ ] **The client portal only** *(suggested)* — the signed-in experience (dashboard + requests, quotes, projects, payments, messages, files, notifications, profile, settings). Public marketing site is out of scope here.
- [ ] Client portal + the public "client login / shared file" surfaces.
- [ ] Client portal + a matching studio-facing summary view.
- Other, or a note:

### 1.2 What does "satisfied" look like this time? (needed)
- [ ] **A client can land in and instantly know: what's next, what it costs, is my project on track** *(suggested)*
- [ ] Visual polish at Stripe/Mercury level, clearly *our* brand (not a generic template)
- [ ] Both of the above, equally
- [ ] Fix specific screens that felt wrong (tell me which in §12)
- Other, or a note:

### 1.3 What should happen to the prior `final-product/` work?
- [ ] **Reuse the shell, rebuild the thinking** *(suggested)* — keep the sidebar/top-bar mechanics, rethink hierarchy, content and money clarity
- [ ] Start clean; only the screen inventory carries over
- [ ] Iterate screen-by-screen on the existing ones
- Other, or a note:

---

## 2 · The client's mental model (needed)

### 2.1 Who is the client we design for? (needed)
- [ ] **A non-technical business owner** who hired a studio for a website/app/brand and visits weekly-ish *(suggested)*
- [ ] A more technical founder / product manager
- [ ] An agency that sub-contracts to Nestlancer (a client-of-a-client)
- Other, or a note:

### 2.2 The single most important question the dashboard must answer (needed)
- [ ] **"What do I need to do next, and by when?"** *(suggested)* — approvals, payments, replies
- [ ] "Is my project on track?" (progress + milestones)
- [ ] "What have I paid and what's left?" (money)
- [ ] "What's the studio telling me right now?" (messages)
- Other, or a note:

### 2.3 "Whose court is the ball in?" — make accountability visible? (needed)
This is HoneyBook's highest-leverage idea: separate *waiting on me* from *waiting on the studio*.
- [ ] **Yes — split every queue by "I must act" vs "studio is working / I'm waiting"** *(suggested)*
- [ ] Yes, but only on the dashboard home
- [ ] No — keep it as simple status lists
- Other, or a note:

### 2.4 What worries a client most before/after they pay? (needed, multi-select)
- [x] **Silence — not knowing what's happening after they pay**
- [x] **Money — paying a deposit and not knowing what it unlocks**
- [ ] Quality — whether the work will be good enough
- [ ] Time — whether it will be late
- [ ] Price — whether the final bill will grow
- Other, or a note:

---

## 3 · Information architecture & navigation (needed)

### 3.1 Top-level navigation structure (needed)
Suggested model — **object-based**, grouped, 6 areas:
`Overview · Requests · Quotes · Projects · Billing · Messages` + `Account` (profile/settings/notifications/files) in the user menu.
- [ ] **Use the suggested 6-area model** *(suggested)*
- [ ] Flatter: Overview, Requests, Quotes, Projects, Payments, Messages, Files, Notifications, Settings (more items, all visible)
- [ ] Consolidated: Overview, Work (requests+quotes+projects), Billing, Messages, Account
- Other, or a note:

### 3.2 Where do Files and Notifications live?
- [ ] **Notifications** in the top bar (bell + unread count); **Files** inside each Project + a global "Files" area in Account *(suggested)*
- [ ] Both as top-level nav items
- [ ] Both inside Project only
- Other, or a note:

### 3.3 Navigation density & collapse
- [ ] **Fixed 240–280px sidebar, collapsible to a 64px icon rail** *(suggested)* — research-standard, scales to 20+ screens
- [ ] Slim top bar + command palette only (Linear-style)
- [ ] Always-expanded sidebar, no collapse
- Other, or a note:

---

## 4 · Dashboard home — the first screen (needed)

### 4.1 What should the home lead with? (needed)
- [ ] **"Next up" — a stacked list of the client's open actions** (approve milestone 2 by 14 Mar, pay ₹22,500 by Fri, reply to Nadia) grouped by project *(suggested)*
- [ ] Project progress overview (cards per active project with milestone status)
- [ ] Money overview (what's paid / due / overdue)
- [ ] A calm greeting + 3–5 KPI cards (active projects, pending approvals, upcoming payments, unread messages)
- Other, or a note:

### 4.2 KPI / summary strip (if used)
- [ ] **3–5 cards max**, each = a number + short label + one action ("View", "Pay now") *(suggested)*
- [ ] No KPI strip — pure task list
- [ ] 6+ cards for a richer overview
- Other, or a note:

### 4.3 How should "waiting on the studio" appear? (needed)
- [ ] **A second grouped section under "Next up": "In progress / awaiting studio"** with last-update time and a nudge-to-message action *(suggested)*
- [ ] A single timeline of recent activity (studio updates, deliveries, messages)
- [ ] Not shown on home; only inside each project
- Other, or a note:

### 4.4 Empty / new-client state (needed)
The API returns `null` for much of the summary on a fresh account.
- [ ] **Designed onboarding:** "You have no active projects yet — here's what happens next" with the request→quote→project→payment journey illustrated *(suggested)*
- [ ] Simple empty panels with a single CTA
- [ ] Minimal: just empty sections
- Other, or a note:

---

## 5 · Per-area design direction (needed for coverage)

For each area, choose the priority emphasis.

### 5.1 Requests (023, 024, 041, 045)
- [ ] **Clarity of the brief → quote handoff**; show status (Draft→Submitted→Quoted→Accepted) as a plain stepper; big "New request" entry *(suggested)*
- [ ] Dense list optimized for repeat requesters
- [ ] Merge Requests and Projects into one "Work" timeline
- Other, or a note:

### 5.2 Quotes (021, 022, 044)
- [ ] **Make accept/decline decision effortless**: line items, payment schedule, expiry countdown, typed-signature acceptance inline *(suggested)*
- [ ] Emphasize comparison / revision flow
- [ ] De-emphasize (rarely used) — keep minimal
- Other, or a note:

### 5.3 Projects (014–020, 043)
- [ ] **One project hub** with tabs: Overview · Milestones · Deliverables · Files · Messages · Progress, and a clear "approve / request revision" action with the 7-day countdown visible *(suggested)*
- [ ] Separate pages per aspect (as the original screens do)
- [ ] Progress-first (timeline hero)
- Other, or a note:

### 5.4 Payments & Invoices (001, 002, 003, 009–011, 031, 042)
- [ ] **Financial-grade clarity**: running "paid vs remaining" per project, deposit-first logic, due dates, bank/UPI proof upload + "awaiting verification" state, printable invoices *(suggested)*
- [ ] Billing-center hub (all payments/invoices in one place)
- [ ] Minimal "pay now" focus
- Other, or a note:

### 5.5 Messages (004–008, 018, 038–040)
- [ ] **Two clearly separated spaces**: project chat (gated by project status) and direct-to-studio messaging (always open); typing indicators; unread badges *(suggested)*
- [ ] One unified inbox
- [ ] Lightweight (no threads/groups)
- Other, or a note:

### 5.6 Files (017, 027, 034–036, 043)
- [ ] **Per-project file area + global library**; show scan/quarantine states honestly; previews; clear upload limits *(suggested)*
- [ ] Project-only
- [ ] Minimal list
- Other, or a note:

### 5.7 Notifications (008) & Profile/Settings (012, 013, 025–029)
- [ ] **Notification center** with read/group/Filter; **Settings** grouped by goal (Account, Security/2FA, Notifications, Files, Sessions) not by data type *(suggested)*
- [ ] Keep settings as the original flat pages
- Other, or a note:

---

## 6 · Financial clarity & states (needed)

### 6.1 How should money be shown? (needed)
- [ ] **Right-aligned tabular figures, ₹ symbol lighter than the amount, en-IN grouping (₹1,48,000), consistent 2-decimal precision** *(suggested)* — Stripe/Mercury standard
- [ ] Simple inline numbers
- [ ] Large display figures (less precise)
- Other, or a note:

### 6.2 Payment / status semantics (needed, multi-select)
- [x] **Color means state only** — success / warning(due soon) / error(overdue,failed) / neutral(pending), each with an icon + label, never color alone
- [x] **Explicit in-flight states**: "processing", "awaiting bank verification", "quarantined (scanning)"
- [ ] Show late-fee and suspension warnings clearly (day 7 / day 14)
- [ ] "Dispute" entry for clients (note: API has no client dispute — offer "Report a problem" → message instead)
- Other, or a note:

### 6.3 Installments & deposit logic
- [ ] **Surface the real rules from the API** (deposit first; next payment unlocks only after milestone approval + due in 3 days) as plain language on the screen *(suggested)*
- [ ] Hide the logic; just show amounts and due dates
- Other, or a note:

---

## 7 · Visual design system

### 7.1 Color direction (needed)
- [ ] **Keep the Nestlancer "Deep Teal Studio" system** (teal `#0B7169` primary, navy `#10283F` ink, soft-white canvas) so portal matches the brand/marketing site *(suggested)* — research shows brand consistency across touchpoints builds trust
- [ ] New neutral core + one restrained accent, distinct from the marketing site
- [ ] Show me 2–3 fresh palettes to choose from
- Other, or a note:

### 7.2 Typography (needed)
- [ ] **Clean grotesque (e.g. Inter / Geist / Schibsted Grotesk) at 14px dashboard base**, tabular numerals for figures, sentence case *(suggested)*
- [ ] Keep Anek Latin (Indian drawn, multilingual) for brand alignment
- [ ] A serif display accent + grotesque body
- Other, or a note:

### 7.3 Density (needed)
- [ ] **Comfortable default, with an optional compact toggle** for power users *(suggested)* — research: density is a user setting, not a philosophy
- [ ] Comfortable only
- [ ] Compact enterprise (dense rows)
- Other, or a note:

### 7.4 Dark mode (needed)
- [ ] **Light-first, full dark parity verified on real data** (the portal is occasional-use, but clients expect both) *(suggested)*
- [ ] Light only
- [ ] Dark as the flagship
- Other, or a note:

### 7.5 Motion
- [ ] **Functional only + 1–2 signature moments** (e.g. count-up on a payment total, drawer spring) — respects reduced-motion *(suggested)*
- [ ] Almost none
- [ ] Rich motion system
- Other, or a note:

### 7.6 Iconography
- [ ] **One consistent icon set (24px optical grid), no illustration** *(suggested)*
- [ ] Lucide-style outline set
- [ ] Icons + light editorial illustration for empty states
- Other, or a note:

---

## 8 · Accessibility & build

### 8.1 Accessibility target (needed)
- [ ] **WCAG 2.2 AA + AAA on body text + full keyboard + landmarks + reduced-motion** *(suggested)*
- [ ] WCAG 2.2 AA
- [ ] AA + a conformance report (VPAT-style) as a deliverable
- Other, or a note:

### 8.2 Prototype stack (needed)
- [ ] **Vanilla HTML/CSS/JS, self-hosted fonts/icons, zero network requests** *(suggested)* — matches the prior lab, safe in the offline preview
- [ ] Tailwind + component library, compiled locally
- [ ] React/Next components mirroring the real frontend
- Other, or a note:

### 8.3 Handoff artefacts we must produce (multi-select)
- [x] **Design tokens (`tokens.json` → CSS vars) + light/dark tables**
- [x] **Component inventory with states** (anatomy, do/don't, motion)
- [x] **Per-page implementation checklist**
- [ ] Mapping table: component → existing Tailwind class in the real app
- [ ] Redlines / spacing & type spec sheets per screen
- Other, or a note:

### 8.4 Verification level (needed)
- [ ] **Real headless-Chromium screenshots (light+dark, 1440/1920), pixel contrast, axe-core a11y** *(suggested)* — the prior attempt could not screenshot; this time prove it visually
- [ ] DOM/axe assertions only, stated limitation
- [ ] Manual review against a checklist
- Other, or a note:

### 8.5 Viewport & device scope (needed)
- [ ] **375 / 768 / 1024 / 1280 / 1440 / 1920** + mobile-first card-rows for tables *(suggested)*
- [ ] Desktop-first (1280–1920) only
- [ ] + a print/PDF stylesheet for invoices & quotes
- Other, or a note:

---

## 9 · What to avoid (learning from the dissatisfaction)

### 9.1 Which prior-direction mistakes must we NOT repeat? (multi-select)
- [x] **Enterprise theater** — org switchers, SSO/SCIM, SLA %, security/compliance badges the API can't back
- [x] **Generic "SaaS admin" feel** — must read as *Nestlancer*, calm and crafted, not a template
- [x] **Not leading with the client's next action** — status lists without "what do I do now?"
- [x] **Thin empty/pending states** — the API returns `null` a lot; design for it
- [ ] Weak money clarity (the thing clients fear most)
- Other, or a note:

### 9.2 Anti-invention rule (needed)
- [ ] **Only build what the client-role API actually supports**; anything speculative is labeled "planned / not yet available" and never faked *(suggested)*
- [ ] Allow light invention where the UX clearly needs it
- Other, or a note:

---

## 10 · In your words (all optional)

### 10.1 Three dashboards/products you like, and why
Answer:

### 10.2 Anything you do **not** want to see (colors, styles, words, competitors)
Answer:

### 10.3 Facts the UI may show (city, contact email, year started, real project counts) — leave blank anything you don't want public
Answer:

### 10.4 Any other request
Answer:

---

*Minimum to unblock a first pass:* **1.1, 1.2, 2.1, 2.2, 2.3, 3.1, 4.1, 5.1–5.7, 6.1, 6.2, 7.1, 7.3, 7.4, 8.1, 8.2, 8.4, 9.2.** Everything else falls back to the *(suggested)* default.
