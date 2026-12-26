# Client-portal design rationale and production gates

**Status:** this file preserves the earlier design rationale. The requester subsequently selected **refined portal blue** for a **future fixture prototype**; the definitive prototype visuals/tokens are now [VISUAL-REFERENCE.md](VISUAL-REFERENCE.md) and [`design/tokens.json`](../design/tokens.json), with all 20 page anatomies in [PAGE-SKELETONS.md](PAGE-SKELETONS.md). There is **no frontend source in this handoff**. Production brand, stack, dark mode and navigation approval remain distinct decisions in [DECISIONS.md](DECISIONS.md). The guidance below synthesizes inspected UI resources with historical screenshots/previews and client-only backend capabilities.

## Product promise and page hierarchy

A client should be able to answer, in under a minute: **What is happening with my work? What needs me? What will happen next? What will it cost, and is it payable now? How can I contact the studio?** Design for reassurance and explicit hand-offs, not admin surveillance. Nestlancer is one studio; avoid tenant switchers, sales analytics, task assignment to staff, client-to-client DM and fake “create project” controls.

**Proposed desktop frame:** persistent, compact navigation rail; top row with page context/breadcrumb, restrained search, messages/notifications and account; bounded readable main column; optional contextual rail only on pages where it explains payment gates, document status or actions. Do not force equal-width KPI cards across the page. Each page starts with a clear title, a short status sentence and **one** primary action when action is available. Follow with a primary work area and subordinate context.

**Prototype hierarchy selected; production labels remain open (D-04):**

- Overview — cross-journey status and “Awaiting you” queue.
- Work — Requests, Quotes, Projects; within a project: Overview, Progress, Milestones, Deliverables, Messages, Files.
- Communication — Messages and Notifications, with direct support thread visible.
- Money — Billing/Payments, Invoices, Payment methods; checkout is a focused flow, not a generic ledger row.
- Account — Profile, Privacy/Account, Security, Notifications, Activity, Files (if a coherent library can be supported).
- Explore — optional links to public blog/portfolio, visually separated from authenticated client work.

Keep routes stable or redirect when reorganizing labels. Messages should go directly to a usable inbox/thread; mobile thread views should not reserve space for an empty right rail. Avoid double navigation for the same destination. A global command palette should contain destinations that exist, and actions only when their state/permission gate is satisfied.

## Visual grammar — provisional specifications

| Layer | Guidance | Source and check |
| --- | --- | --- |
| Surfaces | Quiet page canvas, distinct content surface, light separators, low-elevation cards. Use spacing and typographic order before colored panels. | Chronicle's scannability + Satnaing's restraint; validate with payment tables and long quote terms. |
| Color | Define *semantic roles* before hex: `page`, `surface`, `surface-raised`, `foreground`, `muted-foreground`, `border`, `input`, `brand-action`, `brand-action-foreground`, `focus`, `info`, `success`, `warning`, `danger`, and each status text/background/border pair. A semantic status is a label, not only a tint. | **D-01 selected for fixture prototype:** use [the refined-blue tokens](../design/tokens.json), not Chronicle's exact palette or marketing teal. Production brand/dark pairs are still open; test real combinations in each shipped theme. |
| Typography | Calm display heading; highly legible 14–16 px body and forms; smaller metadata only if contrast and zoom remain comfortable; tabular numerals and appropriate grouping for money. Consider Outfit continuity before other fonts. | **D-02 prototype recommendation:** Outfit + system fallback. Production font approval remains open; the other families are references, not approvals. Limit font downloads and test Devanagari/localized text if required. |
| Shape & spacing | One small/medium radius scale; 4/8/12/16/24/32 px spacing rhythm as a **candidate**; restrained shadows. Form controls should feel tactile without oversized SaaS decoration. | Tailwind utilities after tokens, not arbitrary one-off hex/radius strings. |
| Icons & imagery | Lucide-style outline icons can support a label, but never replace it on consequential actions. Use generic, synthetic avatars and file thumbnails in demos. | Satnaing/Chronicle icon consistency; privacy guard on the original 45 captures. |
| States & motion | Crisp hover/pressed/focus/disabled/saving/confirmation states; subtle transitions where they aid comprehension; honor `prefers-reduced-motion`. | Do not use animation to imply a payment is settled before verification. |

### Status language (illustrative; confirm exact backend enum and eligibility)

- **Requests:** Draft → Submitted/Under review → Quoted → Converted or another server outcome. Show timeline and why edits are/are not allowed.
- **Quotes:** Awaiting decision / Changes requested / Accepted / Declined / Expired. Do not display studio `DRAFT` or `PENDING` as client quotes; distinguish *reviewing terms* from *signed*.
- **Projects:** Awaiting deposit (`PENDING_PAYMENT`), In progress, Review/revision and Completed. Only show an extra contract-sign step if the actual project state is `PENDING_CONTRACT` and runtime confirms it; current quote provisioning starts at `PENDING_PAYMENT`.
- **Milestones/deliverables:** In progress, Ready for review, Approved, Revision requested, Blocked; give a non-color reason for the block, not a bare lock.
- **Payments:** Not due / Payable / Processing / Transfer awaiting verification / Paid / Failed / Disputed. Avoid generic “pending” when a specific next step is known. Derive payable state from server-provided eligibility such as `canPay`, not the date alone.

These are proposed **display labels**, not new server enums or mutations. Map each label to actual response fields during contract reconciliation.

## Component and screen grammar

| Pattern | Intended use | Behaviour to specify before building |
| --- | --- | --- |
| `Page header + next action` | Overview, request, quote, project, billing | Breadcrumb, current status sentence, due date if present, one dominant permitted action; secondary actions grouped separately. |
| `Attention queue` | Overview and entity detail | Each item names entity + what needs client input + destination. Sort by real urgency data, not invented dates. Empty is an affirmative “nothing needs you,” unavailable is a distinct error. |
| `Status + timeline` | Request detail, project milestones, payment status | Date/actor/status when known, step labels and locked reason; allow keyboard navigation. Do not conflate progress milestones with payment installments. |
| `List toolbar + records` | Requests, quotes, projects, billing, invoices, files | Search/filter/sort/pagination based on supported query params; preserve state in URL if useful. Desktop table; mobile focused cards or contained scroller. Disabled controls need a reason. |
| `Detail rail/sheet` | Project, quote docs, record details | Secondary context, document versions, ledger or activity. Only one focus trap at a time; allow escape/return focus; no rails squeezing a 390 px viewport. |
| `Guided form` | New request, edit profile, request changes | Logical sections, explicit labels/help, required/optional fields, summary of validation, unsaved-change guard where appropriate, server error mapping, save/submit distinction. |
| `Legal acceptance` | Quote detail | Readable scope + payment schedule + terms/contract preview; explicit terms checkbox and legal-name entry; display timestamp semantics; submit once and show provisioning-pending if the project is not immediately ready. No prechecked acceptance. |
| `Payment decision + proof` | Checkout, transfer, status | Amount and milestone first; provider-specific flow separated from bank/UPI; platform account, UTR and confirmed upload IDs; clear post-submit verification state; receipt only after the correct server response. |
| `Inbox + thread` | Messages, project context | Unread/state filters, thread list, visible direct studio-support action, composer with send feedback, attachments/edits/replies where authorized; at mobile, full-screen thread with back to list. |
| `Document preview/fallback` | Quote/contract, files, invoices, receipts | Safe preview for supported types; clear open/download fallback and loading/error. Never show an empty frame as success or publish a signed document to unscoped users. |
| `Settings section` | Profile, security, privacy, notification delivery | Group by actual endpoint/DTO. Save each domain independently, show success/failure and security confirmations. Avoid SaaS team/API-key settings. |

## Responsive and accessibility contract

- **Content-first breakpoints:** test at **320/390/768/1440 px**, at 200% and 400% zoom where applicable, with long names/amounts and large text. Break when content no longer fits rather than copying a template's breakpoint blindly. Prior 20 prototypes were checked at 390/768/1440 without document-level horizontal overflow; this is a visual-preview observation, **not** production QA.
- **Navigation:** mobile menu as labelled off-canvas dialog, focus trapped while open, escape/close and restored focus. Key page actions remain discoverable without hovering. Preserve breadcrumbs/back path and the user's list state.
- **Lists:** for a wide table provide a titled, keyboard-reachable inner scroll area with visible cue or convert to structured cards. The table must not expand the document beyond viewport (the rendered TailUI standalone table needed this work). Money amounts must wrap or remain legible rather than disappear behind actions.
- **Focus and semantics:** skip link; one primary landmark and meaningful headings; native buttons/links with correct state (`aria-current`, `aria-expanded`, `aria-live` sparingly). Visible focus ring on all themes; appropriate dialog roles/labels and focus restoration; tooltips are not the sole help text.
- **Contrast and targets:** test WCAG 2.2 AA text contrast (4.5:1 for normal text, 3:1 for large) and non-text/UI boundary/focus contrast (3:1 as applicable) on real surfaces. Aim for generous ~44 px mobile tap targets, and never make destructive actions adjacent without sufficient separation.
- **Motion and resilience:** honor reduced motion; preserve data on retry; handle slow responses, offline/unavailable sections, 401 reauthentication, 403 scope, 404 missing/deleted entity, 409 stale state, validation and 429 throttling. Confirm payment/quote state by re-fetching authoritative records after a write, not optimistic copy.
- **Security/privacy:** signed document and proof previews use authorized URLs and safe content-type handling; no client record names or transaction details in analytics/event names or public screenshots. A client's file list must not expose another client's project.

## Evidence-based review set

Before accepting a screen, review: populated → true empty → skeleton/loading → partial upstream outage → validation error → success/confirmation → permission change/stale data; then keyboard-only, mobile, dark if offered, reduced motion, zoom and full payment/legal edge paths. Template demos alone do not pass this gate. More precise route/state criteria are in [SCREEN-MAP.md](SCREEN-MAP.md) and [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md).
