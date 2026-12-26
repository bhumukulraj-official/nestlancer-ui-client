# Nestlancer client portal — planning workspace

**Status:** Planning only · created 26 December 2026. There is no frontend application, installed dependency, live API connection, or approved final visual system in this directory.

This workspace is for a **client portal for one studio serving many clients**, not a freelancer marketplace or the studio's internal admin console. The client journey is request → studio quote → legal acceptance → deposit → project/milestones → delivery review/revisions → payments and completion. Screens and actions must reflect the client's actual permissions.

## Start here

1. [Decisions and unresolved approvals](docs/DECISIONS.md) — a proposal is not an approval.
2. [UI resource analysis](docs/UI-RESOURCE-ANALYSIS.md) — Satnaing Shadcn Admin, Chronicle, Shadcnblocks Admin Kit, Tailwind CSS and TailUI; evidence boundaries and what to borrow.
3. [Design direction](docs/DESIGN-DIRECTION.md) — proposed navigation, layouts, type, states, responsive behaviour and accessibility.
4. [Screen map](docs/SCREEN-MAP.md) — original client screenshots, historical `F03–F22` previews and missing preview families.
5. [API and action map](docs/API-ACTION-MAP.md) — method/path references, client permission gates, money units and endpoint caveats.
6. [Implementation plan](docs/IMPLEMENTATION-PLAN.md) — gated sequence for future implementation, not a claim that it has been built.

## Source of truth and privacy

| Evidence | Where to look | How to treat it |
| --- | --- | --- |
| Running gateway contract | `GET /docs-all-json` on the authorized Nestlancer gateway | Authoritative when available; do not contact production or submit data without authorization. |
| Checked-in contract | `../nestlancer-api-public/docs/api/openapi-merged.json` | Reviewable mirror at backend commit `b7516e8`; 532 paths / 624 methods; can lag the running gateway. |
| Implementation checks | `../nestlancer-api-public/gateway/src/`, `services/`, `prisma/schema/` | Check authorization, status transitions, money units and DTO validation; a route's existence is not permission to expose it. |
| Original client captures | `../ui-designing-client-dashboard/Nestlancer-clients-screenshots/clients/` | 45 private WebP screenshots. **Do not publish, copy into fixtures, or reproduce client/admin data.** |
| Historical prototype | `../ui-designing-client-dashboard/final-product/` | 20 local HTML previews (`F03–F22`) with sample numbers and demo-only interactions; visual reference, not backend proof. |
| Marketing design proposal | `../nestlancer-ui/design/COLOR-SYSTEM.md` | Proposes teal/navy for marketing and a future client hub. The existing portal/previews use another blue direction. Neither is approved for this build merely by existing. |

The OpenAPI document's `servers.url` **and** its path keys both contain `/api/v1`; do not concatenate both prefixes. Reconfirm the actual gateway's URL, authentication and response envelopes before implementing a client.

## Claude Code / Agent Skills

- `CLAUDE.md` provides short, always-loaded project instructions.
- `.claude/skills/nestlancer-client-ui/SKILL.md` is a project-local, task-specific Agent Skill. In Claude Code, open this directory as the project and invoke **`/nestlancer-client-ui`** for portal design, implementation or review tasks; Claude may also select it when relevant. Other LLM tools can read that skill and these documents as a handoff, but automatic discovery depends on the tool.
- The skill is **not** authorization to build features, run production mutations, publish screenshots or make unresolved design decisions. Ask for explicit implementation scope when needed.

## Current gates

1. Confirm the portal's approved color direction and typography. Preserve open alternatives in [DECISIONS.md](docs/DECISIONS.md).
2. Choose one framework/router and one shadcn primitive family (Radix **or** Base UI) before scaffolding.
3. Reconcile runtime `GET /docs-all-json` and permission-sensitive service logic before wiring writes.
4. Use synthetic, non-identifying fixtures. Test responsive, loading/partial/error, keyboard, focus, contrast and reduced-motion states.

**No application code was created as part of this planning handoff.**
