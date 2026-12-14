import fs from 'node:fs/promises';
const base = 'https://elijahcruz.independentliteraryagent.net';
const queue = ['/'];
const visited = new Set();
const report = [];
const strip = (s) =>
  s
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
while (queue.length && visited.size < 65) {
  const path = queue.shift();
  if (visited.has(path)) continue;
  visited.add(path);
  try {
    const response = await fetch(base + path);
    const html = await response.text();
    const links = [...new Set([...html.matchAll(/href="([^"#]+)"/g)].map((m) => m[1]))];
    for (const link of links)
      if (
        link.startsWith('/') &&
        !link.match(/\.(webp|jpg|png|svg|css|js|ico|xml|txt|pdf)/) &&
        !link.startsWith('//') &&
        !visited.has(link) &&
        !queue.includes(link)
      )
        queue.push(link);
    report.push({
      path,
      status: response.status,
      title: strip(html.match(/<title>(.*?)<\/title>/)?.[1] || ''),
      headings: [...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/g)].map((m) => strip(m[1])),
      links,
      controls: [...html.matchAll(/<(button|input|select|textarea)[^>]*>[\s\S]*?(?:<\/\1>|(?=<))/g)]
        .map((m) => strip(m[0]))
        .slice(0, 30),
    });
  } catch (error) {
    report.push({ path, error: String(error) });
  }
}
await fs.mkdir('docs', { recursive: true });
await fs.writeFile('docs/reference-inventory.json', JSON.stringify(report, null, 2));
console.log(
  JSON.stringify(
    report.map(({ path, status, headings, links }) => ({
      path,
      status,
      headings,
      detailLinks: links?.filter(
        (l) =>
          l.startsWith('/') &&
          ![
            '/',
            '/about/',
            '/representation/',
            '/books/',
            '/featured-book-to-film/',
            '/approach/',
            '/blog/',
            '/caa/',
            '/perspectives/',
            '/contact/',
          ].includes(l) &&
          !l.includes('.'),
      ),
    })),
    null,
    2,
  ),
);
