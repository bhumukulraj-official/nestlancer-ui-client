# Refs — the current-UI baseline and where the deeper evidence lives

## 1. Screenshots (in this folder, `screenshots/`)

45 full-page captures of the **current** client portal — the baseline this kit redesigns. Full-resolution WebP; every family has at least one. Do not modify them.

| Family | Screenshots |
|---|---|
| F03 Dashboard Overview | `030-dashboard-inbox-panel`, `031-dashboard-pay-now-panel`, `032-dashboard-projects-panel`, `033-dashboard-quotes-panel` (+ `006-notifications` for header state) |
| F04 Global search / ⌘K | `037-global-search-client-dialog` |
| F05 Requests Work Hub | `023-requests`, `045-requests-projects-view` |
| F06 Request new form | `041-new-request-form` |
| F07 Request details | `024-requests-details` |
| F08 Projects list | `014-projects` |
| F09 Project details + tabs | `015-projects-details`, `020-…-progress`, `019-…-milestones`, `016-…-deliverables`, `018-…-messages`, `017-…-files` |
| F10 Quotes list | `021-quotes` |
| F11 Quote details | `022-quotes-details`, `044-quote-awaiting-acceptance-and-signature` |
| F12 Messages home | `004-messages`, `005-messages-inbox`, `006-messages-new-direct` |
| F13 Messages thread | `007-messages-thread-details`, `039-…-group-members-panel`, `040-…-reply-composer`, `038-…-edit-message-form` |
| F14 Billing Center | `009-payments`, `010-payments-details` |
| F15 Payment methods | `011-payments-methods` |
| F16 Checkout | `042-payment-details-bank-and-upi-transfer` |
| F17 Payment status | `001-payment-details-completed-payment`, `002-payment-details-not-due-yet` |
| F18 Invoices | `003-invoices` |
| F19 Notifications | `008-notifications` |
| F20 Profile | `012-profile`, `013-profile-edit` |
| F21 Settings | `025-settings-account`, `026-settings-activity`, `028-settings-notifications`, `029-settings-security` |
| F22 Settings · Files | `027-settings-files`, `036-files-list-view`, `034-files-archive-preview-dialog`, `035-files-file-actions-menu`, `043-project-files-document-preview-dialog` |

## 2. Deeper evidence in the sibling repo (`ui-designing-client-dashboard/`)

Read these before building each family — they are the binding sources for features, wording and counts:

| Evidence | Path | Use |
|---|---|---|
| 57 HTML snapshots (real DOM) | `nestlancer-client-pages-html/` (`00a-login` … `45-dashboard-mobile-viewport`) | Exact labels, counts, states — including tabs and mobile (`45-`) and dark (`06-`) |
| Research report | `reports/NESTLANCER_CLIENT_PORTAL_UI_RESEARCH_REPORT.md` | The C1–C20 CHANGE list, A1–A15 ADD list, KEEP list, benchmark patterns (§6 binds the redesign) |
| Swagger specs | `backend-api-swagger/*.openapi.json` | Request/response shapes per service: `requests`, `quotes`, `payments`, `progress`, `projects`, `messaging`, `notifications`, `users`, `media`, `gateway` (envelope), + `docs.html` viewer |
| Family prompts (prior lab) | `client-portal-prompts/F03…F23.md` | Per-family baselines and craft notes — informative, not binding; this kit's `PROMPT.md` §5 wins |
| Lab winners | `final-product/_internal/WINNERS.json` + `final-product/*.html` | The previously-winning designs (Verdict Hero, Attention Queue, Grouped-by-Entity) — study for craft, do not copy markup |

## 3. Backend truth

`nestlancer-api-public` @ `b7516e8`: Prisma enums, services and workers. `1-BACKEND-ANALYSIS.md` in this kit is the client-portal digest; when it and the Swagger disagree, trust the OpenAPI spec, then the code.

## 4. Content lock

Names (Ananya Iyer, Priya Nair, Karthik Menon, Riya Kapoor, Vikram Shetty), titles ("Corporate LMS for 200 Employees", "UPI Switch Integration Layer", "Razorpay Settlement Reconciliation Engine", "Malayalam–English Bilingual CMS", "Blockchain-Based Skill Credential Platform", "Checkout UI polish for storefront") and all amounts come from the screenshots and are pinned in `fixtures/client-dataset.json`. The redesign changes composition, hierarchy and style — never the story.
