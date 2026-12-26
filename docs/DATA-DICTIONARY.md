# Synthetic data dictionary and linked journeys

**Primary input:** [`design/fixtures/client-demo.json`](../design/fixtures/client-demo.json) · **shape:** [`client-demo.schema.json`](../design/fixtures/client-demo.schema.json) · **checks:** `npm run validate` (and `npm run validate:spec-only` before implementation). This file is a **design fixture**, not a captured client account, backend response or license to call production. It is frozen at **26 December 2026**, `Asia/Kolkata`, currency `INR`. The target implementation is an all-page fixture-driven prototype with **no live API**.

## Inventory and join keys

| Collection | Count | Primary link(s) | Used by |
| --- | ---: | --- | --- |
| `client` | 1 | `id=demo-client`, role `CLIENT`; address is `example.invalid`, phone is zeros. | Shell, profile and account context. |
| `requests` | 7 | `quoteId?`, `projectId?`; budgets are `budgetMinRupees`/`budgetMaxRupees`. | F03, F05–F07, F10–F11. |
| `quotes` | 5 | `requestId`, `projectId?`; `lineItems` and `schedule` reconcile to `totalPaise`. | F03, F07, F10–F11. |
| `projects` | 4 | `quoteId`, `nextPath` internal route, `progress` 0–100. | F03, F08–F09, F12–F14, F16–F18, F22. |
| `milestones` | 10 | `projectId`, ordered `order`; *work* stage, not invoice. | F09 and checkout context. |
| `deliverables` | 5 | `projectId`, `milestoneId`, `fileId`. | F03, F09, F19, F22. |
| `payments` | 9 | `projectId`, `milestoneId?`, `amountPaise`, `canPay`, `lockReason`. | F03, F09, F14–F17. |
| `invoices` | 5 | `projectId`, `paymentId`, `amountPaise` matches linked payment. | F18 and payment context. |
| `threads` / `messages` | 4 / 8 | `thread.projectId?`, `message.threadId`. | F03, F12–F13. |
| `notifications` | 8 | `path` is an internal screen or record route; `read` is local state. | F03, F19, shell unread. |
| `files` | 9 | `projectId?`; metadata only, **no binary file**. | F09, F11, F17–F18, F22. |
| `activity` | 5 | `id`, `kind`, `at`. | F21 activity. |
| `preferences` | 1 object | `user.privacy`/`user.notifications` separate from `delivery.channels`/`quietHours`. | F20–F21. |

All record IDs are unique across collections; foreign keys must resolve. The schema describes **this snapshot's shape/enums only**, not the full OpenAPI contract. Add new statuses through an explicit mapping rather than treating the schema's enum list as exhaustive server truth.

## Journey graph — named test anchors

```text
req-community (QUOTED)
    └── quote-community (VIEWED; review/acceptance example)
         └── no project yet: accepted locally ≠ provisioned project

req-booking → quote-booking (ACCEPTED) → proj-booking (PENDING_PAYMENT)
    ├── pay-booking-deposit (CREATED, canPay=true; eligible checkout)
    ├── pay-booking-attempt (FAILED; not a charge)
    └── inv-booking (OPEN)

req-storefront → quote-storefront (ACCEPTED) → proj-storefront (IN_PROGRESS)
    ├── ms-storefront-design (READY_FOR_REVIEW)
    ├── del-storefront-ui (READY_FOR_REVIEW) → file-storefront (metadata)
    ├── pay-storefront-deposit (COMPLETED)
    └── pay-storefront-design (CREATED, canPay=false, explanatory lockReason)

req-ops → quote-ops (ACCEPTED) → proj-ops (REVIEW)
    ├── del-ops-report (READY_FOR_REVIEW)
    └── pay-ops-reporting (PENDING_VERIFICATION; proof is not settlement)

req-identity → quote-identity (ACCEPTED) → proj-identity (COMPLETED)
    └── paid invoice / final file metadata

thread-support (DIRECT studio support; no peer DM)
thread-storefront, thread-ops (PROJECT)
thread-group (GROUP; studio-managed)
```

`req-brand` is submitted and awaits studio response; `req-onboarding` is a draft. These support list filters and truthful no-action states. `note-quote` links to `/quotes/quote-community`; `note-design` links to `/projects/proj-storefront?tab=deliverables`. Search indexes only existing synthetic records and screen routes.

## Money, dates and status rules

- Fields ending **`Paise`** are non-negative **safe integers**: `₹28,800.00` is `2_880_000` paise. Divide by 100 **once**, at display. `quote.totalPaise = sum(lineItems.amountPaise) = sum(schedule.amountPaise)` in every fixture quote. Invoice amount matches its payment.
- Request `budgetMinRupees` and `budgetMaxRupees` are entered and stored in **rupees**, not converted through the paise formatter. Validate ordered, positive values on submission.
- Date-only fields are `YYYY-MM-DD`; timestamps have an offset. Display with `en-IN` and `Asia/Kolkata`. Do not derive real deadlines or payment eligibility from the frozen `asOf` value.
- `payment.canPay` is **server-owned in production**. Fixture `CREATED + canPay=true` is payable; `CREATED + false` is not due/locked with `lockReason`; `PENDING_VERIFICATION` is neither paid nor payable; `COMPLETED` can reveal a receipt only when a real authorized document exists. Due date alone is not permission.
- Client quote lists omit studio `DRAFT`/`PENDING`; the fixture contains client-visible `VIEWED` and `ACCEPTED` examples. Legal acceptance in production also requires `acceptTerms`, `signatureName`, `signatureDate` and authoritative status refresh.
- `null` relationship IDs mean “not yet linked.” In a real dashboard-summary response, **null upstream slice means unavailable**, not zero. A true empty array and a partial outage need different UI.
- Notification `path` and project `nextPath` are **internal** routes. Never turn a path or file name into an unscoped download URL.

## Prototype-only mutations for the next agent

If the next agent implements interactivity, keep a copy of this fixture **in memory per browser tab**; refresh/reset returns to the frozen baseline. Label every mutation “Demo only — no API call” and offer a visible reset. Suggested local effects:

| Interaction | Safe local effect | Explicit non-effect |
| --- | --- | --- |
| Save/submit a request | Add `req-demo-*` as draft/submitted after appropriate validation. | No message to studio, attachment confirmation or project creation. |
| Accept a quote | Move the sample quote to `ACCEPTED`; show provisioning **pending** if `projectId=null`. | No legally binding signature or automatic settled project. |
| Review a deliverable | Change that **deliverable** status in sample state. | Do not silently approve a milestone or unlock a payment. |
| Submit sample transfer proof | Require sample account/reference and 1–5 **generated placeholders**; mark payment `PENDING_VERIFICATION`, `canPay=false`. | No real payee, UTR upload, bank transfer or paid receipt. |
| Reply/mark read/profile/preferences | Mutate only matching synthetic thread, notification, profile or preference domain. | No real notification, security operation, session or external communication. |

The screenshots reflect an exploratory in-memory render; **its source code is intentionally not in this archive**. Do not reverse-engineer a backend DTO or authorization rule from a pixel or a local effect.

## Derived review states (not additional private fixtures)

Create small, **in-memory transformations of this baseline** during implementation so the canonical fixture stays deterministic:

1. Filter a list to zero matches vs provide a genuinely empty collection; make both readable and recoverable.
2. Set one dashboard-summary slice to `null` and keep other slices intact; show “temporarily unavailable” for the null slice, not `0`.
3. Start with an expired or server-ineligible quote and hide legal acceptance; test 409 stale acceptance separately.
4. Use `pay-storefront-design` for a locked payment, `pay-booking-deposit` for payable, `pay-ops-reporting` for verification pending, `pay-storefront-deposit` for completed and `pay-booking-attempt` for failed.
5. Test 0, 1, 5 and 6 confirmed proof IDs **at the validation boundary**, plus wrong paise amount, absent account and empty UTR. The fixture's placeholder UI is not a media service.
6. Test file metadata without binary, download 403/expired URL, empty project files and unsupported MIME type. Never use another client's file.

No credentials, real client IDs, bank information, screenshots or signed documents should be added to the fixture or test log. For future API work, first reconcile the running gateway's authorized `GET /docs-all-json` with the committed mirror in [API-ACTION-MAP.md](API-ACTION-MAP.md).
