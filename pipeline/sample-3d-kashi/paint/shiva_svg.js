// Hand-built painted Mahadev in dhyana (seated meditation). Returns an SVG string.
// style: "painted" | "divine" | "miniature"
function shivaSVG(style = "painted") {
  const P = {
    painted:   { skinHi: "#a9d2ff", skin: "#6f9fe0", skinLo: "#3d63a8", line: "#1d2a4a", lw: 2.5, hair: "#2a1a12", hairHi: "#5a3a24", tiger: "#d98a32", tigerLo: "#a35a1c", gold: "#f3c24f", rim: "#ffd88a", lips: "#b84a5a" },
    miniature: { skinHi: "#7fb6f2", skin: "#4f8ad8", skinLo: "#4f8ad8", line: "#1a1208", lw: 4.5, hair: "#1b120c", hairHi: "#1b120c", tiger: "#f0a030", tigerLo: "#f0a030", gold: "#f6c400", rim: "none", lips: "#c0303a" },
    divine:    { skinHi: "#fff3d0", skin: "#ffcf73", skinLo: "#d88a2a", line: "#7a3a08", lw: 2, hair: "#6a3410", hairHi: "#b8742a", tiger: "#ffb44a", tigerLo: "#c06a1a", gold: "#fff0b0", rim: "#fff6d8", lips: "#c8602a" },
  }[style];
  const L = `stroke="${P.line}" stroke-width="${P.lw}" stroke-linejoin="round" stroke-linecap="round"`;
  const soft = style === "miniature" ? "" : `filter="url(#soft)"`;
  let s = "";
  s += `<defs>
    <radialGradient id="skinG" cx="0.42" cy="0.32" r="0.8"><stop offset="0" stop-color="${P.skinHi}"/><stop offset="0.55" stop-color="${P.skin}"/><stop offset="1" stop-color="${P.skinLo}"/></radialGradient>
    <linearGradient id="skinV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${P.skinLo}"/><stop offset="0.35" stop-color="${P.skin}"/><stop offset="0.55" stop-color="${P.skinHi}"/><stop offset="1" stop-color="${P.skinLo}"/></linearGradient>
    <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.hairHi}"/><stop offset="1" stop-color="${P.hair}"/></linearGradient>
    <linearGradient id="tigerG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.tiger}"/><stop offset="1" stop-color="${P.tigerLo}"/></linearGradient>
    <linearGradient id="goldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset="0.5" stop-color="${P.gold}"/><stop offset="1" stop-color="#9a6a10"/></linearGradient>
    <radialGradient id="haloG"><stop offset="0" stop-color="#fff2c8" stop-opacity=".95"/><stop offset="0.45" stop-color="#ffc870" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
    <linearGradient id="gangaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8fbff"/><stop offset="1" stop-color="#7fd0ff" stop-opacity="0"/></linearGradient>
    <filter id="aura" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${style === "miniature" ? 5 : 8}" result="d"/><feGaussianBlur in="d" stdDeviation="${style === "miniature" ? 0 : 16}" result="b"/><feFlood flood-color="${style === "miniature" ? "#f6c400" : "#ffd27a"}" flood-opacity="${style === "miniature" ? 1 : 0.85}"/><feComposite in2="b" operator="in"/></filter>
    <filter id="paint" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.35 0" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in" result="gi"/><feBlend in="SourceGraphic" in2="gi" mode="multiply" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>
    <radialGradient id="chestHi" cx="0.5" cy="0.4" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <pattern id="stripes" width="220" height="160" patternUnits="userSpaceOnUse">${(() => { let r = 7, q = ""; const R = () => ((r = (r * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 9; i++) { const x = i * 24 + R() * 10, y = R() * 70, l = 40 + R() * 60, w = 5 + R() * 7, k = (R() - .5) * 30; q += `<path d="M${x},${y} C${x + k},${y + l * .35} ${x - k},${y + l * .7} ${x + k * .5},${y + l} C${x + k * .5 + w * .6},${y + l * .7} ${x + w + k * .3},${y + l * .35} ${x + w},${y} Z" fill="#1c0e06"/>`; } return q; })()}</pattern>
  </defs>`;
  // ---------- halo ----------
  if (style !== "miniature") s += `<circle cx="500" cy="330" r="330" fill="url(#haloG)"/>`;
  else s += `<circle cx="500" cy="330" r="210" fill="#f6c400" ${L}/><circle cx="500" cy="330" r="190" fill="#ffe27a" ${L}/>${Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2; return `<path d="M${500 + Math.cos(a) * 212},${330 + Math.sin(a) * 212} L${500 + Math.cos(a + 0.087) * 240},${330 + Math.sin(a + 0.087) * 240} L${500 + Math.cos(a + 0.174) * 212},${330 + Math.sin(a + 0.174) * 212}" fill="#f6c400" ${L}/>`; }).join("")}`;

  // ---------- trishul behind, planted to his right (viewer left) ----------
  s += `<g ${L}>
    <rect x="166" y="90" width="12" height="1010" rx="5" fill="#6a4020"/>
    <path d="M172,190 C120,180 108,120 112,40 L128,40 C126,110 138,150 172,160 C206,150 218,110 216,40 L232,40 C236,120 224,180 172,190 Z" fill="url(#goldG)"/>
    <path d="M172,170 L160,60 L172,6 L184,60 Z" fill="url(#goldG)"/>
    <path d="M104,40 L120,0 L136,40 Z M208,40 L224,0 L240,40 Z" fill="url(#goldG)"/>
    <path d="M150,250 L194,250 L176,282 L194,314 L150,314 L168,282 Z" fill="#8a4a1e"/>
    <path d="M178,232 C200,260 196,300 214,330" fill="none" stroke="#c0281c" stroke-width="8"/>
  </g>`;

  const figStart = s.length;
  // ---------- long locks falling behind shoulders ----------
  const locks = [];
  for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) {
    const x0 = 500 + sd * (62 + i * 8), x1 = 500 + sd * (150 + i * 22), y1 = 560 + i * 26;
    const dd = `M${x0},${300 + i * 6} C${x0 + sd * 30},${390} ${x1 - sd * 40},${460 + i * 10} ${x1},${y1} C${x1 + sd * 10},${y1 + 30} ${x1 - sd * 6},${y1 + 50} ${x1 + sd * 4},${y1 + 70}`;
    locks.push(`<path d="${dd}" fill="none" stroke="url(#hairG)" stroke-width="${26 - i * 2}" stroke-linecap="round"/><path d="${dd}" fill="none" stroke="${P.hairHi}" stroke-width="2" stroke-linecap="round" opacity=".7" transform="translate(${sd * 4},0)"/>`);
  }
  s += locks.join("");

  // ---------- crossed legs (padmasana) with tiger skin ----------
  s += `<path d="M380,760 C300,780 210,840 186,920 C170,980 220,1030 330,1040 C420,1046 470,1030 500,1010 C530,1030 580,1046 670,1040 C780,1030 830,980 814,920 C790,840 700,780 620,760 Z" fill="url(#skinG)" ${L}/>`;
  if (style !== "miniature") s += `<g opacity=".5" ${soft}><path d="M220,960 C300,1000 420,1000 500,990 C580,1000 700,1000 780,960" stroke="${P.skinLo}" stroke-width="22" fill="none"/></g>`;
  s += `<path d="M200,960 C280,990 400,992 498,972 M800,960 C720,990 600,992 502,972" fill="none" stroke="${P.line}" stroke-width="${P.lw}" opacity=".6"/>`;
  // feet resting on thighs
  s += `<path d="M560,925 C610,905 680,905 712,930 C724,946 704,962 676,960 C640,958 600,952 568,950 Z" fill="url(#skinV)" ${L}/>`;
  s += `<path d="M440,925 C390,905 320,905 288,930 C276,946 296,962 324,960 C360,958 400,952 432,950 Z" fill="url(#skinV)" ${L}/>`;
  // anklets
  s += `<path d="M566,930 C572,942 572,950 566,954 M434,930 C428,942 428,950 434,954" fill="none" stroke="url(#goldG)" stroke-width="10"/>`;
  // tiger skin over the lap
  s += `<path d="M380,740 C330,800 300,860 330,900 C380,930 460,900 500,905 C540,900 620,930 670,900 C700,860 670,800 620,740 Z" fill="url(#tigerG)" ${L}/>`;
  s += `<path d="M380,740 C330,800 300,860 330,900 C380,930 460,900 500,905 C540,900 620,930 670,900 C700,860 670,800 620,740 Z" fill="url(#stripes)" opacity=".8"/>`;
  s += `<path d="M470,900 L455,935 L480,915 L500,950 L520,915 L545,935 L530,900 Z" fill="url(#tigerG)" ${L}/>`;
  // tiger rug under him
  s += `<path d="M150,1040 C300,1010 700,1010 850,1040 C900,1060 880,1100 820,1104 L180,1104 C120,1100 100,1060 150,1040 Z" fill="url(#tigerG)" ${L}/><path d="M150,1040 C300,1010 700,1010 850,1040 C900,1060 880,1100 820,1104 L180,1104 C120,1100 100,1060 150,1040 Z" fill="url(#stripes)" opacity=".8"/>`;

  // ---------- torso ----------
  s += `<path d="M458,466 C420,480 370,484 336,498 C300,514 294,556 306,604 C318,650 350,700 372,762 L628,762 C650,700 682,650 694,604 C706,556 700,514 664,498 C630,484 580,480 542,466 Z" fill="url(#skinG)" ${L}/>`;
  if (style !== "miniature") s += `<ellipse cx="470" cy="560" rx="120" ry="70" fill="url(#chestHi)"/>`;
  s += `<path d="M392,612 C430,642 474,640 498,610 M608,612 C570,642 526,640 502,610" fill="none" stroke="${P.line}" stroke-width="${P.lw}" opacity=".55"/>`;
  // anatomy shading (soft)
  if (style !== "miniature") s += `<g opacity=".55" ${soft}>
    <path d="M500,520 L500,740" stroke="${P.skinLo}" stroke-width="10" fill="none"/>
    <path d="M395,600 C430,628 470,628 498,604 M602,600 C570,628 530,628 502,604" stroke="${P.skinLo}" stroke-width="12" fill="none"/>
    <path d="M440,668 C470,676 490,676 498,670 M560,668 C530,676 510,676 502,670 M450,712 C470,718 490,718 498,714 M550,712 C530,718 510,718 502,714" stroke="${P.skinLo}" stroke-width="8" fill="none"/>
  </g>`;
  else s += `<path d="M400,600 C430,625 470,625 498,604 M600,600 C570,625 530,625 502,604" fill="none" ${L}/>`;
  // navel + waist sash
  s += `<ellipse cx="500" cy="730" rx="6" ry="9" fill="${P.skinLo}"/>`;
  s += `<path d="M375,752 C450,770 550,770 625,752 L630,772 C550,792 450,792 370,772 Z" fill="url(#goldG)" ${L}/>`;

  // ---------- arms: tapered, elbows out, hands on knees in jnana mudra ----------
  for (const sd of [-1, 1]) {
    const X = v => 500 + sd * v;
    // deltoid cap + upper arm + forearm as one tapered silhouette
    s += `<path d="M${X(150)},${492} C${X(200)},${478} ${X(236)},${500} ${X(240)},${548} C${X(250)},${600} ${X(262)},${650} ${X(262)},${690} C${X(264)},${740} ${X(262)},${790} ${X(268)},${860} L${X(226)},${866} C${X(222)},${800} ${X(214)},${752} ${X(206)},${700} C${X(200)},${660} ${X(190)},${620} ${X(182)},${590} C${X(176)},${560} ${X(160)},${530} ${X(150)},${520} Z" fill="url(#skinV)" ${L}/>`;
    if (style !== "miniature") s += `<path d="M${X(232)},${520} C${X(244)},${580} ${X(256)},${640} ${X(256)},${700}" fill="none" stroke="${P.rim}" stroke-width="6" opacity=".55" ${soft}/>`;
    // armband (bajuband) and two bangles
    s += `<path d="M${X(186)},${600} C${X(210)},${612} ${X(238)},${610} ${X(252)},${598}" fill="none" stroke="url(#goldG)" stroke-width="13"/><circle cx="${X(220)}" cy="610" r="9" fill="#c0201a" stroke="url(#goldG)" stroke-width="4"/>`;
    s += `<path d="M${X(224)},${832} C${X(240)},${840} ${X(258)},${840} ${X(270)},${830} M${X(224)},${848} C${X(240)},${856} ${X(258)},${856} ${X(270)},${846}" fill="none" stroke="url(#goldG)" stroke-width="9"/>`;
    // hand: palm resting on the knee, fingers relaxed, thumb+index forming a circle
    s += `<path d="M${X(226)},${862} C${X(220)},${890} ${X(232)},${920} ${X(258)},${928} C${X(290)},${936} ${X(318)},${926} ${X(330)},${910} C${X(336)},${900} ${X(326)},${892} ${X(314)},${896} C${X(300)},${880} ${X(284)},${866} ${X(268)},${862} Z" fill="url(#skinV)" ${L}/>`;
    for (let f = 0; f < 3; f++) s += `<path d="M${X(280 + f * 8)},${918 - f * 2} C${X(300 + f * 10)},${934 + f * 4} ${X(318 + f * 8)},${942 + f * 6} ${X(330 + f * 6)},${940 + f * 8}" fill="none" ${L} stroke-width="${P.lw + 6}" stroke="${P.skin}"/><path d="M${X(280 + f * 8)},${918 - f * 2} C${X(300 + f * 10)},${934 + f * 4} ${X(318 + f * 8)},${942 + f * 6} ${X(330 + f * 6)},${940 + f * 8}" fill="none" stroke="${P.line}" stroke-width="1.6" opacity=".7"/>`;
    s += `<circle cx="${X(318)}" cy="${902}" r="10" fill="none" stroke="${P.line}" stroke-width="${P.lw + 1}"/>`;
  }
  // ---------- rudraksha malas ----------
  for (const [ry, n] of [[175, 30], [235, 36]]) {
    for (let i = 0; i <= n; i++) { const a = Math.PI * (0.12 + 0.76 * i / n); const x = 500 - Math.cos(a) * 128, y = 455 + Math.sin(a) * ry * 0.9; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#6a2a12" stroke="#2a0a04" stroke-width="1.5"/>`; }
  }

  // ---------- neck + snake ----------
  s += `<path d="M462,395 L458,478 C480,490 520,490 542,478 L538,395 Z" fill="url(#skinV)" ${L}/>`;
  s += `<path d="M462,440 C480,452 520,452 538,440" fill="none" stroke="#2c4c94" stroke-width="10" opacity=".55"/>`;
  s += `<path d="M436,470 C452,500 548,500 566,470 C576,452 562,440 550,452 C532,470 468,470 450,454 C438,444 428,456 436,470 Z" fill="#3d8a46" ${L}/>`;
  s += `<path d="M566,472 C600,470 626,452 640,420 C652,392 652,366 640,346" fill="none" stroke="#2f6a38" stroke-width="24" stroke-linecap="round"/>`;
  s += `<path d="M566,472 C600,470 626,452 640,420 C652,392 652,366 640,346" fill="none" stroke="#5fae62" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 10" opacity=".7"/>`;
  // cobra hood with belly scales, spectacle mark and head on top
  s += `<path d="M640,262 C684,270 704,306 696,342 C690,368 668,384 640,386 C612,384 590,368 584,342 C576,306 596,270 640,262 Z" fill="#2f6a38" ${L}/>`;
  s += `<path d="M640,276 C664,284 676,312 670,342 C666,360 654,370 640,372 C626,370 614,360 610,342 C604,312 616,284 640,276 Z" fill="#a9d88f"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${616 + i * 0.5},${292 + i * 12} C630,${296 + i * 12} 650,${296 + i * 12} ${664 - i * 0.5},${292 + i * 12}" fill="none" stroke="#6aa85a" stroke-width="2"/>`;
  s += `<path d="M622,306 C626,298 636,298 638,306 C636,314 626,314 622,306 Z M642,306 C644,298 654,298 658,306 C654,314 644,314 642,306 Z" fill="none" stroke="#1d3a20" stroke-width="2.5"/>`;
  s += `<path d="M640,236 C656,236 664,250 660,262 C656,272 624,272 620,262 C616,250 624,236 640,236 Z" fill="#3d8a46" ${L}/>`;
  s += `<circle cx="631" cy="252" r="3" fill="#ffd040"/><circle cx="649" cy="252" r="3" fill="#ffd040"/><path d="M640,270 l0,10 m0,0 l-4,6 m4,-6 l4,6" fill="none" stroke="#c0201a" stroke-width="2"/>`;
  // ---------- head ----------
  s += `<path d="M500,232 C560,232 590,280 588,340 C586,400 550,432 500,436 C450,432 414,400 412,340 C410,280 440,232 500,232 Z" fill="url(#skinG)" ${L}/>`;
  // ears + kundal
  for (const sd of [-1, 1]) { s += `<path d="M${500 + sd * 86},${322} C${500 + sd * 104},${312} ${500 + sd * 108},${352} ${500 + sd * 90},${372}" fill="url(#skinV)" ${L}/>`;
    s += `<circle cx="${500 + sd * 94}" cy="${398}" r="20" fill="none" stroke="url(#goldG)" stroke-width="8"/>`; }
  // hair framing forehead
  s += `<path d="M412,330 C410,260 450,222 500,220 C550,222 590,260 588,330 C580,290 560,262 530,256 C515,268 485,268 470,256 C440,262 420,290 412,330 Z" fill="url(#hairG)" ${L}/>`;
  // brows (tapered), closed eyes with lid crease, long lashes
  for (const sd of [-1, 1]) { const X = v => 500 + sd * v;
    s += `<path d="M${X(14)},${314} C${X(30)},${300} ${X(56)},${296} ${X(80)},${306} C${X(56)},${302} ${X(32)},${306} ${X(16)},${318} Z" fill="#20120a" stroke="#20120a" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<path d="M${X(14)},${338} C${X(30)},${330} ${X(56)},${328} ${X(76)},${336}" fill="none" stroke="${P.skinLo}" stroke-width="2.5" opacity=".8"/>`;
    s += `<path d="M${X(12)},${344} C${X(28)},${358} ${X(58)},${360} ${X(80)},${342}" fill="none" stroke="#140c0c" stroke-width="5" stroke-linecap="round"/>`;
    for (let k = 0; k < 6; k++) { const t = k / 5, x = X(18 + t * 56), y = 352 + Math.sin(t * Math.PI) * 5; s += `<path d="M${x},${y} q${sd * (2 + t * 4)},6 ${sd * (4 + t * 6)},9" fill="none" stroke="#140c0c" stroke-width="2.2" stroke-linecap="round"/>`; }
    if (style !== "miniature") s += `<ellipse cx="${X(58)}" cy="${388}" rx="24" ry="14" fill="#c05a8a" opacity=".18" ${soft}/>`;
  }
  if (style !== "miniature") s += `<path d="M424,360 C430,404 462,430 500,434 C538,430 570,404 576,360" fill="none" stroke="${P.skinLo}" stroke-width="16" opacity=".35" ${soft}/>`;
  // nose with side shadow, fuller lips with highlight, chin
  s += `<path d="M500,352 C497,372 490,384 492,391 C497,397 505,397 510,392" fill="none" stroke="${P.skinLo}" stroke-width="3.5" stroke-linecap="round"/>`;
  if (style !== "miniature") s += `<path d="M506,356 C510,372 512,382 510,390" fill="none" stroke="${P.skinHi}" stroke-width="5" opacity=".6" ${soft}/>`;
  s += `<path d="M474,405 C484,398 494,400 500,404 C506,400 516,398 526,405 C516,422 484,422 474,405 Z" fill="${P.lips}"/><path d="M474,405 C488,410 512,410 526,405" fill="none" stroke="#4a1a22" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="500" cy="414" rx="9" ry="3" fill="#ffffff" opacity=".25"/>`;
  s += `<path d="M490,428 C496,431 504,431 510,428" fill="none" stroke="${P.skinLo}" stroke-width="2.5" opacity=".7"/>`;
  // tripundra + third eye
  for (let i = 0; i < 3; i++) s += `<path d="M446,${266 + i * 11} C470,${260 + i * 11} 530,${260 + i * 11} 554,${266 + i * 11}" fill="none" stroke="#f8f6ee" stroke-width="5.5" stroke-linecap="round"/>`;
  s += `<ellipse cx="500" cy="291" rx="5.5" ry="15" fill="#c0201a" ${L} stroke-width="1.5"/>`;
  // face rim light
  if (P.rim !== "none") s += `<path d="M576,290 C590,330 586,380 556,416" fill="none" stroke="${P.rim}" stroke-width="5" opacity=".75" ${soft}/>`;

  // ---------- jata bun ----------
  s += `<path d="M444,240 C430,180 450,110 500,70 C550,110 570,180 556,240 Z" fill="url(#hairG)" ${L}/>`;
  for (let i = 0; i < 6; i++) { const y = 228 - i * 26, w = 56 - i * 6; s += `<path d="M${500 - w},${y} C${500 - w / 2},${y - 16} ${500 + w / 2},${y - 16} ${500 + w},${y}" fill="none" stroke="${P.hairHi}" stroke-width="7" stroke-linecap="round"/>`; }
  for (let i = 0; i < 14; i++) { const x = 452 + i * 7; s += `<path d="M${x},236 C${x + (i % 2 ? 8 : -8)},180 ${500 + (x - 500) * 0.5},120 ${500 + (x - 500) * 0.2},78" fill="none" stroke="${P.hairHi}" stroke-width="1.6" opacity=".55"/>`; }
  s += `<path d="M448,236 C470,246 530,246 552,236" fill="none" stroke="url(#goldG)" stroke-width="10"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${458 + i * 10.5}" cy="${240 + Math.sin(i / 8 * Math.PI) * 6}" r="5" fill="#6a2a12"/>`;
  // Ganga flowing from the jata
  s += `<path d="M512,80 C540,40 600,40 640,10" fill="none" stroke="url(#gangaG)" stroke-width="14" stroke-linecap="round" opacity=".9" ${style === "miniature" ? "" : 'filter="url(#glow)"'}/>`;
  // crescent moon
  s += `<path d="M440,150 C430,120 446,96 470,92 C456,104 452,128 466,150 C454,152 446,152 440,150 Z" fill="#fffbe8" ${L} stroke-width="2" ${style === "miniature" ? "" : 'filter="url(#glow)"'}/>`;

  const fig = s.slice(figStart); s = s.slice(0, figStart);
  s += `<g id="fig" ${style === "miniature" ? "" : 'filter="url(#paint)"'}>${fig}</g>`;
  s = s.slice(0, figStart) + `<use href="#fig" filter="url(#aura)"/>` + s.slice(figStart);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1110" width="1000" height="1110">${s}</svg>`;
}
if (typeof module !== "undefined") module.exports = { shivaSVG };
