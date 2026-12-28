const { chromium } = require('playwright'); const { shivaSVG } = require('./shiva_svg.js');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 1110 } });
  for (const st of (process.argv[2] || 'painted,divine,miniature').split(',')) {
    await p.setContent(`<html><body style="margin:0;background:transparent">${shivaSVG(st)}</body></html>`);
    await p.locator('svg').screenshot({ path: `shiva_${st}.png`, omitBackground: true });
  }
  await b.close();
})();
