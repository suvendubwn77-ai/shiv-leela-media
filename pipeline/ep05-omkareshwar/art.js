// Flat-vector helpers for Shiv Leela (all return SVG strings, origin at feet centre)
const INK = "#2a1810", RED = "#a3191c", GOLD = "#f2b33d", IVORY = "#f8ecd2";
const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;

function g(id, inner, tr = "") { return `<g ${id ? `id="${id}"` : ""} ${tr ? `transform="${tr}"` : ""}>${inner}</g>`; }

function starPath(r, r2 = r * 0.45, n = 5) {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r2 : r;
    d += (i ? "L" : "M") + (Math.cos(a) * rr).toFixed(1) + "," + (Math.sin(a) * rr).toFixed(1);
  }
  return d + "Z";
}

function sky(id, top, bot) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect x="0" y="0" width="1080" height="1920" fill="url(#${id})"/>`;
}

function stars(seed, count, y0 = 60, y1 = 1100) {
  let s = seed, out = "";
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < count; i++) {
    const x = 60 + r() * 960, y = y0 + r() * (y1 - y0), rad = 1.5 + r() * 3.5;
    out += `<circle class="twk" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(1)}" fill="#fff6dc" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`;
  }
  return out;
}

function glow(id, color) {
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.85"/><stop offset="0.5" stop-color="${color}" stop-opacity="0.3"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>`;
}

// Full moon with a dark "shadow" disc that can slide over it (id+'-sh')
function moon(id, r, clip) {
  return `<g id="${id}"><defs><clipPath id="${id}-c"><circle r="${r}"/></clipPath></defs>
  <circle r="${r * 2.2}" fill="url(#gMoon)"/>
  <circle r="${r}" fill="#f6f0dc" ${st}/>
  <circle cx="${-r * .3}" cy="${-r * .2}" r="${r * .16}" fill="#e3dac0"/><circle cx="${r * .28}" cy="${r * .25}" r="${r * .22}" fill="#e3dac0"/><circle cx="${r * .2}" cy="${-r * .4}" r="${r * .1}" fill="#e3dac0"/>
  <g clip-path="url(#${id}-c)"><circle id="${id}-sh" cx="${-r * 2.1}" r="${r * 1.02}" fill="#141634"/></g>
  <circle r="${r}" fill="none" ${st}/></g>`;
}

function crescent(r, fill = "#f6f0dc", sw = 5) {
  return `<path d="M0,${-r} A${r},${r} 0 1 0 0,${r} A${r * 0.55},${r * 0.95} 0 1 1 0,${-r}Z" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

// Generic standing person. opts: skin, cloth, top, crown, beard, hair, halo, female
function person(o) {
  const skin = o.skin || "#c98a5a", cloth = o.cloth || "#e9e2cf";
  let s = "";
  if (o.halo) s += `<circle cx="0" cy="-330" r="70" fill="${o.halo}" opacity="0.55"/>`;
  // legs
  s += `<path d="M-30,-150 L-36,-10 M30,-150 L36,-10" ${st} fill="none" stroke-width="16" stroke="${skin}"/>`;
  s += `<path d="M-30,-150 L-36,-10 M30,-150 L36,-10" fill="none" stroke="${INK}" stroke-width="2"/>`;
  s += `<ellipse cx="-40" cy="-6" rx="18" ry="8" fill="${INK}"/><ellipse cx="40" cy="-6" rx="18" ry="8" fill="${INK}"/>`;
  if (o.female) {
    s += `<path d="M-46,-250 L46,-250 L70,-10 L-70,-10 Z" fill="${cloth}" ${st}/>`;
    s += `<path d="M-46,-250 L40,-120 L70,-10" fill="none" stroke="${o.top || GOLD}" stroke-width="10"/>`;
  } else {
    s += `<path d="M-44,-170 L44,-170 L54,-80 L-54,-80 Z" fill="${cloth}" ${st}/>`;
  }
  // torso
  s += `<path d="M-50,-290 Q0,-300 50,-290 L42,-165 L-42,-165 Z" fill="${o.female ? (o.blouse || o.cloth) : (o.top || skin)}" ${st}/>`;
  if (o.sash) s += `<path d="M-44,-288 L40,-170" stroke="${o.sash}" stroke-width="12"/>`;
  // arms
  const la = o.armL || "M-50,-280 Q-80,-220 -70,-160", ra = o.armR || "M50,-280 Q80,-220 70,-160";
  s += `<path d="${la}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="${la}" fill="none" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>`;
  s += `<path d="${ra}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="${ra}" fill="none" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>`;
  // neck + head
  s += `<rect x="-12" y="-312" width="24" height="26" fill="${skin}" ${st}/>`;
  if (o.hair) s += `<circle cx="0" cy="-356" r="44" fill="${o.hair}" ${st}/>`;
  if (o.female) s += `<circle cx="0" cy="-400" r="22" fill="${o.hair || INK}" ${st}/>`;
  s += `<circle cx="0" cy="-345" r="38" fill="${skin}" ${st}/>`;
  if (o.female && o.veil) s += `<path d="M-44,-350 Q-46,-400 0,-398 Q46,-400 44,-350 L50,-280 L36,-282 Q38,-372 0,-372 Q-38,-372 -36,-282 L-50,-280Z" fill="${o.veil}" ${st}/>`;
  // face
  const ex = o.flip ? -1 : 1;
  s += `<circle cx="${-13}" cy="-350" r="4" fill="${INK}"/><circle cx="13" cy="-350" r="4" fill="${INK}"/>`;
  if (o.angry) s += `<path d="M-24,-364 L-6,-358 M24,-364 L6,-358" ${st}/>`;
  s += o.sad ? `<path d="M-10,-322 Q0,-330 10,-322" fill="none" ${st} stroke-width="3"/>` : `<path d="M-10,-326 Q0,-320 10,-326" fill="none" ${st} stroke-width="3"/>`;
  if (o.tilak) s += `<path d="M0,-376 L0,-362" stroke="${RED}" stroke-width="5"/>`;
  if (o.beard) s += `<path d="M-36,-340 Q-34,-280 0,-262 Q34,-280 36,-340 Q20,-318 0,-318 Q-20,-318 -36,-340Z" fill="${o.beard}" ${st}/>`;
  if (o.crown) s += `<path d="M-36,-372 L-40,-418 L-20,-396 L0,-430 L20,-396 L40,-418 L36,-372 Z" fill="${o.crown}" ${st}/><circle cx="0" cy="-392" r="6" fill="${RED}"/>`;
  if (o.moonCrown) s += `<circle cx="0" cy="-345" r="62" fill="#fff6d0" opacity="0.35"/><g transform="translate(26,-392) rotate(-35)">${crescent(24)}</g>`;
  return `<g transform="scale(${(o.flip ? -1 : 1) * (o.s || 1)},${o.s || 1})">${s}</g>`;
}

function shiva(o = {}) {
  const skin = o.skin || "#5d8fcf";
  let s = "";
  // tiger-skin dhoti
  s += `<path d="M-30,-150 L-36,-10 M30,-150 L36,-10" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M-30,-150 L-36,-10 M30,-150 L36,-10" fill="none" stroke="${skin}" stroke-width="16" stroke-linecap="round"/>`;
  s += `<path d="M-50,-175 L50,-175 L64,-70 L0,-90 L-64,-70 Z" fill="#e99a3a" ${st}/>`;
  s += `<path d="M-30,-160 l10,30 M0,-165 l8,34 M28,-160 l8,30 M-46,-110 l14,22 M44,-112 l-10,24" stroke="${INK}" stroke-width="6"/>`;
  // torso
  s += `<path d="M-54,-295 Q0,-305 54,-295 L46,-170 L-46,-170 Z" fill="${skin}" ${st}/>`;
  // snake + rudraksha
  s += `<path d="M-34,-296 Q-40,-250 0,-246 Q40,-250 34,-296" fill="none" stroke="#2f7d3c" stroke-width="12"/><circle cx="34" cy="-298" r="9" fill="#2f7d3c" ${st} stroke-width="3"/>`;
  s += `<path d="M-30,-290 Q0,-220 30,-290" fill="none" stroke="#7a3b16" stroke-width="7" stroke-dasharray="2 9"/>`;
  // arms: left holds trishul, right in blessing
  s += `<path d="M-54,-285 Q-100,-230 -96,-170" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M-54,-285 Q-100,-230 -96,-170" fill="none" stroke="${skin}" stroke-width="16" stroke-linecap="round"/>`;
  s += `<path d="M54,-285 Q100,-260 96,-330" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M54,-285 Q100,-260 96,-330" fill="none" stroke="${skin}" stroke-width="16" stroke-linecap="round"/>`;
  s += `<circle cx="96" cy="-342" r="16" fill="${skin}" ${st}/>`;
  // trishul
  s += `<path d="M-100,-10 L-100,-470" stroke="${INK}" stroke-width="12"/><path d="M-100,-10 L-100,-470" stroke="#c9a227" stroke-width="6"/>`;
  s += `<path d="M-136,-500 Q-136,-450 -100,-450 Q-64,-450 -64,-500 M-100,-450 L-100,-520" fill="none" ${st} stroke-width="8"/><path d="M-136,-500 Q-136,-450 -100,-450 Q-64,-450 -64,-500 M-100,-450 L-100,-520" fill="none" stroke="#c9a227" stroke-width="4"/>`;
  s += `<path d="M-116,-420 L-84,-400 L-84,-420 L-116,-400Z" fill="#b5651d" ${st} stroke-width="3"/>`;
  s += `<circle cx="-100" cy="-170" r="15" fill="${skin}" ${st}/>`;
  // head + jata
  s += `<rect x="-13" y="-318" width="26" height="28" fill="${skin}" ${st}/>`;
  s += `<path d="M-48,-340 Q-56,-420 -26,-440 Q0,-470 26,-440 Q56,-420 48,-340 Q40,-300 54,-270 L40,-268 Q30,-300 34,-340 L-34,-340 Q-30,-300 -40,-268 L-54,-270 Q-40,-300 -48,-340Z" fill="#3b2416" ${st}/>`;
  s += `<circle cx="0" cy="-350" r="40" fill="${skin}" ${st}/>`;
  s += `<path d="M-30,-440 Q0,-500 30,-440 Z" fill="#3b2416" ${st}/>`;
  if (!o.noMoon) s += `<g id="${o.moonId || ""}" transform="translate(30,-452) rotate(-30)"><circle r="46" fill="url(#gMoon)"/>${crescent(26, "#fffbe8", 1.6)}</g>`;
  if (o.fierce) {
    s += `<circle cx="-14" cy="-352" r="6" fill="#fff" ${st} stroke-width="2"/><circle cx="14" cy="-352" r="6" fill="#fff" ${st} stroke-width="2"/><circle cx="-14" cy="-352" r="2.5" fill="${INK}"/><circle cx="14" cy="-352" r="2.5" fill="${INK}"/>`;
    s += `<path d="M-26,-366 L-6,-360 M26,-366 L6,-360" ${st} stroke-width="4"/>`;
    s += `<ellipse cx="0" cy="-378" rx="4" ry="9" fill="#ff5a2a" ${st} stroke-width="2"/><path d="M-14,-388 L14,-388 M-14,-394 L14,-394" stroke="#fff" stroke-width="3"/>`;
    s += `<path d="M-12,-326 Q0,-332 12,-326" fill="none" ${st} stroke-width="3"/>`;
  } else {
  s += `<path d="M-14,-356 q6,-5 12,0 M2,-356 q6,-5 12,0" fill="none" stroke="${INK}" stroke-width="4" transform="translate(-6,0)"/>`;
  s += `<path d="M0,-382 l0,-14" stroke="${RED}" stroke-width="5"/><path d="M-12,-370 L12,-370" stroke="#fff" stroke-width="3"/>`;
  s += `<path d="M-10,-328 Q0,-322 10,-328" fill="none" ${st} stroke-width="3"/>`;
  }
  return `<g transform="scale(${o.s || 1})">${s}</g>`;
}

function shivling(s = 1) {
  return `<g transform="scale(${s})">
   <ellipse cx="0" cy="-20" rx="150" ry="34" fill="#6f6f78" ${st}/>
   <path d="M-150,-20 L-150,-50 L150,-50 L150,-20" fill="#6f6f78" ${st}/>
   <path d="M120,-50 L210,-44 L210,-30 L120,-34Z" fill="#6f6f78" ${st}/>
   <ellipse cx="0" cy="-50" rx="150" ry="34" fill="#83838c" ${st}/>
   <path d="M-62,-56 L-62,-200 Q-62,-262 0,-262 Q62,-262 62,-200 L62,-56 Z" fill="#4c4c56" ${st}/>
   <path d="M-34,-200 L34,-200 M-34,-186 L34,-186 M-34,-172 L34,-172" stroke="#f3efe6" stroke-width="6"/>
   <circle cx="0" cy="-186" r="9" fill="${RED}"/>
   <path d="M-20,-60 q-30,-30 -6,-50 q20,20 6,50 M20,-60 q30,-30 6,-50 q-20,20 -6,50 M0,-62 q-12,-40 0,-60 q12,20 0,60" fill="#4a8c3a" ${st} stroke-width="3"/>
  </g>`;
}

function waves(y, color = "#2c4e8c", light = "#d8e4f4", n = 8) {
  let out = `<rect x="0" y="${y}" width="1080" height="${1920 - y}" fill="${color}"/>`;
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < n + 1; i++) {
      const x = i * (1080 / n) + (row % 2) * 60, yy = y + 40 + row * 70;
      out += `<path class="wv" d="M${x - 40},${yy} q20,-26 40,0 q-14,-6 -20,6" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round"/>`;
    }
  }
  return out;
}

function somnathTemple(s = 1, glowC = GOLD) {
  return `<g transform="scale(${s})">
   <circle cx="0" cy="-330" r="300" fill="url(#gTemple)"/>
   <path d="M-260,0 L-260,-60 L260,-60 L260,0Z" fill="#c98f5c" ${st}/>
   ${[-210, 210].map(x => `<path d="M${x - 30},-60 L${x - 30},-200 Q${x},-260 ${x + 30},-200 L${x + 30},-60Z" fill="#e0b07a" ${st}/><path d="M${x},-252 L${x},-280" ${st}/><path d="M${x},-280 L${x + 18},-274 L${x},-268" fill="${RED}" ${st} stroke-width="2"/>`).join("")}
   <path d="M-160,-60 L-160,-230 L160,-230 L160,-60Z" fill="#e6bd8a" ${st}/>
   <path d="M-40,-60 L-40,-140 Q0,-180 40,-140 L40,-60Z" fill="${INK}"/>
   <path d="M-130,-230 Q-140,-420 0,-520 Q140,-420 130,-230Z" fill="#efcb98" ${st}/>
   <path d="M-110,-300 Q0,-330 110,-300 M-120,-380 Q0,-410 120,-380 M-80,-450 Q0,-470 80,-450" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="6 10"/>
   <path d="M0,-520 L0,-580" ${st}/><path d="M0,-580 L34,-570 L0,-558" fill="${RED}" ${st} stroke-width="3"/>
   <circle cx="0" cy="-528" r="12" fill="${GOLD}" ${st} stroke-width="3"/>
  </g>`;
}

function mahakalTemple(s = 1) {
  return `<g transform="scale(${s})">
   <path d="M-280,0 L-280,-70 L280,-70 L280,0Z" fill="#5a2a22" ${st}/>
   ${[-200, 200].map(x => `<path d="M${x - 50},-70 L${x - 40},-230 Q${x},-320 ${x + 40},-230 L${x + 50},-70Z" fill="#7a3a2c" ${st}/>`).join("")}
   <path d="M-120,-70 L-100,-420 Q0,-640 100,-420 L120,-70Z" fill="#8d4433" ${st}/>
   <path d="M-100,-160 L100,-160 M-104,-250 L104,-250 M-102,-340 L102,-340 M-80,-430 L80,-430 M-50,-510 L50,-510" stroke="${INK}" stroke-width="4"/>
   <path d="M0,-620 L0,-690" ${st}/><path d="M0,-690 L40,-678 L0,-664" fill="${RED}" ${st} stroke-width="3"/>
   <path d="M-34,-70 L-34,-150 Q0,-186 34,-150 L34,-70Z" fill="#120806"/>
  </g>`;
}

function plant(id, x, y) {
  return `<g id="${id}" transform="translate(${x},${y})"><path class="stem" d="M0,0 Q4,-60 0,-120" fill="none" stroke="#3d8a3a" stroke-width="8"/>
  <path class="lf" d="M0,-60 Q-50,-80 -60,-50 Q-30,-40 0,-60Z M0,-90 Q50,-110 60,-80 Q30,-70 0,-90Z M0,-120 Q-30,-160 0,-170 Q30,-160 0,-120Z" fill="#4fa64a" ${st} stroke-width="3"/></g>`;
}

function phaseIcon(f, r) {
  // f: 0 new -> 1 full (waxing, lit on right)
  const k = Math.cos(f * Math.PI);
  const rx = Math.abs(k) * r;
  const sweep = k > 0 ? 0 : 1;
  return `<circle r="${r}" fill="#141634" stroke="#f6f0dc" stroke-width="3"/>
  <path d="M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx.toFixed(1)},${r} 0 0 ${sweep} 0,${-r}Z" fill="#f6f0dc"/>`;
}

function asura(o = {}) {
  const skin = "#4a3a5a";
  let s = person({ skin, cloth: "#7a1a1a", top: skin, angry: 1, armR: o.armR || "M50,-280 Q110,-300 120,-380", armL: o.armL });
  // horns + fangs + club
  s = `<g>${s}</g>`;
  let extra = `<path d="M-30,-372 Q-60,-420 -44,-450 Q-36,-410 -14,-380Z M30,-372 Q60,-420 44,-450 Q36,-410 14,-380Z" fill="#e8dcc0" ${st} stroke-width="4"/>`;
  extra += `<path d="M-8,-324 l3,9 l3,-9 M2,-324 l3,9 l3,-9" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  extra += `<path d="M-30,-368 Q0,-392 30,-368" fill="none" stroke="#1a1020" stroke-width="10"/>`;
  if (o.club !== false) extra += `<g transform="translate(120,-380) rotate(20)"><path d="M-8,0 L-8,-150 Q0,-190 8,-150 L8,0Z" fill="#6a4a2a" ${st}/><path d="M-26,-150 Q0,-230 26,-150 Q0,-130 -26,-150Z" fill="#7a5a3a" ${st}/></g>`;
  return `<g transform="scale(${o.s || 1})">${s}${extra}</g>`;
}
function brahmin(o = {}) {
  let s = person({ skin: o.skin || "#d49a6a", cloth: "#fbf6ea", top: o.skin || "#d49a6a", sash: "#f3efe6", tilak: 1, sad: o.sad, flip: o.flip, beard: o.beard ? "#f4f1ea" : 0, armR: o.armR || "M50,-280 Q40,-230 8,-230", armL: o.armL || "M-50,-280 Q-40,-230 -8,-230" });
  // shikha (tuft) + tripundra
  s += `<path d="M0,-382 Q10,-410 -6,-420" fill="none" stroke="${INK}" stroke-width="6"/>`;
  return `<g transform="scale(${o.s || 1})">${s}</g>`;
}
function parthiv(s = 1) {
  return `<g transform="scale(${s})"><ellipse cx="0" cy="-10" rx="60" ry="16" fill="#8a5a3a" ${st} stroke-width="4"/><path d="M-26,-14 L-26,-70 Q-26,-96 0,-96 Q26,-96 26,-70 L26,-14Z" fill="#9a6a44" ${st} stroke-width="4"/><path d="M-14,-70 L14,-70 M-14,-62 L14,-62" stroke="#f3efe6" stroke-width="3"/><circle cx="0" cy="-66" r="4" fill="${RED}"/></g>`;
}
function city(y, color = "#3a2030") {
  let d = `M0,${y}`;
  const b = [[0, 120], [90, 180], [160, 140], [230, 260], [300, 160], [380, 210], [470, 330], [560, 200], [640, 250], [720, 170], [800, 290], [880, 190], [960, 230], [1080, 150]];
  b.forEach(([x, h], i) => { const nx = b[i + 1] ? b[i + 1][0] : 1080; d += ` L${x},${y - h} L${nx},${y - h}`; });
  d += ` L1080,${y} Z`;
  let domes = [[470, 330], [230, 260], [800, 290]].map(([x, h]) => `<path d="M${x + 10},${y - h} Q${x + 45},${y - h - 70} ${x + 80},${y - h}Z" fill="${color}" ${st} stroke-width="4"/><path d="M${x + 45},${y - h - 60} L${x + 45},${y - h - 90}" ${st} stroke-width="3"/>`).join("");
  return `<path d="${d}" fill="${color}" ${st} stroke-width="4"/>${domes}`;
}
function lamp(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 Q0,22 30,0 Z" fill="${GOLD}" ${st} stroke-width="3"/><path class="flame" d="M0,-6 Q-12,-26 0,-50 Q12,-26 0,-6Z" fill="#ff9a2a" stroke="#ffd447" stroke-width="3"/></g>`;
}
function omIsland(s = 1) {
  return `<g transform="scale(${s})"><path d="M-300,40 Q-320,-60 -200,-80 Q-60,-120 0,-60 Q80,-150 220,-90 Q330,-40 280,40 Q100,90 -300,40Z" fill="#4f8a3a" ${st}/><path d="M-40,-90 L-30,-170 Q0,-230 30,-170 L40,-90Z" fill="#f3e6cc" ${st} stroke-width="4"/><text x="0" y="-250" text-anchor="middle" font-family="serif" font-size="140" fill="${GOLD}" stroke="${INK}" stroke-width="4">ॐ</text></g>`;
}
function mountainFace(o = {}) {
  const c = o.color || "#7a6a4a", w = o.w || 360, hgt = o.h || 520;
  let s = `<path d="M${-w},0 L${-w * 0.35},${-hgt * 0.8} L${-w * 0.12},${-hgt * 0.92} L0,${-hgt} L${w * 0.2},${-hgt * 0.86} L${w * 0.45},${-hgt * 0.7} L${w},0Z" fill="${c}" ${st}/>`;
  if (o.snow) s += `<path d="M${-w * 0.2},${-hgt * 0.86} L0,${-hgt} L${w * 0.2},${-hgt * 0.86} L${w * 0.08},${-hgt * 0.8} L0,${-hgt * 0.86} L${-w * 0.1},${-hgt * 0.78}Z" fill="#fff" ${st} stroke-width="3"/>`;
  const ey = -hgt * 0.5;
  if (o.face !== false) {
    s += `<circle cx="-60" cy="${ey}" r="22" fill="#fff" ${st} stroke-width="4"/><circle cx="60" cy="${ey}" r="22" fill="#fff" ${st} stroke-width="4"/><circle cx="-56" cy="${ey + 4}" r="9" fill="${INK}"/><circle cx="64" cy="${ey + 4}" r="9" fill="${INK}"/>`;
    if (o.mood === "angry") s += `<path d="M-95,${ey - 40} L-35,${ey - 22} M95,${ey - 40} L35,${ey - 22}" ${st} stroke-width="8"/><path d="M-40,${ey + 90} Q0,${ey + 60} 40,${ey + 90}" fill="none" ${st} stroke-width="7"/>`;
    else if (o.mood === "smug") s += `<path d="M-90,${ey - 22} L-34,${ey - 30} M90,${ey - 22} L34,${ey - 30}" ${st} stroke-width="7"/><path d="M-50,${ey + 70} Q10,${ey + 100} 50,${ey + 60}" fill="none" ${st} stroke-width="7"/>`;
    else s += `<path d="M-40,${ey + 70} Q0,${ey + 95} 40,${ey + 70}" fill="none" ${st} stroke-width="7"/>`;
  }
  return `<g transform="scale(${o.s || 1})">${s}</g>`;
}
function narad(o = {}) {
  let s = person({ skin: "#e0aa7a", cloth: "#f6c040", top: "#e0aa7a", sash: "#fbf6ea", tilak: 1, armR: o.armR || "M50,-280 Q60,-220 40,-180", armL: o.armL, flip: o.flip });
  s += `<path d="M0,-382 Q10,-410 -6,-420" fill="none" stroke="${INK}" stroke-width="6"/>`;
  s += `<g transform="translate(-60,-200) rotate(-30)"><path d="M0,0 L0,-210" stroke="#8a5a2a" stroke-width="10"/><circle cx="0" cy="10" r="34" fill="#c08040" ${st} stroke-width="4"/><circle cx="0" cy="-200" r="22" fill="#c08040" ${st} stroke-width="4"/></g>`;
  return `<g transform="scale(${o.s || 1})">${s}</g>`;
}
function sage(o = {}) {
  let s = person({ skin: "#b8784a", cloth: "#e8792a", top: "#b8784a", sash: "#fbf6ea", tilak: 1, beard: "#f4f1ea", flip: o.flip, armR: o.armR || "M50,-280 Q70,-220 70,-170", armL: o.armL });
  s += `<path d="M-30,-386 Q0,-430 30,-386Z" fill="#f4f1ea" ${st} stroke-width="3"/>`;
  s += `<g transform="translate(${o.flip ? -78 : 78},-160)"><path d="M-22,0 Q-26,36 0,40 Q26,36 22,0Z" fill="#6a4a2a" ${st} stroke-width="3"/><path d="M-10,0 Q0,-24 16,-14" fill="none" ${st} stroke-width="3"/></g>`;
  s += `<path d="M${o.flip ? 60 : -60},-260 L${o.flip ? 80 : -80},20" stroke="#8a5a2a" stroke-width="9"/>`;
  return `<g transform="scale(${o.s || 1})">${s}</g>`;
}
function omkTemple(s = 1) {
  return `<g transform="scale(${s})"><path d="M-160,0 L-160,-60 L160,-60 L160,0Z" fill="#f3e6cc" ${st}/><path d="M-90,-60 L-74,-300 Q0,-430 74,-300 L90,-60Z" fill="#f8efdc" ${st}/><path d="M-80,-130 L80,-130 M-78,-200 L78,-200 M-70,-270 L70,-270" stroke="${INK}" stroke-width="4"/><path d="M0,-400 L0,-450" ${st}/><path d="M0,-450 L34,-440 L0,-428" fill="${RED}" ${st} stroke-width="3"/><path d="M-26,-60 L-26,-120 Q0,-146 26,-120 L26,-60Z" fill="#3a1a10"/></g>`;
}
