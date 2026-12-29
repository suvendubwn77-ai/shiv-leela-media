const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('http://localhost:8765/ep6.html?thumb=1'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 }); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => thumb()); await p.screenshot({ path: 'renders/ep6_thumb.jpg', type: 'jpeg', quality: 90 }); await b.close(); })();
