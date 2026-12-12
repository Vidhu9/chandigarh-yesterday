// Draws look/pencil-underline.svg: a hand-drawn underline in the same rough
// pencil style as the Open Hand. Run: npm i roughjs, then node tools/draw-underline.mjs
import rough from 'roughjs';
import fs from 'fs';
const gen = rough.generator();
const blue = '#1c4aa3';
const opts = { stroke: blue, strokeWidth: 3.2, roughness: 1.6, bowing: 1.4, seed: 7 };
const shapes = [
  gen.curve([[4, 14], [60, 9], [130, 11], [196, 6]], opts),
  gen.curve([[12, 19], [80, 15], [150, 16], [190, 12]], { ...opts, seed: 11, strokeWidth: 2.2 }),
];
let body = '';
for (const s of shapes) for (const p of gen.toPaths(s))
  body += `<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="none" stroke-linecap="round"/>\n`;
fs.writeFileSync('look/pencil-underline.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 24" preserveAspectRatio="none">\n<!-- Our own drawing, made with tools/draw-underline.mjs -->\n${body}</svg>\n`);
