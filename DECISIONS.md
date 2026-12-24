# Decisions & rationale — Nestlancer client dashboard

> Every decision below comes from `questionnaire.md` (the *(suggested)* default unless noted). Each carries
> the *why*, drawn from the API analysis and the online research (Stripe, Mercury, Linear, Ramp, HoneyBook,
> dashboard-IA writing, 2025–2026). This file exists so you can review and veto any call before build.

## Why this brief exists (the correction)
The prior `ui-design-client-dashboard` attempt was reframed as **enterprise software for a Fortune-100
procurement review**: org switchers, SSO/SCIM, SLA %, security/compliance dossiers. Those are the wrong bar
for a **studio → client** product and are the most likely reason it felt unsatisfying. This brief re-anchors
on the *real client*: a person who hired a studio and wants to know **what's next, what it costs, is it on
track** — with calm, brand-consistent craft.

## Decisions

| # | Decision | Default | Why |
|---|---|---|---|
| 1 | Scope = client portal only | suggested | Public marketing site is a separate effort (`nestlancer-ui`). Avoid scope creep. |
| 2 | Hero question = "what do I need to do next, and by when?" | suggested | HoneyBook's biggest win was leading with the client's next action, not a status wall. |
| 3 | Split "I must act" vs "waiting on studio", grouped **by project** | suggested | "Whose court is the ball in?" is the portal's highest-leverage idea; grouping by project keeps context. |
| 4 | 6-area object nav (Overview·Requests·Quotes·Projects·Billing·Messages + Account) | suggested | Research: object-based nav, 5–7 top items, beats vague categories. |
| 5 | Dashboard home = "Next up" stacked list + "In progress / awaiting studio" | suggested | Progressive disclosure; summary first, detail on demand. |
| 6 | 3–5 KPI cards max, each number + label + one action | suggested | More metrics dilute signal; one hero number top-left (Stripe/Mercury). |
| 7 | Designed empty/onboarding state (journey illustrated) | suggested | API returns `null` a lot; empty states are onboarding, not afterthoughts. |
| 8 | Money: right-aligned tabular figures, `₹` lighter, en-IN, 2-decimal | suggested | Financial-grade clarity = trust (Stripe/Mercury). Clients fear money ambiguity most. |
| 9 | Color = state only (success/warning/error/neutral/info) + icon + label | suggested | WCAG 1.4.1; ~1 in 12 men have CVD; never hue-alone. |
| 10 | Explicit in-flight states (processing, awaiting verification, quarantined) | suggested | Ambiguous "processing" UI generates support tickets (fintech research). |
| 11 | Keep Deep Teal Studio palette, brand-consistent | suggested | Research (HoneyBook) shows brand consistency across touchpoints builds trust; prior break from brand likely hurt. |
| 12 | Clean grotesque, 14px dashboard base, tabular nums | suggested | 14px is the dashboard scanning sweet spot; tabular numerals for figures. |
| 13 | Comfortable default + compact toggle | suggested | Density is a user setting, not a philosophy. |
| 14 | Light-first, full dark parity verified | suggested | Portal is occasional-use (light), but clients expect both; verify on real data density. |
| 15 | Functional motion + 1–2 signature moments, reduced-motion safe | suggested | Calm craft; count-up on a payment total, drawer spring. |
| 16 | One icon set, no illustration | suggested | Restraint reads as "designed", not "templated". |
| 17 | WCAG 2.2 AA + AAA body + keyboard + landmarks + reduced-motion | suggested | What enterprise a11y audits actually check (kept — this part of "enterprise" was right). |
| 18 | Vanilla HTML/CSS/JS, self-hosted fonts/icons, zero network | suggested | Safe in offline preview; matches prior lab; handoff-ready. |
| 19 | Real headless-Chromium screenshots + axe-core verification | suggested | Prior attempt **could not screenshot** — this time prove it visually. |
| 20 | Only build what the client API supports; label the rest "planned" | suggested | Anti-invention; no fake SSO/SLA/escrow. |
| 21 | **Manual authoring only** — each screen hand-written by the LLM, one at a time; no code-generation scripts, scaffolders, or variant loops | user-directed | Batch generation flattens craft (spacing, copy, states); the prompt instructs the agent to compose each page itself. |

## Anti-invention ledger (what we will NOT design as real)
- Org switching / SSO / SCIM / seats / invites — API has only `auth` login + `verify-2fa`.
- SLA % / uptime history / compliance badges — no client-facing data exists.
- "Dispute payment" for clients — offer "Report a problem" → message instead.
- Escrow wording — does not exist in code.
- Late-fee *collected online* — show as "applied", explain it's settled with the studio; don't fake a paid state.
- Blog tag/author pages inside portal — broken in API; out of scope.

## What we kept from the prior `final-product/`
- The sidebar + top-bar shell mechanics, ⌘K search, status badges, dark mode.
- The screen inventory (20 families) — reused as the area map in §5 of the questionnaire.

## What we dropped
- The "enterprise procurement" narrative and its org/IAM/audit/s Compliance surfaces.
- Generic SaaS-admin feel; the portal must read as *Nestlancer*, calm and crafted.
