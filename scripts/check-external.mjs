import fs from 'node:fs/promises';
const urls = JSON.parse(await fs.readFile('docs/external-urls.json', 'utf8'));
const results = [];
const previous = new Map(
  JSON.parse(await fs.readFile('docs/external-links.json', 'utf8').catch(() => '[]')).map(
    (item) => [item.url, item],
  ),
);
for (let i = 0; i < urls.length; i += 5) {
  await Promise.all(
    urls.slice(i, i + 5).map(async (url) => {
      const cached = previous.get(url);
      if (cached?.status === 200) {
        results.push({ ...cached, reused: true });
        return;
      }
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(18000),
          headers: { 'User-Agent': 'Mozilla/5.0' },
        });
        const html = await response.text();
        results.push({
          url,
          status: response.status,
          finalUrl: response.url,
          title: html
            .match(/<title[^>]*>(.*?)<\/title>/is)?.[1]
            ?.replace(/\s+/g, ' ')
            .trim()
            .slice(0, 250),
        });
      } catch (error) {
        results.push({ url, error: String(error) });
      }
    }),
  );
}
await fs.writeFile('docs/external-links.json', JSON.stringify(results, null, 2));
console.log(
  JSON.stringify(
    {
      checked: results.length,
      newResults: results.filter((item) => !item.reused),
      notVerified: results.filter(
        (item) => item.status !== 200 || item.finalUrl?.includes('verify_human'),
      ),
    },
    null,
    2,
  ),
);
