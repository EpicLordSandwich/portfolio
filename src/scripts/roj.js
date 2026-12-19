// ASCII roj: motýle zo znakov klávesnice vyliezajú spod pätičky a letia hore po bočných okrajoch.
// Sú o vrstvu nižšie ako obsah aj pätička. Kurzor ich rozplaší, navzájom sa odpudzujú (nelepia sa).
const cv = document.getElementById("roj");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const wide = matchMedia("(min-width: 1100px)");
if (cv) {
  const x = cv.getContext("2d");
  const lite = document.documentElement.classList.contains("lite");
  const CH = "#%*+=/\\<>{}[]01";
  const A = ["11.....11", "111...111", "1111.1111", ".1112111.", "...121...", ".1112111.", ".11.2.11."];
  const B = ["..1...1..", "..11.11..", "..11.11..", "...121...", "...121...", "...121...", "..1.2.1.."];
  const SP = [A, B];
  let W = 0, H = 0, flies = [], raf = 0, last = 0, mx = -999, my = -999, col = "#c5fa04", ink = "#f4f2ee";
  const readCol = () => { const s = getComputedStyle(document.documentElement); col = s.getPropertyValue("--mk").trim() || col; ink = s.getPropertyValue("--fg").trim() || ink; };
  const colRect = () => { const m = document.querySelector("main"); return m ? m.getBoundingClientRect() : { left: W / 2, right: W / 2 }; };
  const sz = (f) => f.c * 9;
  function gutter(f) { const r = colRect(); return f.side < 0 ? [10, r.left - sz(f) - 10] : [r.right + 12, Math.min(W - sz(f) - 64, r.right + 12 + Math.max(0, W - r.right - sz(f) - 76))]; }
  function spawn(side, anywhere) {
    const f = { side, c: Math.random() < .3 ? 12 : 9, ph: Math.random() * 2, seed: Math.random() * 1000, vx: 0, vy: -(28 + Math.random() * 30), x: 0, y: 0 };
    const g = gutter(f); f.x = g[0] + Math.random() * Math.max(1, g[1] - g[0]);
    f.y = anywhere ? Math.random() * H : H + 20 + Math.random() * 160; return f;
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = colRect(), gw = r.left + (W - r.right);
    const n = Math.round(Math.min(9, Math.max(3, gw / 130)));
    flies = Array.from({ length: n }, (_, i) => spawn(i % 3 === 2 ? 1 : -1, true));
  }
  function draw(t) {
    x.clearRect(0, 0, W, H);
    for (const f of flies) {
      const sp = SP[Math.floor((t / 160 + f.ph) % 2)], c = f.c;
      x.font = `700 ${c - 2}px "Fira Code", monospace`; x.textAlign = "center"; x.textBaseline = "middle";
      const ox = Math.round(f.x), oy = Math.round(f.y);
      for (let r = 0; r < sp.length; r++) for (let k = 0; k < 9; k++) {
        const v = sp[r][k]; if (v === ".") continue;
        const px = ox + k * c, py = oy + r * c, body = v === "2";
        x.globalAlpha = body ? .28 : .12; x.fillStyle = body ? ink : col; x.fillRect(px + 1, py + 1, c - 2, c - 2);
        x.globalAlpha = body ? .95 : .85; x.fillStyle = body ? ink : col;
        x.fillText(CH[Math.floor(f.seed + r * 5 + k * 3 + t / 260) % CH.length], px + c / 2, py + c / 2 + .5);
      }
    }
    x.globalAlpha = 1;
  }
  function step(t) {
    raf = 0; const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    for (let i = 0; i < flies.length; i++) {
      const f = flies[i], s = sz(f), cx = f.x + s / 2, cy = f.y + s / 2;
      const dx = cx - mx, dy = cy - my, d = Math.hypot(dx, dy) || 1;
      if (d < 170) { f.vx += (dx / d) * 1100 * dt; f.vy += (dy / d) * 700 * dt; }
      for (let j = i + 1; j < flies.length; j++) { // odpudzovanie, aby sa nelepili
        const o = flies[j], ex = cx - (o.x + sz(o) / 2), ey = cy - (o.y + sz(o) / 2), e = Math.hypot(ex, ey) || 1, min = (s + sz(o)) * .75;
        if (e < min) { const k = (min - e) / min * 260 * dt; f.vx += ex / e * k * 60; f.vy += ey / e * k * 20; o.vx -= ex / e * k * 60; o.vy -= ey / e * k * 20; }
      }
      f.vx += Math.sin(t / 650 + f.seed) * 22 * dt; f.vx *= .97;
      f.vy += (-(30 + (f.seed % 25)) - f.vy) * .8 * dt;
      f.x += f.vx * dt; f.y += f.vy * dt;
      const g = gutter(f);
      if (g[1] <= g[0]) continue;
      if (f.x < g[0]) { f.x = g[0]; f.vx = Math.abs(f.vx) * .5; } if (f.x > g[1]) { f.x = g[1]; f.vx = -Math.abs(f.vx) * .5; }
      if (f.y < -s - 40) Object.assign(f, spawn(f.side, false));
    }
    draw(t); raf = requestAnimationFrame(step);
  }
  const start = () => {
    cv.style.display = wide.matches ? "block" : "none"; cancelAnimationFrame(raf); raf = 0;
    if (!wide.matches) return; resize(); readCol();
    if (calm || lite || document.hidden) { draw(0); return; } last = 0; raf = requestAnimationFrame(step);
  };
  addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener("resize", start); document.addEventListener("visibilitychange", start); wide.addEventListener?.("change", start);
  new MutationObserver(readCol).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.fonts?.ready.then(start); start();
}
