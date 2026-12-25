# Nestlancer client portal — colour system (locked)

**Direction:** 03 / Portal Blue — the one brand ramp of the current portal and the sibling lab's winners (F03 §5.2), formalised as shadcn/Tailwind-v4 tokens.
**Applies to:** the signed-in client portal only. The marketing site keeps Deep Teal Studio (`nestlancer-ui/design/COLOR-SYSTEM.md`) — the two never mix in one app.

Rules of engagement:

- Use these tokens. **Do not invent hues, do not add a second brand ramp, do not fork this file.** A needed change is a `DECISIONS.md` entry first.
- The palette is light-first; dark mode is a designed pass (tuned tokens below), not an inversion.
- Status is **icon + colour + text, never colour alone**. All text ≥ 4.5:1, all UI/graphic boundaries ≥ 3:1 (WCAG 2.2 AA).
- Deep navy `#161950` text on brand `#465fff` fills is **2.9:1 — do not use**; brand-filled buttons use white text (4.6:1) or the deep ramp `--brand-700` fill.

---

## 1. Brand ramp

| Token | Hex | Use |
|---|---|---|
| `--brand-50` | `#ecf3ff` | Washes, selected-row tint, hero card background |
| `--brand-100` | `#d9e6ff` | Hover on washes, progress track |
| `--brand-500` | `#465fff` | `--primary`, active nav, links, `--ring`, chart-1 |
| `--brand-600` | `#3641f5` | `--primary` hover/pressed |
| `--brand-700` | `#2a31d8` | Deep fills, emphasis text on light washes |
| `--brand-950` | `#161950` | Display accents on light backgrounds (never on brand fills) |

## 2. shadcn semantic tokens (light)

```css
:root{
  --background:#f6f8fb;  --foreground:#0f1c2e;
  --card:#ffffff;        --card-foreground:#0f1c2e;
  --popover:#ffffff;     --popover-foreground:#0f1c2e;
  --primary:#465fff;     --primary-foreground:#ffffff;
  --secondary:#eef2f7;   --secondary-foreground:#0f1c2e;
  --muted:#f1f5f9;       --muted-foreground:#45556b;
  --accent:#ecf3ff;      --accent-foreground:#2a31d8;
  --destructive:#b42318; --destructive-foreground:#ffffff;
  --border:#dbe3ec;      --input:#c9d5e2;  --ring:#465fff;
  --radius:10px;
  --sidebar:#ffffff; --sidebar-foreground:#0f1c2e; --sidebar-border:#dbe3ec;
  --sidebar-accent:#ecf3ff; --sidebar-accent-foreground:#2a31d8;
  --chart-1:#465fff; --chart-2:#0c5d8a; --chart-3:#166534; --chart-4:#8a5a00; --chart-5:#5b21b6;
}
```

## 3. Dark tokens (`.dark`)

```css
.dark{
  --background:#0b1220;  --foreground:#e8eef4;
  --card:#111b2e;        --card-foreground:#e8eef4;
  --popover:#111b2e;     --popover-foreground:#e8eef4;
  --primary:#5b7bff;     --primary-foreground:#0b1220;
  --secondary:#16233a;   --secondary-foreground:#e8eef4;
  --muted:#16233a;       --muted-foreground:#9fb0c3;
  --accent:#1c2c47;      --accent-foreground:#a5b4ff;
  --destructive:#f87171; --destructive-foreground:#111b2e;
  --border:#24344f;      --input:#2e4262;  --ring:#5b7bff;
  --sidebar:#0d1524; --sidebar-foreground:#e8eef4; --sidebar-border:#1c2c47;
  --sidebar-accent:#1c2c47; --sidebar-accent-foreground:#a5b4ff;
  --chart-1:#5b7bff; --chart-2:#38bdf8; --chart-3:#4ade80; --chart-4:#fbbf24; --chart-5:#c084fc;
}
```

Dark status backgrounds are 12–16% tints of the hue over `--card` (one formula, all screens).

## 4. Status tokens (AA-safe — fix C4)

| Meaning | Light bg | Light text | Border | Dark text |
|---|---|---|---|---|
| Success (paid, approved, completed) | `#e5f6ec` | `#166534` | `#86c9a3` | `#4ade80` |
| Warning (pending, due soon, revision) | `#fdf3e0` | `#8a5a00` | `#e8c477` | `#fbbf24` |
| Error (failed, overdue, rejected, quarantined) | `#fdecec` | `#b42318` | `#f0a8a0` | `#f87171` |
| Info (in progress, processing, viewed) | `#e6f4fd` | `#0c5d8a` | `#8fcbe8` | `#38bdf8` |
| Neutral (draft, archived, cancelled) | `#eef2f7` | `#45556b` | `#dbe3ec` | `#9fb0c3` |
| Purple (signature/e-sign moments) | `#f1e8fd` | `#5b21b6` | `#c4a8ef` | `#c084fc` |

Every enum in `1-BACKEND-ANALYSIS.md` §2 maps to exactly one of these in the `StatusBadge` map — one source of truth, no per-screen recolouring.

## 5. Type, shape, motion

- **Font:** Outfit (UI + display; `latin` + `latin-ext` so `₹` loads in-font). **Mono:** IBM Plex Mono for IDs (`NL-CTR-2026-0142`), references, timestamps, money meta.
- **Scale:** display H1 32–40px (the C18 fix — the portal must not read like an internal tool) · H2 20–24 · card title 16–18 · body 14–16 · meta 12 · micro 11 (floor).
- **Money:** hero amounts 32–40px `tabular-nums tracking-tight`; table cells tabular; paise shown only when non-zero; refunds prefixed −.
- **Shape:** `--radius` 10 (controls), 14 (cards/hero), 6 (badges/chips). Shadows: `--shadow-xs 0 1px 2px rgba(15,28,46,.06)`, `--shadow-sm 0 4px 14px rgba(15,28,46,.08)`; dark `.4/.45` equivalents.
- **Layout:** sidebar 232px (C17), header 64px, content max-width 1400px, gutter 24/16.
- **Motion:** `--duration-fast 150ms`, `--normal 280ms`, `--slow 500ms`; animate transform/opacity only; honour `prefers-reduced-motion`.

## 6. Hard bans

- Second brand hue, violet/neon decoration, gradient soup, glassmorphism over dense text.
- Raw card classes (`bg-white`, `border-gray-200/80`) — C6: cards use tokens only.
- Colour-only status; emoji as icons; icon fonts; Tailwind/Bootstrap CDN; external requests.
- 24px-internal-tool H1s; text below 11px; brand-on-brand text below 4.5:1.
