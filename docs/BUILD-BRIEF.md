# Build brief for the next agent — all-page **fixture prototype**

**This archive is a design/implementation handoff, not a runnable frontend.** The requester explicitly chose a **fixture-driven prototype covering all 20 historical F03–F22 client screen families**, with **no live API**, and the **refined portal-blue** direction. They then asked that *this* directory contain **handoff files only** so a different agent can implement it. Do not claim `npm run dev` exists until you add an app. Production brand, auth, dark mode and API access remain separate decisions.

## Copy-ready task for an implementation agent

> Read `README.md`, `CLAUDE.md`, `docs/VISUAL-REFERENCE.md`, `docs/PAGE-SKELETONS.md`, `docs/DATA-DICTIONARY.md`, `docs/API-ACTION-MAP.md` and `docs/DECISIONS.md`. Build a responsive, accessible **client-only** prototype for every entry in `design/screen-manifest.json` (F03–F22). Use `design/fixtures/client-demo.json` as the only runtime data, `design/tokens.json` and `design/refs/` as the selected **prototype** visual reference, and no real API, credentials, uploads, charge or legal signature. Links must follow fixture relationships; filters, search, tabs, dialogs and safe local simulations must be usable. Give every route meaningful empty/loading/error or pending specifications, test at 320/390/768/1440 px, and document what is and is not implemented. Do not copy private screenshot data or modify sibling repositories.

## Repository inputs, in order

1. [`design/screen-manifest.json`](../design/screen-manifest.json): exactly 20 screen IDs, target routes, layout archetypes, fixture anchors and reference image paths. It is a **route plan**, not implemented code.
2. [`docs/VISUAL-REFERENCE.md`](VISUAL-REFERENCE.md) + [`design/tokens.json`](../design/tokens.json): selected light **refined blue** hierarchy, token roles, responsive rules and review anchors. All 20 desktop captures plus representative phone/alternate states are under [`design/refs/`](../design/refs/captures.json).
3. [`docs/PAGE-SKELETONS.md`](PAGE-SKELETONS.md): ordered sections, client action, permission gate, responsive layout and missing states for each family.
4. [`design/fixtures/client-demo.json`](../design/fixtures/client-demo.json) + [snapshot schema](../design/fixtures/client-demo.schema.json) + [`docs/DATA-DICTIONARY.md`](DATA-DICTIONARY.md): linked, fictional records; paise/rupees and status semantics. `npm run validate:spec-only` checks this archive's integrity and no-UI boundary **without app dependencies**; `npm run validate` remains reusable after adding app source.
5. [`docs/API-ACTION-MAP.md`](API-ACTION-MAP.md) and [`docs/DECISIONS.md`](DECISIONS.md): server evidence and what **must not** be assumed. Contract map informs truthful UI wording; it is **not authorization** to make API calls.
6. [`docs/SCREEN-MAP.md`](SCREEN-MAP.md) and [`docs/UI-RESOURCE-ANALYSIS.md`](UI-RESOURCE-ANALYSIS.md): historical coverage and design provenance; external sibling repos are optional and **not included** in this archive.

## Recommended implementation choices, not production approvals

- **Prototype stack:** React + TypeScript + Vite + React Router, Tailwind CSS v4 or semantically equivalent CSS tokens. Pin compatible versions in the app you create; this handoff intentionally has **no UI dependencies**. Prefer locally bundled Outfit with a system fallback if implementing the reference look; typography is not separately production-approved.
- **Interaction primitives:** use native semantic controls and a correctly focus-managed dialog, **or** select **one** accessible primitive family (Radix **or** Base UI) and apply it consistently. Do not transplant admin/template code or mix unrelated low-level primitives blindly.
- **Architecture:** `route registry → fixture adapter/selectors → UI primitives → page families → local demo store`. Keep display formatting (integer paise, rupee budget, date/time) separate from fixture shapes and server DTOs. The specimen images are not source code to be copied pixel-for-pixel.
- **State:** clone the canonical JSON into in-memory state per browser tab; make all changes explicitly demo-only; reset restores the baseline. A reload may reset; say so in the UI. No `fetch`, SDK, provider payment order, storage of real UTR/card number or silent production mutation.
- **Safety:** keep app browser code on relative URLs if an authorized API is later added; do not call localhost from a proxied user browser. Live auth/API and production releases are **out of scope** here.

## Delivery sequence and checkpoints

| Stage | Build | Exit evidence |
| --- | --- | --- |
| 0 · Inspect | Run `npm run validate:spec-only`; read selected direction, page anatomy, fixture graph and permission map. | All handoff checks pass; no external repo is needed to understand prototype scope. |
| 1 · Foundation | Add app package, entry point, router, light semantic tokens, global shell, skip link, responsive navigation/search and 404. | Index lists exactly F03–F22; basic routes work at 320/390/768/1440 without document overflow. |
| 2 · Data | Build typed selectors/formatters and in-memory store from the provided JSON. | Quote totals and invoice/payment joins agree; request budget shown as rupees, quote/payment as paise÷100; no PII added. |
| 3 · Work | F03–F11: attention hierarchy, request form/detail, project list/detail/tabs, quotes list/detail. | Request → quote → project path works; client draft/quote states, pending provisioning and deliverable/payment separation remain truthful. |
| 4 · Communication | F12/F13/F19: direct support, project/group threads, composer, notifications and deep links. | No peer DM/group creation; unread counters and linked routes agree. |
| 5 · Money/account | F14–F18/F20–F22: billing, methods, checkout, status, invoices, profile, settings and scoped files. | `canPay` gates checkout; sample bank proof ends pending verification; no fake paid receipt, file binary or real security action. |
| 6 · Quality/handoff | Browser journeys, axe checks, keyboard/focus, visual review, README update and exact limitations. | All 20 route families pass the definition of done below; no misleading `npm run dev` claim in the handoff until it exists. |

## Definition of done for the **next** implementation

1. **Coverage:** 20 screen families **F03–F22** with a navigable index and working target routes. F01/F02 auth and F23 public Explore are **out of this prototype**; do not invent them to pad coverage.
2. **Visual continuity:** shell, hierarchy, colors, mobile reflow, list density and legal/payment emphasis follow the selected reference; no need to duplicate decorative pixels. Include component tokens and visible semantic states. If a capture conflicts with a permission rule, the rule wins.
3. **Linked data:** use the bundled synthetic fixture and schema; no private screenshot record, real email, account, invoice PDF, proof image or live endpoint. Validate referential integrity and money totals after changing fixtures.
4. **Usable local interactions:** screen search (Ctrl/Cmd+K, Enter, Escape), record filters, deep links, request form and draft/submit distinction, quote preview/validation/pending provisioning, project tabs and eligible review, direct support composer, notification read, eligible checkout vs locked reason, 1–5 sample proof placeholders → `PENDING_VERIFICATION`, invoice/file **metadata** modal, profile/privacy/delivery toggles, visible reset. Clearly label simulated non-effects.
5. **Accurate gates:** no studio draft quotes, client-created projects, arbitrary DMs/groups, generic approve-request/toggle-public, date-only payability, instant payment success, fake signed PDF or unified `/documents/mine` API. Distinguish dashboard `null` unavailable from zero if modeling partial data.
6. **Accessibility and layout:** one `h1`/main per route, semantic links/buttons/forms, error association and first invalid focus, focus-managed overlay/drawer with Escape/return, visible contrast-compliant focus, text status cues and reduced motion. Run axe/WCAG 2.2 AA on each default route **and** reachable bank form, outline, modal, navigation and validation states. Check 320/390/768/1440 px, 200% and 400% zoom, keyboard-only navigation, and long strings without document overflow.
7. **Reproducibility:** a fresh copy can run `npm install`, `npm run build`, fixture validation and browser tests using documented commands. Include a clean `.gitignore`, no generated `node_modules`/`dist`, and an honest README. Report exact pass/fail counts; a prototype does not pass authorized staging or production security tests.

## Review-state checklist

| Scenario | Required client-facing result |
| --- | --- |
| Dashboard summary slice unavailable | “Temporarily unavailable”/retry for that slice; other content stays visible. |
| Quote accepted but `projectId=null` | Pending provisioning with no invented project or second unconditional signature. |
| Quote invalid/expired/conflict | Terms + name + date validated; 409 stale state explained and refreshed in real integration; no false acceptance. |
| Project milestone vs deliverable | A review changes only the correct entity; no automatic bill settlement. |
| `pay-storefront-design` locked | Explain `lockReason`; no checkout start. |
| `pay-booking-deposit` payable | Exact amount from paise; online remains provider **preview**; offline requires sample account/reference/1–5 placeholders. |
| `pay-ops-reporting` pending verification | No Paid label, no receipt, clear next step. |
| Failed payment attempt | No charge claim; retry path only where separately eligible. |
| File/invoice without binary | Honest metadata preview and unavailable-download fallback. |
| Unauthorized support/group/other client's data | No arbitrary peer or admin controls; 403/404 are not an empty successful list. |

## Explicitly deferred to an authorized integration phase

A running gateway `GET /docs-all-json` and service guards are authoritative; the checked-in 532-path mirror summarized here may lag. Before any API work, obtain an approved staging environment, auth model and client-owned test account. Reconcile the `/api/v1` double-prefix trap, preference DTO mismatch, quote acceptance/provisioning, milestone review, exact payment units/eligibility/proof IDs, message permissions and scoped documents. Never submit live signatures, charges, proofs or account/security changes to test a design prototype. The detailed gated plan is in [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md).
