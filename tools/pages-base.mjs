// Po builde pre GitHub Pages doplní do absolútnych ciest podpriečinok (napr. /portfolio/).
// Komponenty píšu cesty ako "/stickers/x.webp", čo na Pages ukazuje mimo webu.
import fs from "node:fs";
import path from "node:path";

const base = (process.env.BASE_PATH || "/").replace(/\/?$/, "/");
if (base === "/") process.exit(0);
const dirs = ["stickers", "work", "fonts", "favicon", "cur-", "en/"];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

for (const f of walk("dist").filter((f) => f.endsWith(".html"))) {
  let s = fs.readFileSync(f, "utf8");
  for (const d of dirs) {
    s = s.replaceAll(`"/${d}`, `"${base}${d}`).replaceAll(`url(/${d}`, `url(${base}${d}`).replaceAll(` /${d}`, ` ${base}${d}`).replaceAll(`,/${d}`, `,${base}${d}`);
  }
  s = s.replaceAll('href="/"', `href="${base}"`).replaceAll('data-href="/"', `data-href="${base}"`).replaceAll('data-base="/"', `data-base="${base}"`);
  fs.writeFileSync(f, s);
}
fs.writeFileSync("dist/.nojekyll", "");
console.log("pages-base: cesty prepísané na", base);
