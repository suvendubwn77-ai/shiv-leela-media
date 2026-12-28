// Realistic Mahadev on the CC0 MakeHuman base mesh (skinned), with procedural PBR skin.
import * as THREE from "three";

function canvasTex(w, h, draw, srgb = false) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// pore / skin micro-detail bump
const poreBump = () => canvasTex(1024, 1024, (x, w, h) => {
  x.fillStyle = "#808080"; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 90000; i++) { const v = rnd(); x.fillStyle = v < 0.5 ? `rgba(0,0,0,${0.08 + rnd() * 0.12})` : `rgba(255,255,255,${0.05 + rnd() * 0.08})`; const r = 0.6 + rnd() * 1.4; x.fillRect(rnd() * w, rnd() * h, r, r); }
  x.globalAlpha = 0.25; for (let i = 0; i < 400; i++) { x.strokeStyle = rnd() < .5 ? "#000" : "#fff"; x.lineWidth = 0.6; x.beginPath(); const sx = rnd() * w, sy = rnd() * h; x.moveTo(sx, sy); x.lineTo(sx + (rnd() - .5) * 30, sy + (rnd() - .5) * 8); x.stroke(); }
});
// subtle mottling so the skin isn't a flat colour
const skinAlbedo = () => canvasTex(512, 512, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { const r = 8 + rnd() * 40, cx = rnd() * w, cy = rnd() * h; const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    const c = rnd() < 0.5 ? "200,215,255" : "235,225,255"; g.addColorStop(0, `rgba(${c},0.25)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
}, true);

function geo(m) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(m.pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(m.uv, 2));
  g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(m.si, 4));
  g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(m.sw, 4));
  g.setIndex(m.idx); g.computeVertexNormals(); return g;
}

export async function loadHuman(url = "./human.json") {
  const d = await (await fetch(url)).json();
  const bones = [], byName = {};
  d.bones.forEach(b => { const bone = new THREE.Bone(); bone.name = b.name; bones.push(bone); byName[b.name] = bone; });
  d.bones.forEach((b, i) => {
    const h = new THREE.Vector3(...b.head);
    if (b.parent) { const p = d.bones.find(x => x.name === b.parent); byName[b.parent].add(bones[i]); bones[i].position.copy(h.sub(new THREE.Vector3(...p.head))); }
    else bones[i].position.copy(h);
  });
  const root = bones[d.bones.findIndex(b => !b.parent)];
  const skeleton = new THREE.Skeleton(bones);
  const tex = new THREE.TextureLoader();
  const skin = new THREE.MeshPhysicalMaterial({
    color: 0x4f7fd0, map: skinAlbedo(), roughness: 0.52, bumpMap: poreBump(), bumpScale: 0.6,
    sheen: 0.6, sheenColor: new THREE.Color(0x9fc4ff), sheenRoughness: 0.5, clearcoat: 0.08, clearcoatRoughness: 0.6,
    specularIntensity: 0.5,
  });
  skin.map.repeat.set(1, 1); skin.bumpMap.repeat.set(3, 3);
  const eyeMat = new THREE.MeshStandardMaterial({ map: tex.load("./brown_eye.png", t => { t.colorSpace = THREE.SRGBColorSpace; }), roughness: 0.5, color: 0x5a5a5a });
  const lashMat = new THREE.MeshStandardMaterial({ color: 0x120a06, roughness: 0.8 });
  const teethMat = new THREE.MeshStandardMaterial({ color: 0xeee6d8, roughness: 0.4 });
  const grp = new THREE.Group();
  const mk = (m, mat) => { const s = new THREE.SkinnedMesh(geo(m), mat); s.frustumCulled = false; return s; };
  const body = mk(d.body, skin); body.add(root); body.bind(skeleton);
  const eyes = mk(d.eyes, eyeMat); eyes.bind(skeleton);
  const lashes = mk(d.lashes, lashMat); lashes.bind(skeleton);
  const teeth = mk(d.teeth, teethMat); teeth.bind(skeleton);
  grp.add(body, eyes, lashes, teeth);
  // joint helpers in mesh space
  const J = {}; d.bones.forEach(b => J[b.name] = { head: new THREE.Vector3(...b.head), tail: new THREE.Vector3(...b.tail) });
  return { group: grp, body, bones: byName, skeleton, skin, J };
}
