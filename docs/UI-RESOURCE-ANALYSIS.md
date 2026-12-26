# UI resource analysis → Nestlancer design choices

**Planning evidence, 26 December 2026.** This comparison predates the user's selection of **refined portal blue for the fixture prototype**; use [VISUAL-REFERENCE.md](VISUAL-REFERENCE.md) and [PAGE-SKELETONS.md](PAGE-SKELETONS.md) for the current build target. It is a screen-and-interaction analysis, **not** a recommendation to import a complete admin template. Nestlancer is a studio-to-client portal, so a pattern is useful only if it helps a client understand the work, its owner, its next step, and its permissions. The original 45 screenshots and 20 local `F03–F22` previews were examined separately from the third-party resources. Do not interpret any prototype data or action as confirmed backend behaviour.

## What was actually inspected

| Resource | Evidence level | Specific surfaces examined | Limits |
| --- | --- | --- | --- |
| [Satnaing Shadcn Admin](https://shadcn-admin.netlify.app/) · [MIT source](https://github.com/satnaing/shadcn-admin) | Live desktop/mobile screens, open menus/forms, and source at `de00d9a` | Dashboard, users, tasks, chat, settings, auth, search, shell/theme; table filters/columns, task sheet, mobile nav and thread | `/settings/profile` displayed Not Found; `/settings` held the profile form. Its README says **not a starter project**. Demo data and admin actions are not client functionality. |
| [Chronicle](https://demo.shadcnstore.com/chronicle/) · [MIT source](https://github.com/shadcnstore/shadcn-dashboard-landing-template) | Live desktop/mobile screens, open interactions, and source at `89c1565` | Overview, users, tasks/Kanban, mail, chat, notifications, settings, landing/auth; user filters/columns/details, creation panels, mobile nav/thread | Its memory adapter uses generated data. URLs with `?empty=1`, `?fail=1` or `?latency=800` still showed seeded content in our browser pass; **not** evidence of correct failure/loading states. |
| [Shadcnblocks Admin Kit](https://www.shadcnblocks.com/admin-dashboard) · [article](https://www.shadcnblocks.com/blog/shadcn-admin-kit) · [changelog](https://www.shadcnblocks.com/changelog/shadcn-admin-kit-v2-2-0) | Vendor descriptions / indexed pages only | Claims about app/page inventory, project-detail tabs/side rails, payment and project-management categories | Article fetch failed; paid demo encountered verification/429. **No paid screen, interactive flow, or source was visually verified.** An older article advertises 139 pages/five apps; a newer sales page advertises 280 pages/seven apps. Treat as different-date vendor claims, not our count. [License](https://www.shadcnblocks.com/license) permits certain paid end-product uses but restricts separate redistribution of components/derivatives; verify terms before purchase/use. |
| [Tailwind CSS](https://tailwindcss.com/) · [responsive](https://tailwindcss.com/docs/responsive-design) · [theme](https://tailwindcss.com/docs/theme) · [dark mode](https://tailwindcss.com/docs/dark-mode) | Public site and documentation | Mobile-first breakpoints, `@theme` variables, state variants, dark-mode strategy, typography utilities | CSS infrastructure, not an app IA or interaction design. Its flexibility does not approve a Nestlancer palette. |
| [TailUI](https://tailui.in/) · [MIT Vue 3 source](https://github.com/Jitendra40/tailwindui-free) | Public page text + local source at `a990990`; local build and rendered examples | Dashboard shell, tables, forms, file uploads, steps, empty states, settings/detail lists, pagination | Live TailUI page navigation timed out. Source was built locally, not live-site interaction-tested. **Vue + Tailwind v4**, not drop-in React code. A standalone table measured ~859 px content at a valid **390 px viewport**; constrain its overflow to a named, keyboard-accessible scrolling region or use a card view. |
| Nestlancer original & revised | 45 original WebP captures, 20 `F03–F22` HTML previews, historical research report, checked-in API/source | Critical client states including quote signature, project milestones, support, transfers, files and account | Historical report's production observations are not current monitoring. The previews' counts and controls are synthetic and sometimes demo-only. See [screen map](SCREEN-MAP.md). |

## Pattern analysis by client job

### 1. Shell, wayfinding and search

- **Satnaing:** restrained inset shell, compact sidebar with clear icon/label pairs, collapsible groups, breadcrumb/header, quick command search and keyboard-friendly overlays. Useful for stable client wayfinding; its admin/user-management hierarchy is too operational to copy. On narrow screens it replaces the sidebar with an off-canvas sheet.
- **Chronicle:** calmer pale surface behind a stronger page header and generous content rail; navigation feels less compressed. The inspected mobile version likewise uses an off-canvas menu. Its workspace switcher and multi-tenant language are wrong for a single studio and should be removed rather than relabelled as a fake marketplace.
- **Nestlancer implication:** preserve familiar `Overview / Requests / Projects / Quotes / Messages / Billing / Invoices / Notifications / Account` mental models, then test a **proposed** shorter hierarchy (`Work`, `Money`, `Account`) before changing labels. Give search only real destinations and endpoints. The original command menu includes actions such as “New project” that lack a general client endpoint; a command must never offer a dead-end or unauthorized write. Do not require an extra landing-page hop before reaching the messages inbox.

### 2. Overview and attention hierarchy

- **Satnaing:** compact KPI grid, chart and recent-activity cards make dense admin scanning efficient, but equal-weight cards can overwhelm someone seeking a single next step.
- **Chronicle:** larger analytical cards, quieter separators and page-header copy produce stronger reading order. Some views are built around whole-workspace SaaS analytics, not a personal client journey; their numbers must not be relabelled as client project facts.
- **Nestlancer:** start with a plain-language status and the highest-priority **server-backed** client action (quote to review, payment eligible, delivery awaiting review). Beneath that, separate requests, active projects, conversation and billing summaries. `GET /api/v1/users/dashboard-summary` may return `null` for an upstream slice; that is **temporarily unavailable**, never a zero KPI. Keep the strongest idea from the originals — “Awaiting you” — while giving each row an exact reason, due date if supplied, destination and status. Do not invent countdowns or totals.

### 3. Lists, filtering and responsive records

- **Satnaing:** user/task tables have real-looking faceted filters, sortable headers, column controls, pagination and row-specific actions; a task opens an edit sheet. Its mobile task table uses an internal horizontal scroller. Borrow the toolbar grammar and sheet pattern, but not admin bulk operations or deceptively actionable mock rows.
- **Chronicle:** user table offers filtering, column visibility and a detail panel; at ~390 px the inspected mobile presentation can switch rows into readable cards rather than squeezing all columns. Keep a consistent route/deep link for the row and its sheet.
- **TailUI:** table, pagination and detail-list fragments suggest visual composition, not a tested data strategy. Its 859 px standalone table at 390 px proves a container/alternative view is needed.
- **Nestlancer:** Requests, Quotes, Projects, Billing, Invoices and Files need different density. On desktop, show status, amount when meaningful, date, project association and a single clear row destination. On mobile, choose either a meaningful record card or **contained** table scrolling with visible affordance; never let the *document* scroll sideways. Persist filters and page through navigation when feasible. A destructive or permissioned row action appears only if the client's current record state and server capability allow it.

### 4. Forms, signatures, uploads and money

- **Satnaing:** grouped settings/forms and a side-sheet for a task are good models for progressive disclosure, inline validation and cancel/save flows. Its generic task form is not a legal acceptance flow.
- **Chronicle:** detail panels and settings save patterns are more spacious; project task creation is illustrative, not evidence that Nestlancer clients may create projects.
- **TailUI:** uploaders, steps, inputs, detail lists and modals can inform request intake, transfer proof and quote terms. Port the visual *idea* to the chosen React primitives; reimplement keyboard, errors, labels, validation and file state. Never mistake a local preview uploader for a real confirmed-media upload.
- **Nestlancer:** new request needs a brief, category, requirements, **rupee budget**, timeline and optional attachment handling. Quote detail must make total, payment schedule, scope and terms understandable **before** a deliberate checkbox + legal signature (`acceptTerms`, `signatureName`, `signatureDate`). A bank/UPI payment is not done when the client uploads proof: select a platform account, enter the exact **paise** amount/UTR, upload 1–5 confirmed proof media IDs, then show `PENDING_VERIFICATION` and what happens next. Use one primary action per state, explicit costs and confirmation for consequential actions.

### 5. Milestones, documents and communication

- **Satnaing chat:** clear list-to-thread and compact composer; adapt message density and unread affordances. **Chronicle chat:** readable conversation card hierarchy and mobile full-focus thread. Neither proves Nestlancer's message permissions; direct support is real, peer-to-peer client messaging is not.
- **Chronicle notifications/settings:** category/action grouping and strong settings sections are useful. Do not import team/API-key settings from a SaaS template; keep security, notification delivery and privacy as separately validated client capabilities.
- **Shadcnblocks descriptions:** project tabs and contextual side rails point to a useful category of layout but are *ideas only*. No claim is made about quality, responsiveness or flow of uninspected paid screens.
- **Nestlancer:** project detail is a stateful hub: overview, progress, milestones, deliverables, messages, files. Show *why* a milestone/payment is locked and the exact client review action when allowed. Reuse an accessible side rail only when it adds status, due dates or next steps; collapse or move it below content at mobile widths. Use verified PDF/attachment/download endpoints; don't present a blank file-preview modal as a successful document preview. Group notifications by time/project and deep-link to an actual client-visible record.

### 6. Tokens, type, contrast and feedback states

- **Satnaing:** Inter with a Manrope option, adaptable inset/sidebar settings and CSS tokens; source uses shadcn on **Radix**. **Chronicle:** Hanken Grotesk + JetBrains Mono, slate/cobalt default, token presets and shadcn on **Base UI**. They are alternative primitive families and different design grammars; do not indiscriminately merge low-level components.
- **TailUI:** documentation mentions Plus Jakarta Sans; some rendered fragments use Inter. Font names are observations, not a recommendation to adopt any one. The existing Nestlancer portal uses Outfit. The historical blue previews and the marketing repository's proposed teal/navy system do not imply an approved shared palette; see [D-01/D-02](DECISIONS.md).
- **Tailwind v4:** semantic `@theme` tokens, container-aware layouts, `focus-visible`, reduced-motion and responsive variants are useful once a palette is approved. Define light and dark surfaces/foregrounds independently. Test status chips and focus on actual backgrounds; the historical research identified low-contrast badges, but its measurements are **historical**, not new production measurements.
- **Every screen:** explicitly design populated, genuinely empty, loading, partial, unavailable, validation, unauthorized/forbidden, conflict, success and retry states. Neither a seeded template nor local demo screens establish these states. Payment and signature flows need failure and re-entry paths, not optimistic “success” upon submission.

## Recommendation, not a stack approval

1. Use **Satnaing** for compact, keyboard-operable navigation, search and table-toolbar mechanics.
2. Use **Chronicle** for reading order, quiet record cards, mobile record/thread focus and status/notifications/settings composition.
3. Use **TailUI** as a vocabulary for steps, upload, empty and detail-list composition; **rebuild** in the approved React primitive family.
4. Use **Tailwind CSS** for semantic, responsive styling and accessible states after brand decisions.
5. Use **Shadcnblocks** only as an unverified inventory of possible project/payment layouts until the paid UI, license and fit are evaluated. It is not a dependency of this plan.
6. Filter every borrowed pattern through Nestlancer's server-backed client tasks and permission model. A beautiful admin control without a client use case is a defect, not a feature.

Related: [design direction](DESIGN-DIRECTION.md) · [screen map](SCREEN-MAP.md) · [API/action map](API-ACTION-MAP.md) · [decision register](DECISIONS.md).
