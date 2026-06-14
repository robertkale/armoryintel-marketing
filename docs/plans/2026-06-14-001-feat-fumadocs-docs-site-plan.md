---
title: "feat: Public user documentation at /docs with Fumadocs"
type: feat
status: completed
date: 2026-06-14
---

# feat: Public user documentation at /docs with Fumadocs

**Target repo:** `armoryintel-marketing` (the marketing site — Next.js 16, Tailwind v4, deployed on Vercel). All paths below are relative to this repo unless noted. The application being documented lives in a separate repo (`ArmoryAI`) and is referenced only as the source of truth for feature behavior, never modified here.

## Overview

Add public, end-user documentation for the Armory Intel app, served at `armoryintel.co/docs` as a true subpath on the existing marketing deploy. Built with **Fumadocs v15** (Next 16 + Tailwind v4 native), integrated into the marketing Next app via route groups so the docs and marketing pages coexist on one deploy with isolated styling. Content is authored in MDX, themed to match the marketing brand (navy/steel-blue, Space Grotesk headings, Geist body), and searchable via Fumadocs' built-in Orama search.

This plan covers: Fumadocs setup, the route-group refactor that lets `/docs` live alongside the landing page, brand theming + style isolation, search, the documentation information architecture grounded in the app's real features, and the starter content to validate the structure.

## Problem Frame

Prospects, procurement, and existing users need to understand how Armory Intel works. Today there is no documentation. Public feature/how-to docs reduce sales friction, improve SEO, and deflect support — and for a Next.js marketing site already on Vercel, a `/docs` subpath is the lowest-friction, best-SEO home for them. The product serves law-enforcement agencies under a CJIS-driven data-minimization posture, so the docs must stay strictly on the "how to use the features" side of the line and never become an operational/security runbook.

## Requirements Trace

- R1. Docs served at `armoryintel.co/docs` (subpath, same Vercel deploy — not a subdomain, not a reverse proxy).
- R2. Built with Fumadocs integrated into the existing marketing Next app; marketing pages at `/` keep working unchanged.
- R3. Docs styling visually matches the marketing site: navy/steel-blue palette, Space Grotesk headings, Geist body.
- R4. Built-in search with zero external infrastructure.
- R5. Information architecture mirrors how users navigate the real app, derived from the actual feature set.
- R6. **Exclude AI identification** entirely — it is commented out for now and must not appear anywhere in the docs.
- R7. **Public how-to content only.** Exclude sensitive operational/security detail: auth/MFA/passkey reset & recovery flows, admin override/account-lockout runbooks, audit-log internals/retention, API keys/integration secrets, and CJIS security-control specifics.
- R8. All examples use only fake data (the "Harbor City PD" sample dataset) — never real customer or PII data.
- R9. Ship a starter content set (Getting started, Inventory, Check-out/Check-in, Qualifications & compliance) plus the full sidebar IA scaffolded for the rest.

## Scope Boundaries

- **Non-goal:** Documenting the AI identification feature (R6).
- **Non-goal:** Sensitive security/operational runbooks (R7). Features are described at a "how to use" altitude only.
- **Non-goal:** Subdomain (`docs.armoryintel.co`) or proxying a separately-hosted docs tool — explicitly rejected in favor of a same-deploy subpath.
- **Non-goal:** Versioned docs, internationalization, or auth-gated/customer-specific docs. Everything here is public and single-version.
- **Non-goal:** Modifying the `ArmoryAI` application repo. The app is the source of truth for behavior; docs live in the marketing repo.
- **Non-goal:** Exhaustive coverage of every page on day one. Beyond the starter set, sections are scaffolded with stubs and filled in as follow-on authoring.

## Context & Research

### Relevant Code and Patterns (marketing repo)

The marketing repo is a **simple** Next 16 app — importantly simpler than the `ArmoryAI` app. It has **no shadcn, no next-themes ThemeProvider, and no Toaster**, which removes the provider-collision risks that generic "Fumadocs into an existing app" guidance warns about.

- `src/app/layout.tsx` — the **single current root layout**. Owns `<html>`/`<body>`, declares Geist + Geist Mono + Space Grotesk via `next/font`, sets metadata + favicon, imports `./globals.css`. No theme provider. This must be refactored so `/docs` can have its own provider tree (see Unit 2).
- `src/app/globals.css` — Tailwind v4 (`@import "tailwindcss"`) with an `@theme inline` block defining the brand tokens (`--color-primary`, `--color-primary-bright`, `--color-navy*`, `--font-display`, etc.) and `:root` light values. Fumadocs CSS must **not** be added here (see Unit 4).
- `src/app/page.tsx` — landing page; renders `Nav`, sections, `Footer` from `src/app/components/*`. Uses relative imports like `./components/Nav`. Moving this into a route group requires fixing import depth or using the `@/*` alias (configured in `tsconfig.json`).
- `src/app/components/Nav.tsx`, `Footer.tsx` — site nav/footer; will gain a "Docs" link.
- `src/app/site.ts` — central link config (`appUrl`, `signInUrl`, `demoUrl`).
- `next.config.ts` — currently an empty config object; must be wrapped with Fumadocs' `createMDX` using ESM imports.
- `postcss.config.mjs` — `@tailwindcss/postcss` (single Tailwind v4 engine for the whole build).
- `tsconfig.json` — has `"@/*": ["./src/*"]`; will add a `collections/*` → `./.source/*` alias.
- Established brand values to reuse: accent steel-blue `oklch(0.52 0.16 252)` / bright `oklch(0.64 0.17 250)`; navy `oklch(0.17 0.03 258)`; fonts via `--font-geist-sans`, `--font-geist-mono`, `--font-space-grotesk`.

### App feature map (source of truth for IA — from the `ArmoryAI` repo)

The app's primary navigation (from its dashboard sidebar) and the IA the docs should mirror:

- **Dashboard** — at-a-glance compliance, inventory stats, active checkouts, maintenance alerts, recent activity.
- **Inventory** — items across categories **Firearms / Vehicles / Equipment / Ammo**; create/edit (with photo), bulk CSV import, item detail with assignment/checkout/maintenance history. Statuses: available, assigned, checked-out, maintenance, decommissioned, evidence. Ownership: department/personal.
- **Personnel ("People")** — roster (badge, rank, unit, compliance flag); create/edit, bulk import, profile/history; long-term **assignment** of equipment; record qualifications.
- **Qualifications** — org-wide compliance hub; qualification records + officers missing required quals; renew/edit; compliance status COMPLIANT/WARNING/EXPIRED/NONE.
- **Check Out / Check In** — temporary chain-of-custody; purpose, condition in/out, digital signatures, optional GPS; active checkouts + recent returns; full custody record.
- **Reports** — inventory & valuation (depreciation), compliance summary, maintenance alerts, CSV/PDF export, audit-log viewer.
- **Settings (Admin)** — organization profile + logo; ranks & units; qualification types; maintenance schedules; item subtypes + depreciation/budget; issue reasons; notification recipients; users & roles.
- **Roles** (confirmed enum): `ADMIN`, `ARMORER`, `VIEWER` (plus a cross-org `PLATFORM_ADMIN` not relevant to end-user docs).
- **Core entities** for a glossary: Organization, Inventory Item (+ Subtype), Person/Officer, Assignment (long-term) vs Checkout (temporary), OfficerQualification + QualificationType, MaintenanceType + MaintenanceLog, Rank & Unit, Audit Log, User vs Person.

> Note: the app's "Maintenance" capability is surfaced through Inventory item detail + Settings + Reports rather than a dedicated top-level nav item; the docs treat it as its own section for clarity. The AI identification feature exists in app code but is **out of scope per R6** and must be omitted.

### Institutional Learnings

- No `docs/solutions/` exists in either repo — treat as greenfield. Worth capturing a solutions note (via `ce:compound`) after implementation: "Fumadocs + Tailwind v4 + marketing/docs route-group split."
- Project-wide constraint observed in the app repo: standardize on Tailwind v4 with standard breakpoints, no custom overrides — keep the docs Tailwind usage consistent.

### External References

- Fumadocs Manual Installation (Next.js): https://www.fumadocs.dev/docs/manual-installation/next — packages, `source.config.ts`, `createMDX` wiring, `lib/source.ts` with `baseUrl`, `components/mdx.tsx`, `.source` codegen.
- Multiple root layouts under `/docs` (maintainer guidance): https://github.com/fuma-nama/fumadocs/discussions/860 — "move the providers and layouts to your new root layout."
- Theming (color tokens, fonts): https://www.fumadocs.dev/docs/ui/theme — `--color-fd-*` tokens; no built-in heading-font token (headings styled via scoped CSS selectors); built-in palettes incl. `ocean` (blue-leaning).
- Root Provider: https://www.fumadocs.dev/docs/ui/layouts/root-provider
- Search (Orama): https://www.fumadocs.dev/docs/search and https://www.fumadocs.dev/docs/search/orama — server route handler is the zero-infra default.
- Deploying on Vercel: https://www.fumadocs.dev/docs/deploying
- Fumadocs v15 (Tailwind v4 CSS-first): https://www.fumadocs.dev/blog/v15

## Key Technical Decisions

- **Subpath via Fumadocs route group + `loader({ baseUrl: '/docs' })`.** The `/docs` URL comes from a literal `docs` folder segment inside a `(docs)` route group plus the loader baseUrl. No proxy, no subdomain (satisfies R1). *Rationale:* best SEO (one domain), one deploy, consistent brand; the rejected proxy approach has asset-path/basePath gotchas.
- **Two root layouts via route groups: `app/(marketing)/` and `app/(docs)/`; delete the top-level `app/layout.tsx`.** Each group's `layout.tsx` owns its own `<html>`/`<body>` and provider tree. *Rationale:* Fumadocs needs its own `RootProvider` (search + theme context) that must not wrap marketing pages; the App Router supports multiple root layouts only when there is no shared top-level layout emitting `<html>`/`<body>`. This is the single highest-risk change (avoid nested `<html>`).
- **Style isolation through per-group CSS, not a shared stylesheet.** A new `src/app/(docs)/docs.css` imports `tailwindcss` + Fumadocs `preset.css` + a palette + `@source` for Fumadocs' dist classes, and is imported **only** by the docs root layout. The marketing `globals.css` is untouched. *Rationale:* prevents Fumadocs base/typography from leaking into marketing and vice versa; both compile through the single Tailwind v4 engine but never share tokens.
- **Search = Fumadocs Orama server route handler** at `app/api/search/route.ts`. *Rationale:* zero external infra/accounts, minimal config, fine on Vercel serverless (satisfies R4). Static client search is a later option if a function-free docs section is ever required.
- **Shared fonts module** (`src/app/fonts.ts`) imported by both root layouts. *Rationale:* both trees need the Geist + Space Grotesk `next/font` CSS variables; a shared module avoids duplicate declarations and keeps the docs `@theme --font-sans` resolving.
- **Heading font via scoped CSS selectors.** Fumadocs exposes color tokens and `--font-sans`/`--font-mono` via `@theme`, but no heading-font token. Space Grotesk is applied to docs headings through selectors in `docs.css`. *Rationale:* matches the marketing headline treatment (R3) without a built-in hook.
- **Content policy enforced at authoring time** (R6/R7/R8): a short `content/docs/CONTRIBUTING.md` (or a comment block in `index.mdx`) states the exclusions and the fake-data rule. *Rationale:* the policy is editorial, not code-enforceable; make it explicit so future authors hold the line.

## Open Questions

### Resolved During Planning

- *Subpath vs subdomain?* → Subpath `/docs` in the marketing repo (decided with the user previously; confirmed by R1).
- *Which docs tool?* → Fumadocs v15 (Next 16 + Tailwind v4 native; user-specified).
- *How to keep marketing pages working alongside docs?* → Route-group split with two root layouts (see decisions).
- *Search backend?* → Orama server route handler (zero infra).
- *Does the marketing repo have provider collisions like the app?* → No; it has no next-themes/shadcn/Toaster, so only the `<html>`/`<body>` ownership needs care.

### Deferred to Implementation

- Exact pinned Fumadocs package versions — verify the current v15.x at install time.
- Whether to keep `next.config.ts` or fall back to `next.config.mjs` if `createMDX` TS-resolution misbehaves in CI (documented fallback).
- Whether moved marketing pages use the `@/*` alias or adjusted relative imports — pick whichever yields the smallest diff once the files move.
- Final sidebar copy/labels and per-page slugs — settle while authoring `meta.json`.
- Whether to add a Playwright smoke test now or defer (the repo currently has no test framework; see System-Wide Impact).

## High-Level Technical Design

> *This illustrates the intended approach and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

Target route/layout structure after the refactor (route groups are invisible in the URL; the literal `docs` segment + loader baseUrl produce `/docs`):

```
src/app/
  fonts.ts                       # shared next/font exports (Geist, Geist Mono, Space Grotesk)
  globals.css                    # marketing styles (UNCHANGED)
  (marketing)/
    layout.tsx                   # root layout #1: <html>/<body>, fonts, imports globals.css, metadata
    page.tsx                     # landing page (moved from app/page.tsx)
    components/ ...               # Nav/Footer/etc. (moved or referenced via @/ alias)
  (docs)/
    layout.tsx                   # root layout #2: <html>/<body>, fonts, imports docs.css, <RootProvider>
    docs.css                     # tailwindcss + fumadocs preset + palette + @source (docs-only)
    docs/
      layout.tsx                 # <DocsLayout> sidebar/nav/logo, tree={source.getPageTree()}
      [[...slug]]/page.tsx       # renders MDX; generateStaticParams + generateMetadata
  api/
    search/route.ts              # Orama server search (createFromSource)
content/docs/
  index.mdx, ... + meta.json     # authored docs + sidebar tree
source.config.ts                 # defineDocs(dir: 'content/docs')
lib/source.ts                    # loader({ baseUrl: '/docs', ... })
lib/layout.shared.tsx            # baseOptions(): nav title, logo, links
```

Proposed documentation IA (sidebar tree) — grounded in the app, AI identification omitted, security/ops detail kept out:

```
Getting started
  - Welcome / overview
  - Core concepts (glossary)
  - Navigating the app
  - Reading the dashboard
Inventory
  - Inventory overview (categories, statuses, ownership)
  - Adding an item            [photo upload; NO AI identification]
  - Editing items & item detail/history
  - Bulk import (CSV)
  - Vehicles
  - Ammunition
Personnel
  - Roster overview
  - Adding & editing officers
  - Bulk import
  - Assigning equipment (assignment vs checkout)
  - Officer profile & history
Qualifications & compliance
  - How compliance works
  - Recording a qualification
  - Qualification types (admin setup)
  - Renewals & expiration warnings
Check-out & check-in
  - Checking out an item
  - Checking in an item
  - Active checkouts & recent returns
  - The chain-of-custody record
Maintenance
  - Maintenance schedules
  - Logging maintenance
  - Overdue & due-soon alerts
Reports
  - Inventory & valuation
  - Compliance reports
  - Maintenance reports
  - Audit log (high-level: what's tracked)   [NO internals/retention]
  - Exporting (CSV/PDF)
Settings & administration
  - Organization profile
  - Ranks & units
  - Qualification types
  - Maintenance schedules
  - Subtypes, depreciation & budget
  - Issue reasons
  - Notifications & alert recipients
  - Users & roles (overview)                  [NO MFA/lockout/recovery runbooks]
Accounts & roles
  - Roles explained (Admin, Armorer, Viewer)
  - Your account (appearance; set up passkeys/MFA in-app — high level only)
```

Bold-bracketed notes mark the R6/R7 exclusion boundaries authors must respect.

## Implementation Units

- [ ] **Unit 1: Install Fumadocs and wire the MDX content pipeline**

**Goal:** Add Fumadocs packages and the build-time MDX plumbing so a docs content source exists and `/docs` can resolve, without yet touching the marketing layout.

**Requirements:** R1, R2, R4 (foundation)

**Dependencies:** None

**Files:**
- Modify: `package.json` (add `fumadocs-ui`, `fumadocs-core`, `fumadocs-mdx`, dev `@types/mdx`)
- Create: `source.config.ts` (`defineDocs({ dir: 'content/docs' })`, `defineConfig()`)
- Modify: `next.config.ts` (convert to ESM `import`, wrap existing config with `createMDX`)
- Modify: `tsconfig.json` (add `paths: { "collections/*": ["./.source/*"] }`)
- Modify: `.gitignore` (add `.source`)
- Create: `lib/source.ts` (`loader({ baseUrl: '/docs', source: docs.toFumadocsSource() })`)
- Create: `src/app/components/mdx.tsx` or `components/mdx.tsx` (`getMDXComponents` merging `fumadocs-ui/mdx`)
- Create: `content/docs/index.mdx` (placeholder so codegen + route have content)

**Approach:**
- Pin current v15.x versions at install time.
- `createMDX` must wrap the **existing** `nextConfig` object, not replace it (the marketing config is currently empty but keep the pattern correct).
- `.source/` is generated on `next dev`/`next build`; expect `collections/server` to be unresolved on a cold `tsc`/lint before the first build — this is normal.

**Patterns to follow:** Fumadocs Manual Installation (Next.js) reference.

**Test scenarios:**
- Test expectation: none — dependency/config/scaffolding. Behavior is verified by build in later units.

**Verification:**
- `next build` completes and generates `.source/`.
- No regression to the existing marketing build (landing page still builds).

- [ ] **Unit 2: Refactor to route groups with two root layouts**

**Goal:** Split the app into `(marketing)` and `(docs)` route groups, each owning its own `<html>`/`<body>`, so Fumadocs can have an isolated provider tree while the landing page is unchanged. Add a shared fonts module.

**Requirements:** R2

**Dependencies:** Unit 1 (so the docs group has something to point at) — may be developed in parallel but lands after.

**Files:**
- Create: `src/app/fonts.ts` (export Geist, Geist Mono, Space Grotesk `next/font` instances + their variable class string)
- Create: `src/app/(marketing)/layout.tsx` (root layout: `<html>`/`<body>`, font variables, `import "../globals.css"`, metadata + favicon — moved from the old root)
- Move: `src/app/page.tsx` → `src/app/(marketing)/page.tsx` (fix imports to `@/*` alias or adjusted relative paths)
- Delete: `src/app/layout.tsx` (top-level root removed so groups can own `<html>`)
- Modify: `src/app/components/Nav.tsx`, `src/app/components/Footer.tsx` (add a "Docs" link → `/docs`)
- Possibly move: `src/app/components/*` under `(marketing)/` or leave in place if `@/*`-imported (choose smallest diff)

**Approach:**
- Exactly one `<html>`/`<body>` per rendered route — the top-level layout must go away (highest-risk pitfall: nested `<html>` breaks hydration).
- The marketing repo has no next-themes/shadcn/Toaster, so this is purely an `<html>`/`<body>` + fonts + globals.css relocation — no provider untangling.
- Keep all existing marketing metadata/OpenGraph/favicon in the `(marketing)` root layout.

**Patterns to follow:** App Router multiple-root-layouts via route groups (Fumadocs Discussion #860). Read the installed Next docs under `node_modules/next/dist/docs/` for the exact route-group root-layout behavior before moving files.

**Test scenarios:**
- Test expectation: none (structural) — verified by render/build outcomes below.

**Verification:**
- `/` renders the landing page identically to before (visual diff via screenshot vs. current production).
- Page source contains exactly one `<html>` and one `<body>`.
- Fonts (Geist/Space Grotesk) still apply on the landing page; `npm run build` passes.

- [ ] **Unit 3: Mount the docs route group, layout, catch-all page, and search**

**Goal:** Render Fumadocs at `/docs` with sidebar/nav, MDX page rendering, static generation, and working search.

**Requirements:** R1, R2, R4

**Dependencies:** Unit 1, Unit 2

**Files:**
- Create: `src/app/(docs)/layout.tsx` (root layout: `<html>`/`<body>`, shared fonts, `import "./docs.css"`, `<RootProvider>`)
- Create: `src/app/(docs)/docs/layout.tsx` (`<DocsLayout tree={source.pageTree} {...baseOptions()}>`)
- Create: `src/app/(docs)/docs/[[...slug]]/page.tsx` (`DocsPage`/`DocsTitle`/`DocsBody`; `generateStaticParams`; `generateMetadata`)
- Create: `lib/layout.shared.tsx` (`baseOptions()` — nav title "Armory Intel Docs", logo, link back to app/marketing)
- Create: `src/app/api/search/route.ts` (`createFromSource(source, { language: 'english' })`)

**Approach:**
- `/docs` path = `(docs)/docs/...` folder segment + `loader baseUrl: '/docs'` from Unit 1.
- `RootProvider` lives only in the docs root layout (never in marketing).
- Keep `generateStaticParams` so docs prerender statically on Vercel; do not force the route dynamic.

**Patterns to follow:** Fumadocs Manual Installation + Root Provider + Search references.

**Test scenarios:**
- Test expectation: none (framework integration) — verified by render/build below; optional smoke test deferred (see System-Wide Impact).

**Verification:**
- `/docs` renders the placeholder page with sidebar + nav.
- A nested page (e.g. `/docs/inventory`) resolves once content exists.
- Search dialog opens (Cmd/Ctrl-K) and returns results against indexed content.
- `next build` prerenders docs routes (visible in build output as static).

- [ ] **Unit 4: Brand theming and style isolation**

**Goal:** Make the docs look like the marketing site (navy/steel-blue, Space Grotesk headings, Geist body) while guaranteeing zero style bleed in either direction.

**Requirements:** R3

**Dependencies:** Unit 3

**Files:**
- Create: `src/app/(docs)/docs.css` (`@import "tailwindcss"`; `@import "fumadocs-ui/css/<palette>.css"`; `@import "fumadocs-ui/css/preset.css"`; `@source "../../../node_modules/fumadocs-ui/dist/**/*.js"`; `@theme` font vars; `:root`/`.dark` overrides of `--color-fd-*`; heading-font selectors)
- Modify: `src/app/(docs)/docs/layout.tsx` and `lib/layout.shared.tsx` (logo/nav title to match brand)

**Approach:**
- Override `--color-fd-primary`/`--color-fd-accent`/backgrounds to the brand oklch values (reuse steel-blue `oklch(0.52 0.16 252)` / navy). Start from the `neutral` or `ocean` palette.
- Map `--font-sans` → Geist, `--font-mono` → Geist Mono via `@theme`; apply Space Grotesk to docs headings via CSS selectors (no built-in heading token).
- The required `@source` directive must point at Fumadocs' dist or the docs UI renders unstyled.
- **Never** import Fumadocs preset into `src/app/globals.css`.

**Patterns to follow:** Fumadocs Themes reference; mirror the marketing `@theme`/`oklch` token style.

**Test scenarios:**
- Test expectation: none (styling) — verified visually.

**Verification:**
- Docs render with brand colors + Space Grotesk headings + Geist body (screenshot review).
- Marketing pages are visually unchanged (no Fumadocs base/typography bleed) — screenshot diff of `/`.
- Docs UI is fully styled (sidebar, search, prose) — confirms `@source` is working.

- [ ] **Unit 5: Scaffold the full documentation IA**

**Goal:** Create the complete sidebar tree (all sections from the IA) with `meta.json` ordering and stub pages, so navigation reflects the real product structure even before every page is written.

**Requirements:** R5, R6, R7

**Dependencies:** Unit 1 (content source), Unit 3 (rendering)

**Files:**
- Create: `content/docs/meta.json` (top-level section order)
- Create: section folders + `meta.json` + stub `.mdx` per the IA tree (Getting started, Inventory, Personnel, Qualifications & compliance, Check-out & check-in, Maintenance, Reports, Settings & administration, Accounts & roles)
- Create: `content/docs/CONTRIBUTING.md` (authoring policy: exclude AI identification; exclude sensitive security/ops detail; fake "Harbor City PD" data only)

**Approach:**
- Mirror the app's navigation order/labels so the docs match users' mental model.
- Stubs carry a title + one-line intro + "coming soon" so the tree is navigable and builds.
- Encode the R6/R7 exclusions in `CONTRIBUTING.md` and as comments at the top of relevant stubs (e.g. the Settings/Users page).

**Patterns to follow:** Fumadocs `meta.json` page-tree convention.

**Test scenarios:**
- Test expectation: none (content scaffolding) — verified by navigation/build below.

**Verification:**
- Sidebar shows all sections in the intended order; every stub route resolves and builds.
- No stub references AI identification or any excluded operational/security detail.

- [ ] **Unit 6: Author the starter content set**

**Goal:** Write real, brand-consistent documentation for the starter scope so the structure is validated with genuine content.

**Requirements:** R5, R6, R7, R8, R9

**Dependencies:** Unit 5

**Files:**
- Create/Modify under `content/docs/`:
  - `getting-started/` — welcome/overview, core-concepts (glossary), navigating-the-app, reading-the-dashboard
  - `inventory/` — overview, adding-an-item (photo upload, **no AI identification**)
  - `check-out-check-in/` — checking-out, checking-in
  - `qualifications/` — how-compliance-works, recording-a-qualification

**Approach:**
- Use the app feature map for accuracy (categories, statuses, assignment-vs-checkout distinction, compliance states).
- All examples use Harbor City PD fake data (officers, badges, sample serials) — never real PII.
- Keep security/account topics at "how to use" altitude; link to in-app help for anything sensitive rather than documenting reset/recovery/lockout flows.
- Add screenshots only with fake data; reuse the marketing site's `public/screens/*` style if helpful.

**Patterns to follow:** Marketing site voice/brand; Harbor City PD dataset already used in the marketing screenshots.

**Test scenarios:**
- Test expectation: none (content) — editorial review against the content policy.

**Verification:**
- Each starter page renders, is reachable from the sidebar, and search returns it.
- Editorial pass confirms: no AI identification, no excluded security/ops detail, fake data only (R6/R7/R8 checklist).
- `/docs` is linked from the marketing Nav/Footer and the round-trip (marketing → docs → app) works.

## System-Wide Impact

- **Interaction graph:** The route-group refactor is the only change touching existing behavior. Removing the top-level `app/layout.tsx` and moving the landing page is the blast radius; everything else is additive (new files under `(docs)/`, `content/docs/`, `lib/`, config).
- **Error propagation:** Docs are static MDX with no app data — minimal runtime failure surface. The only server function is `/api/search`; if it errors, search degrades but pages still render.
- **State lifecycle risks:** None (no persistent data, no auth in docs). `.source` codegen is build-time only.
- **API surface parity:** N/A — docs do not touch the `ArmoryAI` app or its APIs.
- **Integration coverage:** The marketing↔docs coexistence (single `<html>` per route, no style bleed) is the cross-cutting concern; verified via build + screenshot diff of `/` before/after, not unit tests.
- **Unchanged invariants:** The marketing landing page (`/`), its styling (`globals.css`), `app.armoryintel.co` (the app, untouched), and the Vercel deploy config all remain as-is. No DNS change — `/docs` is the same deploy.
- **Testing note:** The marketing repo has no automated test framework today, and this work is config/scaffolding/content with no business logic. Verification is build success + visual/screenshot review + an editorial content-policy checklist. A Playwright smoke test (`/` renders, `/docs` renders, search opens) is a reasonable optional add but is deferred unless desired.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Nested `<html>`/`<body>` after the route-group split breaks hydration | Delete the top-level `app/layout.tsx`; exactly one root layout per group; verify single `<html>` in page source and a clean build before proceeding (Unit 2). |
| Fumadocs Tailwind styles bleed into marketing (or vice versa) | Per-group CSS: `docs.css` imported only by the docs root layout; never touch `globals.css`; verify `/` is visually unchanged (Unit 4). |
| Docs UI renders unstyled | Include the `@source` directive pointing at `fumadocs-ui/dist`; verify in Unit 4. |
| `.source` codegen missing on cold/CI build | `createMDX` hooks generation into `next build` (which Vercel runs); gitignore `.source`; accept that pre-build `tsc`/lint may flag `collections/server`. |
| `next.config.ts` + `createMDX` TS-resolution issue in CI | Documented fallback: switch `next.config.ts` → `next.config.mjs`. |
| Fonts don't resolve in the docs tree | Shared `src/app/fonts.ts` imported by both root layouts. |
| Author accidentally documents excluded material (AI ID / security ops) | `content/docs/CONTRIBUTING.md` policy + stub-level comments + an editorial checklist in Unit 6 verification. |
| "This is not the Next.js you know" (app repo AGENTS.md) — App Router specifics may differ | The marketing repo is standard Next 16, but still read `node_modules/next/dist/docs/` for route-group/root-layout behavior before the Unit 2 refactor. |

## Documentation / Operational Notes

- Add a "Docs" link to the marketing `Nav` and `Footer` (Unit 2/Unit 6).
- No Vercel config or DNS change needed — `/docs` ships on the existing deploy and prerenders statically.
- After implementation, capture a `docs/solutions/` note (via `ce:compound`): "Fumadocs v15 + Tailwind v4 marketing/docs route-group split" — the first entry in an otherwise-empty knowledge base.
- Establish a lightweight authoring checklist (no AI ID, no sensitive security/ops, fake data only) so the docs stay on the right side of the CJIS data-minimization posture as they grow.

## Sources & References

- Fumadocs Manual Installation (Next.js): https://www.fumadocs.dev/docs/manual-installation/next
- Multiple root layouts under /docs (maintainer): https://github.com/fuma-nama/fumadocs/discussions/860
- Themes / tokens: https://www.fumadocs.dev/docs/ui/theme
- Root Provider: https://www.fumadocs.dev/docs/ui/layouts/root-provider
- Search (Orama): https://www.fumadocs.dev/docs/search · https://www.fumadocs.dev/docs/search/orama
- Deploying (Vercel): https://www.fumadocs.dev/docs/deploying
- Fumadocs v15 (Tailwind v4 CSS-first): https://www.fumadocs.dev/blog/v15
- App feature source of truth (separate repo `ArmoryAI`): `src/app/(dashboard)/*`, `prisma/schema.prisma`, `src/components/dashboard/sidebar.tsx`
