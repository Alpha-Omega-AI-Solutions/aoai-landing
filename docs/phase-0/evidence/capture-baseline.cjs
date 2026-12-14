const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

(async () => {
  // Run from a clean checkout of the recovered source when reproducing this baseline.
  execFileSync('git', ['diff', '--quiet', 'b018913', '--', 'src', 'public', 'index.html']);
  if (fs.existsSync('docs/phase-0/evidence/baseline.json')) {
    throw new Error('Baseline evidence already exists. Use a fresh evidence directory for a new capture.');
  }
  const { createServer } = await import('vite');
  const server = await createServer({ server: { host: '127.0.0.1', port: 5173 } });
  await server.listen();
  const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL });
  const results = [];
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    for (const target of [
      { name: 'recovered-home', url: 'http://127.0.0.1:5173/' },
      { name: 'recovered-catalog', url: 'http://127.0.0.1:5173/catalog.html' },
      { name: 'production-home', url: 'https://www.aoaisolutions.dev/' },
    ]) {
      const page = await browser.newPage({ viewport });
      // Baseline capture only. Block all writes, including analytics beacons.
      await page.route('**/*', route => {
        if (!['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())) return route.abort();
        return route.continue();
      });
      try {
        const response = await page.goto(target.url, { waitUntil: 'networkidle', timeout: 30000 });
        await page.locator('h1').waitFor();
        await page.screenshot({ path: path.join('docs/phase-0/evidence', 'before-' + target.name + '-' + viewport.width + '.png'), fullPage: true });
        results.push({ ...target, viewport, status: response.status(), title: await page.title(), capturedAt: new Date().toISOString() });
      } catch (error) { results.push({ ...target, viewport, error: error.message }); }
      fs.writeFileSync('docs/phase-0/evidence/baseline.json', JSON.stringify(results, null, 2));
      await page.close();
    }
  }
  fs.writeFileSync('docs/phase-0/evidence/baseline.json', JSON.stringify(results, null, 2));
  await browser.close();
  await server.close();
  console.log(JSON.stringify(results, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
