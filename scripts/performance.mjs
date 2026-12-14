import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import fs from 'node:fs/promises';
const route = process.argv[2] || '/';
const reportName =
  route === '/' ? 'home' : route.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9-]/gi, '-');
const chrome = await launch({
  chromePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu', '--no-first-run'],
});
const summaries = [];
try {
  for (const mode of ['mobile', 'desktop']) {
    const flags = {
      port: chrome.port,
      output: ['json', 'html'],
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      ...(mode === 'desktop'
        ? {
            formFactor: 'desktop',
            screenEmulation: {
              mobile: false,
              width: 1440,
              height: 900,
              deviceScaleFactor: 1,
              disabled: false,
            },
            throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 },
          }
        : {}),
    };
    const result = await lighthouse(new URL(route, 'http://127.0.0.1:4322').href, flags);
    if (!result) throw new Error('Lighthouse returned no result');
    await fs.writeFile(`docs/lighthouse-${reportName}-${mode}.json`, result.report[0]);
    await fs.writeFile(`docs/lighthouse-${reportName}-${mode}.html`, result.report[1]);
    const { lhr } = result;
    const summary = {
      mode,
      fetchTime: lhr.fetchTime,
      userAgent: lhr.userAgent,
      settings: lhr.configSettings,
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([key, value]) => [key, Math.round(value.score * 100)]),
      ),
      metrics: Object.fromEntries(
        [
          'first-contentful-paint',
          'largest-contentful-paint',
          'total-blocking-time',
          'cumulative-layout-shift',
          'speed-index',
        ].map((key) => [
          key,
          { value: lhr.audits[key].numericValue, display: lhr.audits[key].displayValue },
        ]),
      ),
      issues: Object.entries(lhr.audits)
        .filter(([, value]) => value.score !== null && value.score < 0.9)
        .map(([key, value]) => ({
          id: key,
          title: value.title,
          score: value.score,
          display: value.displayValue,
        })),
      warnings: lhr.runWarnings,
    };
    summaries.push(summary);
    console.log(
      JSON.stringify(
        { mode, scores: summary.scores, metrics: summary.metrics, issues: summary.issues },
        null,
        2,
      ),
    );
  }
  await fs.writeFile(
    reportName === 'home'
      ? 'docs/performance-summary.json'
      : `docs/performance-${reportName}-summary.json`,
    JSON.stringify(summaries, null, 2),
  );
} finally {
  chrome.kill();
}
