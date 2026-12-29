const { chromium } = require('playwright'); const C = require('./chars_svg.js'); const { shivaSVG } = require('./shiva_svg.js');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 1200 } });
  const items = { shiva: shivaSVG('miniature'), parvati: C.parvatiSVG(), ganesha: C.ganeshaSVG(), kpeacock: C.kartikeyaPeacockSVG(), kartikeya: C.kartikeyaSVG(false), kartikeya_sad: C.kartikeyaSVG(true), bhima: C.bhimaSVG() };
  for (const [k, svg] of Object.entries(items)) { await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`); await p.locator('svg').screenshot({ path: `${k}.png`, omitBackground: true }); }
  await b.close();
})();
