---
name: nestlancer-client-ui
description: >-
  Use for Nestlancer's single-studio client portal: an all-page F03–F22 synthetic prototype, refined-blue visual direction, page skeletons, fixture data, client permissions, accessibility, and future authorized API integration. This repository is a spec-only handoff, not a running frontend. Not for the internal admin console or public marketing site alone.
---

# Nestlancer client UI — handoff-to-implementation playbook

The project root contains **specifications, machine-readable design assets, synthetic fixtures and validation scripts only**. A user explicitly chose **all 20 historical F03–F22 screen families**, a **fixture-driven prototype with no live API**, and **refined portal blue** for that *target*. They then requested **no frontend source in this directory's handoff** so another agent can implement from it. Do not describe the captures as a runnable app or a production brand approval.

## 1 · Orient and validate

1. Read `README.md`, `CLAUDE.md` and `docs/DECISIONS.md`. Run `npm run validate:spec-only` with Node 20+; it needs **no npm installation**. After adding app source, keep running the reusable `npm run validate` data/docs checks. If it fails, repair the archive integrity before creating app code.
2. Read, in order: `docs/BUILD-BRIEF.md`, `docs/VISUAL-REFERENCE.md`, `docs/PAGE-SKELETONS.md`, `docs/DATA-DICTIONARY.md`, `docs/API-ACTION-MAP.md`. Check `design/screen-manifest.json`, `design/tokens.json`, `design/fixtures/client-demo.json` and its schema. `design/refs/` contains 37 **synthetic** visual captures, including all 20 desktop families and selected phone/alternate states.
3. Clarify whether the immediate task is *design review*, *prototype implementation* or *authorized integration*. The chosen **prototype** scope/direction are recorded; production palette/font, stack/auth/dark mode and release scope remain open. Do not re-label a prototype choice as production sign-off.
4. The optional sibling backend/historical repos are **not part of this archive**. Original 45 WebP screenshots are private and must **never** be copied into fixtures or shared artifacts. The handoff docs/fixture/captures are sufficient for the selected no-API prototype.

## 2 · Trace a client action before designing its control

For each screen, keep this trace: **F-number → client goal → route and fixture ID → visible state/status → exact permitted CTA → local simulation/non-effect → empty/loading/error/pending → phone/keyboard/focus → future endpoint/guard only if authorized**. If the server cannot grant a general client action, do not make it a generic interactive control because an old preview had one.

- **Product:** one studio serves separate clients. No freelancer marketplace, tenant switcher, staff task assignment or client-created project.
- **Dashboard:** in production a `null` upstream summary slice is unavailable, not 0; attention links point to actual client records.
- **Requests and quotes:** request `budgetMinRupees`/`budgetMaxRupees` remain rupees; quote/payment amounts ending `Paise` are integer minor units. Client lists hide studio `DRAFT`/`PENDING`. Real acceptance requires agreed terms, legal name and ISO date; show pending provisioning if `projectId` has not appeared. Current quote-to-project path starts at `PENDING_PAYMENT`; no unconditional second contract signature.
- **Projects/review:** deliverable and milestone decisions are separate and server-gated. A local review must not automatically unlock a payment. No generic “Approve request” or “Toggle Public.”
- **Payments:** only server `canPay=true` plus correct status exposes checkout. Online needs a verified provider path in later integration; offline requires exact paise, project/milestone, server platform account, transfer reference and **1–5 confirmed media IDs**. Fixture proof **placeholders** are not uploaded media. `PENDING_VERIFICATION` ≠ Paid/receipt.
- **Messages/files/settings:** direct studio support is a client flow; arbitrary peer DMs and group creation/member controls are not. Quote/contract PDFs, invoices, media and project files have separate access scopes; no universal `/documents/mine` is established. User privacy/notification overrides and notification-delivery channels have distinct DTOs; the old merged spec may misreference one PATCH schema.

## 3 · Apply the selected prototype direction

Use `design/tokens.json` as semantic light roles and `docs/VISUAL-REFERENCE.md` for hierarchy, spacing, typography and responsive rules. The captures are **visual anchors, not source code**. Chronicle informed calm page hierarchy; Satnaing informed compact navigation/table mechanics. Do not import SaaS/admin semantics, Vue snippets into React or unverified paid Shadcnblocks code. A recommended implementation is React + TypeScript + Vite + React Router with semantic CSS/Tailwind, but it is **not an owner-approved production stack**. Use native accessible controls or **one** consistent primitive family (Radix or Base UI); never mix incomplete dialog/tab semantics.

Each family has exact anatomy in `docs/PAGE-SKELETONS.md`; the machine-readable route list is `design/screen-manifest.json`. Implement the selected prototype **only when the current task asks for a build**. During implementation use the synthetic fixture only, keep state local/in memory, expose a reset, label demo mutations, and make all 20 routes navigable. Do not call a live gateway, provider, upload service, signature endpoint or another client's record to validate visuals.

## 4 · Validate and hand off honestly

- Test **320/390/768/1440 px**, 200–400% zoom, long content and no document-level overflow; use record cards or contained labelled table scrolling. Phone conversation should be focused, not a squeezed two-column inbox.
- Test keyboard-only skip link, search Ctrl/Cmd+K/Enter/Escape, drawer/overlay focus trap and restoration, tab/group semantics, form error association and first invalid focus; readable color/status contrast (WCAG 2.2 AA) and reduced motion. Audit **opened** bank form, modal, quote outline/error and mobile drawer, not just default routes.
- Cover dashboard null vs 0; filtered quote statuses; invalid/valid signature and delayed provisioning; `PENDING_PAYMENT` vs conditional contract; `canPay=false`; proof 0/1/5/6; pending verification; direct support allowed/group creation denied; preferences separately; own files and safe preview failure.
- For any later API integration, obtain explicit authorization, an approved staging environment and a running gateway `GET /docs-all-json`. The old committed mirror's server URL **and** path keys both contain `/api/v1`; never double-prefix. Recheck ownership, DTOs, status transitions, idempotency and server response after every legal/payment write.
- Conclude with **what exists**, **commands actually run**, **results/limitations**, and **open production decisions**. This spec-only archive's synthetic images do not constitute a live UI, backend verification or release QA.
