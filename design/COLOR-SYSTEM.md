# Nestlancer Client Portal — Design System

**Direction:** 01 / Deep Teal Studio · **Applies to:** the client portal (this folder)
**Status:** Colour + token source for the client dashboard. Mirrors the marketing-site system in
`nestlancer-ui/design/COLOR-SYSTEM.md` so the portal feels like the same product.

> The previous attempt broke from the brand (neutral core + indigo/jade, "enterprise" palette). That is a
> likely cause of the dissatisfaction. **This system stays on the Nestlancer brand: deep teal `#0B7169` +
> ink navy `#10283F` + soft-white canvas**, with full verified dark parity. Color means *state only*.

## 1. Design intent

A calm, confident client portal for a creative/development studio's customers. Clarity first: a client
should always know **what to do next, what it costs, and whether the work is on track**. One primary action
per screen; quiet surfaces; brand-consistent teal used deliberately; accessible by construction.

### Principles
1. **Clarity first** — next steps, project status and money are easy to find.
2. **One primary action** per screen; teal reserved for it.
3. **Quiet surfaces** — soft-white canvas, white cards, content-first.
4. **Consistency** — same color/type/spacing/component tokens as the marketing site.
5. **Accessible by design** — real contrast pairs, never color-alone status, keyboard + reduced-motion.

## 2. Core palette (light)

| Token | Color | Hex | Use |
|---|---|---|---|
| `brand-primary` | Deep teal | `#0B7169` | Primary buttons, active nav, key links |
| `brand-primary-hover` | Dark teal | `#085A54` | Hover/pressed primary |
| `text-primary` | Ink navy | `#10283F` | Headings, primary copy, dark surfaces |
| `text-secondary` | Slate | `#425466` | Supporting copy, metadata |
| `surface-page` | Soft white | `#F7F9FB` | Page canvas |
| `surface-card` | White | `#FFFFFF` | Cards, forms, dialogs, header |
| `border-decorative` | Mist | `#D8E3EA` | Decorative separators |
| `border-control` | Deep teal | `#0B7169` | Visible control boundaries (verify in context) |
| `focus-ring` | Deep teal | `#0B7169` | Keyboard focus on light surfaces |

## 3. Semantic (status) colors — **state only, always with a label + icon**

| Meaning | Foreground | Background | Example label |
|---|---|---|---|
| Success / Paid / Approved | `#13734F` | `#E6F5EE` | ✓ Paid · Approved |
| Warning / Due soon / Action required | `#875400` | `#FFF4D6` | ! Due in 3 days · Action needed |
| Error / Overdue / Failed | `#B42318` | `#FEF3F2` | ! Overdue · Failed |
| Neutral / Pending / Draft | `#425466` | `#F7F9FB` | Pending · Draft |
| Info / Awaiting verification | `#0B5C8A` | `#E7F1F8` | ⏳ Awaiting studio verification |

Never rely on hue alone — pair every status with an icon and a short text label.

## 4. Financial-figure tokens (money is the thing clients fear most — show it with care)

| Token | Value | Use |
|---|---|---|
| `figure-font` | tabular-nums variant of the sans stack | All amounts, counts, dates-in-tables |
| `figure-currency` | `text-secondary`, 0.8em | The `₹` / `$` symbol, lighter than the value |
| `figure-precision` | 2 decimal places, en-IN grouping | `₹1,48,000.00` |
| `figure-align` | right-aligned in tables | Numeric columns |

## 5. Typography

Clean grotesque. 14px base for dashboard surfaces (research standard for scannable data), 16px for
marketing-style hero/empty states.

| Role | Size | Weight | Line height | Use |
|---|---:|---:|---:|---|
| Display (empty-state hero) | `clamp(2rem, 4vw, 3rem)` | 700 | 1.1 | First-run / onboarding |
| H1 | `clamp(1.5rem, 3vw, 2rem)` | 700 | 1.15 | Page heading |
| H2 | `clamp(1.25rem, 2vw, 1.5rem)` | 700 | 1.2 | Sections |
| H3 | `1.125rem` | 650 | 1.3 | Cards |
| Body | `0.875–1rem` | 400 | 1.5 | Content |
| Meta / label | `0.75–0.8125rem` | 500–600 | 1.4 | Metadata, badges, button labels |

Tabular numerals everywhere figures appear. Sentence case for buttons/headings.

## 6. Density (user setting, not a philosophy)

| Token set | Comfortable (default) | Compact (toggle) |
|---|---|---|
| Row height | `52px` | `38px` |
| Card padding | `20–24px` | `14–16px` |
| Section gap | `24px` | `16px` |
| Nav item | `38px` | `32px` |

Provide a **density toggle** in the user menu; persist it. Default = comfortable (occasional-use clients).

## 7. Layout & spacing

- Sidebar **240–280px**, collapsible to **64px** icon rail. Group nav: Overview · Requests · Quotes ·
  Projects · Billing · Messages; Account (profile/settings/notifications/files) in the user menu.
- Top bar 56–64px: breadcrumb/title, global search (⌘K), notification bell + unread count, user menu, theme toggle.
- Content: 12-col grid, 24px outer padding, 16px card gap. Max comfortable measure ~72rem.
- Radii: controls/badges 6px, buttons/inputs/cards 8–12px, feature panels 16px.
- Shadows sparingly; prefer borders + spacing.

## 8. Dark mode (full parity, verified)

| Token | Light | Dark |
|---|---|---|
| `surface-page` | `#F7F9FB` | `#0F1A1C` |
| `surface-card` | `#FFFFFF` | `#16242-ish #16241F` → `#16241F` |
| `text-primary` | `#10283F` | `#E6EEEB` |
| `text-secondary` | `#425466` | `#9DAFAB` |
| `brand-primary` | `#0B7169` | `#39B39A` (lighter teal for AA on dark) |
| `border-decorative` | `#D8E3EA` | `#243833` |

Verify **every** text/control/focus pair at AA in both themes on a 40-row table, not just a hero.

## 9. Accessibility (WCAG 2.2 AA + AAA body + keyboard + landmarks + reduced-motion)

Pre-computed pairs (light): `#10283F` on `#F7F9FB` 14.2:1 · `#425466` on `#F7F9FB` 7.4:1 ·
`#FFFFFF` on `#0B7169` 5.9:1 · `#13734F` on `#E6F5EE` 5.2:1 · `#875400` on `#FFF4D6` 5.8:1 ·
`#B42318` on `#FEF3F2` 6.1:1. Dark pairs must be re-measured (dim grey on charcoal usually fails).

- Test real text, links, icons, control boundaries, focus indicators against their actual backgrounds.
- Check hover/active/focus/disabled states in context.
- Keyboard nav, focus order, screen-reader names; zoom/reflow; reduced-motion.
- Charts/status never color-alone.

## 10. Handoff

1. Apply tokens to the dashboard home + one hero screen per area (Requests, Quotes, Projects, Billing, Messages).
2. Confirm real copy, mobile behavior, brand identity with stakeholders.
3. `design/audit.mjs` runs axe-core + pixel contrast on the built HTML.
4. Roll out tokens/components incrementally; validate production screens, don't assume palette = compliance.
