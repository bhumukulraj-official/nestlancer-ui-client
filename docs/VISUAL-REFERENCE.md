# Definitive **prototype** visual reference — refined portal blue

**Selection:** the user chose **refined portal blue** for the next **fixture-driven, 20-family client prototype**. This file and [`design/tokens.json`](../design/tokens.json) are the visual baseline for that task; the production brand, dark theme and font are **not** implicitly approved. This is a **spec-only handoff**, not a running UI. The [37 synthetic captures](../design/refs/captures.json) show the selected hierarchy on desktop, representative mobile screens and important alternate states. No original private client screenshot is shipped.

## How to read the reference

| Priority | Use it for | Do **not** infer |
| --- | --- | --- |
| This file + `design/tokens.json` | Palette roles, shell geometry, responsive rules, component grammar, typography recommendation and accessibility criteria | That every tiny value in a raster capture is immutable production branding. |
| [Page skeletons](PAGE-SKELETONS.md) + [screen manifest](../design/screen-manifest.json) | Route order, page sections, fixture anchors, CTA and state requirements for all F03–F22 | That a prototype CTA proves backend eligibility. |
| `design/refs/Fnn-*.png` | Full-page **synthetic** composition and mobile hierarchy | That an image is implemented source code, a live API result or a legally valid invoice/signature. |
| [Historical screen map](SCREEN-MAP.md) | Coverage and original intent | Permission to copy private screenshot data. |
| [UI resource analysis](UI-RESOURCE-ANALYSIS.md) | Why Chronicle hierarchy + Satnaing compact navigation/tables were chosen | Permission to transplant a third-party admin workflow or paid kit. |

Start with the [20-screen index capture](../design/refs/screen-index-desktop.png). Representative anchors: [overview desktop](../design/refs/F03-overview-desktop.png) / [phone](../design/refs/F03-overview-mobile.png), [requests phone](../design/refs/F05-requests-hub-mobile.png), [quote decision](../design/refs/F11-quote-detail-desktop.png), [project detail](../design/refs/F09-project-detail-desktop.png), [thread](../design/refs/F13-message-thread-desktop.png), [checkout](../design/refs/F16-checkout-desktop.png) / [bank proof phone](../design/refs/F16-checkout-bank-mobile.png), [files](../design/refs/F22-files-library-desktop.png) / [fallback](../design/refs/F22-files-preview-desktop.png). The manifest names the **desktop reference for each of the 20 families**.

## Visual principles

1. **One studio, one client view.** A fixed navy navigation column is a wayfinding aid, not a tenant selector. Avoid marketplace cards, client-to-client communication and admin analytics.
2. **Verdict before data.** The page header says what the client can do; the first panel explains urgency/eligibility. Counts and tables are subordinate. Use status text and a direct route, not bright color alone.
3. **Quiet information density.** Pale blue-grey canvas, white bordered cards, sparse shadow, readable navy headings, compact rows and controlled blue actions. Chronicle informs reading order; Satnaing informs restrained navigation/search/table toolbars.
4. **Context belongs beside—not above—the work.** On wide screens a small rail can explain payment, legal or project context. On a phone it follows the main work; never squeeze both into adjacent 390 px columns.
5. **Consequential actions look deliberate.** Quote acceptance, deliverable review and transfer proof have explicit names, prerequisites and pending/confirmation language. A *local simulation* never claims a legal signature, settled charge or delivered message.

## Color and contrast contract

The semantic palette below is the chosen **light prototype** reference. Implement roles first; avoid scattering new hex literals. [`design/tokens.json`](../design/tokens.json) is the machine-readable copy.

| Role | Value | Purpose |
| --- | --- | --- |
| Canvas / surface / quiet surface | `#f6f8fc` / `#ffffff` / `#f8faff` | Layer separation without blue-tinted everything. |
| Foreground / muted foreground | `#18283e` / `#52647b` | Content text; muted text still readable at compact sizes. |
| Standard / strong border | `#dfe7f1` / `#cbd7e6` | Cards and inputs. Avoid shadow-only affordance. |
| Brand action / hover / on-action | `#365cff` / `#2448e0` / `#ffffff` | One primary action per page/state; white on brand is about **5.08:1**. |
| Navigation | `#142139` to `#101c31` | Persistent compact sidebar; selected item is cobalt with white icon+label. |
| Proposed focus indicator | `#365cff`, 3 px + 3 px offset | Stronger than the exploratory capture's lighter ring; must be visible against adjacent surfaces. |

Statuses must include **text**, not just a colored dot. These pairs have text contrast above 4.5:1 in the intended fill:

| Meaning | Text | Fill | Border | Typical labels, not new server enums |
| --- | --- | --- | --- | --- |
| Informational/actionable | `#294bb0` | `#edf2ff` | `#d9e3ff` | Quoted, in progress, ready for review. |
| Confirmed | `#1b7050` | `#eaf8f1` | `#c9ebdb` | Accepted, approved, completed. |
| Waiting/locked | `#835313` | `#fff5e3` | `#f5e3bf` | Draft, not due, pending verification. |
| Failed/action needed | `#a73943` | `#fceef0` | `#f5d2d7` | Failed, rejected, revision requested. |
| Neutral | `#546579` | `#f1f4f7` | `#e2e7ed` | Non-action metadata. |

A status label is **record-specific**: `CREATED` plus `canPay=false` reads “Not due yet”; `CREATED` plus `canPay=true` reads “Ready to pay.” `PENDING_VERIFICATION` must never be styled or worded as Paid. Do not derive eligibility from color or date.

## Type, spacing and shape

- **Type recommendation:** Outfit for continuity with the historical portal; system sans fallback. Use bold/regular weight rather than many fonts. This is the prototype recommendation, not a production type approval.
- **Hierarchy:** ~38 px desktop / ~30 px phone page title; ~17 px section heading; ~15 px base body; ~14.5 px page description; ~12–13 px controls/dense records; 10–12 px compact metadata/eyebrows **only after testing zoom and legibility**. Tabular digits for money and progress. The captured exploratory screens use some very small supporting copy; when implementing, favor larger legible text over pixel copying.
- **Spacing rhythm:** 4/8/12/16/24/32 px; about 19 px between primary columns/cards; ~17 px main card radius, ~9 px control radius, ~22 px hero radius. Thin separators do most of the structural work; shadows are subtle.
- **Icons:** simple outline style (the captures use Lucide-like shapes), typically 16–20 px; consequential actions need visible words. Do not depend on remote images, a real person's avatar or original screenshots.
- **Buttons:** solid cobalt primary, white outlined secondary, neutral text/ghost; a disabled control needs an adjacent reason. Hover lift is optional and suppressed for reduced motion. Focus remains visible without hover.

## Shell and responsive grammar

| Width | Navigation | Content | Records / contextual rail |
| --- | --- | --- | --- |
| 1440 px | 246 px persistent dark rail; ~73 px top bar. | Main bounded to ~1580 px with up to ~50 px inner gutter. | Scannable table/list; contextual ~296 px rail when it explains a decision. |
| 1024–801 px | Accessible off-canvas menu. | ~26 px gutter; major dashboard columns collapse gradually. | Detail rail may still sit alongside if space truly permits. |
| 800–701 px | Off-canvas menu; visible top search. | Single column for forms, project/quote/checkout details. | Side context follows main, not ahead of an action. |
| 700–391 px | Menu button + compact search/notifications/avatar. | ~17 px gutter; header action becomes discoverable full-width. | Tables become whole-record cards; metrics often 2×2. |
| 390/320 px | Same focus-managed drawer. | Reflow long titles, INR amounts and IDs; no document-level sideways scroll. | A mobile thread is full-focus; forms and modal actions stack. |

Test at **320, 390, 768 and 1440 px** plus zoom; internal table scrolling is acceptable only if labelled and keyboard reachable. Honor `prefers-reduced-motion`. A local browser audit of the earlier exploratory render checked 54 screen/viewport combinations, found no document overflow and no default-state axe WCAG 2.2 AA findings **after fixes**; that is historical evidence for these captures, **not** a QA pass for the new agent's implementation or for every alternate state.

## Reusable composition patterns

| Pattern | Visual structure | Interaction / state |
| --- | --- | --- |
| Header + dominant action | Small eyebrow → clear `h1` → one-sentence status → one actionable CTA. | Hide or replace CTA when ineligible; do not leave a disabled button without explanation. |
| Metric strip | 3–4 low-elevation equal cards, restrained colored icon, bold count. | Null/unavailable slice has distinct copy and retry; never substitute zero. |
| List toolbar + records | Title/helper on left, search/filter on right; table on desktop, stacked record cards on phone. | Search, filter, no-results, true-empty, route link, status explanation. |
| Decision detail | Dark/high-contrast amount or status summary → evidence and timeline → deliberate decision → narrow context rail. | Quote acceptance and checkout validate prerequisites and show pending state. |
| Inbox/thread | Conversation list + empty preview on wide view; focussed thread with readable composer. | Direct studio support is primary; no peer DM or group management. |
| Modal/document fallback | Labelled, focus-managed sheet with metadata and explicit “preview unavailable.” | Escape/close, return focus, no fake PDF, no unscoped URL. |
| Settings | Left section navigation + domain-specific cards; horizontal contained nav on phone. | Privacy and notification delivery remain separate data domains. |

## Review states and boundaries

The reference captures include: populated lists; request form blank and sample-filled; project deliverables; quote document outline; checkout online and bank/UPI **placeholder** modes; payment pending/completed/locked; invoice and file **metadata** modals. They do **not** depict every empty/error/loading/403/409/expired/legal/payment edge case. Those states are specified in [PAGE-SKELETONS.md](PAGE-SKELETONS.md) and [BUILD-BRIEF.md](BUILD-BRIEF.md); do not treat missing pixels as permission to omit them.

If another designer proposes a darker theme or the marketing site's teal/navy palette, create separate semantic pairs and get explicit owner approval. Do **not** lift a screenshot's tiny text or illustrative amounts as a production design token. The selected direction is definitive for the **prototype build**, not an assertion that the brand has signed off on production UI.
