# Nestlancer client portal — agent instructions

**Repository state (26 December 2026): SPEC-ONLY HANDOFF.** There is **no frontend application, `src/`, `npm run dev`, live API client or approved production brand** in this archive. The requester selected the **target for a different implementation agent**: a **fixture-driven prototype for all 20 F03–F22 client screen families**, using **refined portal blue**, with **no live API**. They asked this directory to contain the complete handoff files rather than UI source. Start at `README.md`; run `npm run validate:spec-only` (Node 20+, no install required). After adding app source, use the reusable `npm run validate` for data/docs checks. The project-local playbook is `.claude/skills/nestlancer-client-ui/SKILL.md`.

## What to use as source of truth

1. **Selected prototype design:** `docs/VISUAL-REFERENCE.md` + `design/tokens.json` + 37 **synthetic** `design/refs/*.png` images. This selects a prototype direction, **not** a production brand/font/dark theme.
2. **Scope and page anatomy:** `design/screen-manifest.json` (20 target routes), `docs/PAGE-SKELETONS.md` (ordered sections, CTA, states) and `docs/BUILD-BRIEF.md` (next-agent delivery and acceptance).
3. **Safe data:** `design/fixtures/client-demo.json`, its JSON Schema and `docs/DATA-DICTIONARY.md`. The fixture is linked and synthetic, not an API response schema. Money is INR; request budgets are in **rupees**, while quote/payment/invoice amount fields ending `Paise` are integer paise.
4. **Permission/evidence limits:** `docs/API-ACTION-MAP.md`, `docs/DECISIONS.md`, `docs/SCREEN-MAP.md` and `docs/UI-RESOURCE-ANALYSIS.md`. Optional sibling backend/historical repos are **not bundled and not required for a fixture prototype**; original screenshots are private and must not be copied.
5. **Future authorized integration only:** a running gateway's `GET /docs-all-json` plus service guards/DTOs override the old committed mirror. Both mirror `servers.url` and path keys contain `/api/v1`; do not double-prefix. Do not contact a live environment without explicit authorization.

## Non-negotiable product and privacy rules

- Nestlancer is **one studio serving separate clients**, not a freelancer marketplace or SaaS admin. Journey: request → studio quote → terms/legal acceptance → deposit → studio-provisioned project → milestones/deliverables → reviews/revisions → payment/completion.
- A `null` dashboard-summary upstream slice is **unavailable**, not a zero KPI. Client quote lists exclude studio `DRAFT`/`PENDING`. Acceptance requires `acceptTerms`, `signatureName`, ISO `signatureDate`; provisioning can lag and project creation currently starts `PENDING_PAYMENT` when authorized.
- Payment UI obeys server `canPay`/lock reason, not due date alone. Offline transfer in production needs exact paise amount, platform account, reference/UTR and **1–5 confirmed proof media IDs**. Submitted proof may be `PENDING_VERIFICATION`, **not Paid**. In a fixture prototype use fictional placeholders only; do not collect real bank/card/UTR details or claim a charge.
- Client may open/resume a direct **studio-support** thread; group creation/member management and arbitrary peer DMs are not client actions. Generic “Approve request,” “Toggle Public” and client “New project” controls are unsupported. Milestone and deliverable reviews are distinct; neither automatically settles a bill.
- User privacy/notification overrides and notification-delivery settings are distinct DTOs; the merged mirror appears inconsistent on `PATCH /users/preferences`. There is no proven consolidated `GET /documents/mine`; file metadata/PDF scopes require their own ownership checks.
- **No original client/admin screenshot data, credentials, real names, account numbers, proofs or signed documents** in code, fixtures, logs or screenshots. The shipped images are captures of **synthetic** exploratory content, not private originals.

## Workflow for the next agent

1. Validate the archive and read the five primary files listed above before scaffolding. The chosen scope/visual direction for the **fixture prototype** are already recorded; do not re-open them as though undecided. Production stack/brand/auth/API choices **are** open.
2. If asked to implement the selected prototype, follow `docs/BUILD-BRIEF.md`: create the frontend source/package yourself, use only the bundled fixture, build all 20 target routes, wire truthful local demo interactions, and update README with **actual** run/test commands. Do not modify sibling repos unless explicitly requested.
3. Test populated/empty/loading/partial/error/pending and sensitive legal/payment states; keyboard/focus/contrast/reduced motion; **320/390/768/1440 px** and zoom. Do not mark a signature/payment settled optimistically. Run browser/axe checks on default routes **and opened states** (dialog, bank form, errors, drawer).
4. For later API work, obtain an authorized staging environment and reconcile runtime contract, client ownership/eligibility and DTOs. A URL or demo button does not prove permission. No live write is authorized by this handoff.
5. Report changed artifacts, exact validation results and remaining approvals. Distinguish **verified**, **specified**, **historical** and **unknown**; a synthetic screenshot is not a running app or production test.
