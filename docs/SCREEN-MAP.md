# Client screen and layout map

**Purpose:** preserve historical coverage and screen intent for the **spec-only, archive-portable** handoff. The historical `F03–F22` HTML files and 45 original WebP screenshots live in an **optional sibling repository**, not in this archive. The current **target** routes and synthetic reference captures are in [`design/screen-manifest.json`](../design/screen-manifest.json); no route is implemented in this handoff. Final production IA remains open in [DECISIONS.md](DECISIONS.md).

Optional external evidence, **not needed to implement the fixture prototype**: `../ui-designing-client-dashboard/final-product/F03–F22*.html` (historical previews), `../ui-designing-client-dashboard/Nestlancer-clients-screenshots/clients/` (45 **private** WebP captures), and its historical route audit. Do not copy or publish any original client/admin record. This archive instead includes [37 synthetic visual references](../design/refs/captures.json) with all 20 desktop families and selected mobile/states. The old route audit is not current production monitoring.

## Inventory and task of each family

| Family / historical route(s) | Preview | Original screenshot IDs | Client task and redesign focus |
| --- | --- | --- | --- |
| **F03** · `/dashboard` | `F03-dashboard-overview__V2.html` (external) | `030–033` | Answer “What needs me?” Use server-backed summary slices, one next action and direct links to requests/quotes/projects/payments/inbox. Treat `null` slice as unavailable, not zero. |
| **F04** · global search/dialog | `F04-global-search-command-palette__V2.html` (external) | `037` | Jump to real client pages/records. Remove generic “new project,” “approve request” and any unbacked command; don't imply a cross-resource search endpoint exists. |
| **F05** · `/requests`, `?view=projects` | `F05-requests-work-hub__V3.html` (external) | `023`, `045` | Filter request/project work without conflating their lifecycle. Helpful mobile record view and exact state badges. |
| **F06** · `/requests/new` | `F06-request-new-form__V1.html` (external) | `041` | Draft a clear brief, category, requirements, budget **in rupees**, timeline and optional confirmed attachments. Separate create from submit for review. |
| **F07** · `/requests/{id}` | `F07-request-details__V3.html` (external) | `024` | Read original brief, attachments, status timeline and linked quote/project; edits, upload and submit only while permitted. |
| **F08** · `/projects` | `F08-projects-list__V3.html` (external) | `014` | Find a studio-provisioned project, status and next action; do **not** offer client project creation. |
| **F09** · `/projects/{id}` tabs | `F09-project-details__V3.html` (external) | `015–020`, `043` | Overview, progress, milestones, deliverables, messages, files and document preview. Distinguish milestone work review, payment eligibility and locked reasons; avoid duplicate activity feeds. |
| **F10** · `/quotes` | `F10-quotes-list__V1.html` (external) | `021` | Find studio-sent quotes awaiting decision; exclude studio drafts/pending. Show amount, associated request, state and expiry only when returned. |
| **F11** · `/quotes/{id}` | `F11-quote-details__V1.html` (external) | `022`, `044` | Compare scope, payment schedule, terms and contract preview; accept with explicit terms/legal signature, request changes or decline only in eligible states. Provisioning can remain pending. |
| **F12** · `/messages`, `/messages/inbox`, `/messages/new/direct` | `F12-messages-home__V1.html` (external) | `004–006` | Reach inbox without an unnecessary overview hop; open/resume direct studio support; show unread and empty states. Clients cannot start arbitrary client-to-client DMs. |
| **F13** · `/messages/thread/{id}` | `F13-messages-thread__V1.html` (external) | `007`, `038–040` | Project/direct/group conversation, composer, reply/edit, members context. Allow only server-permitted thread controls; focused full-screen mobile thread. |
| **F14** · `/payments` | `F14-billing-center__V1.html` (external) | `009` | Distinguish payable, not-due, processing/verification, settled and disputed; clear project/milestone links. |
| **F15** · `/payments/methods` | `F15-payment-methods__V1.html` (external) | `011` | View/manage saved methods if available; no invented autopay or debit mandate. |
| **F16** · `/payments/{id}` checkout | `F16-checkout__V3.html` (external) | `010`, `042` | Focus on exact amount and eligibility. Separate online payment from bank/UPI proof, platform account and UTR; do not mark a submitted transfer as paid. |
| **F17** · `/payments/{id}` status | `F17-payment-status__V2.html` (external) | `001–002` | Completed receipt/invoice vs not-due explanation. Add awaiting-verification, failure/retry and processing views based on actual status and `canPay`. |
| **F18** · `/invoices` | `F18-invoices-archive__V4.html` (external) | `003` | Read invoice list/details and download authorized PDFs; no empty “download” promises. |
| **F19** · `/notifications` | `F19-notifications-center__V3.html` (external) | `008` | Time/project grouping, unread count and a deep link to the relevant client record; read/bulk actions only where supported. |
| **F20** · `/profile`, `/profile/edit` | `F20-profile-view-edit__V2.html` (external) | `012–013` | See/edit own profile and avatar, with explicit save, validation and privacy distinction. |
| **F21** · `/settings/{account,security,notifications,activity}` | `F21-settings__V2.html` (external) | `025–026`, `028–029` | Separate user privacy, security/session/2FA, notification delivery and activity log. Do not use one DTO for both preferences APIs. |
| **F22** · `/settings/files` | `F22-settings-files__V3.html` (external) | `027`, `034–036` | Media library, shared files, authorized document links, list/grid and safe preview. No generic all-documents endpoint is established in the committed contract. |

Every original screenshot ID `001–045` is accounted for in the table. Those original images contain private data and are **not bundled**; this inventory is not permission to publish or use their records as fixture content.

## Missing preview families and composition gaps

- **F01/F02 (auth):** no `final-product` page. Historical `/login`, `/register`, `/forgot-password` snapshots exist, and auth endpoints exist. Plan auth UX and session handling separately; don't use fake credentials or assume a storage strategy.
- **F23 (Explore/public):** no `final-product` page. Blog and portfolio are public destinations from the older navigation, not core client workflow; retain only if owner wants them in the portal.
- **State gaps across previews:** load/true empty/partial failure, expired quote, signature validation, delayed project provisioning, bank transfer pending admin verification, provider payment failure, upload rejection, forbidden direct/group actions, locked payment explanation, long content, accessibility and mobile keyboard flows need authored states and tests. Prototype buttons often change local state only.
- **Files vs project files vs generated documents:** a shared visual vocabulary is appropriate; do not merge distinct scopes or invent `GET /documents/mine` without runtime verification. Media, project-specific attachments, quote/contract PDFs, payment receipts and invoices have separate APIs.

## Primary end-to-end journeys (proposed acceptance flows)

1. **New client request:** auth → request form → locally validate → create draft → attach confirmed media if supported → submit for review → status timeline. If submit fails, retain the draft and explain retry.
2. **Studio quote decision:** request detail → eligible quote → compare terms, pricing and contract preview → accept + legal signature **or** request changes/decline → pending provisioning/linked project. Never assert signature succeeded from a disabled/demo preview.
3. **Project delivery:** project overview → progress/milestone context → review deliverable → approve or request revision through the correct authorized client endpoint → refresh project state. A locked payment shows its reason.
4. **Deposit/other installment:** project or invoice → server says `canPay` → choose online or bank/UPI; offline requires UTR and confirmed proof media → awaiting verification → paid/receipt only after server confirmation. Not due shows the blocking dependency, not an inert cancel-only screen.
5. **Contact studio:** notifications/project → direct support or project conversation → send/reply/edit when allowed → read state; a client may leave a group but cannot create or manage one.
6. **Account and documents:** edit own profile → manage privacy and notification delivery separately → review sessions/security → download an authorized document or see a clear unsupported/unavailable state.

Related: [all 20 page skeletons](PAGE-SKELETONS.md) · [synthetic visual baseline](VISUAL-REFERENCE.md) · [API/action map](API-ACTION-MAP.md) · [implementation plan](IMPLEMENTATION-PLAN.md).
