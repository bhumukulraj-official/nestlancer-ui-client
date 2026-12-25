# Nestlancer client portal — tech stack

**Status:** locked contract + the research behind it. `PROMPT.md` wins on behaviour; this file wins on stack and pattern questions.
**Second pass:** the page-by-page anatomy extracted from the references' source code lives in `TEMPLATE-ANALYSIS.md` — that file is the binding design evidence; this section 1 is the summary.

## 1. The three references we analysed (December 2026)

### 1.1 satnaing/shadcn-admin — via shadcn.io/templates

- ~17k stars, MIT. **UI reference collection, not a starter** (the README says so itself).
- Stack: **Vite + TanStack Router**, React 19, Tailwind v4, shadcn/ui on Radix.
- 10+ pages: dashboard, tasks (TanStack Table showcase), users, chats, apps, multi-tab settings, help centre, auth pages, five error pages.
- Signature: collapsible sidebar from the shadcn primitive, global ⌘K command menu, light/dark via CSS variables, full RTL support (10+ hand-customised primitives), WAI-ARIA accessibility.
- **What we take:** the shell anatomy (sidebar + header + inset), the ⌘K palette behaviour, the TanStack Table showcase pattern, the discipline of customising owned primitives and documenting the deviations.
- **What we don't:** Vite SPA routing — the portal needs Next.js App Router (the rest of the Nestlancer frontend is Next.js) and server components for later API integration.

### 1.2 Chronicle — shadcnstore/shadcn-dashboard-landing-template

- MIT, free member of the ShadcnStore dashboard-kit family.
- Stack: **Next.js 16 (App Router), React 19, Tailwind v4, shadcn/ui `base-nova` style on Base UI** (no Radix), TanStack Query + Table, Recharts, nuqs, zustand.
- 31 pages incl. a users screen that is the best free example of a **2026 data table**: saved views, faceted filters and search kept **in the address bar**, sort, column menu, inline role editing, bulk actions with undo, CSV export, a record sheet.
- Signature ideas:
  - **One data adapter (`lib/data.ts`)** — every screen reads/writes through it; swap the in-memory adapter for the real API and the screens keep working. `docs/connect-your-backend.md` documents the seam.
  - **Seed-pinned sample data** — one fictional company, generated from a fixed seed, pinned to a date, so the dashboard looks the same every day and "every number adds up" (tests prove totals equal the sum of their rows).
  - Keyboard culture: ⌘K palette, `G`-then-letter page jumps, `?` shortcut help, `D` dark mode.
- **What we take:** the data-adapter seam (becomes our `lib/data.ts`), URL-state filters via nuqs, the "numbers add up" fixture discipline (our dataset is pinned to 2026-10-05 and reconciles), the keyboard layer, bulk-undo interactions where the API really supports them.
- **What we don't:** Base UI flavour (questionnaire §1 keeps classic Radix for ecosystem maturity), the theme customizer/presets (one locked brand, per `COLOR-SYSTEM.md`), and its SaaS-landing/auth layouts (out of scope).

### 1.3 shadcnblocks Admin Kit (blog: shadcnblocks.com/blog/shadcn-admin-kit)

- Paid ($299), closed-source — we read the write-up, not the code.
- Stack: Next.js 16, React 19, Tailwind 4, shadcn/ui (Radix), **Zod schemas at the data boundary** over Faker-backed JSON, TanStack Table, Recharts, zustand, dnd-kit, lucide.
- 139 pages across five sub-apps; most relevant to us: **Payments** (transactions, subscriptions, invoices, webhooks) and Project Management (dashboards, issues, kanban, gantt, inbox).
- Signature ideas:
  - **Zod at the boundary:** mock records parse through the same schemas real API responses will, so a screen can't render a field the API doesn't send.
  - **A DESIGN.md per theme** so an AI agent stays on-brand while building pages.
- **What we take:** Zod schemas mirroring the gateway contract at the adapter boundary (our `lib/schema.ts`), the payments-domain screen checklist (ledger, work queue, verification states), and the idea of this very file — a stack contract the agent must not drift from.
- **What we don't:** anything proprietary (no code from the kit is used), kanban/gantt (no client-portal need), Faker (our dataset is hand-coherent, not random).

## 2. Common DNA — what every great 2026 shadcn dashboard does

1. Sidebar shell + header + content inset; collapsible; tokens from CSS variables; light/dark equal care.
2. ⌘K command palette as the power user's front door; keyboard hints printed in the UI.
3. TanStack Table for every real list: faceted filters, sorting, column visibility, pagination, **URL state**, bulk actions only where the domain supports them; mobile card-fallback.
4. Detail views as pages or sheets; records open in context.
5. Charts bound to the same stores as the tables — one chart type per data shape.
6. Forms = react-hook-form + zod, with limits that mirror the backend.
7. A single data layer (adapter + schemas) that survives an API swap.
8. Realistic, seed-pinned sample data where every number reconciles.
9. Accessible (axe-clean), responsive, reduced-motion honoured, honest empty/error states.

The current Nestlancer portal already gestures at this (it has a ⌘K palette and a token-shaped architecture) but fails on tokens, contrast, type scale, mobile tables and accurate actions — exactly the C-fixes in the research report.

## 3. The locked stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16, App Router, React 19, TypeScript strict** | Matches `nestlancer-frontend-public`; server components ready for the real API; file-based routes map 1:1 to the families |
| UI primitives | **shadcn/ui, Radix flavour, Tailwind v4** — owned in `components/ui/` | The C6/C5 fixes require owning the primitives; Radix = largest block/component ecosystem in 2026 |
| Tables | **TanStack Table** in one shared `DataTable` shell | The single biggest quality lever across six list screens |
| Server state | **TanStack Query** around the adapter | Loading/error/refetch semantics that the real API will reuse |
| Client state | **zustand** (demo mutations, UI state only) | Chronicle's pattern; keeps the adapter the only source of truth |
| URL state | **nuqs** | Filters/tabs/page stay shareable — the Chronicle users-screen pattern |
| Forms | **react-hook-form + zod** | Field limits mirror the controllers' contracts |
| Charts | **Recharts** | shadcn chart idioms; same stores as tables |
| Icons | **lucide-react** | Same set shadcn uses; no icon fonts |
| Theming | CSS variables per `COLOR-SYSTEM.md` + `next-themes` | Dark mode is designed, not inverted |
| Realtime | `lib/realtime.ts` stub emitting the five real Socket.IO events | Screens degrade gracefully; swap-in is one file |
| Data | **`lib/data.ts` adapter + `lib/schema.ts` zod schemas**, reading `fixtures/client-dataset.json` | The seam that makes everything else possible |
| Money/time | `Intl.NumberFormat("en-IN")` from paise; `Asia/Kolkata`; pinned `NOW = 2026-10-05` | Backend truth |

## 4. Non-negotiables

- One brand ramp; no second hue; status = icon + colour + text (AA).
- No feature the backend lacks (analysis §5); demo-labels for the questionnaire-enabled A-items without endpoints.
- Every list: designed empty/loading/error; errors surface `requestId`; offline banner if A13 on.
- Screens never compute payment gating — they render adapter-provided flags (`canPay`, `isLocked`, `lockReason`, `canReviewDelivery`, `isPaidAndLocked`), like the real `/payments/projects/:id/milestones` contract.
- No external CDNs, icon fonts, or analytics; no new component libraries.
- Any shadcn primitive customised beyond upstream is recorded in `DECISIONS.md` (the satnaing lesson).
