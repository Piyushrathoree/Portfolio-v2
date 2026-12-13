/**
 * Re-capture the project sites for the promo video and the portfolio.
 *   node scripts/capture.cjs [name ...]
 * Needs Playwright (`npm i -g playwright` or mise) and a Chromium; set CHROMIUM to override the path.
 * Writes phone (390px @3x) and desktop (1440px @1x) full-page PNGs to assets/captures/, and a
 * 1280x720 @2x hero to out/shots/ (convert to webp into ../public/projects/ for the site).
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const UA_D = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36';
const UA_M = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const OUT = path.join(__dirname, '../assets/captures');
const SHOTS = path.join(__dirname, '../out/shots');
fs.mkdirSync(SHOTS, { recursive: true });
const sites = {
  verdict: 'https://verdict.reviews',
  assetsnip: 'https://assetsnip.com',
  raah: 'https://raah.dev',
  orin: 'https://orin-app-navy.vercel.app/',
  zenith: 'https://app-zenith-beige.vercel.app/',
  welth: 'https://welth-ai-finance-app-liard.vercel.app/',
  vexio: 'https://vexio-web-eta.vercel.app/',
};
async function sweep(page) {
  // Scroll the whole page so scroll-triggered reveals and lazy images fire, then return to top.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 300) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(2500);
  return h;
}
async function shot(browser, name, url, opts, fn) {
  const ctx = await browser.newContext({ colorScheme: 'light', locale: 'en-US', ...opts });
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(6000);
    await fn(page);
  } catch (e) { console.log(name, 'FAIL', e.message.split('\n')[0]); }
  await ctx.close();
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium', args: ['--disable-blink-features=AutomationControlled'] });
  const only = process.argv.slice(2);
  await Promise.all(Object.entries(sites).filter(([k]) => !only.length || only.includes(k)).map(async ([name, url]) => {
    // Portfolio hero: 16:9 at 2x.
    await shot(browser, name, url, { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2, userAgent: UA_D }, async (page) => {
      await page.screenshot({ path: `${SHOTS}/${name}.png` });
    });
    // Desktop full page at 1x for scroll footage (capped height).
    await shot(browser, name, url, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, userAgent: UA_D }, async (page) => {
      const h = await sweep(page);
      await page.screenshot({ path: `${OUT}/${name}-desktop.png`, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(h, 6000) } });
      console.log(name, 'desktop h', h);
    });
    // Phone full page at 3x, capped so it stays under texture limits.
    await shot(browser, name, url, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA_M }, async (page) => {
      const h = await sweep(page);
      await page.screenshot({ path: `${OUT}/${name}-mobile.png`, fullPage: true, clip: { x: 0, y: 0, width: 390, height: Math.min(h, 4500) } });
      console.log(name, 'mobile h', h);
    });
  }));
  await browser.close();
})();
