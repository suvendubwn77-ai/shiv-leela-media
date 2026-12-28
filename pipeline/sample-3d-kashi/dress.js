// Poses the realistic human as Mahadev and adds hair, jata, marks, ornaments, snake, dhoti and trishul.
import * as THREE from "three";

let seed = 9; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}

export function dress(H) {
  const { body, bones, J, skeleton } = H;
  const P = body.geometry.attributes.position, N = body.geometry.attributes.normal;
  const SI = body.geometry.attributes.skinIndex, SW = body.geometry.attributes.skinWeight;
  const nV = P.count, vp = i => V3(P.getX(i), P.getY(i), P.getZ(i));
  const eye = J["eye.L"].head, eyeY = eye.y;

  // ---------- pose ----------
  const bodyQ = b => { const q = new THREE.Quaternion(); while (b && b.isBone) { q.premultiply(b.quaternion); b = b.parent; } return q; };
  const aim = (name, dir, roll = 0) => {
    const b = bones[name], rest = J[name].tail.clone().sub(J[name].head).normalize(), d = dir.clone().normalize();
    let wq = new THREE.Quaternion().setFromUnitVectors(rest, d);
    if (roll) wq.premultiply(new THREE.Quaternion().setFromAxisAngle(d, roll));
    const pq = bodyQ(b.parent); b.quaternion.copy(pq.invert().multiply(wq)); b.updateMatrixWorld(true);
  };
  const curl = (side, ang, thumb) => {
    const across = J[`finger2-1.${side}`].head.clone().sub(J[`finger5-1.${side}`].head).normalize();
    for (let f = 2; f <= 5; f++) for (let s = 1; s <= 3; s++) bones[`finger${f}-${s}.${side}`].quaternion.setFromAxisAngle(across, (side === "L" ? 1 : -1) * ang * (s === 1 ? 0.9 : 1.1));
    for (let s = 1; s <= 3; s++) bones[`finger1-${s}.${side}`].quaternion.setFromAxisAngle(across, (side === "L" ? 1 : -1) * thumb);
  };
  // left: holds the trishul at his side
  aim("upperarm01.L", V3(0.32, -1, 0.06)); aim("upperarm02.L", V3(0.32, -1, 0.06));
  aim("lowerarm01.L", V3(0.12, -0.35, 1)); aim("lowerarm02.L", V3(0.12, -0.35, 1), -1.2);
  aim("wrist.L", V3(0.1, -0.3, 1));
  curl("L", 1.45, 0.7);
  // right: abhaya mudra (blessing), palm to the viewer
  aim("upperarm01.R", V3(-0.42, -1, 0.12)); aim("upperarm02.R", V3(-0.42, -1, 0.12));
  aim("lowerarm01.R", V3(-0.12, 1, 0.55)); aim("lowerarm02.R", V3(-0.12, 1, 0.55), -0.4);
  aim("wrist.R", V3(-0.05, 1, 0.2));
  curl("R", 0.06, 0.1);
  // gentle head tilt, eyes lowered
  bones["head"].quaternion.setFromEuler(new THREE.Euler(0.1, 0, 0.03));
  for (const s of ["L", "R"]) bones[`eye.${s}`] && bones[`eye.${s}`].quaternion.setFromEuler(new THREE.Euler(0.28, 0, 0));
  for (const s of ["L", "R"]) bones[`breast.${s}`].scale.setScalar(0.55);
  skeleton.bones.forEach(b => b.updateMatrixWorld(true));

  // ---------- skinned "shell" layers that follow the body ----------
  function shell(mask, off, mat, uvf, extra = 0) {
    const idx = body.geometry.index.array, keep = new Map(), pos = [], uv = [], si = [], sw = [], ind = [];
    const ok = new Uint8Array(nV); for (let i = 0; i < nV; i++) ok[i] = mask(vp(i), i) ? 1 : 0;
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t], b = idx[t + 1], c = idx[t + 2]; if (!(ok[a] && ok[b] && ok[c])) continue;
      for (const v of [a, b, c]) {
        if (!keep.has(v)) {
          keep.set(v, pos.length / 3); const p = vp(v), n = V3(N.getX(v), N.getY(v), N.getZ(v));
          const o = typeof off === "function" ? off(p) : off; p.addScaledVector(n, o + extra * rnd());
          pos.push(p.x, p.y, p.z); const u = uvf(p); uv.push(u[0], u[1]);
          si.push(SI.getX(v), SI.getY(v), SI.getZ(v), SI.getW(v)); sw.push(SW.getX(v), SW.getY(v), SW.getZ(v), SW.getW(v));
        }
        ind.push(keep.get(v));
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
    g.setIndex(ind); g.computeVertexNormals();
    const m = new THREE.SkinnedMesh(g, mat); m.frustumCulled = false; m.bind(skeleton, body.bindMatrix); body.parent.add(m); return m;
  }
  const cyl = (p, ru = 1, rv = 1) => [(Math.atan2(p.x, p.z) / (Math.PI * 2) + 0.5) * ru, p.y * rv];

  // hair cap: everything above a hairline that runs from forehead down to the nape
  const hairTex = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = "#1c120c"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const sx = rnd() * w, c = 30 + rnd() * 50; x.strokeStyle = `rgba(${c + 25},${c + 8},${c - 8},${0.35 + rnd() * 0.4})`; x.lineWidth = 0.7 + rnd() * 1.3;
      x.beginPath(); x.moveTo(sx, 0); x.bezierCurveTo(sx + (rnd() - .5) * 20, h * .33, sx + (rnd() - .5) * 20, h * .66, sx + (rnd() - .5) * 14, h); x.stroke(); }
  });
  const hairBump = canvasTex(512, 512, (x, w, h) => { x.fillStyle = "#777"; x.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const sx = rnd() * w; x.strokeStyle = rnd() < .5 ? "#000" : "#fff"; x.globalAlpha = 0.25; x.lineWidth = 1; x.beginPath(); x.moveTo(sx, 0); x.lineTo(sx + (rnd() - .5) * 12, h); x.stroke(); } }, false);
  const hairMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: hairTex, bumpMap: hairBump, bumpScale: 1.5, roughness: 0.55, sheen: 0.8, sheenColor: new THREE.Color(0x6a4a30), sheenRoughness: 0.35 });
  hairTex.repeat.set(1, 1);
  const hairline = p => { const front = THREE.MathUtils.clamp((p.z + 0.4) / 1.8, 0, 1); return THREE.MathUtils.lerp(eyeY - 1.9, eyeY + 0.95, front) - Math.max(0, Math.abs(p.x) - 0.6) * (front > 0.7 ? 0.45 : 0); };
  shell(p => p.y > hairline(p) && p.y > 8.75, p => 0.06 + Math.max(0, (p.y - 10.2)) * 0.12, hairMat, p => cyl(p, 6, 0.35));

  // forehead decal: eyebrows, tripundra (three ash lines) and the third eye
  const fx0 = -1.2, fx1 = 1.2, fy0 = eyeY + 0.02, fy1 = eyeY + 1.05;
  const decal = canvasTex(1024, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    const X = v => (v - fx0) / (fx1 - fx0) * w, Y = v => (1 - (v - fy0) / (fy1 - fy0)) * h;
    // brows
    x.strokeStyle = "rgba(25,14,8,0.92)"; x.lineCap = "round";
    for (const s of [-1, 1]) for (let i = 0; i < 70; i++) { const t = i / 70, bx = s * (0.12 + t * 0.62), by = eyeY + 0.3 + Math.sin(t * Math.PI * 0.9) * 0.09 - t * 0.02;
      x.lineWidth = 3.5 - t * 2; x.beginPath(); x.moveTo(X(bx), Y(by - 0.035)); x.lineTo(X(bx + s * 0.05), Y(by + 0.035)); x.stroke(); }
    // three ash lines with soft edges
    for (let k = 0; k < 3; k++) { const yy = eyeY + 0.52 + k * 0.14;
      x.strokeStyle = "rgba(245,242,235,0.95)"; x.lineWidth = 15; x.filter = "blur(1.5px)";
      x.beginPath(); x.moveTo(X(-0.78), Y(yy - 0.05)); x.quadraticCurveTo(X(0), Y(yy + 0.04), X(0.78), Y(yy - 0.05)); x.stroke(); }
    x.filter = "none";
    // third eye: vermilion vertical mark with a dark centre
    const cx = X(0), cy = Y(eyeY + 0.66);
    x.fillStyle = "rgba(190,24,20,0.97)"; x.beginPath(); x.ellipse(cx, cy, 12, 46, 0, 0, 7); x.fill();
    x.fillStyle = "rgba(60,8,8,0.9)"; x.beginPath(); x.ellipse(cx, cy, 4, 18, 0, 0, 7); x.fill();
  });
  const decalMat = new THREE.MeshStandardMaterial({ map: decal, transparent: true, roughness: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  shell(p => p.y > fy0 - 0.05 && p.y < fy1 + 0.05 && Math.abs(p.x) < 1.25 && p.z > 0.7, 0.012, decalMat, p => [(p.x - fx0) / (fx1 - fx0), (p.y - fy0) / (fy1 - fy0)]);

  // tiger-skin dhoti over hips and thighs
  const tiger = canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#9a5a22"); g.addColorStop(1, "#b8783a"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(255,${220 + rnd() * 30},${170 + rnd() * 40},${rnd() * 0.15})`; x.fillRect(rnd() * w, rnd() * h, 3, 6); }
    x.fillStyle = "#1a0e08";
    for (let i = 0; i < 34; i++) { const sx = i * 31 + rnd() * 10, sy = rnd() * h * 0.6, len = 60 + rnd() * 120, wd = 6 + rnd() * 9;
      x.beginPath(); x.moveTo(sx, sy); x.bezierCurveTo(sx + 14, sy + len * .3, sx - 10, sy + len * .7, sx + 6, sy + len); x.bezierCurveTo(sx + 6 + wd, sy + len * .7, sx + wd + 10, sy + len * .3, sx + wd, sy); x.fill(); }
    x.fillStyle = "#f6ead2"; for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(i * 26, h); x.lineTo(i * 26 + 13, h - 30 - rnd() * 20); x.lineTo(i * 26 + 26, h); x.fill(); }
  });
  const tigerMat = new THREE.MeshPhysicalMaterial({ map: tiger, color: 0xb09080, roughness: 0.9, sheen: 0.5, sheenColor: new THREE.Color(0x806040), sheenRoughness: 0.7, side: THREE.DoubleSide });
  shell(p => p.y > -1.4 && p.y < 3.75 && Math.abs(p.x) < 2.7, p => 0.2 + Math.max(0, 1.8 - p.y) * 0.05, tigerMat, p => [cyl(p, 3)[0], 1 - (p.y + 1.4) / 5.15]);

  // ---------- rigid ornaments attached to bones ----------
  const attach = (obj, bone, at) => { obj.position.add(at).sub(J[bone].head); bones[bone].add(obj); return obj; };
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xb07a2a, metalness: 1, roughness: 0.38 });
  const radiusAt = (center, dir, band = 0.12, maxR = 1.4) => { const r = []; for (let i = 0; i < nV; i++) { const d = vp(i).sub(center); const a = d.dot(dir); if (Math.abs(a) > band) continue; const rr = d.addScaledVector(dir, -a).length(); if (rr < maxR) r.push(rr); } r.sort((a, b) => a - b); return r[Math.floor(r.length * 0.6)] || 0.4; };
  const ringOn = (bone, t, tube, extra = 0.05) => {
    const h = J[bone].head, tl = J[bone].tail, dir = tl.clone().sub(h).normalize(), c = h.clone().lerp(tl, t);
    const r = radiusAt(c, dir, 0.08, 0.75) * 0.82 + tube + extra;
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 12, 48), gold); m.quaternion.setFromUnitVectors(V3(0, 0, 1), dir);
    return attach(m, bone, c);
  };
  for (const s of ["L", "R"]) { ringOn(`upperarm02.${s}`, 0.3, 0.06, 0.0); ringOn(`upperarm02.${s}`, 0.38, 0.045, 0.0); ringOn(`lowerarm02.${s}`, 0.75, 0.05, 0.0); ringOn(`lowerarm02.${s}`, 0.86, 0.045, 0.0); ringOn(`lowerleg02.${s}`, 0.82, 0.06); }

  // earrings (kundal) on the lobes
  for (const s of [-1, 1]) {
    let best = null; for (let i = 0; i < nV; i++) { const p = vp(i); if (p.y < eyeY - 0.75 || p.y > eyeY - 0.3 || p.z < -0.3 || p.z > 0.6) continue; if (!best || s * p.x > s * best.x) best = p; }
    const k = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 12, 40), gold); k.rotation.y = Math.PI / 2;
    attach(k, "head", best.clone().add(V3(s * 0.05, -0.3, 0)));
  }

  // rudraksha mala resting on the chest
  const front = (x, y) => { let z = -9; for (let i = 0; i < nV; i++) { const p = vp(i); if (Math.abs(p.x - x) < 0.13 && Math.abs(p.y - y) < 0.13 && p.z > z) z = p.z; } return z; };
  const rud = new THREE.MeshPhysicalMaterial({ color: 0x5a2410, roughness: 0.55, clearcoat: 0.3, bumpMap: canvasTex(64, 64, (x, w, h) => { for (let i = 0; i < 300; i++) { x.fillStyle = rnd() < .5 ? "#000" : "#fff"; x.fillRect(rnd() * w, rnd() * h, 2, 2); } }, false), bumpScale: 2 });
  const mala = new THREE.Group();
  for (let i = 0; i <= 44; i++) { const t = i / 44, a = (t - 0.5) * Math.PI * 0.92; const x = Math.sin(a) * 1.05, y = 8.35 - Math.cos(a) * 1.95; const b = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), rud); b.position.set(x, y, front(x, y) + 0.08); mala.add(b); }
  attach(mala, "spine01", V3(0, 0, 0));

  // Vasuki: a snake coiled around the neck, hood raised over the left shoulder
  const scaleTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = "#2c6b34"; x.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) { x.fillStyle = `rgba(${(c + r) % 2 ? 90 : 20},${(c + r) % 2 ? 160 : 80},${(c + r) % 2 ? 70 : 40},0.7)`; x.beginPath(); x.arc(c * 16 + (r % 2) * 8, r * 16, 8, 0, Math.PI); x.fill(); } });
  scaleTex.repeat.set(30, 1);
  const snakeMat = new THREE.MeshPhysicalMaterial({ map: scaleTex, roughness: 0.35, clearcoat: 0.6 });
  const nk = J["neck01"].head, nr = radiusAt(V3(0, 8.3, 0.25), V3(0, 1, 0), 0.1, 0.8) + 0.2;
  const pts = []; for (let i = 0; i <= 30; i++) { const a = -Math.PI * 0.75 + i / 30 * Math.PI * 2.05; pts.push(V3(Math.sin(a) * nr, 8.05 + i * 0.01, 0.25 + Math.cos(a) * nr * 0.95)); }
  pts.push(V3(1.25, 8.5, 0.9), V3(1.45, 9.0, 1.15), V3(1.4, 9.45, 1.35));
  const sGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.11, 14, false);
  const sp = sGeo.attributes.position; const tan = new THREE.CatmullRomCurve3(pts); // taper tail
  for (let i = 0; i < sp.count; i++) { const ring = Math.floor(i / 15) / 160; const c = tan.getPoint(ring); const k = ring < 0.15 ? 0.35 + ring / 0.15 * 0.65 : 1; sp.setXYZ(i, c.x + (sp.getX(i) - c.x) * k, c.y + (sp.getY(i) - c.y) * k, c.z + (sp.getZ(i) - c.z) * k); }
  sGeo.computeVertexNormals();
  const snake = new THREE.Mesh(sGeo, snakeMat); snake.position.sub(J["neck01"].head); bones["neck01"].add(snake);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 16), snakeMat); hood.scale.set(1, 1.15, 0.35); hood.position.set(1.4, 9.62, 1.33).sub(J["neck01"].head); hood.rotation.y = -0.5; bones["neck01"].add(hood);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd040 })); e.position.set(1.4 + s * 0.1, 9.55, 1.47).sub(J["neck01"].head); bones["neck01"].add(e); }

  // jata: coiled matted locks on top, locks down the back, crescent moon
  const jata = new THREE.Group();
  const hairSolid = new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, map: hairTex, bumpMap: hairBump, bumpScale: 2, roughness: 0.6, sheen: 0.7, sheenColor: new THREE.Color(0x6a4a30) });
  const coil = []; for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * Math.PI * 2 * 5.5, r = 0.85 * (1 - t * 0.62); coil.push(V3(Math.cos(a) * r, t * 2.0, Math.sin(a) * r * 0.9)); }
  jata.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil), 600, 0.2, 12, false), hairSolid));
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 16), hairSolid); core.scale.set(1, 1.6, 0.95); core.position.y = 0.8; jata.add(core);
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), rud); b.position.set(Math.cos(a) * 0.78, 0.35, Math.sin(a) * 0.72); jata.add(b); }
  const moon = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 16, 48, Math.PI * 1.15), new THREE.MeshStandardMaterial({ color: 0xfff6e0, emissive: 0xfff0c8, emissiveIntensity: 1.6, roughness: 0.3 }));
  moon.position.set(0.72, 1.3, 0.25); moon.rotation.set(0.2, -0.6, 2.2); jata.add(moon);
  jata.position.set(0, 10.6, -0.15); jata.rotation.x = -0.12;
  attach(jata, "head", V3(0, 0, 0));
  for (let i = 0; i < 9; i++) { const x0 = -0.75 + i * 0.19, w = (rnd() - 0.5) * 0.3;
    const c = new THREE.CatmullRomCurve3([V3(x0 * 0.9, 10.3, -0.55), V3(x0 * 1.15 + w, 9.3, -0.95), V3(x0 * 1.5 + w, 8.3, -1.05), V3(x0 * 1.9 + w, 7.3, -0.95), V3(x0 * 2.1 + w * 1.5, 6.4, -0.85)]);
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.12 + rnd() * 0.05, 8, false), hairSolid); m.position.sub(J["head"].head); bones["head"].add(m); }

  // belt
  const wr = radiusAt(V3(0, 3.7, 0.2), V3(0, 1, 0), 0.1, 2.2) + 0.32;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(wr, 0.07, 12, 64), gold); belt.rotation.x = Math.PI / 2; belt.scale.set(1, 0.78, 1); belt.position.set(0, 3.7, 0.2).sub(J["spine04"].head); bones["spine04"].add(belt);

  // trishul in the left fist, kept upright
  const tri = new THREE.Group();
  const steel = new THREE.MeshPhysicalMaterial({ color: 0xc9ccd2, metalness: 1, roughness: 0.25, clearcoat: 0.5 });
  tri.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 22, 16), new THREE.MeshPhysicalMaterial({ color: 0x6a4020, roughness: 0.5, clearcoat: 0.4 })), {}));
  const prong = new THREE.CatmullRomCurve3([V3(-1.0, 13.4, 0), V3(-0.95, 12.2, 0), V3(-0.4, 11.35, 0), V3(0, 11.25, 0), V3(0.4, 11.35, 0), V3(0.95, 12.2, 0), V3(1.0, 13.4, 0)]);
  tri.add(new THREE.Mesh(new THREE.TubeGeometry(prong, 60, 0.12, 10, false), steel));
  for (const px of [-1.0, 1.0]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.9, 4), steel); c.position.set(px, 13.8, 0); tri.add(c); }
  const mid = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2.6, 4), steel); mid.position.set(0, 12.6, 0); tri.add(mid);
  const dm = new THREE.MeshPhysicalMaterial({ color: 0x8a5228, roughness: 0.5 }), skinD = new THREE.MeshStandardMaterial({ color: 0xe8d6b0, roughness: 0.7 });
  const d1 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.12, 0.7, 24), dm), d2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.55, 0.7, 24), dm);
  d1.position.set(0.55, 10.2, 0); d2.position.set(0.55, 9.5, 0); tri.add(d1, d2);
  const s1 = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), skinD); s1.rotation.x = -Math.PI / 2; s1.position.set(0.55, 10.56, 0); tri.add(s1);
  const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 2.4), new THREE.MeshStandardMaterial({ color: 0xc81e1e, side: THREE.DoubleSide, roughness: 0.7 })); ribbon.position.set(0.25, 10.6, 0.1); ribbon.rotation.z = 0.15; tri.add(ribbon);
  const hand = J["wrist.L"].tail.clone().lerp(J["finger3-1.L"].head, 0.9);
  const grip = new THREE.Group(); grip.add(tri); tri.position.y = -1.0; tri.scale.setScalar(0.78);
  bones["wrist.L"].add(grip);
  H.group.updateMatrixWorld(true);
  const fist = new THREE.Vector3(), tmpv = new THREE.Vector3();
  for (let f = 2; f <= 5; f++) fist.add(bones[`finger${f}-2.L`].getWorldPosition(tmpv));
  fist.multiplyScalar(0.25).lerp(bones["finger3-1.L"].getWorldPosition(tmpv), 0.4).lerp(bones["finger1-2.L"].getWorldPosition(tmpv), 0.35);
  const wq = bodyQ(bones["wrist.L"]);
  const localPalm = J["finger3-1.L"].head.clone().lerp(J["wrist.L"].tail, 0.35).sub(J["wrist.L"].head).add(V3(-0.25, -0.25, 0)); // rest-space offset
  grip.quaternion.copy(wq.clone().invert()); grip.position.copy(bones["wrist.L"].worldToLocal(fist.clone())); window.DBG = { fist: fist.clone(), grip, bones };

  // soft divine backlight behind the head
  const haloTex = canvasTex(256, 256, (x, w, h) => { const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, "rgba(255,226,170,.55)"); g.addColorStop(0.5, "rgba(255,190,110,.18)"); g.addColorStop(1, "rgba(255,170,80,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  halo.position.set(0, 10.2, -1.6).sub(J["neck03"].head); bones["neck03"].add(halo);

  return { ring: halo, update(t) { bones["spine02"].quaternion.setFromEuler(new THREE.Euler(Math.sin(t * 1.4) * 0.012, 0, 0)); moon.material.emissiveIntensity = 1.5 + Math.sin(t * 2) * 0.2; } };
}
