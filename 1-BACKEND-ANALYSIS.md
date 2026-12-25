# Nestlancer backend: what the client portal has to work with

Source: `nestlancer-api-public` at commit `b7516e8` (2026-10-04). Everything here comes from code and schema — the same commit the sibling `nestlancer-ui` kit's analysis used, re-verified against `prisma/schema/*.prisma` when this kit was written. Where docs and code disagree, follow the code.

This file is the **client-portal cut**: it leaves out the public site and the studio admin (314 of the 638 gateway handlers are admin-only and out of scope here).

## 1. The product

A client portal for **one studio serving many clients**. It is not a marketplace: two roles exist, `ADMIN` (the studio) and `USER` (the client), and the portal is the `USER` side.

- Money is **INR, stored in paise**. The one exception is the request budget, entered in rupees.
- Time zone is **Asia/Kolkata**. Number format is **en-IN**, for example ₹1,48,000.
- Payment is by **Razorpay**, or by **bank/UPI transfer with proof**, verified by the studio.

### The client's journey

1. The client registers, verifies their email (link lasts 24 hours), and signs in.
2. They write a **request** (title, brief, category, budget range, dates, up to 20 requirements and 10 files) and submit it.
3. The studio reviews it and sends one **quote**: line items, a payment schedule, an expiry date.
4. The client accepts by agreeing to the terms and typing their name as a signature. This creates a **project** and a contract PDF.
5. The client pays the **deposit**. Work starts.
6. For each milestone the studio delivers files; the client approves or asks for a revision; **the next payment opens only after approval**, due 3 days later.
7. At the end the client approves the project, rates it (overall + five scores from 1–5), and can leave a testimonial with publish consent.

## 2. Statuses the portal must show (verified in `prisma/schema/`)

| Item | Enum path | Forward path | Side exits |
|---|---|---|---|
| Request | `request.prisma` `RequestStatus` | DRAFT → SUBMITTED → UNDER_REVIEW → QUOTED → ACCEPTED → CONVERTED_TO_PROJECT | CHANGES_REQUESTED (editable again), REJECTED, CANCELLED, EXPIRED_QUOTE |
| Quote | `quote.prisma` `QuoteStatus` | DRAFT → PENDING → SENT → VIEWED → ACCEPTED | DECLINED, EXPIRED, CHANGES_REQUESTED → REVISED → SENT |
| Project | `project.prisma` `ProjectStatus` | CREATED → PENDING_PAYMENT → IN_PROGRESS → REVIEW → COMPLETED → ARCHIVED | REVISION_REQUESTED, ON_HOLD, PAYMENT_OVERDUE, SUSPENDED, DISPUTED, CANCELLED (PENDING_CONTRACT exists in the enum but no code sets it — do not design for it) |
| Milestone | `progress.prisma` `MilestoneStatus` | PENDING → IN_PROGRESS → REVIEW → COMPLETED → APPROVED | REVISION_REQUESTED, CANCELLED |
| Deliverable | `progress.prisma` `DeliverableStatus` | PENDING → IN_PROGRESS → READY_FOR_REVIEW → APPROVED | REVISION_REQUESTED, (REJECTED via `/progress/deliverables/:id/reject`) |
| Payment | `payment.prisma` `PaymentStatus` | CREATED → PENDING → PROCESSING → COMPLETED | PENDING_VERIFICATION (bank transfer), FAILED, REFUNDED, DISPUTED, CANCELLED |

Labels that need care:

- **Milestone `COMPLETED` means "waiting for your approval"**, not finished. The client has **7 days** to respond; after that it counts as approved. The countdown must be visible.
- A `REVISED` quote **cannot be accepted** until the studio sends it again. Show "Being revised" and hide Accept.
- Payment `PENDING_VERIFICATION` means the studio is checking bank-transfer proof; the client **cannot cancel** during that window.

## 3. Rules that shape screens

**Payments**

- The deposit comes first. A later payment opens only when its milestone is approved, and it is due **3 days** later.
- `GET /payments/projects/:id/milestones` returns the flags the page needs: `isDeposit`, `isLocked`, `lockReason`, `canPay`, `canReviewDelivery`, `canRequestPrePaymentRevision`, `isPaidAndLocked`. **Use these flags; never re-derive the gating in the browser.**
- One Razorpay payment can be ₹1 to ₹10,00,000. Larger instalments need bank transfer.
- Bank transfer needs a reference number and 1–5 proof files, then waits for studio verification.
- If a payment is late: project marked overdue on day 3, **5% late fee on day 7**, project suspended on day 14.

**Approval**

- Two revisions are included by default; further ones cost extra (quote decides).
- Deliverables can be approved **or rejected/revised** via `/progress/deliverables/:id/approve|reject` — the current UI only exposes Approve (fix A4).

**Messages**

- Project chat works in PENDING_PAYMENT, IN_PROGRESS, REVIEW, REVISION_REQUESTED, ON_HOLD and COMPLETED. Otherwise it is closed.
- A client can always message the studio directly. **Only the studio can create groups.**
- Someone removed from a group keeps access to the messages from their time in it.
- Client-to-client messaging is not available (the current UI says so honestly — keep that).

**Files**

- Limits: images 10 MB, documents 20 MB, archives 100 MB, video 500 MB. **SVG is refused.**
- Uploads are virus-scanned; if the scanner is down files are quarantined, so "still checking" and "blocked" states are required.

**Sign-in & account**

- Email must be verified before the first login. 2FA setup returns an `otpauth://` URI — **the frontend must draw the QR code** — and 10 backup codes are shown once.
- An admin can impersonate a client. The portal must show a clear impersonation banner and an exit.

**Forms (field limits from the controllers)**

| Form | Fields and limits |
|---|---|
| Request | Title 5–100, description 20–5,000, one of 10 categories, budget min/max in rupees, start date, deadline, flexible yes/no, up to 20 requirements, up to 10 files |
| Accept quote | Terms checkbox, typed name up to 100, date, optional note up to 1,000 |
| Decline quote | Reason (budget / timeline / scope / other), optional feedback, "send me a revised quote" yes/no |
| Quote changes | List of {area ≤50, request ≤500} + notes ≤2,000 |
| Project approval | Overall rating + five scores 1–5, optional testimonial ≤ some limit with publish consent |
| Bank transfer | Reference number + 1–5 proof files |
| Feedback / revision request | Free text; milestone revision requests note the 2-included budget |

## 4. Pages and their endpoints (all under `/api/v1`)

Success is `{status, data, metadata}`. Errors are `{status:"error", error:{code, message, details, requestId}}` — the error card must surface `requestId`.

| Portal page | Endpoints |
|---|---|
| Dashboard | `/users/dashboard-summary` (one call; any part can come back `null`) |
| Requests | `/requests`, `/requests/:id`, `/requests/:id/submit`, `/requests/:id/attachments` |
| Quotes | `/quotes`, `/quotes/:id`, `/quotes/:id/accept`, `/quotes/:id/decline`, `/quotes/:id/request-changes`, `/quotes/:id/pdf`, `/quotes/:id/contract`, `/quotes/:id/contract/preview` |
| Projects | `/projects`, `/projects/:id`, `/projects/:id/timeline`, `/projects/:id/deliverables`, `/projects/:id/milestones`, `/projects/:id/approve` |
| Milestone review | `/progress/milestones/:id/approve`, `/progress/milestones/:id/request-revision`, `/progress/deliverables/:id/approve`, `/progress/deliverables/:id/reject` |
| Payments | `/payments`, `/payments/stats`, `/payments/projects/:id/milestones`, `/payments/create-intent`, `/payments/confirm`, `/payments/platform-accounts`, `/payments/bank-transfer/submit` |
| Invoices & documents | `/invoices`, `/invoices/:id/download`, `/documents/mine` |
| Messages | `/messages/conversations`, `/messages/threads/:id/messages`, `/messages/projects/:id`, `/messages/search`, `/messages/unread-count` |
| Notifications | `/notifications`, `/notifications/read-all`, `/notifications/preferences` |
| Settings | `/users/profile`, `/users/avatar`, `/users/sessions`, `/users/2fa/*`, `/users/data-export`, `/users/delete-account` |

**Live updates** (Socket.IO, token in the handshake): `message:new`, `typing:indicator`, `conversation:view`, `notification:new`, `progress:updated`.

**Full request/response shapes:** the sibling repo `ui-designing-client-dashboard/backend-api-swagger/` holds OpenAPI specs per service (`requests.openapi.json`, `quotes.openapi.json`, `payments.openapi.json`, `progress.openapi.json`, `messaging.openapi.json`, `notifications.openapi.json`, `users.openapi.json`, `media.openapi.json`, plus `gateway.openapi.json`). The agent must read the relevant spec before building each family.

## 5. What the API cannot do yet (the UI must not pretend)

| The portal should not show | Why |
|---|---|
| Progress bars or amounts in the project **list** | `/projects` returns only id, title, status, created date. Per-project progress needs one extra call |
| An "Upcoming events" widget | The API always returns an empty list |
| "Dispute this payment" for clients | Needs a completed payment + Razorpay dispute ID. Offer "Report a problem" that opens a message |
| Scheduled posts, blog tag/author pages | Backend gaps (public-site concern, listed for completeness) |
| Anything saying "escrow" | No escrow exists in the code |

## 6. Backend problems worth fixing (portal-relevant)

I changed nothing in the repo. Ordered by how much they matter to a client:

| # | Problem | Where |
|---|---|---|
| 1 | **Any signed-in user can listen to another client's chat or project updates** if they know the ID — socket join only checks login | `ws-gateway/src/gateways/messaging.gateway.ts:71`, `project.gateway.ts:65` |
| 2 | **Late fees cannot be collected by Razorpay** — the fee raises the amount, but checkout demands the original milestone amount | `payment-enforcement.service.ts:191`, `payment-intent.service.ts` |
| 3 | Email-verification and 2FA-session tokens use `Math.random()` (predictable) | `registration.service.ts:40`, `email-verification.service.ts:96`, `login.service.ts:131` |
| 4 | An account can be deleted without a password if the request omits it | `services/users/src/services/account.service.ts:24` |
| 5 | The invoice PDF prints the wrong due date (request day instead of +3 days) | `document-processor.service.ts`, `generateInvoicePdf` |
| 6 | Deleting a quote is permanent with no status check, even for an accepted one | `quotes.admin.controller.ts` |

**Recommended handling** (questionnaire §28): build the portal UI to work around these, and file backend fixes separately — do not mix the two jobs.

## 7. The frontend you already have

`nestlancer-frontend-public` is a working monorepo — Next.js 14, React 18, Tailwind 3, with a typed API client generated from this backend. Its `apps/web` is the client portal; most pages above already exist.

What holds the portal back visually (from the research report in the sibling repo):

- **Raw hex cards** (`bg-white border-gray-200/80`) instead of tokens — breaks dark mode, drifts from `--border`.
- **Three competing palettes** inside one app (blue ramp, violet accent, auth teal).
- **Badge contrast** fails WCAG AA (full-saturation hues on 12% tints).
- **Type scale** tops out at a 24px H1 — reads like an internal tool, not a premium portal.
- **Six data tables with no mobile treatment.**
- ⌘K palette ships actions clients cannot use ("New project", "New direct message").

The full audit, the C1–C20 CHANGE list, the A1–A15 ADD list and the KEEP list live in `ui-designing-client-dashboard/reports/NESTLANCER_CLIENT_PORTAL_UI_RESEARCH_REPORT.md` — `design/PROMPT.md` §8 binds the redesign to them.
