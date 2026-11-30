# Mobile reconstruction blueprint

Baseline ead8347, main, tracking origin/main at github.com/aryan-amdavadi/Portfolio. The untracked brag-output directory belongs to earlier work. The available scripts are dev, build, start, lint and test (route, data and image-source assertions).

## Findings

At 375 × 812 in Chromium, assigning body.scrollTop = 900 produced window.scrollY = 0, documentElement.scrollHeight = 812 and body.scrollHeight = 5735. Both html and body set height to 100% and hide horizontal overflow. The body becomes a separate vertical scroller. ScrollOrchestrator uses ScrollTrigger's default viewport scroller, so its progress and the actual reader position diverge. The home-only canvas also unmounts on archive and detail navigation. The mobile timeline drives the camera away while pushing the sculpture into fog. SceneDirector draws an entire scene continuously, alongside a second GhostFibers WebGL renderer. Its resize handler uses innerHeight. Device detection starts at highest quality before downgrading; reduced motion removes the mesh entirely.

The desktop Workbench uses a 960 × 480 SVG, 180-unit nodes, percentage coordinates, fixed-height panel rules and a separate fullscreen layout. Scaling the SVG shrinks text and tap targets together. The home picker, floating inspector and multi-column archive compete for width. Existing dark-first markup reads theme preference after mount. Desktop navigation and the startup overlay independently write body overflow. The loader depends on home-only readiness signals on inner routes.

## Route and component plan

- Home retains introduction, builder, problem/system, project exploration, process and contact anchors. Give identity and project exploration priority. Use a typeset introduction, responsive project selector and inline architecture explorer.
- Archive becomes a vertically ruled index with category, synopsis, stack, case study and external links.
- Each of the six statically generated /projects/[id] pages keeps its metadata, project identity and navigation. Sequence problem, approach, architecture, implementation, decisions, constraints and results in a single reading column.
- Use a width media query with a deterministic hydration snapshot and a dedicated shell. Keep desktop navigation, scene, GhostFibers, showcase, fullscreen Workbench and cursor in their existing presentation. Share canonical project records, theme preference and routes.
- Use a neutral porcelain or deep navy page, graphite or white text, teal selection, serif display lettering, mono captions and ruled sections. Size controls at least 44px; include visible text for selection. Pad the header and page with safe-area insets. Native modal navigation handles keyboard focus.
- Restore document scrolling on mobile. Render a projected wireframe sphere in a persistent shell using inline vector geometry and a single demand-driven frame producer. Size its trajectory relative to the viewport. Read document progress after scroll or geometry change, dispose observers and suspend in background tabs. Keep a still projected sculpture under reduced motion. This also works without GPU contexts.
- Lay nodes on a vertical rail with routed SVG connections and full-width HTML buttons. Show selected inputs, outputs and responsibilities below. Verify code and data rather than assuming existing portfolio claims are accurate. PulseSync is documented as a prototype and has no linked firmware.
- Preserve existing images on disk. FlowingMenu currently renders text. Metadata references are distinct from UI image rendering.

## Verification

Check every route at 360, 375, 390, 430, 768 and 1024 pixels, both themes, then desktop. Exercise menu focus, anchors, all project nodes, details, resize, reverse scrolling, reduced motion and unavailable WebGL. Compare actual document bounds and sculpture pose. Run lint, typecheck, route/data tests and a production build. Record available browser engines and distinguish emulation from physical hardware. Commit each phase independently.

## Workbench evidence

| Project | Source revision | Implementation inspected |
| --- | --- | --- |
| SplitSphere | 8955f75 | apps/api expense service, split utilities and balance/utils/balance.utils.ts |
| RapaportCalculator | 9607f6d | backend/src/services/importService.ts and calculateService.ts |
| SecretSpeak | b4901ab | language-engine/src/tokenizer.ts, translator.ts and language.ts |
| Tabster | 0d850ca | backend/server.js and frontend Products, Cart, Checkout and OrderHistory components |
| EngiNexus | 9fe1705 | app/api/projects/[id]/team/route.ts, lib/team-formation.ts and prisma/schema.prisma |
| PulseSync | portfolio documentation only | Documented sensing, FreeRTOS and OLED prototype. Firmware behavior and timing have no independent validation. |
