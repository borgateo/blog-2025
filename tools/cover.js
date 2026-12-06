// Turns a photo into a blog cover: 1125 px wide, monochrome Gaussian grain, WebP.
// Usage: node tools/cover.js <photo> <slug> [sigma=12] [quality=55]
// Writes src/static/img/<slug>.webp. See README "Cover images".
let sharp;
try {
  sharp = require('sharp');
} catch {
  console.error('sharp not found. Run with NODE_PATH pointing to a node_modules that has it, e.g.\n' +
    '  NODE_PATH=~/Projects/matteoborgato.com/node_modules node tools/cover.js <photo> <slug>');
  process.exit(1);
}
const path = require('path');

const [src, slug, sigmaArg = '12', qArg = '55'] = process.argv.slice(2);
if (!src || !slug) {
  console.error('Usage: node tools/cover.js <photo> <slug> [sigma=12] [quality=55]');
  process.exit(1);
}
const sigma = +sigmaArg, quality = +qArg;
const out = path.join(__dirname, '..', 'src', 'static', 'img', `${slug}.webp`);

// Box-Muller: one standard normal sample.
function gauss() {
  let u = 0;
  while (!u) u = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
}

// Grain estimate: standard deviation of (image - blurred image), in grey levels.
async function noiseLevel(input) {
  const g = sharp(input).greyscale();
  const a = await g.clone().raw().toBuffer();
  const b = await g.clone().blur(1.5).raw().toBuffer();
  let s = 0, q = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; s += d; q += d * d; }
  return Math.sqrt(q / a.length - (s / a.length) ** 2);
}

(async () => {
  const { data, info } = await sharp(src).rotate().resize({ width: 1125 }).removeAlpha()
    .raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(data.length);
  for (let p = 0; p < info.width * info.height; p++) {
    const n = gauss() * sigma; // same value on R, G, B: monochrome film grain
    for (let c = 0; c < 3; c++) {
      const i = p * 3 + c;
      px[i] = Math.max(0, Math.min(255, Math.round(data[i] + n)));
    }
  }
  const res = await sharp(px, { raw: info }).webp({ quality, effort: 6 }).toFile(out);
  console.log(`${path.relative(process.cwd(), out)}: ${res.width}x${res.height}, ${(res.size / 1024).toFixed(0)} KB, ` +
    `grain ${(await noiseLevel(out)).toFixed(1)} (photo ${(await noiseLevel(src)).toFixed(1)})`);
})();
