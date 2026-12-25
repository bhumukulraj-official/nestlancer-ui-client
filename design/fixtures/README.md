# Fixtures — the one seed dataset

- `client-dataset.json` — every screen reads from this via `lib/data.ts`. Cast and amounts are content-locked to the 45 baseline screenshots; money is **paise**; "now" is pinned to **Mon 5 Oct 2026, 10:00 IST**. The `meta.reconciliation` block lists the four sums that must always add up (a build check asserts them).
- `payment-plans.json` — schedule presets, the seven payment rules from the backend, and the gating **test cases** (tc-1…tc-7) whose `expect` blocks the checkout/billing/milestone screens must satisfy exactly. The adapter serves the precomputed flags in `client-dataset.json` → `payments.byProjectMilestoneFlags`, the same contract as `GET /payments/projects/:id/milestones`.

Rules for the agent:

1. Never edit these files to make a screen fit. If the data seems wrong, it is a spec question — record it in `DECISIONS.md`.
2. Demo mutations (pay, approve, message) mutate in-memory state and must keep the reconciliation sums true.
3. The adapter can force states for demo/audit: `?state=empty|loading|error|offline` switches per screen family.
4. Zod schemas in `lib/schema.ts` parse these records at the boundary — a screen must never read a field the schema doesn't declare.
