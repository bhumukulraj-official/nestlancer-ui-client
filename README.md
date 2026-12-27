# Nestlancer client portal — handoff **+ fixture prototype (built)**

> **Update — 26 December 2026 (prototype implemented):** the spec-only handoff below has now been built into a runnable UI. `src/` contains a **React + TypeScript + Vite** prototype covering **all 20 screen families F03–F22** (`#/dashboard` … `#/settings/files`, plus a `#/index` screen index), using only the bundled synthetic fixture — **no live API, auth, uploads, charge or legal signature**. All mutations are labelled local simulations in an in-memory store (sidebar **Reset demo data** restores the fixture). `npm run validate:spec-only` therefore **fails by design now** (it asserts no app exists); `npm run validate`, `npm run typecheck` and `npm run build` are the checks for the built prototype. Production brand/auth/stack/API remain unapproved — see [docs/DECISIONS.md](docs/DECISIONS.md).

## Run the prototype

```sh
cd nestlancer-ui-client
npm install        # Node 20+
npm run dev        # http://localhost:5173 — hash routes, e.g. #/quotes/quote-community
npm run build      # typecheck + production build into dist/
npm run validate   # fixture integrity + handoff checks (still offline)
python3 scripts/qa-smoke.py   # optional: Playwright browser QA against the dev server (see script header)
```

**Browser QA performed (26 Dec 2026):** all 20 manifest routes rendered at 1440px and 390px with exactly one `h1` each, no console/page errors and no document-level horizontal overflow (spot-checked at 320px too); key flows exercised — ⌘K search (focus/Enter/Esc), quote validation → simulated acceptance with provisioning-pending, draft-only request save, deliverable review note, settings `?tab=` deep link, bank-proof validation → Pending verification, mobile drawer navigation, and the partial-outage demo at `#/dashboard?demo=unavailable` (slice shows “Temporarily unavailable”, not zero; Retry restores it).

**Implemented demo interactions:** global search (Ctrl/Cmd+K dialog + `#/search`, Enter/Esc/↑↓), record filters with empty/no-results states, new-request validation (draft vs submit, live preview), quote acceptance simulation (terms + sample name + ISO date → provisioning-pending when `projectId` is null), project tabs via `?tab=` with deliverable-only reviews, direct-support messaging, notification read states, billing `canPay` gating (locked vs payable vs pending-verification vs completed/failed), checkout with exact-paise amount + 1–5 sample proof placeholders → `PENDING_VERIFICATION`, honest metadata-only invoice/file previews, separate privacy vs notification-delivery settings saves, and profile editing. Responsive at 320/390/768/1440 px with a focus-managed drawer/dialogs; `prefers-reduced-motion` honoured.

**Not implemented (by decision):** live API/auth (F01/F02), public Explore (F23), real payments/uploads/signatures, dark mode, admin/studio side. See [docs/BUILD-BRIEF.md](docs/BUILD-BRIEF.md) for the original brief and acceptance criteria.

---

**As of 26 December 2026 (original handoff):** this directory originally contained **no frontend application or UI source**. It is an archive-portable implementation brief for a **different LLM agent**. The requester selected a **fixture-driven prototype for all 20 historical client screen families (F03–F22)**, **no live API**, and a **refined portal-blue** visual direction. They then asked to deliver **handoff files only** here, as a downloadable ZIP, rather than build the UI in this directory. Production brand, auth, stack and API integration are **not** approved by that prototype choice.

Nestlancer is **one studio working with separate clients**, not a freelancer marketplace or internal admin console. The client journey is request → studio quote → deliberate terms/acceptance → deposit → studio-provisioned project and milestones → deliverable review/revisions → payment/completion.

## Quick start for the next agent

```sh
unzip nestlancer-ui-client-handoff.zip
cd nestlancer-ui-client
node --version                  # Node 20+ recommended
npm run validate:spec-only     # no npm install, frontend or network required
```

**Expected:** fixture integrity, 20 unique F03–F22 manifest entries, 37 synthetic reference PNGs, portable documentation links, a valid skill header, JSON-Schema references, contrast-safe token pairs **and a check that no app source/dependencies slipped into the archive**. `npm run validate` performs the reusable data/docs checks without enforcing that last spec-only boundary; use it again after adding an app. There is intentionally **no `npm run dev`, `src/`, Vite config or compiled app**. If you need a runnable UI, implement it from [the build brief](docs/BUILD-BRIEF.md); after adding source/dependencies, update this README with **commands that actually work**.

### Start with these five artifacts

1. [**Build brief**](docs/BUILD-BRIEF.md) — copy-ready next-agent task, sequence and acceptance criteria.
2. [**Definitive prototype visual reference**](docs/VISUAL-REFERENCE.md) + [machine tokens](design/tokens.json) — selected refined blue, shell geometry, responsive rules and accessibility notes.
3. [**All 20 page skeletons**](docs/PAGE-SKELETONS.md) + [screen manifest](design/screen-manifest.json) — target routes, ordered content blocks, actions, states and reference captures.
4. [**Synthetic data dictionary**](docs/DATA-DICTIONARY.md) + [fixture](design/fixtures/client-demo.json) + [JSON Schema](design/fixtures/client-demo.schema.json) — relationships, money units, status anchors, privacy boundaries and local-simulation rules.
5. [**Decision register**](docs/DECISIONS.md) + [API/action map](docs/API-ACTION-MAP.md) — prototype selections versus open production approvals and server permission caveats.

## Contents and purpose

| Path | What it provides |
| --- | --- |
| `design/refs/` | **37 PNGs of fictional exploratory UI**: 20 desktop F03–F22 families, 8 representative phone pages, 8 alternate states and a screen index. `captures.json` records routes/viewport. **These are visual reference images, not source code or a running app.** |
| `design/screen-manifest.json` | Machine-readable F03–F22 target routes, layout archetypes, fixture IDs and filenames for each reference. |
| `design/tokens.json` | Semantic light color/status pairs, typography recommendation, spacing, shell dimensions and responsive thresholds. |
| `design/fixtures/client-demo.json` | Generic client; **7 requests, 5 quotes, 4 projects, 10 milestones, 5 deliverables, 9 payments, 5 invoices, 4 threads, 8 notifications and 9 file-metadata records**. No real client details, bank account or binary documents. |
| `design/fixtures/client-demo.schema.json` | JSON Schema 2020-12 describing this **snapshot**, not a full backend/OpenAPI response contract. |
| `docs/PAGE-SKELETONS.md` | Each family’s anatomy, client goal, responsive layout, action gating and empty/loading/error/pending requirements. |
| `docs/SCREEN-MAP.md` | Historical F03–F22 to original screenshot-ID inventory; original private screenshots are **not bundled**. |
| `docs/UI-RESOURCE-ANALYSIS.md` / `docs/DESIGN-DIRECTION.md` | Inspected UI systems and design rationale; older proposal language is subordinate to the selected prototype visual reference. |
| `docs/IMPLEMENTATION-PLAN.md` | **Later gated production/integration path**; the no-API prototype’s immediate execution plan is `docs/BUILD-BRIEF.md`. |
| `CLAUDE.md` / `.claude/skills/nestlancer-client-ui/SKILL.md` | Project-wide guardrails and a project-local Claude Code skill. Other agents can read them as ordinary Markdown. |
| `scripts/validate-*.mjs` | Offline Node-only validation of data joins, money, references, links and tokens. `validate:spec-only` additionally checks no frontend/dependency tree is bundled. |

## What is selected, and what is not

- **Selected for the next prototype:** all **20** F03–F22 client families; fictional linked fixtures; refined blue light visual system; no live API. Desktop reference for every family plus selected phone and state examples are bundled. F01/F02 auth and F23 public Explore are **outside this prototype**.
- **Not claimed:** approved production branding/font/dark mode, production stack, login/session strategy, staging access, runtime contract, legal acceptance, provider payment, a real file PDF, backend authorization or production accessibility sign-off. The reference images were captured from an exploratory, in-memory render; **its app source is deliberately not in the ZIP**.
- **Not included or required:** `../nestlancer-api-public` (optional backend mirror/source), `../ui-designing-client-dashboard` (historical previews and **private** originals), `../nestlancer-ui` (separate public landing/sign-in kit), paid Shadcnblocks code, secrets or credentials. The summary docs provide enough context for a no-API build even when those siblings are absent.

For later authorized API work, the running gateway `GET /docs-all-json` supersedes the older committed mirror summarized in [API-ACTION-MAP.md](docs/API-ACTION-MAP.md). Both the mirror's server URL and path keys contain `/api/v1`; do not double-prefix. A demo button or API path does not confer client permission. Request budgets are **rupees**; quote/payment totals often use integer **paise**; a submitted bank transfer can await verification and must not be shown as Paid.

## Using this as a repository

This handoff is provided as a **ZIP**. The workspace directory has **no `.git` metadata or configured remote**, so “git clone this repo” will only be possible **after you place the extracted files in a Git repository and publish it**. Do not include private screenshots, `node_modules`, `dist`, `.env` or real user data when committing. The ZIP itself can be passed to another LLM agent now; the agent should start with `README.md` and `docs/BUILD-BRIEF.md`, run `npm run validate`, then implement the app in its own working copy if asked.

`npm run validate:spec-only` verifies this archive's **no-UI boundary**; `npm run validate` keeps checking fixtures/docs after a future app is added. Neither is an application build, browser test, proof of API compatibility or production QA. Document any subsequent implementation’s exact build, browser, accessibility and permission checks separately. No sibling repository was modified to prepare this archive.


## Alignment pass (company final-review prep)

Pages were aligned field-by-field against the live client app’s flows and the API’s client surface (Prisma models, OpenAPI client routes, seed data) — structure and workflows only; all data here remains fictional demo data. Highlights:

- **Overview:** billing pulse (invoiced/collected/pending), live workbench queues, latest updates with relative times.
- **Requests:** Work Hub with Requests/Projects toggle and stats; new-request form split into Brief / Budget (min–max, INR, “budget is flexible”) / Timeline & requirements (one per line); detail shows UUID, created/submitted/updated, fixed-vs-flexible timeline, attachments, and a status-history timeline derived from real events.
- **Projects:** paginated cards with started dates; detail with next-payment banner (Pay now / Message / View milestones), tab counts, tracking + feedback box posting to a real progress feed (milestone/update/deliverable filters, acceptance criteria), delivery+payment state pairs per milestone, deliverable “Request changes” form, file statuses.
- **Quotes:** stat cards + pagination; line items with qty × unit price, Subtotal and Tax (GST %) rows; schedule due wording (“Upon acceptance” / “Upon prior milestone approval”); quote & signed-agreement documents with document numbers; signature gate stores sample name/date; structured Decline (categorised reason) and Negotiate (area + request) flows; sticky decision bar.
- **Messages:** inbox stats, search (name/preview/ID), Unread/Direct/Project/Group chips, sort + Mark all read; threads support Reply (quoted), Pin, Flag, Edit/Delete (own), @mention chips, date dividers, in-conversation search, sample attachment, and group member list with roles + Leave group. Notifications gain category chips, relative times, and Clear read.
- **Money:** billing stats (pending amount, total paid, in-dispute), pagination; checkout order summary with payment ID, 3-step explainer, Razorpay test-mode order preview, bank/UPI notes field, Cancel pending payment; completed payments offer receipt/invoice downloads (honest demo notice) and a File-a-dispute dialog.
- **Account:** profile headline, skill chips, photo upload/remove (simulated), +91 Razorpay phone hint; Settings gains Danger zone (data export, delete-account pending flow), working password/2FA (3-step)/sessions panels (all demo-honest), channel cards, editable quiet hours, and a 6-category × 3-channel matrix; Files gains storage quota (of 5 GB, uploads only), drag-drop sample upload, source filters (My uploads / Message attachments / Projects / Deliveries / Generated documents) and a Generated documents section with version/locked state.
- **Light/dark theme:** full dark mode matching the app’s “Switch to dark mode” action (screenshot 037) — sun/moon toggle in the topbar and an action row in ⌘K search, persisted in `localStorage`, first visit follows the OS scheme, pre-paint init avoids flashing. All 45 reference screenshots are light (the live app’s dark UI isn’t captured), so the dark palette is derived token-for-token from the light design system (same brand blue, navy sidebar/hero kept in both themes). Verified in 5 passes: toggle+persistence mechanics, all 20 routes dark @1440, all routes dark @390 with zero overflow, interactions in dark (⌘K, quote decline, preview modal, mobile drawer), and computed WCAG contrast for every text/background token pair (all ≥5:1) plus visual checks — `scripts/qa-theme.py` 24/24, light smoke still 40/40.
- **Search (⌘K):** empty state now matches the app: Navigation + Actions (New request, New direct message to Nestlancer Support). “New project” was deliberately omitted — the API has no client project-create endpoint (projects are provisioned from accepted quotes).

QA after this pass: `scripts/qa-smoke.py` 40/40 (20 routes × 1440/390px, one h1 each, no console/page errors, zero horizontal overflow) and `scripts/qa-interactions.py` 36/36 (quote decline/negotiate, message reply/pin/edit/delete, dispute, checkout cancel, 2FA steps, settings, files, progress feedback, deliverable changes). `npm run validate` and `npm run build` pass.
