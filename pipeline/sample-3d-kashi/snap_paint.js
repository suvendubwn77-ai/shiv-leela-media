const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const v of ['1', '2', '3', '4']) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8765/paint.html?v=' + v); await p.waitForFunction(() => window.ready, null, { timeout: 60000 }).catch(() => {});
    if (errs.length) { console.log(v, errs); await p.close(); continue; }
    await p.evaluate(() => document.fonts.ready); await p.evaluate(() => seek(6.9)); await p.screenshot({ path: `snaps/p${v}.jpg`, type: 'jpeg', quality: 88 }); await p.close(); console.log(v, 'ok');
  }
  await b.close();
})();
