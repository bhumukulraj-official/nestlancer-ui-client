---
name: nestlancer-client-ui
description: >-
  Use for planning, designing, implementing, or reviewing Nestlancer's studio-to-client portal: screens, navigation, responsive components, accessible states, copy, API mapping, request-to-quote-to-project journeys, messaging, payments, documents, and client permissions. Ground work in the project planning docs, private screenshot inventory, historical previews, and verified backend contract. Not for the internal admin console or the public marketing site alone.
---

# Nestlancer client UI — evidence-to-delivery playbook

Use this skill when a request touches the authenticated **client** experience. The directory holding this skill is part of `nestlancer-ui-client`; paths below are relative to that project root. The skill provides a workflow, **not** standing authorization to create application code, use live credentials, submit payments/signatures, copy private records or choose unresolved brand decisions.

## 1. Establish task and scope

1. Identify the requested deliverable: research/decision note, design specification, prototype, code, review or test report. Check whether the requester has authorized implementation or only planning. This handoff began as **planning only**; ask before scaffolding/code if that authorization has not changed.
2. Read `README.md`, `CLAUDE.md` and `docs/DECISIONS.md`. State relevant open decisions before making irreversible stack, branding, route or payment choices. Prefer a question over a silent assumption if a decision blocks the requested work.
3. Identify the client task and actor: client, studio admin, or public visitor. Work on this portal only for the client actor. Do not turn the studio into a freelancer marketplace or expose admin actions simply because an admin template has them.

## 2. Trace the evidence

- **Visual baseline:** `docs/SCREEN-MAP.md` maps 45 original WebP captures under `../ui-designing-client-dashboard/Nestlancer-clients-screenshots/clients/` to the 20 historical `../ui-designing-client-dashboard/final-product/F*.html` previews (families F03–F22). The originals are private; read without reprinting names, amounts, messages or IDs as examples. The previews use sample data and demo-only controls. F01/F02 auth and F23 Explore have no final-product previews.
- **UI inspiration:** `docs/UI-RESOURCE-ANALYSIS.md` distinguishes inspected Satnaing and Chronicle screens/source, locally built TailUI examples, Tailwind docs and **unverified paid** Shadcnblocks descriptions. Borrow interaction patterns, not SaaS semantics, admin permissions or Vue code in a React build.
- **Backend:** `docs/API-ACTION-MAP.md` summarizes the committed mirror at `../nestlancer-api-public/docs/api/openapi-merged.json` and supporting gateway/service DTOs. When an authorized environment exists, reconcile it with the running gateway's **`GET /docs-all-json`** before integration. The spec's server and path entries both include `/api/v1` — never double-prefix. Route presence alone does not confer ownership or client permission.
- **Design intent and sequence:** `docs/DESIGN-DIRECTION.md` gives provisional structure, semantic roles and accessible/responsive expectations; `docs/IMPLEMENTATION-PLAN.md` defines gates and high-risk scenarios. A historical UI research report is historical, not an up-to-date production incident log.

For each proposed control, write an internal trace: **screen → client goal → evidence → method/path → required fields and unit → permitted status/actor → resulting state → loading/empty/error → mobile/keyboard checks**. If any write has no verified client endpoint or guard, mark it **blocked**; don't fake success.

## 3. Apply the Nestlancer client rules

- **Dashboard:** `GET /api/v1/users/dashboard-summary` is a BFF over several services. A failed upstream slice is `null`; show section unavailable and retry, not a zero count.
- **Requests and quotes:** request `budget.min/max` input is in **rupees**; quote/payment amounts often use **paise**. Client quote lists exclude studio `DRAFT`/`PENDING`. Quote acceptance requires `acceptTerms`, legal `signatureName`, ISO `signatureDate`; it may take time to provision the project. Verify client status before showing decline/request-changes actions.
- **Projects and review:** quote-to-project flow currently creates `PENDING_PAYMENT`; `/projects/{id}/sign-contract` is conditional on a genuine `PENDING_CONTRACT` state, not a universal step. Milestone/deliverable review uses specific client endpoints. Do not turn “Approve request” or “Toggle Public” from a demo into general client actions.
- **Payments:** use server `canPay`/lock reason, not a client-side due-date rule. Online checkout needs a verified provider path; offline bank/UPI submission requires exact **integer paise** amount, project/milestone, platform account, transfer reference and **1–5 confirmed media IDs**. Submitted proof is **pending verification**, never an immediate paid receipt.
- **Messaging and documents:** clients can open/resume a **direct studio-support** thread; group creation/member management is admin-only and arbitrary client-to-client messaging is unavailable. Media, request attachments, project deliverables, quote/contract PDFs, payment receipts and invoices have distinct scopes. Do not invent `/documents/mine` from a historical brief.
- **Preferences:** user privacy/notification overrides and notification-delivery channels/quiet hours are different DTOs. The merged OpenAPI appears to misreference the PATCH `/users/preferences` schema; inspect service DTOs and runtime contract before generating types or a settings form.

## 4. Deliver according to authorization

**For planning/design:** supply an evidence-labelled recommendation and map the screen/interaction to actual client capabilities. Show alternatives for unapproved brand, type or stack. Specify desktop/mobile, keyboard/focus, populated/empty/loading/partial/error/pending, and test scenarios without claiming to have built them. Update the relevant planning doc when asked.

**For an explicitly authorized build:** use the approved framework/router and one accessible shadcn primitive family (**Radix or Base UI**); implement semantic tokens rather than copying arbitrary template colors. Keep transport/DTO normalization and UI separate, model server statuses, and use synthetic fixtures. Avoid duplicating the live portal's private data. Re-fetch authoritative state after signature, transfer and payment writes. Do not modify sibling repositories or access production unless explicitly authorized for that environment and operation.

**For a review:** check the source or rendered screen itself, not just file names. Report each issue with screen, evidence, expected behaviour, severity, suggested fix and whether it is verified or inferred. Never report an untested template state or an old production outage as a fresh observation.

## 5. Validation and handoff

- Test **320/390/768/1440 px** and zoom/reflow; no document-level horizontal overflow. Give wide tables a contained, labelled scrolling region or a mobile card treatment; mobile messaging is a focused thread.
- Check keyboard-only navigation, focus management, headings, labels, error messages, reduced motion, non-color status cues, WCAG 2.2 AA contrast and dark-mode pairs if shipped. Avoid inaccessible “disabled with no reason” payment/approval controls.
- Cover at least: dashboard `null` vs zero; filtered quote statuses; valid/invalid signature and delayed provisioning; `PENDING_PAYMENT` vs conditional contract; payment `canPay=false`; proof count 0/1/5/6 and pending verification; direct support allowed/group creation denied; independent preferences DTOs; client-only file access and safe preview failure.
- Prefer unit/contract/browser tests with synthetic fixtures and authorized staging. Never submit real money, signatures, account deletion, live user notifications or other state-changing calls just to validate the UI.
- Conclude with **changed artifacts**, **what was actually checked**, **remaining decisions/risks** and a proposed next step. Do not say a template, prototype or test passed when it was not run.
