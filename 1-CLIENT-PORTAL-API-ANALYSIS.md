# Nestlancer client portal — what the UI has to work with

> Source: `nestlancer-api-public` (production NestJS monorepo: 1 gateway, 1 WS gateway, 16 domain
> services, 10 workers). Everything below is the **client-role** surface only — what a signed-in
> client (the studio's customer) can see and do. Studio-admin screens are out of scope for this brief.
> Where the docs and code disagree, the code wins.

## 1. The product in one paragraph

A **client portal for one studio serving many clients**. Two roles exist — `ADMIN` (the studio) and
`USER` (the client) — and the code keeps to a single admin. Money is **INR, stored in paise**; the
request budget is entered in rupees. Time zone is **Asia/Kolkata**; number format **en-IN**
(e.g. `₹1,48,000`). Payments are **Razorpay**, or **bank/UPI transfer with proof**.

### The main journey (this is the spine of the dashboard)
1. Client registers, verifies email, signs in.
2. Writes a **request** (brief, category, budget, dates) → submits.
3. Studio reviews → sends one **quote** (line items, payment schedule, expiry).
4. Client **accepts** by agreeing to terms + typed-name signature → creates a **project** + contract PDF.
5. Client pays the **deposit** → work starts.
6. Each **milestone**: studio delivers files → client **approves** or requests a revision → next payment opens.
7. At the end the client approves the project, rates it, can leave a testimonial (with consent to publish).

## 2. Statuses the UI must show (and the traps)

| Item | Path | Side exits |
|---|---|---|
| Request | Draft → Submitted → Under review → Quoted → Accepted → Converted to project | Changes requested (editable), Rejected, Cancelled, Quote expired |
| Quote | Sent → Viewed → Accepted | Declined, Changes requested → Revised → Sent, Expired |
| Project | Pending payment → In progress → Review → Completed → Archived | On hold, Revision requested, Payment overdue, Suspended, Disputed, Cancelled |
| Milestone | Pending → In progress → Completed (waiting for client) → Approved | Revision requested, Cancelled |
| Payment | Created → Pending → Processing → Completed | Pending verification (bank), Failed, Refunded, Disputed, Cancelled |
| File | Pending → Processing → Ready | Failed, Quarantined |

**Labels that need care**
- **Milestone `COMPLETED` = "waiting for your approval"**, not finished. Never show a green check as if done.
- A **`REVISED` quote cannot be accepted** until the studio sends it again. Show "Being revised", hide Accept.
- `PENDING_CONTRACT` exists in the enum but nothing in code sets it — do not display it.

## 3. Rules that shape the screens

**Payments**
- Deposit comes first. A later payment opens **only when its milestone is approved**, and is **due 3 days later**.
- `GET /payments/projects/:id/milestones` returns the flags the page needs — use them, don't re-derive in the browser:
  `isDeposit`, `isLocked`, `lockReason`, `canPay`, `canReviewDelivery`, `canRequestPrePaymentRevision`, `isPaidAndLocked`.
- One Razorpay payment = ₹1 to ₹10,00,000. Larger instalments need bank transfer.
- Bank/UPI transfer needs a reference number + 1–5 proof files, then **waits for the studio to verify**; the client cannot cancel during that window. Design an explicit **"Awaiting verification"** state.
- Late: project marked overdue on day 3, **5% late fee on day 7**, suspended on day 14. (Note: the fee cannot actually be collected online today — see §5 — so show it honestly, don't pretend it's paid.)

**Approvals**
- Client has **7 days** to respond; after that the milestone counts as approved. **The countdown must be visible.**
- Two revisions included by default; further ones cost extra.

**Messages**
- Project chat is open only in statuses: Pending payment, In progress, Review, Revision requested, On hold, Completed. Otherwise closed.
- A client can **always** message the studio directly. Only the studio creates groups.
- Someone removed from a group keeps access to messages from their time in it.

**Files**
- Limits: images 10 MB, documents 20 MB, archives 100 MB, video 500 MB. **SVG is refused.**
- Uploads are virus-scanned. If the scanner is down, files are **quarantined** → "still checking" and "blocked" states are required.

**Sign-in / account**
- Email must be verified before first login (link lasts 24h).
- 2FA setup returns an `otpauth://` URI, not a picture — the frontend draws the QR.
- 10 backup codes shown once.
- An admin can impersonate a client → the portal must show a clear banner + exit.

## 4. Client-role endpoints (the real map)

All paths under `/api/v1`. Success `{status, data, metadata}`; errors `{status:"error", error:{code,message,details,requestId}}`.
Socket.IO (token in handshake): `message:new`, `typing:indicator`, `conversation:view`, `notification:new`, `progress:updated`.

| Area | Endpoints |
|---|---|
| Dashboard | `GET /users/dashboard-summary` — **any field may be `null`** |
| Requests | `/requests`, `/requests/:id`, `/requests/:id/submit`, `/requests/:id/attachments` |
| Quotes | `/quotes`, `/quotes/:id`, `/quotes/:id/accept`, `/decline`, `/request-changes`, `/pdf`, `/contract`, `/contract/preview` |
| Projects | `/projects`, `/projects/:id`, `/timeline`, `/deliverables`, `/milestones`, `/projects/:id/approve` |
| Milestone review | `/progress/milestones/:id/approve`, `/request-revision`, `/progress/deliverables/:id/approve`, `/reject` |
| Payments | `/payments`, `/payments/stats`, `/payments/projects/:id/milestones`, `/payments/create-intent`, `/payments/confirm`, `/payments/platform-accounts`, `/payments/bank-transfer/submit` |
| Invoices / documents | `/invoices`, `/invoices/:id/download`, `/documents/mine` |
| Messages | `/messages/conversations`, `/messages/threads/:id/messages`, `/messages/projects/:id`, `/messages/search`, `/messages/unread-count` |
| Notifications | `/notifications`, `/notifications/read-all`, `/notifications/read-selected`, `/notifications/preferences` |
| Account | `/users/profile`, `/users/avatar`, `/users/sessions`, `/users/sessions/:id`, `/users/2fa/*`, `/users/data-export`, `/users/delete-account` |

## 5. What the API cannot do yet (anti-invention ledger)

| Do NOT show as real | Why | What to do instead |
|---|---|---|
| Progress bars / amounts in the project list | `/projects` returns only id, title, status, created date | Show status + link to detail; load amounts on the detail call |
| "Upcoming events" widget | API always returns an empty list | Omit, or label as "planned / not yet available" |
| "Dispute this payment" for clients | Needs a completed payment + a Razorpay dispute ID | Offer **"Report a problem"** → opens a message to the studio |
| Blog tag / author pages inside the portal | Filter lowercases tags but compares to "TypeScript"; author list empty | Out of portal scope; don't link |
| Server-health gauges / SLA % | Fixed values in code; no client SLA | Status line only, no percentages |
| Anything saying "escrow" | No escrow exists in code | Remove the claim |
| Collecting late fees online | Checkout demands original milestone amount; fee record is dropped | Show the fee as "applied" but explain it's settled with the studio, don't fake a paid state |
| Org switching / SSO / SCIM / seats / invites | Only `auth` login + `verify-2fa` exist | **Do not design these** — they belong to the prior over-engineered attempt |

## 6. Backend risks worth knowing (read-only here)

The ws-gateway join only checks login, not ownership — a signed-in user could in theory listen to another
client's socket room if they know the ID. The portal UI should **never surface other clients' IDs or room
names**, and should treat socket events as untrusted (validate against the REST response). Full list of
backend issues lives in `nestlancer-ui/1-BACKEND-ANALYSIS.md §7`; none are fixed here — this brief is
front-end only.

## 7. The frontend you already have

`nestlancer-frontend-public` is a working monorepo (Next.js 14, React 18, Tailwind 3) with a typed client
generated from this backend and three apps: `landing`, `web` (client portal), `admin`. Most client screens
above already exist but carry four mismatched looks (shared violet, public teal, client blue, admin teal).
The Deep Teal Studio tokens in `design/COLOR-SYSTEM.md` are the agreed brand direction; this brief makes the
**client portal** the first surface to fully adopt them.
