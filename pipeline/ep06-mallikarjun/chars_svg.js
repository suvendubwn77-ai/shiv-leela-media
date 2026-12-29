// Shiv Leela characters in the "miniature" style (bold dark outlines, flat bright colour, gold accents).
const INK = "#1a1208", LW = 4.5, GOLD = "#f6c400";
const L = (w = LW) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const defs = `<defs>
  <linearGradient id="goldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset="0.5" stop-color="${GOLD}"/><stop offset="1" stop-color="#9a6a10"/></linearGradient>
  <filter id="aura" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="${GOLD}"/><feComposite in2="d" operator="in"/></filter>
</defs>`;
const wrap = (w, h, body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || `0 0 ${w} ${h}`}" width="${w}" height="${h}">${defs}<g id="fig">${body}</g><use href="#fig" filter="url(#aura)" style="display:none"/></svg>`;
const withAura = (w, h, body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || `0 0 ${w} ${h}`}" width="${w}" height="${h}">${defs}<use href="#fig" filter="url(#aura)"/><g id="fig">${body}</g></svg>`;

// closed or open eyes, brows, nose, lips for a face centred at (cx, cy) with scale k
function face(cx, cy, k, o = {}) {
  let s = "";
  for (const sd of [-1, 1]) {
    const X = v => cx + sd * v * k, Y = v => cy + v * k;
    s += `<path d="M${X(14)},${Y(-26)} C${X(30)},${Y(-40)} ${X(56)},${Y(-44)} ${X(80)},${Y(-34)} C${X(56)},${Y(-38)} ${X(32)},${Y(-34)} ${X(16)},${Y(-22)} Z" fill="#20120a" ${L(2.5)}/>`;
    if (o.open) {
      s += `<path d="M${X(14)},${Y(4)} C${X(30)},${Y(-12)} ${X(62)},${Y(-12)} ${X(80)},${Y(2)} C${X(62)},${Y(12)} ${X(30)},${Y(14)} ${X(14)},${Y(4)} Z" fill="#fff" ${L(3)}/>`;
      s += `<circle cx="${X(46 + (o.look || 0) * sd)}" cy="${Y(1)}" r="${9 * k}" fill="#2a1a10"/><circle cx="${X(43 + (o.look || 0) * sd)}" cy="${Y(-2)}" r="${3 * k}" fill="#fff"/>`;
      s += `<path d="M${X(12)},${Y(2)} C${X(30)},${Y(-16)} ${X(62)},${Y(-16)} ${X(84)},${Y(0)}" fill="none" stroke="#140c0c" stroke-width="${5 * k}" stroke-linecap="round"/>`;
      if (o.sad) s += `<path d="M${X(10)},${Y(-30)} L${X(70)},${Y(-44)}" stroke="#20120a" stroke-width="${5 * k}"/>`;
    } else {
      s += `<path d="M${X(12)},${Y(4)} C${X(28)},${Y(18)} ${X(58)},${Y(20)} ${X(80)},${Y(2)}" fill="none" stroke="#140c0c" stroke-width="${5 * k}" stroke-linecap="round"/>`;
      for (let i = 0; i < 6; i++) { const t = i / 5, x = X(18 + t * 56), y = Y(12 + Math.sin(t * Math.PI) * 5); s += `<path d="M${x},${y} q${sd * (2 + t * 4) * k},${6 * k} ${sd * (4 + t * 6) * k},${9 * k}" fill="none" stroke="#140c0c" stroke-width="${2.2 * k}" stroke-linecap="round"/>`; }
    }
  }
  s += `<path d="M${cx},${cy + 12 * k} C${cx - 3 * k},${cy + 32 * k} ${cx - 10 * k},${cy + 44 * k} ${cx - 8 * k},${cy + 51 * k} C${cx - 3 * k},${cy + 57 * k} ${cx + 5 * k},${cy + 57 * k} ${cx + 10 * k},${cy + 52 * k}" fill="none" stroke="${INK}" stroke-width="${3 * k}" opacity=".6" stroke-linecap="round"/>`;
  const lc = o.lips || "#c0303a";
  if (o.sad) s += `<path d="M${cx - 20 * k},${cy + 76 * k} C${cx - 8 * k},${cy + 66 * k} ${cx + 8 * k},${cy + 66 * k} ${cx + 20 * k},${cy + 76 * k}" fill="none" stroke="#4a1a22" stroke-width="${4 * k}" stroke-linecap="round"/>`;
  else s += `<path d="M${cx - 26 * k},${cy + 65 * k} C${cx - 16 * k},${cy + 58 * k} ${cx - 6 * k},${cy + 60 * k} ${cx},${cy + 64 * k} C${cx + 6 * k},${cy + 60 * k} ${cx + 16 * k},${cy + 58 * k} ${cx + 26 * k},${cy + 65 * k} C${cx + 16 * k},${cy + 82 * k} ${cx - 16 * k},${cy + 82 * k} ${cx - 26 * k},${cy + 65 * k} Z" fill="${lc}"/><path d="M${cx - 26 * k},${cy + 65 * k} C${cx - 12 * k},${cy + 70 * k} ${cx + 12 * k},${cy + 70 * k} ${cx + 26 * k},${cy + 65 * k}" fill="none" stroke="#4a1a22" stroke-width="${2.4 * k}" stroke-linecap="round"/>`;
  return s;
}

// ---------------- Parvati (seated, padmasana), viewBox 1000x1110 like Shiva ----------------
function parvatiSVG() {
  const skin = "#f3b98e", skinLo = "#d8946a", saree = "#d4283a", border = GOLD, blouse = "#2e8a4a";
  let s = "";
  s += `<circle cx="500" cy="330" r="190" fill="#ffd0e0" ${L()}/><circle cx="500" cy="330" r="172" fill="#ffe8f0" ${L(3)}/>`;
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; s += `<path d="M${500 + Math.cos(a) * 192},${330 + Math.sin(a) * 192} Q${500 + Math.cos(a + 0.13) * 236},${330 + Math.sin(a + 0.13) * 236} ${500 + Math.cos(a + 0.26) * 192},${330 + Math.sin(a + 0.26) * 192}" fill="#ff9ec0" ${L(3)}/>`; }
  // hair falling behind
  s += `<path d="M412,300 C380,420 360,560 380,700 L620,700 C640,560 620,420 588,300 Z" fill="#141010" ${L()}/>`;
  // legs covered by saree
  s += `<path d="M380,760 C300,780 210,840 186,920 C170,980 220,1030 330,1040 C420,1046 470,1030 500,1010 C530,1030 580,1046 670,1040 C780,1030 830,980 814,920 C790,840 700,780 620,760 Z" fill="${saree}" ${L()}/>`;
  s += `<path d="M196,960 C300,1010 420,1012 500,996 C580,1012 700,1010 804,960" fill="none" stroke="${border}" stroke-width="14"/>`;
  for (let i = 0; i < 14; i++) s += `<circle cx="${250 + i * 38}" cy="${880 + Math.sin(i) * 30}" r="6" fill="${GOLD}"/>`;
  // feet peeking with alta
  s += `<path d="M560,980 C600,966 650,966 676,984 C684,996 668,1006 646,1004 C616,1002 590,998 566,996 Z" fill="${skin}" ${L(3)}/><path d="M440,980 C400,966 350,966 324,984 C316,996 332,1006 354,1004 C384,1002 410,998 434,996 Z" fill="${skin}" ${L(3)}/>`;
  // torso: blouse + saree pallu across chest
  s += `<path d="M452,470 C420,480 380,486 356,500 C330,520 330,560 342,600 C352,650 376,700 392,762 L608,762 C624,700 648,650 658,600 C670,560 670,520 644,500 C620,486 580,480 548,470 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M370,540 C420,520 580,520 630,540 C640,580 620,610 600,620 L400,620 C380,610 360,580 370,540 Z" fill="${blouse}" ${L(3)}/>`;
  s += `<path d="M560,470 C520,560 440,660 396,762 L470,762 C520,660 600,560 640,500 Z" fill="${saree}" ${L()}/><path d="M560,470 C520,560 440,660 396,762" fill="none" stroke="${border}" stroke-width="10"/>`;
  s += `<path d="M392,740 C450,756 550,756 608,740 L612,764 C550,780 450,780 388,764 Z" fill="url(#goldG)" ${L(3)}/>`;
  // arms: right raised in blessing, left on knee holding a lotus
  s += `<path d="M640,500 C690,500 712,540 712,590 C712,640 700,680 690,700 L650,690 C660,660 666,620 664,590 C662,560 650,540 630,530 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M690,700 C680,640 700,580 720,540 L752,552 C736,590 724,640 728,700 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M716,548 C712,520 722,490 738,480 C756,476 770,490 768,520 C766,540 758,556 750,560 Z" fill="${skin}" ${L(3)}/>`;
  s += `<path d="M722,570 C736,576 750,576 758,568 M722,588 C736,594 750,594 758,586" stroke="${GOLD}" stroke-width="8" fill="none"/>`;
  s += `<circle cx="742" cy="516" r="7" fill="#c0201a"/>`;
  s += `<path d="M360,500 C310,500 290,540 290,600 C290,680 296,760 300,860 L344,866 C340,780 336,690 340,620 C342,580 356,546 380,530 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M300,860 C296,890 310,914 336,920 C362,924 380,910 384,894 C380,880 364,866 344,866 Z" fill="${skin}" ${L(3)}/>`;
  s += `<path d="M302,826 C318,834 334,834 344,826 M302,844 C318,852 334,852 344,844" stroke="${GOLD}" stroke-width="8" fill="none"/>`;
  // lotus in left hand
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.45; s += `<path d="M360,880 Q${360 + Math.cos(a - 0.3) * 40},${880 + Math.sin(a - 0.3) * 40} ${360 + Math.cos(a) * 62},${880 + Math.sin(a) * 62} Q${360 + Math.cos(a + 0.3) * 40},${880 + Math.sin(a + 0.3) * 40} 360,880 Z" fill="#ff8fb4" ${L(3)}/>`; }
  // necklaces
  s += `<path d="M440,478 C460,520 540,520 560,478" fill="none" stroke="url(#goldG)" stroke-width="12"/><path d="M430,480 C450,560 550,560 570,480" fill="none" stroke="url(#goldG)" stroke-width="7"/><circle cx="500" cy="548" r="10" fill="#c0201a" stroke="${GOLD}" stroke-width="4"/>`;
  // neck + head
  s += `<path d="M470,400 L466,478 C484,488 516,488 534,478 L530,400 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M500,236 C556,236 586,282 584,340 C582,398 548,430 500,434 C452,430 418,398 416,340 C414,282 444,236 500,236 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M416,330 C414,262 452,226 500,224 C548,226 586,262 584,330 C574,290 552,262 520,258 C510,268 490,268 480,258 C448,262 426,290 416,330 Z" fill="#141010" ${L()}/>`;
  s += face(500, 340, 0.92, { lips: "#c42a3a" });
  s += `<circle cx="500" cy="298" r="9" fill="#d0101a" ${L(2)}/>`;
  s += `<circle cx="472" cy="392" r="10" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`;
  for (const sd of [-1, 1]) s += `<path d="M${500 + sd * 84},${360} l${sd * 4},26" stroke="${GOLD}" stroke-width="6"/><circle cx="${500 + sd * 88}" cy="${396}" r="12" fill="${GOLD}" ${L(3)}/>`;
  // crown
  s += `<path d="M430,250 L440,170 L470,210 L500,140 L530,210 L560,170 L570,250 Z" fill="url(#goldG)" ${L()}/><circle cx="500" cy="196" r="12" fill="#c0201a" ${L(2.5)}/><circle cx="452" cy="226" r="7" fill="#2e8a4a"/><circle cx="548" cy="226" r="7" fill="#2e8a4a"/>`;
  s += `<path d="M428,252 C470,262 530,262 572,252" fill="none" stroke="url(#goldG)" stroke-width="12"/>`;
  return withAura(1000, 1110, s);
}

// ---------------- Ganesha standing, hands joined (namaste), mouse beside ----------------
function ganeshaSVG() {
  const skin = "#f2a46c", skinLo = "#d27c48", dhoti = "#f6c91a", sash = "#d42a3a";
  let s = "";
  s += `<circle cx="400" cy="300" r="150" fill="#ffe27a" ${L()}/>`;
  // legs + feet
  s += `<path d="M330,690 L320,860 L380,866 L392,700 Z M470,690 L480,860 L420,866 L408,700 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M300,870 C310,850 370,850 384,872 Z M500,870 C490,850 430,850 416,872 Z" fill="${skin}" ${L(3)}/>`;
  s += `<path d="M322,840 C340,848 362,848 378,840 M478,840 C460,848 438,848 422,840" stroke="${GOLD}" stroke-width="8" fill="none"/>`;
  // dhoti
  s += `<path d="M280,560 C270,620 290,700 320,740 L480,740 C510,700 530,620 520,560 Z" fill="${dhoti}" ${L()}/><path d="M400,600 L380,760 L420,760 Z" fill="${dhoti}" ${L(3)}/>`;
  // big belly
  s += `<ellipse cx="400" cy="520" rx="128" ry="112" fill="${skin}" ${L()}/><path d="M330,470 C350,450 380,444 400,444" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/>`;
  s += `<circle cx="400" cy="540" r="7" fill="${skinLo}"/>`;
  s += `<path d="M282,586 C340,610 460,610 518,586 L522,610 C460,636 340,636 278,610 Z" fill="${sash}" ${L(3)}/>`;
  // sacred thread
  s += `<path d="M330,400 C360,480 420,560 470,620" fill="none" stroke="#fff6d8" stroke-width="5"/>`;
  // shoulders/arms joined at chest
  s += `<path d="M300,400 C260,420 250,470 270,500 C290,520 330,520 360,500 L390,470 L370,440 Z" fill="${skin}" ${L()}/><path d="M500,400 C540,420 550,470 530,500 C510,520 470,520 440,500 L410,470 L430,440 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M380,420 C384,400 396,388 400,384 C404,388 416,400 420,420 L414,478 L386,478 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M300,470 C312,480 326,480 338,472 M500,470 C488,480 474,480 462,472" stroke="${GOLD}" stroke-width="8" fill="none"/>`;
  // elephant head
  s += `<path d="M300,250 C300,180 350,150 400,150 C450,150 500,180 500,250 C500,300 470,330 440,340 L360,340 C330,330 300,300 300,250 Z" fill="${skin}" ${L()}/>`;
  for (const sd of [-1, 1]) s += `<path d="M${400 + sd * 90},${190} C${400 + sd * 180},${150} ${400 + sd * 200},${260} ${400 + sd * 170},${330} C${400 + sd * 150},${370} ${400 + sd * 110},${350} ${400 + sd * 96},${300} Z" fill="${skin}" ${L()}/><path d="M${400 + sd * 110},${220} C${400 + sd * 160},${210} ${400 + sd * 170},${270} ${400 + sd * 150},${320}" fill="none" stroke="#ff9e9e" stroke-width="16" opacity=".6"/>`;
  // trunk curling to his left (viewer right) over the joined hands
  s += `<path d="M380,300 C370,360 376,420 400,440 C430,462 470,440 470,410 C470,392 456,384 446,394 C440,404 448,416 440,420 C420,424 410,400 414,360 C416,330 420,310 420,300 Z" fill="${skin}" ${L()}/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${384 + i * 2},${320 + i * 22} C${396},${324 + i * 22} ${408},${324 + i * 22} ${418 - i},${320 + i * 22}" fill="none" stroke="${skinLo}" stroke-width="3"/>`;
  // tusks: one whole, one broken
  s += `<path d="M366,318 C350,340 344,360 352,370 C360,360 370,340 376,322 Z" fill="#fff8e8" ${L(3)}/><path d="M434,318 C442,330 446,338 444,344 L430,330 Z" fill="#fff8e8" ${L(3)}/>`;
  // eyes, tilak
  for (const sd of [-1, 1]) s += `<path d="M${400 + sd * 22},${252} C${400 + sd * 32},${244} ${400 + sd * 48},${244} ${400 + sd * 56},${254} C${400 + sd * 44},${262} ${400 + sd * 30},${262} ${400 + sd * 22},${252} Z" fill="#fff" ${L(3)}/><circle cx="${400 + sd * 40}" cy="${253}" r="6" fill="#2a1a10"/><path d="M${400 + sd * 18},${236} C${400 + sd * 32},${228} ${400 + sd * 48},${228} ${400 + sd * 60},${236}" fill="none" stroke="#20120a" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M390,206 L400,180 L410,206 Z" fill="#d0101a"/><path d="M380,216 C392,212 408,212 420,216" fill="none" stroke="#fff" stroke-width="4"/>`;
  // crown
  s += `<path d="M340,170 C340,110 370,70 400,40 C430,70 460,110 460,170 Z" fill="url(#goldG)" ${L()}/><path d="M336,172 C370,184 430,184 464,172" fill="none" stroke="url(#goldG)" stroke-width="14"/><circle cx="400" cy="120" r="14" fill="#c0201a" ${L(3)}/><circle cx="400" cy="40" r="10" fill="url(#goldG)" ${L(3)}/>`;
  // mouse (mushak) beside his feet
  s += `<g transform="translate(560,820)">
    <path d="M-60,40 C-60,0 -20,-20 20,-20 C60,-20 80,10 80,40 Z" fill="#9a8a86" ${L()}/>
    <path d="M60,-6 C80,-30 110,-20 112,4 C114,20 100,30 80,30" fill="#9a8a86" ${L()}/>
    <circle cx="72" cy="-26" r="16" fill="#c8b8b4" ${L(3)}/><circle cx="96" cy="0" r="5" fill="#1a1208"/><circle cx="112" cy="8" r="5" fill="#e07080"/>
    <path d="M-60,30 C-100,30 -110,0 -130,-10" fill="none" stroke="#9a8a86" stroke-width="6" stroke-linecap="round"/>
    <path d="M110,8 l20,-6 M110,10 l22,4" stroke="${INK}" stroke-width="2"/>
    <circle cx="20" cy="-20" r="16" fill="#ffd040" ${L(3)}/>
  </g>`;
  return withAura(800, 920, s);
}

// ---------------- Kartikeya riding a flying peacock (side view, facing right) ----------------
function kartikeyaPeacockSVG() {
  const skin = "#f0b070";
  let s = "";
  // tail train with eyespots
  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (0.82 + i * 0.035), x2 = 420 + Math.cos(a) * 360, y2 = 470 + Math.sin(a) * 200 + i * 10;
    s += `<path d="M420,460 Q${(420 + x2) / 2},${(460 + y2) / 2 - 30} ${x2},${y2}" fill="none" stroke="#1f7a4a" stroke-width="22" stroke-linecap="round"/>`;
    s += `<ellipse cx="${x2}" cy="${y2}" rx="36" ry="26" fill="#1f7a4a" ${L(3)}/><ellipse cx="${x2}" cy="${y2}" rx="24" ry="17" fill="#f6c400"/><ellipse cx="${x2 + 4}" cy="${y2}" rx="14" ry="11" fill="#1a8ac0"/><ellipse cx="${x2 + 6}" cy="${y2}" rx="7" ry="6" fill="#102a60"/>`;
  }
  // wing
  s += `<path d="M460,430 C520,300 640,260 720,280 C660,320 620,380 600,440 Z" fill="#1a5aa8" ${L()}/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${500 + i * 40},${400 - i * 22} C${540 + i * 40},${360 - i * 20} ${580 + i * 36},${330 - i * 12} ${620 + i * 22},${300 - i * 6}" fill="none" stroke="#0e3a78" stroke-width="4"/>`;
  // body + neck + head
  s += `<path d="M380,470 C400,420 470,400 560,410 C640,420 680,450 690,480 C660,520 560,540 470,530 C420,525 390,505 380,470 Z" fill="#1a6ac8" ${L()}/>`;
  s += `<path d="M640,430 C670,380 690,320 700,270 C705,240 730,220 756,228 C778,236 782,262 770,280 L790,292 L766,296 C750,310 740,340 730,380 C720,420 700,450 690,470 Z" fill="#1a6ac8" ${L()}/>`;
  s += `<circle cx="752" cy="252" r="6" fill="#fff" ${L(2)}/><circle cx="753" cy="252" r="3" fill="#1a1208"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${742 + i * 5},${230} L${730 + i * 8},${196}" stroke="#1a6ac8" stroke-width="3"/><circle cx="${730 + i * 8}" cy="${194}" r="5" fill="#f6c400" ${L(2)}/>`;
  s += `<path d="M700,300 C716,292 730,300 736,320" fill="none" stroke="#fff" stroke-width="6" opacity=".6"/>`;
  // legs tucked
  s += `<path d="M520,530 l-20,50 l-20,6 M560,530 l0,52 l-22,6" fill="none" stroke="#c8a040" stroke-width="8"/>`;
  // Kartikeya seated on the back
  s += `<path d="M470,430 C450,470 470,520 520,530 L600,520 C620,500 620,470 600,440 Z" fill="#d42a3a" ${L()}/><path d="M470,470 C520,480 570,480 610,470" fill="none" stroke="${GOLD}" stroke-width="8"/>`;
  s += `<path d="M520,500 C560,520 590,560 600,600 L640,596 C630,550 600,510 560,490 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M480,250 C470,300 470,360 490,440 L600,440 C610,360 610,300 590,250 C570,236 500,236 480,250 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M490,300 C520,330 560,330 590,300" fill="none" stroke="url(#goldG)" stroke-width="10"/>`;
  // arm holding the vel (spear) forward
  s += `<path d="M584,280 C620,290 650,300 680,300 L684,322 C650,326 616,318 580,306 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M560,360 L860,250" stroke="#8a5a2a" stroke-width="9" stroke-linecap="round"/><path d="M860,250 C880,226 910,220 930,214 C918,234 904,262 874,270 Z" fill="url(#goldG)" ${L(3)}/>`;
  s += `<circle cx="684" cy="312" r="14" fill="${skin}" ${L(3)}/>`;
  // head (3/4 view facing right), crown
  s += `<path d="M500,160 C540,150 590,170 592,220 C594,262 566,288 534,290 C500,292 478,268 476,226 C474,190 482,166 500,160 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M478,214 C470,170 500,140 540,142 C574,144 596,170 592,210 C580,180 556,166 530,168 C508,170 490,186 478,214 Z" fill="#141010" ${L(3)}/>`;
  s += `<path d="M548,210 C560,204 574,206 580,212 C572,218 560,220 548,214 Z" fill="#fff" ${L(2)}/><circle cx="568" cy="211" r="4.5" fill="#2a1a10"/><path d="M544,196 C558,190 572,190 584,198" fill="none" stroke="#20120a" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M590,228 C598,238 596,246 588,248" fill="none" stroke="${INK}" stroke-width="3"/><path d="M566,264 C574,268 582,266 588,260" fill="none" stroke="#c0303a" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M560,180 L570,168 L580,180 Z" fill="#d0101a"/>`;
  s += `<path d="M486,166 L494,96 L516,130 L536,80 L556,128 L574,98 L584,166 Z" fill="url(#goldG)" ${L()}/><circle cx="536" cy="128" r="9" fill="#c0201a" ${L(2)}/>`;
  s += `<circle cx="500" cy="248" r="12" fill="none" stroke="${GOLD}" stroke-width="5"/>`;
  return withAura(960, 760, s);
}

// ---------------- Kartikeya standing (for arrival / sad / leaving) ----------------
function kartikeyaSVG(sad) {
  const skin = "#f0b070";
  let s = "";
  s += `<circle cx="300" cy="220" r="120" fill="#ffb0a0" ${L()}/>`;
  s += `<path d="M250,560 L240,800 L290,806 L300,570 Z M350,560 L360,800 L310,806 L300,570 Z" fill="${skin}" ${L()}/><path d="M226,812 C236,792 286,792 296,812 Z M374,812 C364,792 314,792 304,812 Z" fill="${skin}" ${L(3)}/>`;
  s += `<path d="M220,470 C210,540 230,620 250,660 L350,660 C370,620 390,540 380,470 Z" fill="#d42a3a" ${L()}/><path d="M226,520 C270,536 330,536 374,520" fill="none" stroke="${GOLD}" stroke-width="10"/>`;
  s += `<path d="M232,300 C210,330 214,420 226,480 L374,480 C386,420 390,330 368,300 C340,286 260,286 232,300 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M250,320 C280,350 320,350 350,320" fill="none" stroke="url(#goldG)" stroke-width="10"/>`;
  // arms; right holds vel upright
  s += `<path d="M232,306 C200,320 190,380 196,450 L226,452 C224,400 230,350 246,330 Z" fill="${skin}" ${L()}/><circle cx="210" cy="460" r="16" fill="${skin}" ${L(3)}/>`;
  s += `<path d="M368,306 C400,320 410,380 404,440 L376,440 C378,400 370,350 356,330 Z" fill="${skin}" ${L()}/><circle cx="392" cy="446" r="16" fill="${skin}" ${L(3)}/>`;
  s += `<path d="M392,820 L392,120" stroke="#8a5a2a" stroke-width="9" stroke-linecap="round"/><path d="M392,120 C370,96 372,60 392,30 C412,60 414,96 392,120 Z" fill="url(#goldG)" ${L(3)}/>`;
  // head
  s += `<path d="M300,140 C346,140 370,176 368,222 C366,268 338,292 300,294 C262,292 234,268 232,222 C230,176 254,140 300,140 Z" fill="${skin}" ${L()}/>`;
  s += `<path d="M232,214 C230,160 262,130 300,128 C338,130 370,160 368,214 C360,180 340,160 316,156 C306,164 294,164 284,156 C260,160 240,180 232,214 Z" fill="#141010" ${L(3)}/>`;
  s += face(300, 226, 0.62, { open: true, sad, lips: "#b83a40" });
  s += `<path d="M294,176 L300,160 L306,176 Z" fill="#d0101a"/>`;
  s += `<path d="M236,148 L246,70 L272,110 L300,52 L328,110 L354,70 L364,148 Z" fill="url(#goldG)" ${L()}/><circle cx="300" cy="104" r="10" fill="#c0201a" ${L(2)}/>`;
  for (const sd of [-1, 1]) s += `<circle cx="${300 + sd * 70}" cy="250" r="12" fill="none" stroke="${GOLD}" stroke-width="5"/>`;
  return withAura(600, 840, s);
}

// ---------------- Bhima (teaser silhouette: dark demon, glowing red eyes) ----------------
function bhimaSVG() {
  let s = "";
  s += `<path d="M150,900 C150,700 180,560 240,500 C200,470 190,400 220,340 C200,300 210,240 260,220 L280,150 L310,210 C330,204 370,204 390,210 L420,150 L440,220 C490,240 500,300 480,340 C510,400 500,470 460,500 C520,560 550,700 550,900 Z" fill="#120a10" stroke="#5a0a10" stroke-width="5"/>`;
  s += `<path d="M90,520 C120,470 180,460 240,500 L230,560 C180,540 140,560 110,600 Z M610,520 C580,470 520,460 460,500 L470,560 C520,540 560,560 590,600 Z" fill="#120a10" stroke="#5a0a10" stroke-width="5"/>`;
  s += `<path d="M560,300 L620,880" stroke="#2a1a14" stroke-width="16"/><path d="M590,250 C640,240 660,300 630,340 C600,360 560,340 560,300 Z" fill="#2a1a14"/>`;
  for (const sd of [-1, 1]) s += `<path d="M${350 + sd * 18},${300} L${350 + sd * 62},${286} L${350 + sd * 54},${306} Z" fill="#ff2a1a"/>`;
  s += `<path d="M318,370 L330,392 L342,370 M358,370 L370,392 L382,370" fill="#f0e8d8"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 920" width="700" height="920"><defs><filter id="eg"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#eg)">${s}</g></svg>`;
}

if (typeof module !== "undefined") module.exports = { parvatiSVG, ganeshaSVG, kartikeyaPeacockSVG, kartikeyaSVG, bhimaSVG };
