const { chromium } = require('playwright');
(async () => {
  const times = process.argv.slice(2).map(Number);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs=[]; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type()==='error') errs.push(m.text()) });
  await p.goto('http://localhost:8765/ep6.html'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 }).catch(e=>errs.push('notready'));
  for (const t of times) { await p.evaluate(t => seek(t), t); await p.screenshot({ path: `snaps/e${t}.jpg`, type: 'jpeg', quality: 70 }); }
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
