import fs from 'node:fs/promises';
for (const mode of ['mobile', 'desktop']) {
  const { audits } = JSON.parse(await fs.readFile(`docs/lighthouse-home-${mode}.json`, 'utf8'));
  console.log(
    JSON.stringify(
      {
        mode,
        ...Object.fromEntries(
          ['layout-shifts', 'color-contrast', 'label-content-name-mismatch'].map((key) => [
            key,
            audits[key]?.details?.items?.slice(0, 10).map((item) => ({
              selector: item.node?.selector,
              label: item.node?.nodeLabel,
              explanation: item.node?.explanation,
              score: item.score,
            })),
          ]),
        ),
      },
      null,
      2,
    ),
  );
}
