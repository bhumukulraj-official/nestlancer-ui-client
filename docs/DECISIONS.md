# Decision register — prototype choices vs production approvals

**Updated 26 December 2026.** The requester chose the **target** prototype scope and visual direction, then clarified this repository should be a **spec-only handoff ZIP** for another agent—not a frontend built here. An exploratory render generated the **synthetic** `design/refs/` images; its source is deliberately excluded. A prototype choice is **not** a production brand, API or release approval.

| ID | Decision | Recorded choice / evidence | Status and next action |
| --- | --- | --- | --- |
| **D-01** | Portal palette | The requester selected **refined portal blue**, continuous with historical F03–F22: Chronicle's hierarchy + Satnaing's compact navigation and tables. Exact light roles are in [VISUAL-REFERENCE.md](VISUAL-REFERENCE.md) and [`design/tokens.json`](../design/tokens.json). The separate marketing repo proposes teal/navy. | **Selected for next fixture prototype only.** Production palette/brand and dark pairs remain open; do not claim a final brand approval. |
| **D-02** | Typography | Outfit matches the historical portal and the synthetic captures; a system fallback is specified. Competing references use Inter/Manrope, Hanken Grotesk and Plus Jakarta Sans. | **Prototype recommendation, not independently user-approved.** Validate real copy, numerals, localization and zoom before production approval. |
| **D-03** | Framework/router/primitives | A suggested next-agent baseline is Vite + React + TypeScript + React Router and semantic CSS/Tailwind. Native accessible controls or **one** consistent primitive family (Radix **or** Base UI) can be used. | **Recommendation, not a user-selected production stack.** This archive contains no app package or source. Next agent should document its choice and avoid mixing incompatible primitives or copying Vue code. |
| **D-04** | Navigation and terminology | Target prototype groups: Workspace (Overview, screen index/search), Work (Requests, Projects, Quotes), Communication (Messages, Notifications), Money (Billing/Payments, Invoices), Account (Profile, Settings, Files). One studio, not a workspace switcher. | **Selected as prototype skeleton** in [PAGE-SKELETONS.md](PAGE-SKELETONS.md); production IA/labels and public Explore placement remain open for owner/client review. |
| **D-05** | Appearance and theme persistence | Selected prototype references are **light**. The inspected `users/preferences` DTO has privacy/notifications, not a theme field. | **Dark theme and persistence open.** Do not claim server-stored appearance or copy light status colors into dark mode. |
| **D-06** | API, auth and launch environment | The committed backend mirror is supporting evidence, not an authorized runtime contract. No staging account, session strategy, cross-origin policy or live environment was supplied for this handoff. | **Open for integration.** Prototype target is **no live API**; obtain authorization and reconcile `GET /docs-all-json` plus guards/DTOs before production work. |
| **D-07** | Data and privacy | The requester selected a **fixture-driven** prototype; the bundled data uses generic names, `.invalid` email, zero phone, fictional amounts and **metadata-only files**. Original 45 captures may contain private client/admin data. | **Confirmed for this handoff/prototype:** use only bundled synthetic data, no copying original records, real UTRs, proofs, credentials or signed PDFs. Future retention/testing policy still needs approval. |
| **D-08** | External components/licensing | Inspected Satnaing, Chronicle and TailUI open-source examples have MIT sources; Shadcnblocks is paid and its live UI was **not** visually verified. | **Deferred.** No paid kit/code is included or required. Evaluate license and fit before purchase or incorporation. |
| **D-09** | Documents and Files | The fixture demonstrates a consolidated *visual* library of metadata; project/media/quote/invoice/receipt scopes differ. No universal `GET /documents/mine` is proven in the committed mirror. | **Prototype presentation only.** Production aggregation, ownership and preview/download endpoints remain open until runtime contract review. |
| **D-10** | Screen scope and release boundary | The requester selected **all 20 historical F03–F22 families** for a future fixture prototype. F01/F02 auth and F23 public Explore lack these final-product previews. | **Confirmed prototype target.** Not a first-release or write-capability approval; auth/Explore and legal/payment integrations remain outside this prototype. |
| **D-11** | Delivery form for this directory | The requester clarified **handoff files only** and chose a **downloadable archive** for another LLM agent. | **Confirmed.** Keep docs, machine-readable screen map/tokens/schema, synthetic fixture, validation scripts and synthetic visual captures; **no app source, UI dependency tree or running app** in the final archive. |

## Invariants not overridden by a design choice

- Nestlancer is **one studio serving clients**, not a freelancer marketplace or multi-tenant SaaS admin.
- Real client permissions and eligibility come from server state/guards. A historical preview or a fixture action does not grant access.
- Dashboard-summary upstream `null` ≠ zero. Request budget fields are **rupees**; quote/payment fields are often **integer paise**.
- Client quote lists exclude studio `DRAFT`/`PENDING`. Acceptance requires terms, legal name and ISO date; project provisioning can remain pending and starts at `PENDING_PAYMENT` when created.
- Offline proof submission can be `PENDING_VERIFICATION`, **not Paid**. `canPay=false` is a gate, not a due-date formatting choice.
- Direct studio support is allowed; arbitrary peer DM and group creation/member management are not general client actions. No generic “Approve request,” “Toggle Public” or client “New project.”
- User privacy/notification overrides and notification-delivery settings have distinct DTOs; the merged OpenAPI appears inconsistent for `PATCH /users/preferences`. No consolidated `/documents/mine` is established.

## Template for future decisions

```text
ID / date / decider:
Status: prototype-selected / production-approved / deferred / rejected
Choice and rationale:
Scope (prototype vs production):
Constraints and accessibility checks:
Affected artifacts and evidence:
```
