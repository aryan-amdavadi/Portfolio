# Mobile Portfolio — Complete Visual & UX Transformation Blueprint

**Status:** Phase 0 Approved Specification  
**Concept:** *The Digital Engineering Atelier*  
**Repository:** `aryan-amdavadi/Portfolio` (`main` baseline `8a90291`)  

---

## 1. Repository & Baseline Audit

An inspection of the active repository (`src/app/`, `src/components/mobile/`, `src/components/desktop/`, `src/styles/`, `src/data/`, `src/hooks/`, and `scripts/`) establishes the current architecture and constraints:

- **Framework & Stack:** Next.js `16.3.5` (App Router with static generation), React `19.2.8`, TypeScript `5`, GSAP `3.15.0` (`@gsap/react`), Three.js `0.186.0`, OGL `1.0.11`.
- **Routes (15 statically generated pages):**
  - `/` (`src/app/page.tsx`) — Homepage (`Home`)
  - `/projects` (`src/app/projects/page.tsx`) — Full project archive (`ProjectsIndexPage`)
  - `/projects/[id]` (`src/app/projects/[id]/page.tsx`) — 6 statically generated case studies (`splitsphere`, `rapaport`, `secretspeak`, `tabster`, `pulsesync`, `enginexus`)
  - Metadata/utility routes: `/robots.txt`, `/sitemap.xml`, `/icon.svg`, `/apple-touch-icon.png`
- **Responsive Presentation Boundary (`src/components/mobile/Presentation.tsx`):**
  - Uses `useSyncExternalStore` on media query `(max-width: 768px), (max-width: 960px) and (max-height: 540px) and (pointer: coarse)` to split rendering cleanly between dedicated `mobile` and `desktop` component trees while sharing canonical data (`src/data/projects.ts`, `src/data/workbench.ts`), theme preference (`src/hooks/useTheme.ts`, `ThemeToggle.tsx`, pre-paint inline theme script in `src/app/layout.tsx`), and App Router pages.
- **Image-Free UI Invariant (`scripts/verify-routes-and-data.js`):**
  - Zero `next/image` imports, zero `<img>` / `<Image>` DOM tags, and zero CSS `background-image:` declarations across `src/`.
  - All files under `public/images/projects/` (`*.webp`, `*.jpg`) remain untouched on disk for OpenGraph metadata and asset integrity tests.
- **Baseline Health Checks:**
  - `npm test` (`scripts/verify-routes-and-data.js`): passed (route, project catalog, asset integrity, image-free UI, workbench data checks).
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npm run lint`: passed with 0 errors.
  - `npm run build`: passed cleanly (static prerender of all 15 routes).
  - *Visual audit note:* Live Chrome DevTools connection was unavailable at Phase 0 because `DevToolsActivePort` was not active in the local Chrome profile; baseline audit findings below are grounded in full source, stylesheet, DOM structure, and token inspection.

---

## 2. Why the Existing Mobile UI Looks Basic

The prior mobile rebuild (`aa38144`..`8a90291`) solved structural bugs (document scrolling, horizontal overflow, WebGL battery overhead, and tap target sizing), but stopped at bare minimum HTML scaffolding:

1. **Minimal Unstyled Foundation (`src/styles/mobile.css` — 93 lines):**
   - Relies on raw browser `Georgia, serif` and `system-ui` rather than curated editorial/technical font pairings. Notice also that `f5e7618` removed external Google Font links from `src/app/layout.tsx`, leaving typography entirely dependent on generic system fallbacks.
   - Uses a single uniform column (`max-width: 44rem`) where every homepage section repeats the exact same `display: grid; gap: 1rem` block separated by flat 1px lines.
2. **Undifferentiated Opening Viewport:**
   - The hero (`MobileHome.tsx`) renders four plain centered/stacked items (`<small>`, `<h1>`, `<p>`, and a single dark rectangle CTA) with no spatial tension, editorial framing, typographic contrast, or structured technical metadata.
   - `MobileSculpture` drifts behind text at static `0.34` opacity with an arbitrary elliptical path rather than interacting intentionally with section geometry.
3. **Reliance on Default Browser Controls:**
   - Project selection uses a native HTML `<select>` dropdown inside `.folio-pager`, hiding 5 of 6 projects behind a picker instead of providing an editorial publication exploration experience.
   - Case studies rely on unstyled native `<details>`/`<summary>` toggles (`MobileCaseStudy.tsx` is 33 lines total) and uniform plain-text sections.
   - Navigation (`MobileNavigation.tsx`) opens a small `88vw` boxed `<dialog>` resembling a generic alert modal rather than an architectural full-screen studio menu.
4. **Under-Engineered Workbench (`MobileWorkbench.tsx` — 56 lines):**
   - Renders a 48px-wide SVG bracket strip alongside plain stacked buttons (`01..04`) and a `Hide node details` toggle.
   - Exposes only node selection — omitting the rich `flowSteps` execution pipeline, `decisions` trade-off analysis, `primaryConstraint` framing, stage classifications, and connected channel navigation already modeled in `src/data/workbench.ts`.
5. **Flat Color & Surface Hierarchy:**
   - Dark mode falls back to `#212F45` with unlayered backgrounds (`var(--bg-base)` everywhere, no distinct elevated card or plate tiers) and bright `#98e3d5` underlined links.
   - Light mode sets `--bg-base: #f4f5f4` with minimal border contrast (`#9ba5a1`) and no refined porcelain/surface elevation separation.

---

## 3. Existing Reusable Functionality & Data Assets

The following modules and data contracts will be reused directly without altering backend logic, APIs, or canonical content:

- **`src/data/projects.ts`:** Canonical catalog of all 6 projects (`splitsphere`, `rapaport`, `secretspeak`, `tabster`, `pulsesync`, `enginexus`), including `title`, `category`, `role`, `problem`, `solution`, `technology`, `githubUrl`, `liveUrl`, `caseStudyRoute`, `figureLabel`, `accentColor`, `accentColorLight`, and structured `caseStudy` fields (`problem`, `idea`, `system`, `challenge`, `solution`, `details`, `result`).
- **`src/data/workbench.ts`:** Canonical `PROJECT_WORKBENCH_DATA` and `getWorkbenchData()` containing `systemTitle`, `subsystem`, `primaryConstraint`, `verifiedScopeNote` (for PulseSync), `nodes` (with `stage`, `category`, `responsibility`, `tech`), `edges`, `flowSteps` (`stepNumber`, `phase`, `summary`, `activeNodeIds`, `activeEdgeIds`, `inputPayload`, `outputResult`), and `decisions` (`choice`, `rationale`, `tradeOff`).
- **`src/hooks/useTheme.ts` & `src/components/layout/ThemeToggle.tsx`:** Synchronized dark/light persistence via `localStorage` (`theme-preference`), `themechange` custom event, and `EngineState.theme` synchronization.
- **`src/hooks/useReducedMotion.ts`:** `prefers-reduced-motion` media query listener.
- **`src/components/mobile/Presentation.tsx` & `CasePresentation.tsx`:** Responsive media-query boundary (`768px` / compact coarse landscape).
- **`src/app/layout.tsx` pre-paint theme script:** Prevents light/dark flash prior to React hydration.

---

## 4. Components Requiring Replacement or Transformation

| Current File | Status | Replacement / Evolution Plan |
| --- | --- | --- |
| `src/styles/mobile.css` | Replace & modularize | Transform into the **Atelier Mobile Design System** (`src/styles/mobile/`), strictly scoped to mobile media queries and `.atelier-*` classes. |
| `src/components/mobile/MobileNavigation.tsx` | Replace | Transform into a signature fixed Atelier bar + full-screen editorial navigation canvas (`100dvh`) with active section tracking, quick project jump index, GSAP/CSS staggered transitions, accessible focus trapping, and theme toggle. |
| `src/components/mobile/MobileSculpture.tsx` | Upgrade | Retain and elevate the wireframe globe SVG with equatorial ring, precision reticle ticks, section-choreographed scroll kinematics, subtle multi-plane studio depth, and instant reduced-motion resting state. |
| `src/components/mobile/MobileHome.tsx` | Replace | Split into purpose-built editorial components: `MobileHero`, `MobileShowcase` (all 6 projects with varied layouts + custom inline SVG schematics), `MobilePractice` (Builder / Systems / Engineering Process), `MobileConnect`, and `MobileArchive`. |
| `src/components/mobile/MobileWorkbench.tsx` | Replace | Transform into an interactive 3-mode mobile technical exploration environment (`Topology` vertical routed SVG graph, `Execution Flow` interactive step player, `Trade-Offs` constraints & decisions) with touch + keyboard traversal and integrated node inspector. |
| `src/components/mobile/MobileCaseStudy.tsx` | Replace | Transform into a multi-composition technical editorial article with reading progress hairline, custom hero schematic, numbered technical chapters, interactive Workbench, interactive implementation pipeline, structured trade-off plates, and rich Prev/Next project spread. |
| `src/components/mobile/Presentation.tsx` & `CasePresentation.tsx` | Preserve | Keep responsive boundary intact (`<= 768px` and compact coarse landscape). |

---

## 5. Creative Direction: *The Digital Engineering Atelier*

### 5.1 Design Philosophy
The mobile portfolio is designed as an **independent architectural & digital engineering studio publication**. Every viewport balances **oversized editorial serif headlines**, **crisp geometric sans body copy**, and **precision monospace technical annotations**, framed by hairline structural dividers and purposeful negative space.

### 5.2 Typography System (Mobile-Scoped Self-Hosted Fonts via `next/font/google`)
Using `next/font/google` with dedicated `--atelier-font-*` CSS variables ensures zero external runtime network requests, zero layout shift, and zero impact on desktop typography:
- **Display & Editorial Serif (`Cormorant Garamond` — 400, 500, 600 + italics):** High-contrast hairline strokes and sculpted condensed proportions allow oversized mobile display lines (`clamp(3.1rem, 13.5vw, 5.25rem)`) and large numerals (`01`–`06`) to fit cleanly at `360px`–`430px` without wrapping awkwardly.
- **UI & Body Sans (`Plus Jakarta Sans` — 400, 500, 600, 700):** Refined geometric clarity for readable body paragraphs (`1rem / 1.65`, capped at `52ch`), navigation labels, and tactile controls.
- **Technical Monospace (`JetBrains Mono` — 400, 500, 600):** Compact metadata stamps, node classifications, index numerals (`REC // 01`), and schema annotations (`0.72rem`–`0.78rem`, tabular figures).

### 5.3 Refined Dual-Theme Color & Surface System
All light and dark tokens are calibrated for WCAG AA+ legibility and scoped exclusively inside mobile viewports (`@media (max-width: 768px), (max-width: 960px) and (max-height: 540px) and (pointer: coarse)`):

- **Light Theme (*Architectural Porcelain*):**
  - Canvas (`--bg-base`): `#F4F4F0`
  - Primary Surface (`--at-surface`): `#FFFFFF`
  - Recessed Plate (`--at-surface-recessed`): `#EAEAE4`
  - Elevated Surface (`--at-surface-elevated`): `#FCFCFA`
  - Primary Text (`--at-ink-1`): `#202522`
  - Secondary Text (`--at-ink-2`): `#525B56` (contrast > 6.5:1 on `#F4F4F0` and `#FFFFFF`)
  - Muted Technical Text (`--at-ink-3`): `#626A65` (contrast > 4.9:1 on `#F4F4F0` and `#FFFFFF`)
  - Accent (`--at-accent`): `#0E5A51` (Deep Forest Teal, > 7.1:1 on `#FFFFFF` and `#F4F4F0`)
  - Accent Soft (`--at-accent-soft`): `rgba(14, 90, 81, 0.08)`
  - Hairline Borders: `rgba(32, 37, 34, 0.11)` (subtle), `rgba(32, 37, 34, 0.24)` (strong)

- **Dark Theme (*Obsidian Graphite*):**
  - Canvas (`--bg-base`): `#0E1110`
  - Primary Surface (`--at-surface`): `#151918`
  - Recessed Plate (`--at-surface-recessed`): `#0A0C0B`
  - Elevated Surface (`--at-surface-elevated`): `#1D2220`
  - Primary Text (`--at-ink-1`): `#F2F2ED`
  - Secondary Text (`--at-ink-2`): `#B2BAB5` (contrast > 8.5:1)
  - Muted Technical Text (`--at-ink-3`): `#858E89` (contrast > 4.9:1)
  - Accent (`--at-accent`): `#58CFC0` (Restrained Mineral Teal, > 9.0:1 on `#0E1110` and `#151918`)
  - Accent Soft (`--at-accent-soft`): `rgba(88, 207, 192, 0.10)`
  - Hairline Borders: `rgba(242, 242, 237, 0.11)` (subtle), `rgba(242, 242, 237, 0.24)` (strong)

*Note on CSS Image-Free Compliance:* All subtle textures, blueprint grids, and atmospheric depth layers are implemented using inline `<svg>` patterns or `background:` CSS gradients (strictly avoiding `background-image:` to preserve 100% pass rate on `scripts/verify-routes-and-data.js`).

---

## 6. New Mobile Information Architecture & Component Design

```
src/components/mobile/
├── Presentation.tsx              # Unchanged responsive boundary
├── CasePresentation.tsx          # Unchanged case-study responsive boundary
├── MobileNavigation.tsx          # Signature fixed bar + 100dvh full-screen Atelier menu
├── MobileSculpture.tsx           # Scroll-choreographed orbital wireframe SVG + horizon depth
├── MobileHome.tsx                # Orchestrates homepage chapters & interactive workbench drawer/dock
├── MobileHero.tsx                # Asymmetric editorial opening composition + scroll indicator
├── MobileProjectVisual.tsx       # 6 bespoke inline SVG technical schematics (no raster assets)
├── MobileShowcase.tsx            # Varied 6-chapter vertical exhibition + inline quick-jump index
├── MobilePractice.tsx            # Builder profile, Systems decomposition model, 6-step Process rail, Connect
├── MobileWorkbench.tsx           # 3-mode interactive Workbench (Topology, Execution Flow, Trade-Offs)
└── MobileCaseStudy.tsx           # Editorial case study layout + reading progress + Next/Prev spread
```

### Route Experiences
1. **Homepage (`/`):**
   - **Opening Viewport (`MobileHero`):** Top architectural ledger strip (`FULL-STACK & SYSTEMS` / `AI ENGINEERING NEXT`), oversized multi-line serif identity (`Aryan` / *`Amdavadi`*), concise technical thesis positioned asymmetrically, dual tactile actions (`Explore Work` primary + `Project Archive` hairline), contextual specialization tags, and an animated vertical hairline scroll indicator — framed against the rotating wireframe sculpture.
   - **Selected Work (`#work` — `MobileShowcase`):** Vertical studio index strip (`01`–`06` smooth jump) followed by 6 individually styled editorial project chapters. Each chapter pairs its project-specific inline SVG diagram (`MobileProjectVisual`), oversized index numeral, technical highlight, concise problem/solution summary, stack tokens, `Inspect Architecture` trigger (syncing directly into the interactive Workbench console), and `Read Case Study` action.
   - **Interactive Systems Console (`MobileWorkbench` inside `#work`):** Allows selecting any of the 6 projects via a project-switcher bar and exploring its real Topology, Execution Flow, and Engineering Decisions directly on the homepage.
   - **Builder (`#builder`), Systems (`#problem-system`), Process (`#thinking`), Connect (`#connect`):** Distinct asymmetric compositions — editorial pull-quote with hairline rule for Builder, 4-stage `Problem → Decomposition → Engineering → System` pipeline diagram for Systems, interactive/numbered vertical 01–06 Process index, and dramatic full-bleed typographic Connect closing spread (`mailto:aryanb4256@gmail.com`, GitHub, LinkedIn).
2. **Project Archive (`/projects`):**
   - Filterable by discipline (`All`, `Full-Stack`, `Data & Algorithms`, `Hardware & Embedded`) with live index count and varied asymmetric studio catalog rows.
3. **Case Studies (`/projects/[id]`):**
   - Sticky top scroll-progress hairline, editorial header with project accent badge, bespoke full-width SVG schematic, 2×2 engineering ledger, numbered narrative chapters (`01 Problem`, `02 Approach`, `03 Interactive Architecture Workbench`, `04 Implementation Pipeline`, `05 Challenge & Engineering Decisions`, `06 Verified Outcome`), and dramatic Prev/Next case study footer cards.

---

## 7. Motion & Performance Architecture

- **GSAP + ScrollTrigger Integration (Purposeful Motion):**
  - Section chapter reveals and typographic mask entrances use GSAP `gsap.context()` scoped inside mobile components with automatic cleanup on unmount and strict `prefers-reduced-motion: reduce` bypass (rendering all content immediately at full visibility when reduced motion is enabled).
  - Document scroll choreography for `MobileSculpture` uses a single `requestAnimationFrame`-coalesced listener paired with `ResizeObserver` and `document.hidden` suspension — zero competing scroll loops, zero WebGL contexts on mobile.
- **Zero Horizontal Overflow & Safe-Area Compliance:**
  - `overflow-x: clip`, fluid `clamp()` sizing, `100svh`/`100dvh` safe viewport units, `env(safe-area-inset-*)` padding on fixed header and full-screen menu, and minimum `44px × 44px` touch targets across all interactive controls.

---

## 8. Desktop Protection Strategy

Desktop (`min-width: 769px` non-coarse-landscape) remains **100% visually and functionally identical**:
1. **Separate Component Trees:** `DesktopShell`, `DesktopHome`, `DesktopArchive`, and `DesktopCaseStudy` are untouched; mobile changes reside solely in `src/components/mobile/*`.
2. **Scoped Font Variables:** `src/app/layout.tsx` attaches `--atelier-font-display`, `--atelier-font-sans`, and `--atelier-font-mono` variables without modifying `--font-serif`, `--font-sans`, or `--font-mono` used by desktop stylesheets.
3. **Media-Query & Class Scoping:** All global root/theme/scroll token adjustments in `src/styles/mobile.css` (and imported sub-stylesheets) live inside `@media (max-width: 768px), (max-width: 960px) and (max-height: 540px) and (pointer: coarse)` or target `.atelier-*` mobile-only classes.
4. **Desktop Regression Verification (Phase 7):** Production build and Playwright/DOM checks at `1024×768` and `1440×900` will confirm WebGL (`SceneDirector`, `GhostFibers`), `ScrollOrchestrator`, `Navigation`, `ProjectShowcase`, `EngineeringWorkbench`, and `DesktopCaseStudy` remain unaltered.
