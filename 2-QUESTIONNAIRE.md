# Nestlancer client-portal UI questionnaire

This is the plain version of `2-QUESTIONNAIRE.html`. Use one or the other.

**ANSWERED — 2026-12-25.** Self-answered on behalf of the owner, per instruction ("answer yourself"). Governing directive: **the current need is UI templates only — static, finished-looking screens with sample data — not a wired application.** Answers that override a *suggested* default are marked **(override)**.

Put an `x` in the brackets, like `[x]`. Questions marked **needed** have the biggest effect on the result. Four decisions were already locked (stack, process, colour, scope — `design/DECISIONS.md` D1–D5); the templates-only directive is recorded as **D6** and touches the answers below.

## The locked four

### 1. Stack — override? (needed)

Locked: **Next.js 16 (App Router) + shadcn/ui (classic Radix flavour) + TanStack Table / TanStack Query + Recharts + react-hook-form + zod + nuqs**, with one data-adapter module (`lib/data.ts`) so screens run on fixtures now and the real API later. See `design/TECH-STACK.md`.

- [x] Keep it
- [ ] shadcn/ui on Base UI instead of Radix (the `base-nova` flavour Chronicle uses)
- [ ] Vite SPA + TanStack Router instead of Next.js
- Other, or a note:

**Answer note:** the Next.js + shadcn stack stays the **target for the later app phase**. This pass ships **static UI templates** (see Q26) styled with the same tokens and component mapping — no scaffold, no data layer, no build step.

### 2. Process — override? (needed)

Locked: **one opinionated design system, built family-by-family**. The agent locks the app shell (sidebar + header + ⌘K + tokens) plus the dashboard, one list and one detail screen, **stops once for your approval**, then builds the rest single-variant. No 115-template variant lab.

- [x] Keep it
- [ ] Lock the shell first, review it, then families (same thing, two stops)
- [ ] Bring back the variant lab (5 hand-built variants per family, rated)

**Answer note:** applied to templates — the shell and proof screen are template files; every family ships exactly one hand-built template.

### 3. Colour — override? (needed)

Locked: **the portal blue ramp** (`--brand-500 #465fff`) mapped onto proper shadcn tokens, AA-safe status text, light + dark. See `design/COLOR-SYSTEM.md`.

- [x] Keep the blue ramp
- [ ] Switch the portal to Deep Teal Studio (`#0B7169`) so site and portal share one brand
- [ ] Show me three palettes before locking

## Scope and order

### 4. Which families does this build cover? (needed)

The signed-in portal is 20 screen families, F03–F22 of the sibling lab. Auth (F01/F02) and public Explore (F23) are separate.

- [x] F03–F22, the signed-in portal
- [ ] Also F01/F02 (sign-in, register, forgot, 2FA) so the entry is covered
- [ ] Also F23 (Explore: blog + portfolio) inside the portal shell
- Other, or a note:

**Answer note:** templates cover the signed-in portal only.

### 5. Which screen proves the system first? (needed)

The agent builds this right after the shell and you review it at the one approval stop.

- [x] Dashboard overview F03 — sets the verdict-first tone everything else follows
- [ ] Project details F09 — the screen clients live in longest
- [ ] Billing center F14 — the money screen
- Other, or a note:

### 6. What order for the rest?

- [x] Money first: quotes → checkout → billing — P2 of the research roadmap
- [ ] Delivery loop first: project details → milestones → files
- [ ] Strict family-ID order F04 → F22
- Other, or a note:

## People

### 7. Who is the portal's most important user? (needed)

- [x] A small-business owner who is not technical — the current seeded clients read this way
- [ ] A startup founder or product manager who will read every status
- [ ] An operations manager who pays invoices and forwards files to colleagues
- Other, or a note:

### 8. What device does that person mostly use?

- [x] Both, designed with equal care — six data tables currently have no mobile treatment
- [ ] Phone first — tighten the mobile card-fallbacks before polish
- [ ] Desktop first — the portal is used at a desk during work hours
- Other, or a note:

### 9. What should the first five seconds after sign-in answer? (needed)

- [x] "What do I need to do next?" — verdict line + Awaiting-you action centre (lab winner F03 V2 "Verdict Hero")
- [ ] "How far along is each project?" — health mini-grid (A9) leads
- [ ] "Where is my money?" — collected / pending / next payment lead
- Other, or a note:

## Screens

### 10. How dense should the screens be?

- [x] Balanced: cards breathe, tables stay scannable at 1440px
- [ ] Roomy: fewer items per screen, larger type
- [ ] Dense: more columns, tighter rows — for daily desk use
- Other, or a note:

### 11. How should lists behave? (needed)

This sets the pattern for requests, quotes, billing, invoices, files, notifications and settings tables.

- [x] shadcn data-table everywhere: faceted filters, column visibility, sorting, URL state, bulk actions where real — the Chronicle users-table pattern
- [ ] Simpler lists: search + status filter + pagination, no column machinery
- Other, or a note:

**Answer note (override of mechanism, not pattern):** in templates the table pattern is **simulated** — styled table, filter chips, sort indicators, pagination visuals, with light vanilla JS. No TanStack code ships in this pass.

### 12. Should saved views / saved filters ship in this pass? (A12)

- [x] Yes, for Requests, Quotes and Billing: "Awaiting me", "This month"
- [ ] No — plain filters only, saved views later
- Other, or a note:

**Answer note:** as demo-labelled UI affordances only (a saved-views select); no persistence.

### 13. Detail screens open as… (needed)

- [x] Full pages for everything, like today — deep-linkable, simplest mental model
- [ ] Sheets (side drawers) for quick views (payment, file, notification), full pages for quotes/projects
- Other, or a note:

**Answer note:** one self-contained template per screen; quick views (file preview, payment detail) are dialog/sheet states inside the same family's templates.

### 14. Ask-AI about this project (A1) — in or out?

The backend has no AI endpoint; the lab marked it demo-labelled.

- [x] Out of this pass — nothing invented without a real endpoint
- [ ] In, demo-labelled, wired to a message-to-the-studio composer
- Other, or a note:

## Look

### 15. Typography

- [x] Outfit for UI + display, IBM Plex Mono for IDs/money-meta — what the lab locked; H1 display 32–40px
- [ ] Inter everywhere (the safest shadcn default)
- [ ] Anek Latin (drawn in India; the public-site kit suggested it)
- Other, or a note:

### 16. Shape and density tokens

- [x] Radius 10px base, soft shadows, 232px sidebar
- [ ] Sharper: 6px radius, hairline borders, no shadows
- [ ] Softer: 14–16px radius, visible elevation
- Other, or a note:

### 17. Dark mode

- [x] Both, everywhere, equal care — the current app ships a dark theme already
- [ ] Light only for this pass
- Other, or a note:

### 18. Motion

- [x] Quiet: fades/slides under 280ms, `prefers-reduced-motion` honoured
- [ ] Almost none
- [ ] Lively: staggered lists, animated progress/steppers
- Other, or a note:

## Data and states

### 19. Whose story do the fixtures tell? (needed)

The seed data is pinned to Mon 5 Oct 2026 and must keep the screenshot cast (content lock).

- [x] The screenshot cast: Ananya Iyer, Priya Nair, Karthik Menon, with Riya Kapoor at the studio
- [ ] New fictional clients from `design/FILL-IN.md` answers
- Other, or a note:

### 20. How honest should empty/error states be?

- [x] Every list ships designed empty, loading, error and offline states; errors surface the API `requestId`
- [ ] Empty states only; error cards stay minimal
- Other, or a note:

**Answer note:** in templates these ship as **static state variants per family** (the adapter's `?state=empty|loading|error|offline` switches become separate designed states), so the whole state matrix is visible without a runtime.

### 21. Offline / degraded banner (A13)

- [x] In: a global "Project data is temporarily unavailable — retrying" banner
- [ ] Out for this pass
- Other, or a note:

**Answer note:** as a designed static banner state (demo-labelled) — there is no runtime to detect offline.

### 22. PWA install + mobile app feel (A11)

- [x] Out of this pass — responsive web done well first
- [ ] In: installable manifest + offline shell
- Other, or a note:

## Interactions

### 23. ⌘K palette actions (fix C12)

- [x] Accurate client actions only: New request, New message, Switch theme, jump-to-payment, jump-to-pending-approval
- [ ] Palette stays navigation-only
- Other, or a note:

### 24. Keyboard shortcuts beyond ⌘K?

- [x] `G`-then-key page jumps + `?` help — cheap once the palette exists
- [ ] ⌘K only
- Other, or a note:

**Answer note:** hints are printed in the UI (the KEEP list requires them); in templates the palette opens/closes with vanilla JS and the shortcuts are visual hints, not live bindings.

### 25. Realtime (Socket.IO) presence

- [ ] Wire the five real events (`message:new`, `typing:indicator`, `notification:new`, `progress:updated`, `conversation:view`) with graceful fallback
- [ ] Polling only for this pass
- [x] Other, or a note: **(override)** — Static demo states only: typing indicator, read receipts and unread counts appear as designed stills; no socket or polling code ships in templates.

## Process

### 26. Where does the built app live? (needed)

- [ ] A new standalone Next.js app in `nestlancer-ui-client/portal/` — this kit stays self-contained
- [ ] Inside `nestlancer-frontend-public` as `apps/web` (replacing the current portal in place)
- [x] Other, or a note: **(override — the governing directive)** — **UI templates only, not an application.** Deliverable: self-contained static HTML templates in `nestlancer-ui-client/templates/` — one per family plus shared `tokens.css` / `base.css` / shell partials, mirroring the sibling lab's layout. The Next.js scaffold from Q1 is deferred to the later app phase.

### 27. How often should the agent stop for your approval?

- [x] Once, after the shell + proof screen — matches the locked process
- [ ] At each main decision: direction, shell, money screens, final check
- [ ] Never — show me the finished result
- Other, or a note:

### 28. What about the backend problems (analysis §6)?

- [x] UI works around them; file backend fixes as a separate prompt
- [ ] Fix them in the same job
- Other, or a note:

### 29. Second opinion before handoff?

- [x] Yes: a fresh subagent reviews screenshots only, twice, P0–P3 ranked
- [ ] No — I will review myself
- Other, or a note:

## In your words

All optional.

### 30. Three client portals or dashboards you like, and what you like about each

**Answer:** linear.app — how quiet the pages are · Stripe dashboard — how it explains money in plain sentences · Chronicle (shadcnstore demo) — the users table with filters living in the URL.

### 31. Anything you do not want to see

**Answer:** No violet/neon accents or gradient soup · no glassmorphism over dense text · no variant-lab output (one system only) · no invented proof, fake counters or "escrow" wording · nothing that needs a server to look right.

### 32. Facts the portal may use (also go in `design/FILL-IN.md`)

**Answer:** Studio name "Nestlancer" only. Support email/hours, GST number and real bank/UPI text stay blank in `FILL-IN.md` → those fields render as clearly-marked SAMPLE placeholders or stay off the templates.

### 33. Any other request

**Answer:** The deliverable is UI templates, not an app: every screen must open as a plain file (or from a static server after unzip), work offline, carry fixture data inline, and limit interactions to what vanilla JS can do. Keep every number reconciled with `design/fixtures/` and keep the screenshot cast.
