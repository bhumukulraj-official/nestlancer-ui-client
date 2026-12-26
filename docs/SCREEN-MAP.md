# Client screen and layout map

**Purpose:** trace every original screenshot family to a historical prototype and a future client task. The existing `F03–F22` files are **20 local HTML previews**, not implemented routes; route strings below describe the historical portal and are *candidates* for the new client. Actual route structure and labels remain subject to [D-04/D-10](DECISIONS.md).

Evidence roots (private — **link, do not copy data**): [45 original WebP screenshots](../../ui-designing-client-dashboard/Nestlancer-clients-screenshots/clients/) · [historical preview index](../../ui-designing-client-dashboard/final-product/index.html) · [preview README](../../ui-designing-client-dashboard/final-product/README.md) · [older route/screenshot index](../../ui-designing-client-dashboard/nestlancer-client-pages-html/README.md). The old route audit reports past production behaviour; it is not a new live test.

## Inventory and task of each family

| Family / historical route(s) | Preview | Original screenshot IDs | Client task and redesign focus |
| --- | --- | --- | --- |
| **F03** · `/dashboard` | [Overview](../../ui-designing-client-dashboard/final-product/F03-dashboard-overview__V2.html) | `030–033` | Answer “What needs me?” Use server-backed summary slices, one next action and direct links to requests/quotes/projects/payments/inbox. Treat `null` slice as unavailable, not zero. |
| **F04** · global search/dialog | [Command palette](../../ui-designing-client-dashboard/final-product/F04-global-search-command-palette__V2.html) | `037` | Jump to real client pages/records. Remove generic “new project,” “approve request” and any unbacked command; don't imply a cross-resource search endpoint exists. |
| **F05** · `/requests`, `?view=projects` | [Work hub](../../ui-designing-client-dashboard/final-product/F05-requests-work-hub__V3.html) | `023`, `045` | Filter request/project work without conflating their lifecycle. Helpful mobile record view and exact state badges. |
| **F06** · `/requests/new` | [New request](../../ui-designing-client-dashboard/final-product/F06-request-new-form__V1.html) | `041` | Draft a clear brief, category, requirements, budget **in rupees**, timeline and optional confirmed attachments. Separate create from submit for review. |
| **F07** · `/requests/{id}` | [Request detail](../../ui-designing-client-dashboard/final-product/F07-request-details__V3.html) | `024` | Read original brief, attachments, status timeline and linked quote/project; edits, upload and submit only while permitted. |
| **F08** · `/projects` | [Projects list](../../ui-designing-client-dashboard/final-product/F08-projects-list__V3.html) | `014` | Find a studio-provisioned project, status and next action; do **not** offer client project creation. |
| **F09** · `/projects/{id}` tabs | [Project detail](../../ui-designing-client-dashboard/final-product/F09-project-details__V3.html) | `015–020`, `043` | Overview, progress, milestones, deliverables, messages, files and document preview. Distinguish milestone work review, payment eligibility and locked reasons; avoid duplicate activity feeds. |
| **F10** · `/quotes` | [Quotes list](../../ui-designing-client-dashboard/final-product/F10-quotes-list__V1.html) | `021` | Find studio-sent quotes awaiting decision; exclude studio drafts/pending. Show amount, associated request, state and expiry only when returned. |
| **F11** · `/quotes/{id}` | [Quote detail](../../ui-designing-client-dashboard/final-product/F11-quote-details__V1.html) | `022`, `044` | Compare scope, payment schedule, terms and contract preview; accept with explicit terms/legal signature, request changes or decline only in eligible states. Provisioning can remain pending. |
| **F12** · `/messages`, `/messages/inbox`, `/messages/new/direct` | [Messages home](../../ui-designing-client-dashboard/final-product/F12-messages-home__V1.html) | `004–006` | Reach inbox without an unnecessary overview hop; open/resume direct studio support; show unread and empty states. Clients cannot start arbitrary client-to-client DMs. |
| **F13** · `/messages/thread/{id}` | [Thread](../../ui-designing-client-dashboard/final-product/F13-messages-thread__V1.html) | `007`, `038–040` | Project/direct/group conversation, composer, reply/edit, members context. Allow only server-permitted thread controls; focused full-screen mobile thread. |
| **F14** · `/payments` | [Billing center](../../ui-designing-client-dashboard/final-product/F14-billing-center__V1.html) | `009` | Distinguish payable, not-due, processing/verification, settled and disputed; clear project/milestone links. |
| **F15** · `/payments/methods` | [Payment methods](../../ui-designing-client-dashboard/final-product/F15-payment-methods__V1.html) | `011` | View/manage saved methods if available; no invented autopay or debit mandate. |
| **F16** · `/payments/{id}` checkout | [Checkout](../../ui-designing-client-dashboard/final-product/F16-checkout__V3.html) | `010`, `042` | Focus on exact amount and eligibility. Separate online payment from bank/UPI proof, platform account and UTR; do not mark a submitted transfer as paid. |
| **F17** · `/payments/{id}` status | [Payment status](../../ui-designing-client-dashboard/final-product/F17-payment-status__V2.html) | `001–002` | Completed receipt/invoice vs not-due explanation. Add awaiting-verification, failure/retry and processing views based on actual status and `canPay`. |
| **F18** · `/invoices` | [Invoices archive](../../ui-designing-client-dashboard/final-product/F18-invoices-archive__V4.html) | `003` | Read invoice list/details and download authorized PDFs; no empty “download” promises. |
| **F19** · `/notifications` | [Notifications center](../../ui-designing-client-dashboard/final-product/F19-notifications-center__V3.html) | `008` | Time/project grouping, unread count and a deep link to the relevant client record; read/bulk actions only where supported. |
| **F20** · `/profile`, `/profile/edit` | [Profile](../../ui-designing-client-dashboard/final-product/F20-profile-view-edit__V2.html) | `012–013` | See/edit own profile and avatar, with explicit save, validation and privacy distinction. |
| **F21** · `/settings/{account,security,notifications,activity}` | [Settings](../../ui-designing-client-dashboard/final-product/F21-settings__V2.html) | `025–026`, `028–029` | Separate user privacy, security/session/2FA, notification delivery and activity log. Do not use one DTO for both preferences APIs. |
| **F22** · `/settings/files` | [Files](../../ui-designing-client-dashboard/final-product/F22-settings-files__V3.html) | `027`, `034–036` | Media library, shared files, authorized document links, list/grid and safe preview. No generic all-documents endpoint is established in the committed contract. |

Every original screenshot ID `001–045` is accounted for in the table. Those images contain private data; a map is not permission to publish or use their records as fixture content.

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

Related: [API/action map](API-ACTION-MAP.md) · [design direction](DESIGN-DIRECTION.md) · [implementation plan](IMPLEMENTATION-PLAN.md).
