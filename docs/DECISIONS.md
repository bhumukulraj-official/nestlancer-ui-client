# Decision register

**Status:** Open proposals; no unrecorded approval is implied. Updated 26 December 2026.

Record an explicit user/stakeholder decision here before replacing `Open`. Include the date, rationale and affected files. The presence of a historical design, source repository or local preview does **not** resolve a decision.

| ID | Decision needed | Evidence and choices | Status / next action |
| --- | --- | --- | --- |
| D-01 | Portal brand palette | Original portal and upgraded `F03–F22` previews emphasize cobalt/navy; `../nestlancer-ui/design/COLOR-SYSTEM.md` proposes deep teal/navy for marketing and a future portal. Both need a cohesive light scheme and independently designed dark values if dark mode ships. | **Open.** Ask which direction is approved; do not silently adopt either. |
| D-02 | Portal font system | Existing portal uses Outfit; Satnaing defaults to Inter with Manrope option; Chronicle uses Hanken Grotesk and JetBrains Mono; TailUI documentation uses Plus Jakarta Sans. Continuity suggests testing Outfit with a system fallback; consider a mono face for IDs and tabular numbers. | **Open.** Compare actual copy and numerals at mobile, zoom and long-string sizes; request approval. |
| D-03 | Framework, router and interactive primitives | Satnaing: Vite/React/TanStack Router with Radix shadcn primitives. Chronicle: Next.js/React with Base UI shadcn primitives. TailUI documentation source: Vue. The backend does not dictate the frontend stack. | **Open.** Choose one runtime/router and **one** accessible primitive family; do not blindly mix Radix and Base UI internals or paste Vue code into React. |
| D-04 | Final client navigation | Candidate: Overview; Work (Requests, Quotes, Projects); Communication (Messages, Notifications); Money (Billing/Payments, Invoices); Files; Account (Profile, Settings). Public Explore links may remain separate. Original labels should not change casually. | **Open.** Validate terminology with the owner and representative client tasks before freezing IA. |
| D-05 | Appearance and dark-mode persistence | Existing screenshots/previews demonstrate dark styling; `users/preferences` DTO covers notifications and privacy, **not a theme field**. | **Open.** Choose launch scope and where preference persists; do not claim API-persisted theme without a verified endpoint. |
| D-06 | API environment, auth and launch strategy | Committed OpenAPI mirror is not automatically the runtime contract; production access, session mechanism, cross-origin policy and test/staging environment have not been granted in this workspace. | **Open.** Before integration, obtain an authorized environment and verify `GET /docs-all-json`, gateway guards, auth flow and client-specific permissions. Never use real client credentials in planning files. |
| D-07 | Data and privacy policy for design/testing | Original WebP screenshots contain client/admin data; local HTML previews are historical sample data and include some demo-only actions. | **Open for implementation specifics.** Default now: synthetic fixtures only, no copying sensitive records, no publishing screenshot data. Agree on approved fixtures and retention before tests. |
| D-08 | External components and licenses | Satnaing, Chronicle and TailUI source are MIT; Shadcnblocks Admin Kit is paid and its live demo was blocked. Its terms restrict redistribution of components/substantial derivatives separate from an end product. | **Deferred.** No purchase or paid-code incorporation is required by this plan; evaluate license and actual UI before proposing use. |
| D-09 | File/document experience | Client media APIs, quote/contract PDF, invoices and payment documents exist; a generic `GET /documents/mine` appears in a historical brief but **not** in the committed OpenAPI mirror. | **Open.** Define a consolidated Files UX only after checking the runtime contract and access rules. Do not promise an unsupported all-documents endpoint. |
| D-10 | Scope of the first release | The historical preview covers `F03–F22`; auth (`F01–F02`) and public Explore (`F23`) lack corresponding final-product preview pages. Write flows, payments and legal acceptance have different risk levels. | **Open.** Confirm phase-one screen list and read-only vs write-capable milestones before coding. |

## Confirmed constraints (not aesthetic approvals)

- This is a **single-studio client experience**; studio-admin controls do not belong in client UI.
- A submitted quote is not the same as a draft, a completed milestone may await review, and a submitted bank transfer may await verification.
- The running gateway's `GET /docs-all-json` is authoritative when authorized access is available; the committed OpenAPI mirror and source are supporting evidence.
- Client-side display rules never replace backend eligibility or authorization checks.
- The screenshots and historical previews are references, not permission to reuse real records or assert demo controls work against the API.

## Decision entry template

```text
ID:
Status: Approved / Deferred / Rejected
Date:
Decider:
Choice and rationale:
Constraints and accessibility checks:
Affected docs/routes/components:
Evidence / approval reference:
```
