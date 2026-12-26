# Implementation plan — downstream prototype, then gated production integration

**Current handoff: specifications only.** The requester selected a **future 20-family fixture prototype** and **refined portal blue**; implementation instructions for the next agent are in [BUILD-BRIEF.md](BUILD-BRIEF.md). This archive has **no frontend application**. The numbered P0–P7 phases below are the **later production/integration path**, not prerequisites for the no-API fixture prototype and not evidence that staging, a test suite, API integration or final brand approval exists. No live payments/signatures, production calls or sibling-repository edits are authorized by this archive.

## Order of work and exit gates

| Phase | Work | Deliverable / exit criterion | Dependency |
| --- | --- | --- | --- |
| **P0 · Decision and privacy gate** | Confirm portal palette/font, navigation, light/dark launch scope, framework/router/primitive family, first-release screens, staging access and synthetic fixture policy. Review paid-kit license only if considering its use. | [DECISIONS.md](DECISIONS.md) entries updated with explicit approvals, not guesses. One chosen design direction and one chosen component primitive family. | Stakeholder answers; no code. |
| **P1 · Contract and lifecycle reconciliation** | With authorization, compare runtime `GET /docs-all-json` with the committed mirror; inspect gateway + service guards/DTOs; trace request → quote → project → review → payment; settle preferences schema discrepancy, milestone-route aliases and files/library composition. Define read/write capabilities by record status. | Route/action matrix in [API-ACTION-MAP.md](API-ACTION-MAP.md) corrected where needed, typed response/status notes, synthetic fixture set and an explicit list of unsupported controls. No client action mapped to admin-only endpoints. | Authorized non-production API; no real client records. |
| **P2 · Design specification and review** | Specify semantic tokens and light/dark variants if approved; create component specs for shell, next-action queue, badges, table/card alternatives, form, signature, upload, message, payment status and document fallback. Design F03, F07, F11, F09, F13 and F16 as representative workflows before expanding. | Approved desktop/mobile/keyboard states, contrast checks and copy for populated, empty, loading, partial error and pending states. All 20 families and missing auth/Explore scope addressed. | P0 brand/IA choices, P1 capability map. |
| **P3 · Application foundation** | **Only after explicit build authorization:** scaffold the approved framework, router and primitive family; create accessible shell/auth boundary, semantic tokens, API transport, response/error handling and synthetic fixtures. Keep private auth state out of public URLs/logs. | Reproducible local dev build; route guards, loading/unauthorized screens, responsive shell, test runner and lint/type checks running. No premature copied template admin features. | P0–P2. |
| **P4 · Work journey** | Build request list/intake/detail, quote list/detail, legal accept/request-changes/decline and project provisioning wait. Follow with project overview, progress, milestones, deliverable review and scoped files. | Client can follow the journey with synthetic data and authorized staging tests. Request budget units, quote signature fields, pending provisioning and distinct milestone/deliverable decisions verified. | P1 endpoints/status model, P3 foundation. |
| **P5 · Communication and attention** | Build direct support/project inbox/thread, notification center and deep links from “Awaiting you.” Treat group creation/member management as admin-only. | Direct support works for a test client where allowed; inaccessible threads fail safely; mobile focus/scroll/read states and unread count consistent. | P3, project access model. |
| **P6 · Money, documents and account** | Integrate eligible online checkout or offline transfer flow (choose pathway); payment status and invoices; saved methods if supported; media/PDF library; profile, security, privacy and notification-delivery settings. | On staging only: ineligible payment cannot be initiated, offline proof requires 1–5 confirmed media IDs + exact paise amount/platform account/UTR, pending verification differs from Paid. User and notification preferences save independently. | Explicit payment/provider approval, P1 gating, P3 foundations. |
| **P7 · Release readiness** | Component/contract tests, unit tests for money/status transforms, browser journeys, accessibility/mobile QA, security/privacy review, failure/latency testing, telemetry without private payloads, handoff docs and regression check against approved baseline. | Evidence-backed sign-off; no route presents an unauthorized or dead-end action; rollback/support plan agreed. | Prior phases and authorized test environment. |

Phases may be split into releases (e.g. read-only project/quote overview first; legal/payment writes after further verification). Do not interpret sequence as a delivery date or commitment to implement every feature.

## Traceability required for each screen

Keep a small acceptance row in work tickets/PRs: **screen → user goal → screenshot/prototype reference → method/path → response fields/status/capability → visible CTA → empty/loading/error/partial states → mobile/keyboard test → evidence link**. If an action has no verified client endpoint or legal status, mark **Blocked** and remove the interactive affordance from the release. [SCREEN-MAP.md](SCREEN-MAP.md) and [API-ACTION-MAP.md](API-ACTION-MAP.md) seed those rows.

### Minimum high-risk scenarios to exercise

| Scenario | Expected behaviour |
| --- | --- |
| Dashboard summary has one failed upstream slice | Other sections render; failed section says unavailable/retry, not 0 or “no activity.” |
| Quote list returns only client-visible statuses | No studio `DRAFT`/`PENDING` rows; accepting a quote requires explicit terms/legal name/date; pending provisioning remains visible instead of fake project success. |
| Project is `PENDING_PAYMENT` | Deposit/eligibility path is offered if allowed; no unconditional second contract signature. A genuine `PENDING_CONTRACT` record can reveal the conditional contract action if validated. |
| Milestone approved vs deliverable rejected | Distinct, correct client endpoint/status transition; timeline refreshes after mutation; stale 409 is explained and refetched. |
| Payment `canPay = false` | Show lock reason and link to prerequisite; do not expose live checkout based on a date-only heuristic. |
| Bank/UPI proof | Validate 0, 1, 5 and 6 media IDs; reject wrong paise amount/invalid account/empty UTR; don't claim Paid when backend is `PENDING_VERIFICATION`. Retry after admin rejection only when permitted. |
| Message direct vs group | Client opens default support thread without arbitrary peer; cannot create group, add/remove members or operate on another client's thread. |
| Preferences shape drift | User privacy/notification overrides are distinct from delivery channels/quiet hours; stop and reconcile the OpenAPI mismatch rather than sending one DTO to both. |
| Media and downloads | Access limited to own/shared resources; signed documents only when ready; unsupported file preview offers safe open/download fallback. |
| Auth/session/2FA | Expiry, reauth, session termination, backup-code handling and dangerous actions handled without exposing tokens or personal data. |

### Per-screen completion checklist

- **Functional:** real client capability, explicit waiting state, accurate copy/amount/status, no prototype-only data or actions.
- **Data:** preserve source units (rupees vs paise), ownership, server truth and partial failures; de-duplicate requests on retry and avoid double-submitting payments/signatures.
- **Responsive:** run **320/390/768/1440 px** checks; record cards or contained scrolling; no document-level horizontal overflow; usable long names, currency and PDFs.
- **Accessible:** keyboard flow and focus return, skip navigation, sensible headings/labels, error summary, status non-color cues, appropriate contrast, zoom/reflow and reduced motion; check dark theme separately if shipping.
- **Secure/private:** no source screenshot PII copied to code, fixtures, docs, logs, telemetry or public preview. All sensitive URLs scoped and short-lived as appropriate; server guards remain authoritative.
- **Tested:** unit/integration tests for transforms/guards, component state checks and browser flow tests with synthetic fixtures; manual authorized staging smoke test for consequential writes.

## Risks and decision points

- **Runtime contract divergence:** the 532-path mirror can be stale and contains at least one suspicious preferences schema reference. Reconcile before generating types and before any payment or signature integration.
- **Brand split:** historical blue portal versus proposed teal/navy marketing palette; neither is an approval. The color decision changes tokens, contrast and potentially dark mode, so make it early.
- **Template mismatch:** Satnaing/Chronicle are SaaS/admin demos; TailUI is Vue; Shadcnblocks paid demo was not inspected. Borrow interface principles, not permissions or fabricated endpoint behaviours.
- **Legal/payment trust:** legal acceptance, transfer proof and provider callbacks need careful validation, server-owned state and honest processing messages. A local preview cannot certify them.
- **Historical observations:** the older Nestlancer UI research reported outages and contrast issues at capture time. Re-test in a newly authorized environment before describing them as current incidents.
- **File-library API gap:** media and generated PDFs exist separately; no all-documents listing is proven. A truthful composite UI may need a backend change; block or narrow the screen if necessary.

**Next action for the owner:** give this handoff archive and [BUILD-BRIEF.md](BUILD-BRIEF.md) to the implementation agent for the selected **no-API, 20-family fixture prototype**. Keep production palette/auth/stack/runtime decisions in [DECISIONS.md](DECISIONS.md) open until a separate authorized integration project; no staging or production change is made here.
