# Page skeletons — F03–F22

**Status:** implementation-ready page anatomy for a **future fixture-driven prototype**. This handoff deliberately contains **no frontend application**. The images are synthetic reference captures made during design exploration, not private client screenshots and not evidence of a working app in this archive. The machine-readable route/reference index is [`design/screen-manifest.json`](../design/screen-manifest.json). Use the selected [visual reference](VISUAL-REFERENCE.md), [fixture dictionary](DATA-DICTIONARY.md), [client permissions](API-ACTION-MAP.md) and [build brief](BUILD-BRIEF.md) together.

## Shared frame and component vocabulary

```text
DESKTOP ≥1025 px                           PHONE ≤700 px
┌── compact dark navigation ──┬──────────┐   ┌─ top bar: menu / context / search ─┐
│ Workspace (not tenant switch)│ top bar  │   │ page heading + one primary action  │
│ Work / Communication / Money │──────────│   │ primary cards / record cards       │
│ Account / screen index       │ heading  │   │ detail context below primary work   │
│ Reset synthetic data         │ main rail│   │ no document-wide horizontal scroll │
│                              │ side rail│   │ footer / prototype disclaimer      │
└──────────────────────────────┴──────────┘   └─────────────────────────────────────┘
```

- **Page header:** one `h1`, concise status sentence, F-number in demo-only eyebrow, one dominant *permitted* action. Do not let decorative KPIs outrank the next client task.
- **Surface grammar:** page canvas → white card → section title/help → record or control → inline feedback. Reuse status badges with text, not hue alone; keep one primary action per decision state.
- **Lists:** filter/search toolbar → desktop table or cards → mobile whole-record cards → true-empty and no-results states. Link the whole record or an explicit button; never make status color the only navigation cue.
- **Details:** primary narrative left, 296 px explanatory rail right on wide screens; stack rail **after** main content below ~800 px. The rail explains eligibility, project, next step or help; it must not duplicate an editable form.
- **Overlay and keyboard:** labelled dialog, initial focus, Escape, Tab containment and focus restoration. Use a skip link, visible focus ring and native controls or one consistent accessible primitive family. For tab-like section selectors, implement proper arrow-key tabs **or** ordinary pressed buttons in a labelled group; do not mix incomplete ARIA tab semantics.
- **State contract for every family:** populated, true-empty/no-results, loading/skeleton for future asynchronous data, partial/unavailable, validation/forbidden/conflict where relevant, long strings, 320/390/768/1440 px and 200–400% zoom. The captures show **selected populated states**, not this entire matrix.

## Workspace

### F03 · Overview — `/dashboard` · [desktop](../design/refs/F03-overview-desktop.png) / [mobile](../design/refs/F03-overview-mobile.png)

1. Header: personal but synthetic greeting; primary **Start a request** (not Create project).
2. Hero: highest-priority *eligible* quote review, deliverable review or payable deposit. The title, description, CTA and small illustrative card must change together after a local decision.
3. Four restrained measures: active projects; items awaiting review; **server-eligible** payments; unread studio messages. Then an “Awaiting you” list with reason + entity + exact destination; project progress cards; journey/help rail.
4. Data: client, quotes, projects, deliverables, payments, threads and notifications; in production, dashboard-summary slices can be `null`. **Null = unavailable/retry, not 0.** Empty queue says nothing needs you; do not leave a blank white panel.
5. Mobile: hero art disappears, metrics become 2×2, attention rows remain tappable, context cards follow project content.

### F04 · Global search — `/search` and a command dialog · [desktop](../design/refs/F04-global-search-desktop.png)

1. Search field with accessible name, screen results followed by linked **fixture** records; quick destinations when blank; truthful no-results message.
2. Ctrl/Cmd+K opens dialog, Enter activates first result, Escape dismisses and returns focus. The standalone page offers the same search model.
3. Search only existing client routes/authorized records; **no** arbitrary peer DM, admin “Approve request,” “New project,” or implied all-resource backend search. Mobile top bar exposes the icon even when the text label collapses.

## Work

### F05 · Requests hub — `/requests` · [desktop](../design/refs/F05-requests-hub-desktop.png) / [mobile](../design/refs/F05-requests-hub-mobile.png)

1. Heading + **New request**; counts for all, with studio, converted to project. Requests/Projects selectors may explain the distinction and link to the project list.
2. Search + status filter; desktop columns: request/category/reference, status, **rupee budget range**, updated, detail link. Phone shows a single record card with status, title, category/date and range.
3. Fixture examples include `req-community` (quoted), `req-onboarding` (draft) and converted records. When no matches: clear filters or start a brief. A submitted request is not waiting for the client to “approve” it.

### F06 · New request — `/requests/new` · [desktop](../design/refs/F06-new-request-desktop.png) / [mobile](../design/refs/F06-new-request-mobile.png) / [filled](../design/refs/F06-new-request-filled-desktop.png)

1. Section 01: title, category, outcome/description and line-separated requirements. Section 02: **budget entered in rupees**, preferred start, deadline. Side rail previews title, description, category, range and target; phone puts preview below form.
2. Separate **save draft** from **submit for review**. For the eventual product, draft should support incomplete fields while submission validates required inputs, positive/ordered amounts and dates; preserve input on server error. The exploratory capture's draft behaviour is not a backend contract.
3. Inline error near each control + error summary/focus first invalid field; prevent duplicate submits. Confirmed attachment IDs, if supported in a real build, are a separate upload step—not a local fake file input.

### F07 · Request detail — `/requests/:id` · [desktop](../design/refs/F07-request-detail-desktop.png)

1. Status-aware header. Main: original brief, budget/timing/reference definition list, requirements, a four-step status history. Rail: exact next step plus linked quote/project or support.
2. Draft: offer edit/submit **only after verifying the client endpoint and state**. Submitted: explain studio review; quoted: link to quote; converted: link to project. Missing record: non-sensitive not-found; forbidden ownership: distinct 403; no fabricated timeline dates.

### F08 · Projects list — `/projects` · [desktop](../design/refs/F08-projects-list-desktop.png)

1. Summary of active, awaiting deposit and completed; filter pills; project cards showing category, status, title, summary, progress, target and single detail destination.
2. `proj-booking` demonstrates `PENDING_PAYMENT`; `proj-storefront` is in progress; `proj-ops` awaits review; `proj-identity` is complete. Empty filters show an alternative path to requests. **Clients do not create projects.**

### F09 · Project detail — `/projects/:id?tab=…` · [desktop](../design/refs/F09-project-detail-desktop.png) / [mobile](../design/refs/F09-project-detail-mobile.png) / [deliverables](../design/refs/F09-project-detail-deliverables-desktop.png)

1. Identity/status/progress + concrete next step. Sections: **Overview, Progress, Milestones, Deliverables, Messages, Files**; state in URL so deep links from notifications work.
2. Overview: work-stage, deliverable and payment summaries; stage rows; recent work. Progress: dated stage timeline. Milestones: each stage status and lock explanation. Deliverables: scoped file, review affordances **only for eligible records**. Messages: project thread preview/link. Files: project-scoped records and safe preview/fallback.
3. Rail: project payments with `canPay`/lock reason and a relevant conversation. A deliverable review does **not** automatically settle its installment, nor does quote acceptance automatically create a finished project. Avoid generic “Approve request” or client-owned “Toggle Public.”
4. Mobile: one-column content; overflow-safe horizontal section selector; context rail below main. Empty thread/files/deliverables are intentional states, not missing cards.

### F10 · Quotes list — `/quotes` · [desktop](../design/refs/F10-quotes-list-desktop.png)

1. Pending-decision summary, client-visible proposal filter/search, desktop table or mobile record cards: proposal/request, status, total **from integer paise**, valid-until and detail link.
2. Exclude studio `DRAFT`/`PENDING` even if upstream returns them. No-results can suggest the request flow; expired/withdrawn quote does not display acceptance as available.

### F11 · Quote detail — `/quotes/:id` · [desktop](../design/refs/F11-quote-detail-desktop.png) / [mobile](../design/refs/F11-quote-detail-mobile.png) / [outline](../design/refs/F11-quote-detail-outline-desktop.png)

1. Dark summary strip: total, initial deposit and validity; main: itemized scope with reconciled total, installment schedule, terms/document **outline fallback**, then a deliberate decision block. Context rail explains steps, dates and direct studio support.
2. Acceptance only in eligible server state after real terms can be read. Required fields: `acceptTerms`, legal `signatureName`, ISO `signatureDate`; display validation beside the checkbox/name and prevent duplicate submits. A local simulation must say it creates **no legal signature**.
3. Accepted with project: link project; accepted without project: **provisioning pending**. Request changes/decline require verified client state and endpoint; expired/conflict/403 are not silently accepted. Never call a placeholder outline a signed PDF.

## Communication

### F12 · Messages inbox — `/messages` · [desktop](../design/refs/F12-messages-inbox-desktop.png)

1. Direct **Message studio** action, conversation/unread summary, search and All/Unread/Direct/Project/Group filters, thread list with preview/date/type/unread. Wide preview explains selecting a thread; phone shows the list **without an empty right panel**.
2. A client can open/resume direct support; may read or reply to authorized project/studio-managed group threads, but cannot create groups, manage members or DM arbitrary clients. Empty filter state suggests direct support.

### F13 · Message thread — `/messages/thread/:id` · [desktop](../design/refs/F13-message-thread-desktop.png) / [mobile](../design/refs/F13-message-thread-mobile.png)

1. Back to inbox, thread identity and participant/type context, chronological sender-labelled bubbles, composer with send feedback and optional *authorized* attachment action. Desktop context cards explain project/participants; phone is focused on the thread and composer.
2. Local example changes only in-memory messages; production needs sending/pending/failure/retry, scroll handling, read state and scoped ownership. No faux “sent to studio” confirmation without server acknowledgment.

### F19 · Notifications — `/notifications` · [desktop](../design/refs/F19-notifications-desktop.png)

1. Unread summary and delivery-settings link; type/unread filters; recent vs earlier groups; each notice includes descriptive reason and a real client route. Mark one/all read only where permitted.
2. `note-quote` → `quote-community`, `note-design` → `proj-storefront?tab=deliverables`. Missing/forbidden destination gets a safe explanation rather than a dead link; unread count is consistent with sidebar and top bar.

## Money

### F14 · Billing center — `/payments` · [desktop](../design/refs/F14-billing-center-desktop.png)

1. Distinct **completed total**, eligible count and pending-verification count; search/filter; payment table/card with project, exact amount, due and clear status.
2. Payable uses `status=CREATED` **and** server `canPay=true`; locked `CREATED` shows `lockReason`. Pending verification is not paid; failed attempt is not automatically charged. Link a row to checkout **only when eligible**, otherwise status.

### F15 · Payment methods — `/payments/methods` · [desktop](../design/refs/F15-payment-methods-desktop.png)

1. Honest empty saved-methods state with an explanation of future provider support and a link to the **demo** checkout. Do not request card/UPI details, invent a saved vault, imply autopay or show a fake delete action.

### F16 · Checkout — `/payments/:id/checkout` · [desktop](../design/refs/F16-checkout-desktop.png) / [mobile](../design/refs/F16-checkout-mobile.png) / [bank view](../design/refs/F16-checkout-bank-mobile.png)

1. Amount-first header with project/payment context. If ineligible, replace route selector with the lock reason and a status/back path. If eligible, choose **online provider preview** or **bank/UPI proof** as separate modes; context explains what happens next.
2. Production online route needs server intent, verified provider callback and authoritative refresh. Production offline route needs exact **integer paise** amount, project/milestone, server-provided platform account, UTR/reference and **1–5 confirmed media IDs**; validate 0/1/5/6 proof cases. The sample capture uses fictional proof **placeholders**, never a real upload or payee.
3. Successful sample submission lands on `PENDING_VERIFICATION`, not Paid. On validation failure, focus the specific field; on stale eligibility, disable action and refresh. Never take real bank/card/UTR input in the design-handoff archive.

### F17 · Payment status — `/payments/:id/status` · [pending](../design/refs/F17-payment-status-desktop.png) / [completed](../design/refs/F17-payment-status-completed-desktop.png) / [locked](../design/refs/F17-payment-status-locked-desktop.png)

1. State-specific headline, explanation and amount, then project/label/due/method/reference definition list. Secondary panel shows receipt **only after server-owned completion**; a sample preview says no PDF is bundled.
2. Gallery or direct fixture links make payable, locked, pending verification, failed and completed distinct. Pending proof needs a verification explanation; locked needs prerequisite; failed needs retry only if another eligible server action exists.

### F18 · Invoices — `/invoices` · [desktop](../design/refs/F18-invoices-desktop.png) / [metadata preview](../design/refs/F18-invoices-preview-desktop.png)

1. Invoice archive with number, project, amount, state and issued date; search/no-results. A labelled modal may show **metadata only** in the fixture. Production PDF requires scoped authorization and a real binary response; if unavailable, show safe fallback rather than an inert download icon.

## Account

### F20 · Profile — `/profile` · [desktop](../design/refs/F20-profile-desktop.png)

1. Profile identity, bio and contact details, explicit edit/cancel/save, in-place validation, security/privacy shortcuts. Synthetic client uses `example.invalid` and zero phone, never a captured person's profile. Avatar upload is unavailable in the handoff and requires separate media authorization in production.

### F21 · Settings — `/settings?tab=…` · [desktop](../design/refs/F21-settings-desktop.png)

1. Sections: account privacy, security/session explanation, notification delivery, account activity and a Files link. Privacy toggles and delivery matrix are **different DTOs/APIs**; never send one shared settings form to both.
2. Security actions (password, 2FA, session termination, export, deletion) are unavailable/explanatory in the prototype unless specifically integrated and protected. Mobile section selector becomes a contained horizontal row. Validation and save success/failure must be domain-specific.

### F22 · Files library — `/settings/files` · [desktop](../design/refs/F22-files-library-desktop.png) / [mobile](../design/refs/F22-files-library-mobile.png) / [fallback](../design/refs/F22-files-preview-desktop.png)

1. Summary, search, category filter, grid/list switch, scoped project association and file metadata. Overlay is explicitly a **no-binary preview fallback** with name/type/size/date; Escape restores focus.
2. Quote/contract PDFs, invoice PDFs, deliverables, request attachments and media have separate authorization scopes. The committed mirror does **not** establish a universal `/documents/mine`; do not implement one from the design alone. Empty, unsupported format, failed download and expired URL need distinct messages.

## Guardrails for implementation review

- Use [`design/fixtures/client-demo.json`](../design/fixtures/client-demo.json) and [`design/fixtures/client-demo.schema.json`](../design/fixtures/client-demo.schema.json) as **synthetic examples**, not an API response contract. Cross-resource relationships are checked by `npm run validate` (or `npm run validate:spec-only` in this archive).
- Treat screenshot content as **illustrative appearance**. The page anatomy and server-action rules above override any apparent demo-only button in a capture.
- Every implementation PR should record: `Fxx → user goal → route → fixture/endpoint → eligibility → visible CTA → loading/empty/error/pending → mobile/keyboard result`.
