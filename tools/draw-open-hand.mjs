// Draws look/open-hand.svg (our own Open Hand). Run: npm i roughjs, then node tools/draw-open-hand.mjs concrete 3
import rough from 'roughjs';
import fs from 'fs';
const gen = rough.generator();
const outline = `M40 122 C58 128 82 136 100 140
  C100 112 101 80 104 60 C105 50 112 44 117 50 C119 53 120 56 121 58
  C123 46 128 38 133 40 C138 42 141 46 142 50
  C145 40 150 34 155 36 C162 38 165 46 166 56
  C168 84 168 112 168 140
  C190 132 218 118 244 110 C262 104 280 104 286 114
  C290 124 282 130 272 134 C248 144 222 160 204 182
  C190 200 180 220 166 234 C146 252 116 260 92 256
  C70 252 56 238 50 216 C44 194 44 166 42 146 C41 136 38 128 40 122 Z`;
const ink = '#1f1e1b';
const variant = process.argv[2];
const seed = Number(process.argv[3] || 3);
let shapes = [];
const base = { seed, roughness: 1.5, bowing: 1.4, stroke: ink, strokeWidth: 5 };
if (variant === 'hatch') {
  shapes.push(gen.path(outline, { ...base, fill: ink, fillStyle: 'hachure', hachureGap: 11, hachureAngle: -50, fillWeight: 3 }));
} else if (variant === 'cross') {
  shapes.push(gen.path(outline, { ...base, fill: ink, fillStyle: 'cross-hatch', hachureGap: 13, fillWeight: 2.2 }));
} else if (variant === 'concrete') {
  shapes.push(gen.path(outline, { ...base, fill: '#d9d3c7', fillStyle: 'solid' }));
  shapes.push(gen.path(outline, { ...base, seed: seed+9, fill: ink, fillStyle: 'hachure', hachureGap: 14, hachureAngle: -40, fillWeight: 1.6, strokeWidth: 3 }));
} else {
  shapes.push(gen.path(outline, { ...base, fill: '#f4f1ea', fillStyle: 'solid', strokeWidth: 6 }));
}
// finger lines and a palm crease, drawn loosely
shapes.push(gen.line(121, 60, 122, 112, { seed: seed+1, roughness: 1.3, stroke: ink, strokeWidth: 3.5 }));
shapes.push(gen.line(142, 52, 144, 108, { seed: seed+2, roughness: 1.3, stroke: ink, strokeWidth: 3.5 }));
shapes.push(gen.line(104, 252, 102, 306, { seed: seed+3, roughness: 1.5, stroke: ink, strokeWidth: 12 }));
let body = '';
for (const s of shapes) for (const p of gen.toPaths(s)) {
  body += `<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || 'none'}" stroke-linecap="round" stroke-linejoin="round"/>\n`;
}
fs.writeFileSync(`h-${variant}-${seed}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 14 292 292">\n${body}</svg>\n`);
