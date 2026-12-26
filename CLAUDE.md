# Nestlancer client portal — project instructions

This directory is a **planning-only** handoff as of 26 December 2026. It contains no frontend application. The owner authorized these documents and a project-local Claude skill, **not** scaffolding, production API calls, payment/signature submission or edits to sibling repositories. For a new build task, confirm its scope and resolve relevant decisions first. Start with `README.md` and `docs/DECISIONS.md`; use the task playbook in `.claude/skills/nestlancer-client-ui/SKILL.md` when working on portal UX, code or review.

## Product and authority

- Nestlancer is **one studio with client accounts**, not a freelancer marketplace or a multi-workspace SaaS admin. The client journey is request → studio quote → legal acceptance → deposit → project/milestones/deliverables → review/revisions → payment/completion. Never transplant admin-only actions from example dashboards.
- **Evidence order:** authorized runtime `GET /docs-all-json` → checked-in `../nestlancer-api-public/docs/api/openapi-merged.json` + gateway/service guards and DTOs → 45 private screenshots in `../ui-designing-client-dashboard/Nestlancer-clients-screenshots/clients/` → historical HTML and `final-product/F03–F22` previews → inspected external UI patterns → unverified vendor claims. Note where a source is historical or unverified.
- The committed OpenAPI has paths **already containing `/api/v1`**; `servers.url` also contains `/api/v1`. Avoid double prefixing. No running gateway access has been established in this project. Treat read and write permissions as record-state and server-guarded, not inferred from a URL or mockup.
- Portal palette/font/framework/primitive family/navigation and release scope are **open** in `docs/DECISIONS.md`. The upgraded blue previews and proposed teal/navy marketing color system are not approved portal brand selections. Choose **Radix or Base UI**, not a blind mixture, when implementation is authorized.

## Non-negotiable client flow rules

- Dashboard summary `null` slice means unavailable, **not** zero. Request budget input is **rupees**; quote/payment amounts require endpoint-specific **paise** handling.
- Client quote lists exclude studio `DRAFT` and `PENDING`. Quote acceptance needs `acceptTerms`, legal `signatureName`, ISO `signatureDate`; provisioning can be pending. Current project provisioning starts at `PENDING_PAYMENT` — no unconditional second signature.
- Payment UI follows server `canPay`/lock signals. Offline transfer requires correct paise amount, platform account, UTR/reference and **1–5 confirmed proof media IDs**; submission can be `PENDING_VERIFICATION` and is **not** Paid.
- Client may open/resume a direct support thread; creating/managing group threads is admin-only. Generic “Approve request,” “Toggle Public” and “New project” prototype actions have no general client permission. Use specific milestone/deliverable/project endpoints after verifying status guards.
- `users/preferences` and `notifications/preferences` have distinct service DTO shapes; the merged spec appears to misreference the former's PATCH schema. Never send one DTO to both without runtime reconciliation. There is no proven consolidated `GET /documents/mine` in the checked-in contract.

## Working discipline

1. Read `docs/SCREEN-MAP.md`, `docs/API-ACTION-MAP.md`, `docs/UI-RESOURCE-ANALYSIS.md` and `docs/DESIGN-DIRECTION.md` as relevant; inspect actual source/route/DTO before promising a control.
2. Protect the original screenshots: do not publish or copy identifying client/admin data into fixtures, mockups, logs or answers. Use synthetic, non-identifying examples. Keep tokens, credentials and payment proofs out of workspace files.
3. State what was **verified, proposed, blocked or unknown**. A demo/local preview action is not proof of backend integration; Shadcnblocks paid UI was not inspected. Do not treat historical outage reports as current production health.
4. For authorized implementation later, test populated/empty/loading/partial/error/pending states; keyboard/focus/contrast/reduced motion; **320/390/768/1440 px** and zoom; client ownership/authorization and stale-response handling. Do not mark a signature/payment settled optimistically.
5. Before finishing, list changed files, validation performed and unresolved approvals. Update relevant planning docs when a real decision or runtime-contract correction is confirmed. Do not modify sibling repositories unless explicitly requested.
