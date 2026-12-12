// Compare the reference and replica with touch emulation, including in-place rotation.
// Pass an installed playwright-core module and Chromium executable; no downloads.
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

const options = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const split = arg.indexOf('=');
  return [arg.slice(2, split), arg.slice(split + 1)];
}));
for (const key of ['target', 'playwright-module', 'browser']) {
  assert(options[key], `Missing --${key}=...`);
}
const { chromium } = require(options['playwright-module']);
const output = path.resolve(__dirname, '../.cache/reference-mobile-parity');
const reference = options.reference || 'https://pinpuzhiwai.com/labs/power-systems/';

async function ready(page) {
  await page.locator('#app[data-ready="1"]:not([data-loading])').waitFor({ timeout: 45000 });
  await page.evaluate(() => document.fonts.ready);
}

async function snapshot(page) {
  return page.evaluate(() => {
    const rect = (selector) => {
      const node = document.querySelector(selector);
      if (!node || !node.getClientRects().length) return null;
      const { x, y, width, height } = node.getBoundingClientRect();
      return Object.fromEntries(Object.entries({ x, y, width, height })
        .map(([key, value]) => [key, Math.round(value * 10) / 10]));
    };
    return {
      viewport: [innerWidth, innerHeight],
      coarsePointer: matchMedia('(pointer: coarse)').matches,
      maxTouchPoints: navigator.maxTouchPoints,
      phoneMode: window.__lab.flags.phone,
      phoneVisible: !!document.querySelector('[data-testid="phone"]'),
      phoneHeading: document.querySelector('.phone h2')?.textContent ?? null,
      phoneMessage: document.querySelector('.phone h2 + p')?.textContent ?? null,
      phoneRect: rect('.phone'),
      mode: document.querySelector('#hud').dataset.mode,
      experiment: window.__lab.slug,
      tier: window.__lab.session?.tier ?? null,
      goal: document.querySelector('.goal')?.textContent ?? '',
      taskExpanded: document.querySelector('[data-testid="task-fold"]').getAttribute('aria-expanded'),
      consoleExpanded: document.querySelector('[data-testid="console-fold"]').getAttribute('aria-expanded'),
      power: document.querySelector('[data-testid="pref"]')?.value ?? null,
      canvas: rect('.stage-canvas'),
      topbar: rect('.topbar'),
      task: rect('[data-testid="task"]'),
      console: rect('[data-testid="console"]'),
    };
  });
}

async function settle(page) {
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function inspect(browser, label, url) {
  const settings = {
    viewport: { width: 390, height: 844 },
    screen: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1,
    locale: 'zh-CN',
    reducedMotion: 'reduce',
  };
  const result = { states: {}, errors: [] };
  const context = await browser.newContext(settings);
  const page = await context.newPage();
  page.on('pageerror', (error) => result.errors.push(error.message));
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await ready(page);
  await page.getByTestId('phone-enter').waitFor();
  result.states.portraitEntry = await snapshot(page);
  assert(result.states.portraitEntry.coarsePointer && result.states.portraitEntry.phoneMode);
  await page.screenshot({ path: path.join(output, `${label}-portrait-entry.png`) });

  await page.getByTestId('phone-enter').tap();
  await page.waitForFunction(() => window.__lab?.flags.phone === false && document.querySelector('#app')?.dataset.ready === '1');
  await ready(page);
  await page.getByTestId('start').tap();
  await page.locator('#hud[data-mode="lab"] .goal').waitFor();
  await ready(page);
  await page.getByTestId('pref').press('ArrowRight');
  await page.evaluate(() => {
    window.__parityApp = window.__lab;
    window.__paritySession = window.__lab.session;
  });
  await page.locator('.toast.show').waitFor({ state: 'hidden', timeout: 12000 });
  result.states.portraitLab = await snapshot(page);
  assert.equal(result.states.portraitLab.power, '1');
  await page.screenshot({ path: path.join(output, `${label}-portrait-lab.png`) });

  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForFunction(() => window.__lab.stage.cssW === 844 && window.__lab.stage.cssH === 390);
  await settle(page);
  result.states.landscapeLab = await snapshot(page);
  assert.equal(result.states.landscapeLab.power, '1');
  assert(await page.evaluate(() => window.__parityApp === window.__lab && window.__paritySession === window.__lab.session));
  await page.screenshot({ path: path.join(output, `${label}-landscape-lab.png`) });

  await page.getByTestId('task-fold').tap();
  await page.getByTestId('console-fold').tap();
  await page.locator('[data-testid="console-fold"][aria-expanded="false"]').waitFor();
  await settle(page);
  result.states.landscapeFolded = await snapshot(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => window.__lab.stage.cssW === 390 && window.__lab.stage.cssH === 844);
  await settle(page);
  result.states.portraitReturn = await snapshot(page);
  assert.equal(result.states.portraitReturn.taskExpanded, 'false');
  assert.equal(result.states.portraitReturn.consoleExpanded, 'false');
  assert.equal(result.states.portraitReturn.power, '1');
  assert(await page.evaluate(() => window.__parityApp === window.__lab && window.__paritySession === window.__lab.session));

  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready(page);
  result.states.reloadAfterEntry = await snapshot(page);
  assert.equal(result.states.reloadAfterEntry.phoneMode, false);
  assert.equal(result.states.reloadAfterEntry.phoneVisible, false);
  assert.equal(result.states.reloadAfterEntry.experiment, 'balance');
  await context.close();

  const landscape = await browser.newContext({ ...settings, viewport: { width: 844, height: 390 } });
  const landscapePage = await landscape.newPage();
  landscapePage.on('pageerror', (error) => result.errors.push(error.message));
  await landscapePage.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await ready(landscapePage);
  await landscapePage.getByTestId('phone-enter').waitFor();
  result.states.landscapeEntry = await snapshot(landscapePage);
  await landscapePage.screenshot({ path: path.join(output, `${label}-landscape-entry.png`) });
  await landscape.close();
  assert.deepEqual(result.errors, [], `${label}: page errors`);
  return result;
}

(async () => {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: options.browser, headless: true });
  try {
    const original = await inspect(browser, 'reference', reference);
    console.log('Reference touch entry, both orientations, folding and state retention: passed');
    const replica = await inspect(browser, 'replica', options.target);
    console.log('Replica touch entry, both orientations, folding and state retention: passed');
    const comparison = Object.keys(original.states).map((state) => {
      // Geometry is compared independently of any time-varying simulator readouts.
      const expected = original.states[state];
      const actual = replica.states[state];
      const differences = Object.keys(expected).filter((key) => JSON.stringify(expected[key]) !== JSON.stringify(actual[key]));
      return { state, matches: differences.length === 0, differences };
    });
    await fs.writeFile(path.join(output, 'result.json'), JSON.stringify({
      timestamp: new Date().toISOString(), reference, target: options.target,
      method: 'Chromium mobile emulation with isMobile=true and hasTouch=true; not physical device testing',
      original, replica, comparison,
    }, null, 2) + '\n');
    console.log(JSON.stringify(comparison, null, 2));
    assert(comparison.every((item) => item.matches), 'Reference and replica differ; inspect result.json');
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
