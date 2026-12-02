# Mobile portfolio release

## Architecture and behavior

The App Router still statically generates the homepage, archive and six case studies. The server sends a readable mobile presentation. After hydration, a media-query subscription selects the desktop experience on larger displays and updates when the viewport crosses the breakpoint. Compact touch landscape retains the phone presentation. Desktop scene and cursor code load separately. Both presentations read the same project and Workbench records.

The mobile header uses a native modal dialog with focus containment, Escape dismissal and scroll locking. Theme selection persists across routes and reloads. The initial document applies the saved or system theme before painting. The homepage preserves the original section anchors and links to its project explorer, archive and contact channels.

## Sculpture

At 375 × 812 the original body scrolled 900 pixels while the window reported zero. The viewport ScrollTrigger received the wrong scroll position. The existing canvas also lived inside the homepage. The mobile shell now renders a persistent SVG projection of a rotating sphere. Its position follows normalized document scroll, and a ResizeObserver updates the travel range after content changes. A single scheduled animation frame coalesces changes. Hidden tabs suspend drawing, unchanged progress skips geometry updates and reduced motion uses a fixed pose. Mobile routes open zero WebGL canvases. The desktop retains its Three.js scene.

## Engineering Workbench

The mobile diagram has a responsive column of native node buttons and an SVG rail showing directed connections. Selecting a node marks it with a check, highlights its connections and reveals its responsibility, technology and named incoming or outgoing relationships. Previous/next, Enter, Space and an explicit disclosure control support exploration. Each case study also exposes pipeline inputs and outputs, decisions, trade-offs and results.

Five studies were checked against implementation source. The blueprint records the revisions. PulseSync uses the documented sensor-to-display prototype. Its firmware, timing and hardware performance were unavailable for verification.

## Route coverage

| Route | Chromium | WebKit |
| --- | --- | --- |
| / | Pass | Pass |
| /projects | Pass | Pass |
| /projects/splitsphere | Pass | Pass |
| /projects/rapaport | Pass | Pass |
| /projects/secretspeak | Pass | Pass |
| /projects/tabster | Pass | Pass |
| /projects/pulsesync | Pass | Pass |
| /projects/enginexus | Pass | Pass |

The matrix covers 360 × 800, 375 × 812, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768 and 1440 × 900 in both color schemes. Across both browser engines this totals 224 route, size and theme combinations. Assertions check page loading, theme, landmarks, horizontal bounds, absence of rendered images and uncaught page errors. At phone and portrait-tablet widths they also check scroll-dependent sculpture geometry and absence of WebGL canvases. At 360, 375 and 430 pixels the suite activates every node in each case study, checks the detail and selected edge, closes the panel and reopens it with Enter.

## Additional checks

- Passed ESLint, TypeScript, npm test and the optimized Next.js production build. Next.js reported an external home-directory lockfile that it ignored.
- Exercised menu focus containment and return, scroll locking, stored theme after reload, all six explorer-to-study links, inline implementation details, reduced motion and phone rotation.
- With WebGL disabled, a 62-second mobile session performed 705 scroll updates. The sculpture remained mounted and its geometry stayed stable during a subsequent idle interval. Navigation from menu to archive to a case study remained functional.
- On desktop, exercised the six topology inspectors, decision tabs and walkthroughs, fullscreen entry and Escape exit, homepage WebGL and native scrolling after startup.
- Checked robots.txt, sitemap.xml, icon.svg and apple-icon.png responses and the missing-project 404.
- Existing image assets and the pre-existing untracked brag-output directory were preserved.

## Reproducing the browser matrix

Build the project, start its production server and run the following in an environment with Playwright and its browser binaries installed.

~~~sh
npm run build
npm run start
# In a second terminal
node scripts/verify-mobile.mjs chromium
node scripts/verify-mobile.mjs webkit
~~~

PORTFOLIO_URL overrides the default localhost port 3000. PLAYWRIGHT_MODULE can point to an existing Playwright installation. BROWSER_EXECUTABLE can select a compatible local binary.

## Validation limits

Chromium and WebKit ran under browser automation. Physical iOS Safari and Android Chrome, device browser-chrome transitions, thermal behavior, battery drain and real-device frame timing remain unmeasured. Contrast checks covered the base palette; accessibility checks covered the exercised interactions and did not include a full assistive-technology audit.
