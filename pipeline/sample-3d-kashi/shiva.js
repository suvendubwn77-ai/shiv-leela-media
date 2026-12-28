// Stylised 3D Mahadev built from primitives, matching the Shiv Leela cartoon design.
import * as THREE from "three";

const SKIN = 0x3f82ee;

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function at(m, p) { m.position.copy(p); return m; }
// Capsule limb between two points
function limb(a, b, r, mat) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len), 8, 16), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  m.castShadow = true; return m;
}

export function buildShiva() {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: SKIN, roughness: 0.45, metalness: 0.0, emissive: 0x0c2a66, emissiveIntensity: 0.9 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc24a, metalness: 1, roughness: 0.3, emissive: 0x5a3000, emissiveIntensity: 0.4 });
  const hairM = new THREE.MeshStandardMaterial({ color: 0x3a2418, roughness: 0.9 });

  // ---- face texture (sphere UV: u=0.25 faces +z) ----
  const face = canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = "#3f82ee"; x.fillRect(0, 0, w, h);
    const cx = 256, ey = 250;
    // soft cheeks
    for (const s of [-1, 1]) { const gr = x.createRadialGradient(cx + s * 70, ey + 45, 0, cx + s * 70, ey + 45, 40); gr.addColorStop(0, "rgba(120,90,200,.35)"); gr.addColorStop(1, "rgba(120,90,200,0)"); x.fillStyle = gr; x.fillRect(cx + s * 70 - 40, ey + 5, 80, 80); }
    // tripundra (three ash lines)
    x.strokeStyle = "#f4f1ea"; x.lineWidth = 7; x.lineCap = "round";
    for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(cx - 62, 150 + i * 15); x.quadraticCurveTo(cx, 144 + i * 15, cx + 62, 150 + i * 15); x.stroke(); }
    // third eye (closed, red)
    x.fillStyle = "#c0241c"; x.beginPath(); x.ellipse(cx, 178, 7, 17, 0, 0, 7); x.fill();
    x.strokeStyle = "#2a1810"; x.lineWidth = 3; x.stroke();
    // eyebrows
    x.strokeStyle = "#1e1410"; x.lineWidth = 8;
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 22, ey - 32); x.quadraticCurveTo(cx + s * 52, ey - 46, cx + s * 82, ey - 30); x.stroke(); }
    // calm closed eyes with lashes
    x.lineWidth = 6;
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 26, ey - 4); x.quadraticCurveTo(cx + s * 52, ey + 14, cx + s * 78, ey - 4); x.stroke();
      x.lineWidth = 4; for (let k = 0; k < 3; k++) { const px = cx + s * (36 + k * 16), py = ey + 6 + (k === 1 ? 3 : 0); x.beginPath(); x.moveTo(px, py); x.lineTo(px + s * 2, py + 9); x.stroke(); } x.lineWidth = 6; }
    // nose + gentle smile
    x.lineWidth = 4; x.beginPath(); x.moveTo(cx - 8, ey + 42); x.quadraticCurveTo(cx, ey + 50, cx + 8, ey + 42); x.stroke();
    x.lineWidth = 6; x.beginPath(); x.moveTo(cx - 28, ey + 74); x.quadraticCurveTo(cx, ey + 92, cx + 28, ey + 74); x.stroke();
  });
  const headMat = new THREE.MeshStandardMaterial({ map: face, roughness: 0.45, emissive: 0x0c2a66, emissiveIntensity: 0.9 });

  // ---- tiger-skin dhoti texture ----
  const tiger = canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = "#e9a03a"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#2a1810";
    for (let i = 0; i < 18; i++) { const sx = i * 30 + 8; x.beginPath(); x.moveTo(sx, 30 + (i % 3) * 20); x.quadraticCurveTo(sx + 14, 110, sx + 4, 200 - (i % 2) * 30); x.lineTo(sx + 12, 200 - (i % 2) * 30); x.quadraticCurveTo(sx + 24, 110, sx + 10, 30 + (i % 3) * 20); x.fill(); }
    x.fillStyle = "#fff2d8"; for (let i = 0; i < 26; i++) { x.beginPath(); x.moveTo(i * 20, h); x.lineTo(i * 20 + 10, h - 22); x.lineTo(i * 20 + 20, h); x.fill(); }
  });
  tiger.wrapS = THREE.RepeatWrapping;
  const tigerM = new THREE.MeshStandardMaterial({ map: tiger, roughness: 0.8 });

  // ---- legs + feet ----
  for (const s of [-1, 1]) {
    g.add(limb(new THREE.Vector3(s * 0.22, 0.2, 0), new THREE.Vector3(s * 0.24, 1.25, 0), 0.17, skin));
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), skin); f.scale.set(1, 0.55, 1.7); f.position.set(s * 0.24, 0.1, 0.12); g.add(f);
    const ank = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 24), gold); ank.rotation.x = Math.PI / 2; ank.position.set(s * 0.22, 0.32, 0); g.add(ank);
  }
  // ---- tiger-skin skirt ----
  const skirtProf = [new THREE.Vector2(0.62, 0.95), new THREE.Vector2(0.6, 1.2), new THREE.Vector2(0.52, 1.55), new THREE.Vector2(0.46, 1.82), new THREE.Vector2(0.01, 1.84)];
  const skirt = new THREE.Mesh(new THREE.LatheGeometry(skirtProf, 40), tigerM); g.add(skirt);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.05, 10, 40), gold); belt.rotation.x = Math.PI / 2; belt.position.y = 1.8; g.add(belt);

  // ---- torso ----
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.62, 8, 24), skin);
  torso.scale.set(1.2, 1, 0.78); torso.position.y = 2.25; g.add(torso); g.userData.torso = torso;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.3, 16), skin); neck.position.y = 2.9; g.add(neck);
  // blue throat (Neelkanth) darker band
  const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.165, 0.12, 16), new THREE.MeshStandardMaterial({ color: 0x2c4c9a, roughness: 0.5 })); throat.position.y = 2.92; g.add(throat);

  // ---- head ----
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 32), headMat); head.position.y = 3.35; head.scale.set(1, 1.08, 1); g.add(head);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), skin); ear.scale.set(0.6, 1, 0.8); ear.position.set(s * 0.42, 3.33, 0); g.add(ear);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 8, 20), gold); ring.position.set(s * 0.44, 3.17, 0.02); g.add(ring);
  }

  // ---- jata (matted hair bun) + hair at the back ----
  const jProf = []; for (let i = 0; i <= 16; i++) { const t = i / 16; jProf.push(new THREE.Vector2(0.36 * Math.sin(Math.PI * (0.15 + 0.85 * t)) * (1 - 0.35 * t) + 0.02 * Math.sin(t * 30), t * 1.0)); }
  const jata = new THREE.Mesh(new THREE.LatheGeometry(jProf, 32), hairM); jata.position.set(0, 3.62, -0.05); g.add(jata);
  const back = new THREE.Mesh(new THREE.SphereGeometry(0.455, 24, 16, Math.PI, Math.PI, 0, Math.PI * 0.75), hairM); back.position.set(0, 3.35, 0); back.scale.set(1, 1.08, 1); g.add(back);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.445, 32, 12, 0, Math.PI * 2, 0, Math.PI * 0.22), hairM); cap.position.set(0, 3.35, 0); cap.scale.set(1, 1.08, 1); g.add(cap);
  for (const s of [-1, 1]) g.add(limb(new THREE.Vector3(s * 0.34, 3.3, -0.16), new THREE.Vector3(s * 0.5, 2.45, -0.2), 0.12, hairM));
  const jBand = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 8, 30), new THREE.MeshStandardMaterial({ color: 0x6a8a3a, roughness: 0.7 })); jBand.rotation.x = Math.PI / 2; jBand.position.set(0, 3.78, -0.05); g.add(jBand);

  // ---- crescent moon (emissive) ----
  const moon = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 12, 40, Math.PI * 1.15), new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff1c4, emissiveIntensity: 2.2, toneMapped: false }));
  moon.position.set(0.24, 4.02, 0.12); moon.rotation.set(0.1, -0.3, 2.3); g.add(moon); g.userData.moon = moon;

  // ---- arms ----
  const shR = new THREE.Vector3(0.62, 2.6, 0), elR = new THREE.Vector3(0.95, 2.05, 0.15), haR = new THREE.Vector3(0.98, 2.62, 0.32); // abhaya mudra
  const shL = new THREE.Vector3(-0.62, 2.6, 0), elL = new THREE.Vector3(-0.85, 1.95, 0.1), haL = new THREE.Vector3(-0.8, 1.42, 0.28);  // holds trishul
  for (const [a, b, c] of [[shR, elR, haR], [shL, elL, haL]]) {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), skin); sh.position.copy(a); g.add(sh);
    g.add(limb(a, b, 0.14, skin)); g.add(limb(b, c, 0.12, skin));
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.03, 8, 24), gold); band.position.lerpVectors(a, b, 0.4);
    band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3().subVectors(b, a).normalize()); g.add(band);
    const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.028, 8, 24), gold); bangle.position.lerpVectors(b, c, 0.85);
    bangle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3().subVectors(c, b).normalize()); g.add(bangle);
  }
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), skin); palm.scale.set(0.9, 1.25, 0.45); palm.position.copy(haR).add(new THREE.Vector3(0, 0.1, 0)); g.add(palm);
  const fist = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), skin); fist.position.copy(haL); g.add(fist);
  // palm glow (blessing)
  const pg = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), new THREE.MeshBasicMaterial({ color: 0xffe8a0, toneMapped: false })); pg.position.copy(haR).add(new THREE.Vector3(0, 0.12, 0.08)); g.add(pg);

  // ---- rudraksha mala (instanced beads) ----
  const NB = 46, beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: 0x6a2a14, roughness: 0.6 }), NB);
  const mala = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.2, 2.92, 0.05), new THREE.Vector3(-0.3, 2.5, 0.3), new THREE.Vector3(0, 2.12, 0.36), new THREE.Vector3(0.3, 2.5, 0.3), new THREE.Vector3(0.2, 2.92, 0.05)]);
  const mm = new THREE.Matrix4(); for (let i = 0; i < NB; i++) { mm.setPosition(mala.getPoint(i / (NB - 1))); beads.setMatrixAt(i, mm); } g.add(beads);

  // ---- Vasuki: snake around the neck ----
  const snakePath = new THREE.CatmullRomCurve3([new THREE.Vector3(0.36, 2.55, 0.28), new THREE.Vector3(0.2, 2.86, 0.22), new THREE.Vector3(-0.1, 2.95, 0.2), new THREE.Vector3(-0.22, 3.0, -0.12), new THREE.Vector3(0.12, 3.02, -0.2), new THREE.Vector3(0.3, 2.85, 0.16), new THREE.Vector3(0.42, 2.98, 0.3)]);
  const snakeM = new THREE.MeshStandardMaterial({ color: 0x3d9a4a, roughness: 0.4, metalness: 0.1 });
  g.add(new THREE.Mesh(new THREE.TubeGeometry(snakePath, 80, 0.05, 10, false), snakeM));
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), snakeM); hood.scale.set(1.3, 0.9, 0.6); hood.position.set(0.44, 3.04, 0.32); g.add(hood);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe060 })); e.position.set(0.44 + s * 0.05, 3.07, 0.39); g.add(e); }

  // ---- trishul with damru ----
  const tri = new THREE.Group();
  tri.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 4.6, 12), gold), new THREE.Vector3(0, 2.3, 0)));
  const prongs = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.32, 5.2, 0), new THREE.Vector3(-0.3, 4.75, 0), new THREE.Vector3(0, 4.55, 0), new THREE.Vector3(0.3, 4.75, 0), new THREE.Vector3(0.32, 5.2, 0)]);
  tri.add(new THREE.Mesh(new THREE.TubeGeometry(prongs, 40, 0.045, 8, false), gold));
  for (const px of [-0.32, 0.32]) tri.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 12), gold), new THREE.Vector3(px, 5.32, 0)));
  tri.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.9, 12), gold), new THREE.Vector3(0, 5.0, 0)));
  const dm = new THREE.MeshStandardMaterial({ color: 0xa0602a, roughness: 0.6 });
  const d1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.04, 0.2, 16), dm), d2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.16, 0.2, 16), dm);
  d1.position.set(0.17, 4.12, 0); d2.position.set(0.17, 3.92, 0); tri.add(d1, d2);
  tri.position.set(-0.8, 0.02, 0.28); g.add(tri);

  // ---- aura halo behind the head ----
  const haloTex = canvasTex(256, 256, (x, w, h) => { const gr = x.createRadialGradient(128, 128, 30, 128, 128, 128); gr.addColorStop(0, "rgba(255,236,180,.9)"); gr.addColorStop(0.45, "rgba(255,200,110,.35)"); gr.addColorStop(1, "rgba(255,180,80,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  halo.position.set(0, 3.5, -0.55); g.add(halo);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.025, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); ring.position.set(0, 3.5, -0.5); g.add(ring); g.userData.ring = ring;

  return g;
}

// Pink lotus platform
export function buildLotus() {
  const g = new THREE.Group();
  const petal = new THREE.SphereGeometry(0.5, 16, 10); petal.scale(0.45, 0.22, 1); petal.translate(0, 0.08, 0.55);
  const pm = new THREE.MeshStandardMaterial({ color: 0xf07aa0, roughness: 0.5, emissive: 0x802040, emissiveIntensity: 0.35 });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(petal, pm); m.rotation.y = (i + r * 0.5) / 12 * Math.PI * 2; m.rotation.x = r ? -0.5 : -0.15; m.scale.setScalar(r ? 0.85 : 1.25); m.position.y = r * 0.12; g.add(m); }
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.18, 32), new THREE.MeshStandardMaterial({ color: 0xf6d04a, roughness: 0.5, emissive: 0x6a4a00, emissiveIntensity: 0.5 })); c.position.y = 0.2; g.add(c);
  const pad = new THREE.Mesh(new THREE.CircleGeometry(1.9, 40, 0.3, Math.PI * 1.85), new THREE.MeshStandardMaterial({ color: 0x2f6a34, roughness: 0.6, side: THREE.DoubleSide })); pad.rotation.x = -Math.PI / 2; pad.position.y = 0.02;
  return g;
}
