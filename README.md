# nestlancer-ui-client

A redesign brief + build kit for the **Nestlancer client portal** — the screens a paying client sees after
sign-in (dashboard, requests, quotes, projects, billing, messages, files, notifications, profile, settings).

This folder mirrors the structure of [`nestlancer-ui`](../nestlancer-ui/) (the marketing-site kit) so the two
share language and handoff conventions, but it is scoped to the **client dashboard** and re-anchored on the
real client rather than an "enterprise procurement" framing.

## How this folder maps to `nestlancer-ui`

| `nestlancer-ui` | `nestlancer-ui-client` | Purpose |
|---|---|---|
| `1-BACKEND-ANALYSIS.md` | `1-CLIENT-PORTAL-API-ANALYSIS.md` | Client-role API surface, statuses, rules, anti-invention ledger |
| `2-QUESTIONNAIRE.md` / `.html` | `2-CLIENT-DASHBOARD-QUESTIONNAIRE.md` | The brief (also at repo root `questionnaire.md`) |
| `design/COLOR-SYSTEM.md` | `design/COLOR-SYSTEM.md` | Brand-consistent Deep Teal Studio tokens, portal-tuned |
| `design/PROMPT.md` | `design/PROMPT.md` | **Master prompt** that builds the portal from the decisions |
| `design/FILL-IN.md` | `design/FILL-IN.md` | Studio facts to populate honest sample content |
| `design/audit.mjs` + `package.json` | `design/audit.mjs` + `package.json` | axe-core + pixel-contrast verification |

## Files in this folder
- `1-CLIENT-PORTAL-API-ANALYSIS.md` — what the UI must work with (client role only).
- `2-CLIENT-DASHBOARD-QUESTIONNAIRE.md` — the redesign brief.
- `DECISIONS.md` — every decision, the default chosen, and *why*; plus the anti-invention ledger.
- `design/COLOR-SYSTEM.md` — tokens, type, density, dark parity, a11y pairs.
- `design/PROMPT.md` — the single self-contained prompt guiding an LLM to **hand-author** the portal, one screen at a time (no generation scripts).
- `design/FILL-IN.md` — facts only you supply.
- `design/tokens.json` — machine-readable tokens (light + dark, densities).
- `design/COMPONENTS.md` — component inventory with states.
- `design/package.json`, `design/audit.mjs` — verification.

## How to use
1. Read `DECISIONS.md` and the questionnaire; adjust anything in `questionnaire.answers.md`.
2. Hand `design/PROMPT.md` to an AI coding agent (or Arena Agent Mode) inside this folder.
3. Run `npm install && npx playwright install chromium` then `node design/audit.mjs` to verify a11y + contrast.
4. Iterate screen-by-screen; keep the brand tokens and the "next action first" principle intact.
