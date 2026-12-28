const { chromium } = require('playwright');
(async () => {
  const times = process.argv.slice(2).map(Number);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()) });
  await p.goto('http://localhost:8765/shiva.html'); await p.waitForFunction(() => window.ready, null, { timeout: 120000 }); await p.evaluate(() => document.fonts.ready);
  for (const t of times) { const t0 = Date.now(); await p.evaluate(t => seek(t), t); await p.screenshot({ path: `snaps/t${t}.jpg`, type: 'jpeg', quality: 85 }); console.log(t, (Date.now() - t0) + 'ms'); }
  console.log(errs.slice(0, 8).join('\n') || 'no errors'); await b.close();
})();
