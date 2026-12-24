# Component inventory (with states)

> Build every screen from these. Each component lists anatomy, the states it must have, and do/don't. All
> colors come from `tokens.json` / `COLOR-SYSTEM.md`. Status never relies on color alone (icon + label).

## App shell
- **Sidebar** (240–280px → 64px rail): brand, grouped nav (Overview·Requests·Quotes·Projects·Billing·Messages),
  active = fill + left accent + `aria-current`. Collapse toggle. Bottom: compact account chip.
- **Top bar** (56–64px, sticky): breadcrumb/title, global search (⌘K), notification bell + unread count,
  user menu, theme toggle. Solid bg, no transparency.
- **User menu**: account (Profile, Settings, Files), Sign out (destructive). Impersonation banner + Exit when admin-impersonated.
- **Notification popover**: grouped list, unread dots, "mark all read".
- **Command palette (⌘K)**: fuzzy jump to any screen/action; fuzzy search across projects/quotes/payments.

## Buttons
- Variants: **primary** (teal, white text), **secondary** (white/transparent, navy text, outline),
  **ghost** (no border), **destructive** (red text/border).
- States: default · hover · active/pressed · focus-visible ring · **disabled** (programmatic, not just opacity; explain *why* unavailable).
- Labels are actions: "Pay now", "Approve milestone", "Upload file". Sentence case.

## StatusBadge
- Props: tone (success/warning/error/neutral/info) + **icon + text**. e.g. ✓ Paid, ! Due in 3 days,
  ⏳ Awaiting verification, ✕ Failed. Never color alone.

## MoneyFigure
- Right-aligned, tabular-nums, `₹` at 0.8em `text-secondary`, 2-decimal en-IN (`₹1,48,000.00`).
- Variants: plain, delta (+/- with arrow + label), due (warning), overdue (error).

## KpiCard (3–5 max)
- Anatomy: label (meta) · value (h2) · optional delta/sparkline · **one action link**. Top-left = most important.

## TaskRow ("Next up" / queues)
- Anatomy: project chip · action text · context (due/awaiting) · status badge · one primary button.
- Two variants by default: **"I must act"** (teal action) vs **"Waiting on studio"** (muted, [Message] nudge).
- Grouped by project; sorted by urgency.

## ProjectCard / ProjectHub tabs
- Tabs: Overview · Milestones · Deliverables · Files · Messages · Progress. Milestone shows **7-day countdown**;
  `COMPLETED` = "waiting for your approval". Approve / request-revision use API flags (`canReviewDelivery`, etc.).

## DataTable
- Left-align text, right-align numbers, center status badges; sortable active column indicator.
- Densities via tokens (comfortable/compact toggle). Pagination for reference data; infinite scroll for feeds.
- States: default · loading (skeleton rows) · empty · error (specific) · zero-results · overflow (10k → pagination).
- Mobile: card-rows (top 3 cols + expand) or summary + link.

## Stepper (Request/Quote/Project)
- Horizontal steps with current/completed/upcoming; label + icon. Plain language states.

## EmptyState / FirstRun
- Illustration (icon, not photo) + **context** ("No active projects yet") + **direction** (one CTA) + optional ghost preview.

## Dialog / Drawer
- Focus trap, Esc to close, labelled title, scrim. Drawer springs in (reduced-motion → instant). Used for
  request form, quote accept, file preview, payment checkout.

## Toast
- Transient, role=status; success/warning/error with icon; auto-dismiss + manual close.

## FormField
- Persistent visible label; placeholder = example only; help/error text associated programmatically; visible
  boundary + focus ring; error = text + icon, not red alone.

## FileRow
- Name · size · type icon · status (Ready / Processing / **Quarantined** / Failed) + icon+label; actions menu
  (preview, download, share). Upload shows progress + scan state; SVG refused message.

## Tabs / Avatar / Breadcrumb
- Tabs: aria-selected, not color-only. Avatar: initials on tinted bg. Breadcrumb: `aria-current` on last.
