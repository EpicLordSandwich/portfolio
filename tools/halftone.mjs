// Predgeneruje obrázky portfólia: farebnú verziu a halftone masku.
// Spustenie: npm run media  (beží len pri pridaní nových screenshotov)
// Vstup:  assets-src/shots/*.png
// Výstup: public/work/<meno>.webp (farba) a public/work/<meno>-ht.webp (maska s alfa kanálom)
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src/shots";
const OUT = "public/work";
const W = 1200; // šírka výstupu
const CELL = 8; // veľkosť bunky rastra v px
const ANGLE = Math.PI / 4; // klasických 45°

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name;
  const base = sharp(path.join(SRC, file)).resize({ width: W, withoutEnlargement: false });

  // 1) farebná verzia + malý náhľad do galérie
  await base.clone().webp({ quality: 78 }).toFile(path.join(OUT, `${name}.webp`));
  await sharp(path.join(SRC, file)).resize({ width: 360 }).webp({ quality: 70 }).toFile(path.join(OUT, `${name}-sm.webp`));

  // 2) jas: odtiene šedej, rozostrené na veľkosť bunky, roztiahnutý kontrast
  const { data: lum, info } = await base
    .clone()
    .grayscale()
    .normalise()
    .blur(CELL * 0.45)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  const cos = Math.cos(ANGLE), sin = Math.sin(ANGLE);
  const alpha = Buffer.alloc(w * h);
  const sample = (x, y) => {
    const xi = Math.min(w - 1, Math.max(0, Math.round(x)));
    const yi = Math.min(h - 1, Math.max(0, Math.round(y)));
    return lum[yi * w + xi] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // súradnice v otočenej mriežke
      const u = x * cos + y * sin, v = -x * sin + y * cos;
      const cu = (Math.floor(u / CELL) + 0.5) * CELL, cv = (Math.floor(v / CELL) + 0.5) * CELL;
      // stred bunky späť do obrazu
      const cx = cu * cos - cv * sin, cy = cu * sin + cv * cos;
      const dark = Math.pow(1 - sample(cx, cy), 1.6); // zosvetlenie stredných tónov
      const r = CELL * 0.5 * Math.sqrt(dark) * 1.3; // plocha bodky ~ tmavosť
      const d = Math.hypot(u - cu, v - cv);
      const a = Math.min(1, Math.max(0, r - d + 0.5)); // 1px vyhladenie hrany
      alpha[y * w + x] = Math.round(a * 255);
    }
  }

  // maska: čierna farba + alfa = bodky; farbu dodá CSS (mask-image)
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) rgba[i * 4 + 3] = alpha[i];
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 50, alphaQuality: 45, effort: 6 })
    .toFile(path.join(OUT, `${name}-ht.webp`));

  console.log(`✓ ${name}  ${w}×${h}`);
}
