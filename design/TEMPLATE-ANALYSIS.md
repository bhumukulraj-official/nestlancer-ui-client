# Template analysis — page-by-page anatomy of the three shadcn references

**Status:** deep second-pass analysis (2026-12-25), from the **actual source code** — `satnaing/shadcn-admin` and `shadcnstore/chronicle` were cloned and read screen-by-screen; the shadcnblocks Admin Kit write-up was read in full. This file is the evidence behind `PROMPT.md` §4–§6 and its Rating-9 rubric (§10). First pass (write-ups only) produced 3/10 designs; this pass exists because the missing point was never the stack — it was **the anatomy of each page and its inner features**.

---

## 1. shadcn-admin (satnaing) — full screen inventory

Routes found in `src/routes/` — 19 pages:

| Page | File | What it actually contains |
|---|---|---|
| Dashboard | `_authenticated/index.tsx` | Header row (top-nav · search · theme · config-drawer · profile) → H1 + one Download button → **vertical Tabs** (Overview / Analytics / Reports-disabled / Notifications) beside a chart card → 4 KPI cards (value + "vs last month" delta) → Recent Sales list (avatar, name, email, +amount) |
| Tasks | `tasks/index.tsx` | The flagship **TanStack Table**: search, faceted filters (status, priority), column visibility, sorting, pagination — **all synced to the URL** (`useTableUrlState`: `?filter=`, `?status=a,b`, `?page=`), row actions menu, **mutate drawer** (create/edit), import dialog, multi-delete dialog, bulk actions |
| Users | `users/index.tsx` | Same data-table shell, different columns |
| Chats | `chats/index.tsx` | Two-pane: conversation list + chat area, new-chat dialog |
| Apps | `apps/index.tsx` | Card grid of integrations |
| Settings ×5 | `settings/{index,account,appearance,display,notifications}.tsx` | **Page-in-page nav**: left sidebar-nav list (Profile/Account/Appearance/Notifications/Display) + form panel; on mobile the nav collapses to a **Select**; every form keeps the save button in view |
| Help center | `help-center/index.tsx` | Search + FAQ accordion + contact cards |
| Sign-in ×2, Sign-up, Forgot, OTP | `(auth)/*` | Split layout with product screenshot panel; OTP has input-otp boxes |
| Errors ×5 | `(errors)/*` | 401/403/404/500/503, one component each |

**Its lesson:** consistency primitives — one `Header`/`Main` shell, one data-table component family (`components/data-table/`: toolbar, faceted-filter, column-header, pagination, view-options, bulk-actions), one settings sub-nav pattern, URL-state discipline on tables.

---

## 2. Chronicle (shadcnstore) — full screen inventory + the anatomy that rates 9

Routes found in `app/` — 33 pages: overview, analytics, users list **+ user detail `[id]`**, tasks, mail, chat, calendar, notifications, pricing, FAQs, settings ×6 (profile/account/appearance/notifications/connections), sign-in ×3 layouts, sign-up ×3, forgot ×3, 5 error pages, full SaaS landing.

### 2.1 The Overview page (the 9/10 dashboard) — card by card

```
PageHeader (greeting hero)
  "Good afternoon, Maya"
  "Tuesday, 20 October 2026 · 3,753 active users across 325 paying accounts"   ← one line of CONTEXT, not filler
  actions: [Download report] [Open users]                                       ← primary last

HERO WIDGET (xl:col-span-2) — "Monthly recurring revenue"
  WidgetHeader: icon-in-tinted-tile + title + ⋮ menu (Download CSV · Open analytics)  ← menus do real things
  PeriodHeader — THREE comparative columns, each value + delta + caption:
     "Oct so far  $156,497 ↑3%   Net new +$4,611 this month"
     "Sep 2026    $151,886 ↑7.8% Month end"
     "Oct 2025    $65,905        137.5% growth since"
  Movement strip (mono, tabular): New +$4.3K · Expansion +$665 · Churn −$397 (red)
  Segmented toggle: [12 months | By plan] — BOTH views share one fixed height, so switching never moves the page
  PillBars chart, current month highlighted; legend "By hour"/dashed "Day before" comparison

RIGHT RAIL (stacked widgets)
  "Sign-ups, last 24 hours"  287  ↑13.9% vs 252 the day before  + hour histogram + dashed previous-day line
  "Net revenue retention"    99.7% ↑0.1% Sep 2026, gross 99.1% + Expansion/Contraction/Churn meters ($665/$55/$342)

SECOND ROW
  "Paying accounts"        325 ↑2.2% vs 318 last month  + step-line chart
  "New accounts per week"  7  ↓22.2% 16 trials open now + bar chart
```

**Why it rates 9:** every number is **explained** — a comparative period, a delta with its denominator ("vs 252 the day before"), a breakdown of what moved it, a caption saying what the period means ("Month end", "Oct so far"). Nothing is a bare number.

### 2.2 The Users page (the 9/10 list) — feature by feature

| Feature | Implementation detail |
|---|---|
| **Saved-view tabs** | `ViewTabs`: All users / Admins / Invited / Suspended / Over seat limit — **each with a one-line description** ("people across every customer account") shown under the tabs |
| **Faceted filters** | `FacetedFilter` per column (role, status, plan, account, view) with counts; state lives in the **URL** (`useListState`) |
| **Column menu** | `ColumnMenu` toggles visibility; responsive columns hide by CSS first paint **but the menu still tells the truth** after hydration |
| **Bulk actions** | `BulkActionBar` appears on selection with undo; toasts confirm |
| **Record sheet — page-in-page** | `UserSheet` opens **beside the table** ("The record beside the table, so the list keeps its place"); footer: **"Open full page ↗"** to `/users/[id]` — quick view and deep page are the SAME component (`UserDetail`) in two containers |
| **Inline editing** | `RoleSelect` edits the role in the row; optimistic + toast |
| **Data cells** | `PlanBadge`, `StatusPill`, `SeatMeter` (progress with over-limit state), `PersonAvatar`, relative time |
| **Top actions** | Invite dialog (form), CSV export of the filtered view |

### 2.3 The kit primitives every page reuses (`kit/`)

- **`PageHeader`** — "title, one line of context, and actions. Keeping it the same everywhere is what makes forty screens feel like one product." Title 2xl `font-heading` + `meta` badges inline + description + actions (primary last).
- **`Widget` / `WidgetHeader` / `PeriodHeader` / `Delta`** — the card frame: borderless soft card (`rounded-2xl`, `ring-foreground/5`, `--card-spacing`), icon-in-tinted-tile header, real ⋮ menus, `Delta` (↑/↓, `invert` for metrics where down is good), `PeriodHeader` comparatives.
- **`StatCard`** — headline number, container-query sized (`text-2xl → @[250px]/card:text-3xl`), change badge, `invert`, hint, loading skeleton.
- **`EmptyState` / `ErrorState`** — icon-tile media + title + description + **Try again**; every data screen renders one of these, never blank.
- **`Segmented`** — the fixed-height view switcher.
- **Command palette + `G`-then-key + `?` shortcuts + `D` dark** — the keyboard layer, with a help sheet listing them.
- **Skeletons that fade into widgets** (`starting:opacity-0 → transition-opacity`) — loading never flashes.
- **Pinned clock + seeded data + sum tests** — `lib/clock.ts` pins "now"; `metrics.test.ts` proves MRR = sum of accounts, month = prev + new + expansion − contraction − churn, by-plan sums to total, seats = active users. **The demo never lies.**

---

## 3. shadcnblocks Admin Kit (write-up, since it is paid/closed)

Five sub-apps (139 pages): ecommerce, project management (kanban/gantt/calendar/inbox), **payments** (transactions, subscriptions, invoices, webhooks — the closest to our domain), todo, developer console. Its two transferable ideas, already adopted: **Zod schemas at the data boundary** (screens can't render fields the API doesn't send) and **a DESIGN.md per theme so agents stay on-brand** — which is this file + `COLOR-SYSTEM.md`.

---

## 4. The DNA — ten rules that separate a 3 from a 9

1. **Every page starts with the same `PageHeader`** — title + meta badges + one line of context + actions, primary last. Sameness is the product feel.
2. **Every number is explained** — comparative period, delta with denominator, movement breakdown, period caption. A bare number is a bug.
3. **Cards are widgets with real anatomy** — icon-tile header, action link, ⋮ menu doing real things (export CSV, open analytics), footer legend.
4. **Comparatives are columns, not footnotes** — `PeriodHeader` shows current/previous/year-ago side by side, each with its own delta and caption.
5. **View switches never move the page** — `Segmented` toggles render into one fixed height.
6. **The record opens beside the list, not over it** — sheet with the same detail component as the full page + "Open full page ↗". List keeps its place.
7. **Saved views are tabs with descriptions**, not a filter panel — the view names the *job* ("Awaiting me", "Over seat limit").
8. **Tables are URL-state machines** — filters, search, page, view in the address bar; column menu tells the truth; responsive hiding is designed per band (narrow/medium/wide).
9. **States are designed, first-class components** — EmptyState (icon + title + line + CTA), ErrorState (+ Try again), skeletons that fade, never flash. A blank box is a bug.
10. **The keyboard is a layer, not an afterthought** — ⌘K palette, `G`-then-key jumps, `?` help sheet, `D` dark, hints printed in the UI.

**Plus the honesty layer:** pinned "now", seeded coherent data, sums proven by tests, relative times that agree with the clock.

## 5. Page-in-page pattern inventory (what the current Nestlancer prompt missed)

| Pattern | Where the references use it | Nestlancer family that must adopt it |
|---|---|---|
| Record sheet beside a table | Chronicle users → `UserSheet` | F05 requests, F10 quotes, F14 billing, F18 invoices, F22 files |
| Sheet ↔ full page parity | `UserSheet` footer "Open full page ↗" → `/users/[id]` uses the same `UserDetail` | F07 request details, F11 quote details, F17 payment status |
| Vertical tabs beside charts | shadcn-admin dashboard | F03 dashboard workbench (Quotes/Pay now/Projects/Inbox) |
| Settings sub-nav (sidebar + mobile Select) | shadcn-admin settings | F21 settings (Account/Security/Notifications/Activity), F22 files |
| ⋮ widget menus with real actions | Chronicle every widget | F03/F14 widgets (Download statement, Open billing) |
| Saved-view tabs with descriptions | Chronicle users | F05 "Awaiting me / Open / All", F10 "Awaiting signature / Being revised", F14 "To pay / Awaiting verification / Paid" |
| Faceted filters with counts | both templates | every list family |
| Bulk actions + undo | Chronicle bulk bar / shadcn tasks | F18 invoices (mark read/download), F22 files (archive) |
| Command palette groups + actions | both | F04 (already specced; now with counts + entity groups) |
| Detail tabs inside a record page | shadcn-admin settings; Chronicle user detail | F09 project (6 tabs), F11 quote (numbers/terms/sign) |
| Empty/Error/Try-again everywhere | Chronicle `query-state` | every list + widget in every family |
| Onboarding/announcement surfaces | Chronicle `kit/onboarding` | F03 first-visit banner (demo-labelled) |
