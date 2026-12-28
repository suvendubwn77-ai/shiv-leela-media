# 3D sample: Kashi ghats at night

three.js 0.170 (npm i three@0.170.0 @fontsource/yatra-one @fontsource/josefin-sans), served with `python3 -m http.server 8765`, rendered with `node render.js` (SwiftShader, about 0.6 s per frame at 1080x1920).
Effects: InstancedMesh city/diyas, procedural PBR brick/rust/scratch textures, rippled planar Reflector for the Ganga, emissive windows/signs + UnrealBloom, additive volumetric beams + dust, colour-grade pass (teal/amber, contrast, vignette, grain).
Beams are on layer 1 so they stay out of the water reflection.

shiva.js builds a 3D Mahadev from primitives (blue skin, face texture with tripundra/third eye, jata with crescent moon, snake, rudraksha mala, tiger-skin dhoti, trishul with damru, halo). shiva.html places him on a lotus on the Ganga; render with render_shiva.js.
