// Interakcie pätičky: odhalenie, premena plochy po kliknutí, „lupa“ hrúbky písmen, pečiatka, späť hore.
import { layoutWord, glyphPath, lensWeights, approach, TILES, nextTile, leanTile, type Tile } from "./kiln-core";
const root = document.getElementById("kwf");
if (root) {
  const word = root.dataset.word || "";
  const lay = layoutWord(word);
  const centres = lay.letters.map((l) => l.x + l.w / 2);
  const paths = [...root.querySelectorAll<SVGPathElement>("#kwf-word path")];
  const disc = document.getElementById("kwf-disc")!, slab = document.getElementById("kwf-slab")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const W = 1000, H = 560, base = 1;
  let tile = 0, cur: Tile = { ...TILES[0] }, target: Tile = { ...TILES[0] }, lean: [number, number] = [0, 0];
  const k = lay.letters.map(() => base); let kT = k.slice(); let raf = 0, last = 0;
  const n1 = (v: number) => String(Math.round(v * 10) / 10);
  const paint = () => {
    disc.setAttribute("cx", n1(cur.cx * W)); disc.setAttribute("cy", n1(cur.cy * H)); disc.setAttribute("rx", n1(cur.r * W)); disc.setAttribute("ry", n1(cur.r * W));
    slab.setAttribute("x", n1(cur.sx * W)); slab.setAttribute("width", n1(Math.max(0, cur.sw * W)));
    lay.letters.forEach((l, i) => paths[i]?.setAttribute("d", glyphPath(l.ch, k[i], l.x)));
  };
  const kick = () => { if (raf) return; last = 0; const step = (now: number) => { const dt = last ? (now - last) / 1000 : 1 / 60; last = now; let busy = false; const goal = leanTile(target, lean[0], lean[1]);
    for (const key of ["cx", "cy", "r", "sx", "sw"] as const) { const nx = reduced ? goal[key] : approach(cur[key], goal[key], 0.075, dt); cur[key] = Math.abs(nx - goal[key]) < 1e-4 ? goal[key] : nx; if (cur[key] !== goal[key]) busy = true }
    for (let i = 0; i < k.length; i++) { const nx = reduced ? kT[i] : approach(k[i], kT[i], 0.16, dt); k[i] = Math.abs(nx - kT[i]) < 1e-3 ? kT[i] : nx; if (k[i] !== kT[i]) busy = true }
    paint(); raf = busy ? requestAnimationFrame(step) : 0 }; raf = requestAnimationFrame(step) };
  new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { root.classList.add("kwf-shown"); io.disconnect() } }, { threshold: 0.15 }).observe(root);
  root.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const r = root.getBoundingClientRect(); lean = [((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1]; kick() });
  root.addEventListener("pointerleave", () => { lean = [0, 0]; kick() });
  root.addEventListener("click", (e) => { if ((e.target as Element).closest("a,button,.kwf-word")) return; if (window.getSelection()?.toString()) return; tile = nextTile(tile); target = { ...TILES[tile] }; kick() });
  const svg = document.getElementById("kwf-word")!;
  svg.addEventListener("pointermove", (e) => { const r = svg.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * lay.width; kT = lensWeights(centres, x, base, 0.42, 150); kick() });
  svg.addEventListener("pointerleave", () => { kT = lensWeights(centres, null, base, 0.42, 150); kick() });
  paths.forEach((p, i) => p.addEventListener("click", () => { k[i] = Math.min(1.6, k[i] + 0.55); kick(); if (!reduced) p.animate([{ transform: "none" }, { transform: "scale(1.05, 0.8)", offset: 0.25 }, { transform: "scale(0.98, 1.05)", offset: 0.6 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.3,.7,.3,1)" }) }));
  document.getElementById("kwf-top")?.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
  // odhalenie spod obsahu: výška obalu = výška pätičky
  const wrap = document.getElementById("ftw")!;
  const fit = () => { const h = root.offsetHeight; wrap.style.setProperty("--fh", h + "px"); wrap.classList.toggle("static", h > innerHeight * 0.92) };
  new ResizeObserver(fit).observe(root); addEventListener("resize", fit); fit();
}
