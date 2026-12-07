// Run against a production server with Playwright available in the test environment.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.argv[2] || 'chromium';
const baseURL = process.env.PORTFOLIO_URL || 'http://localhost:3000';
const ids = ['splitsphere', 'rapaport', 'secretspeak', 'tabster', 'pulsesync', 'enginexus'];
const routes = ['/', '/projects', ...ids.map((id) => '/projects/' + id)];
const sizes = [
  [360, 800],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1440, 900],
];

async function inspectWorkbench(page) {
  const nodes = page.locator('.at-wb-nodes button');
  const count = await nodes.count();
  assert(count > 1);
  for (let index = 0; index < count; index++) {
    const button = nodes.nth(index);
    await button.tap();
    await page.waitForFunction(
      (i) => document.querySelectorAll('.at-wb-nodes button')[i].getAttribute('aria-pressed') === 'true',
      index
    );
    const buttonTitle = await button.locator('.at-wb-node-title').innerText();
    const inspectorTitle = await page.locator('.at-wb-inspector-title').innerText();
    assert.equal(buttonTitle.trim(), inspectorTitle.trim());
    assert((await page.locator('.at-wb-edge-active').count()) > 0);
  }

  await page.getByRole('button', { name: 'Hide node details' }).click();
  assert.equal(await page.locator('.at-wb-inspector').count(), 0);
  await nodes.first().focus();
  await page.keyboard.press('ArrowDown');
  await page.locator('.at-wb-inspector').waitFor();

  await page.getByRole('tab', { name: /Execution/i }).click();
  await page.locator('.at-wb-flow').waitFor();
  await page.getByRole('tab', { name: /Decisions/i }).click();
  await page.locator('.at-wb-decisions').waitFor();
  await page.getByRole('tab', { name: /Topology/i }).click();
}

async function inspectMobileMenu(page) {
  const trigger = page.locator('.atelier-nav-trigger');
  await trigger.click();
  const dialog = page.locator('.atelier-menu[open]');
  await dialog.waitFor();
  await page.getByRole('button', { name: 'Close navigation menu' }).click();
  await page.waitForFunction(() => !document.querySelector('.atelier-menu')?.hasAttribute('open'));
}

async function inspectMobileScroll(page) {
  const path = page.locator('.atelier-scene svg > path');
  const before = await path.getAttribute('d');
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.waitForFunction(
    (d) => document.querySelector('.atelier-scene svg > path')?.getAttribute('d') !== d,
    before
  );
  await page.evaluate(() => scrollTo(0, 0));
  assert.equal(await page.locator('canvas').count(), 0);
}

const browser = await playwright[engine].launch({
  executablePath: process.env.BROWSER_EXECUTABLE || undefined,
});
try {
  for (const [width, height] of sizes) {
    const mobile = width <= 768;
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: width <= 1024,
      isMobile: mobile,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    for (const theme of ['dark', 'light']) {
      await page.emulateMedia({ colorScheme: theme });
      for (const route of routes) {
        const response = await page.goto(new URL(route, baseURL).href);
        assert([200, 304].includes(response.status()), route);
        await page.locator(mobile ? 'main.atelier-main' : 'main:not(.atelier-main)').waitFor();
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
        assert.equal(await page.locator('main').count(), 1);
        assert.equal(await page.locator('img').count(), 0);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        if (mobile) {
          await inspectMobileScroll(page);
          if (route === '/' && width === 390 && theme === 'dark') {
            await inspectMobileMenu(page);
          }
        } else {
          assert.equal(await page.locator('.atelier-header').count(), 0);
        }
        if ([360, 375, 430].includes(width) && theme === 'dark' && route.startsWith('/projects/')) {
          await inspectWorkbench(page);
        }
        await page.waitForLoadState('networkidle');
        assert.deepEqual(errors, [], route);
      }
      console.log(engine, width, height, theme, routes.length, 'routes passed');
    }
    await context.close();
  }
} finally {
  await browser.close();
}
