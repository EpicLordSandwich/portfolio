const $ = (id) => document.getElementById(id);
const CH = "qwerty1337h@ck3r<>/:";
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

function scramble(el, txt) {
  clearInterval(el._t);
  let f = 0;
  el._t = setInterval(() => {
    f++;
    let o = "";
    for (let i = 0; i < txt.length; i++) o += f / 2 > i || txt[i] === " " ? txt[i] : CH[Math.floor(Math.random() * CH.length)];
    el.textContent = o;
    if (f / 2 >= txt.length) { clearInterval(el._t); el.textContent = txt; }
  }, 30);
}

// portfolio: rozsypané písmená na názve projektu
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".proj-name span[data-name]").forEach((n) => {
    const name = n.dataset.name;
    n.closest(".proj").addEventListener("mouseenter", () => scramble(n, name));
  });
}

// binárna mriežka (KREATIVNE v ASCII kódoch) na canvase: 648 buniek bez 648 DOM prvkov
const bin = $("bin");
if (bin) {
  const rows = bin.dataset.rows.split(","), C = 72, R = rows.length, x = bin.getContext("2d");
  const st = new Uint8Array(C * R), ex = new Float64Array(C * R);
  rows.forEach((b, r) => { for (let c = 0; c < C; c++) st[r * C + c] = b[c % 8] === "1" ? 1 : 0; });
  let cw = 0, vis = false, col = "#c5fa04", line = "rgba(128,128,128,.3)";
  const size = () => { const w = bin.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2); cw = w / C; bin.width = Math.round(w * dpr); bin.height = Math.round(cw * R * dpr); bin.style.height = cw * R + "px"; x.setTransform(dpr, 0, 0, dpr, 0, 0); col = getComputedStyle(document.documentElement).getPropertyValue("--mk").trim() || col; paint(); };
  const paint = () => { x.clearRect(0, 0, bin.width, bin.height); x.fillStyle = col; for (let i = 0; i < C * R; i++) if (st[i]) x.fillRect((i % C) * cw, Math.floor(i / C) * cw, cw, cw);
    x.strokeStyle = line; x.lineWidth = 1; x.beginPath(); for (let c = 1; c < C; c++) { x.moveTo(c * cw + .5, 0); x.lineTo(c * cw + .5, cw * R); } for (let r = 1; r < R; r++) { x.moveTo(0, r * cw + .5); x.lineTo(cw * C, r * cw + .5); } x.stroke(); };
  new ResizeObserver(size).observe(bin);
  new MutationObserver(size).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (!calm) {
    new IntersectionObserver((e) => { vis = e.some((y) => y.isIntersecting); }).observe(bin);
    setInterval(() => {
      if (!vis || document.hidden) return;
      const now = Date.now();
      for (let k = 0; k < 12; k++) { const i = Math.floor(Math.random() * st.length); if (!ex[i]) { ex[i] = now + 1200 + Math.random() * 4500; st[i] ^= 1; } }
      for (let i = 0; i < st.length; i++) if (ex[i] && ex[i] < now) { ex[i] = 0; st[i] ^= 1; }
      paint();
    }, 100);
  }
}

// scroll: posun nadpisov, pravítko, aktívna kapitola v navigácii aj v bočnom indexe (so scramble)
const hl = document.querySelectorAll(".hl"), nl = document.querySelectorAll("nav a.t");
const rail = $("rail"), secs = rail ? JSON.parse(rail.dataset.secs) : [];
const ids = secs.length ? secs.map((s) => s[0]) : ["hero", "work", "process", "pricing", "about", "contact"];
const ri = $("ri"), rp = $("rp"), rul = $("rul");
let busy = false, cur = -1;
function sync() {
  busy = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight, q = h > 0 ? Math.min(1, y / h) : 0;
  if (y < innerHeight * 1.5) hl.forEach((e) => { e.style.transform = `translate3d(${e.dataset.d * Math.min(y * 0.08, 40)}px,0,0)`; });
  if (ri) { ri.style.top = q * (rul.clientHeight - 2) + "px"; rp.textContent = String(Math.round(q * 100)).padStart(3, "0") + "%"; }
  let a = 0;
  ids.forEach((id, i) => { const el = $(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) a = i; });
  nl.forEach((e) => e.classList.toggle("on", e.getAttribute("href") === "#" + ids[a]));
  document.querySelectorAll(".lang-sw").forEach((l) => { l.href = l.dataset.href + (a ? "#" + ids[a] : ""); });
  const chap = $("chap");  if (chap) chap.classList.toggle("off", q > 0.97 || y < 40);
  if (rail && a !== cur) {
    cur = a; const t = $("rail-t"), txt = secs[a][1].toUpperCase();
    calm ? (t.textContent = txt) : scramble(t, txt);
    if (chap) { $("chap-n").textContent = String(a + 1).padStart(2, "0"); calm ? ($("chap-t").textContent = txt) : scramble($("chap-t"), txt); }
    $("rail-n").textContent = String(a + 1).padStart(2, "0") + " / " + String(secs.length).padStart(2, "0");
    $("rail-next").innerHTML = ""; secs.slice(a + 1, a + 5).forEach(([, l]) => { const li = document.createElement("li"); li.textContent = l; $("rail-next").appendChild(li); });
  }
}
addEventListener("scroll", () => { if (!busy) { busy = true; requestAnimationFrame(sync); } }, { passive: true });
addEventListener("resize", sync);
sync();

// clock
const tick = () => { try { $("clk").textContent = new Date().toLocaleTimeString("sk-SK", { timeZone: "Europe/Bratislava", hour: "2-digit", minute: "2-digit" }) + " : BA"; } catch (e) {} };
tick(); setInterval(tick, 10000);


// výška lišty pre menu a štítok kapitoly (iba pri zmene, nie pri každom posune)
const nvEl = document.querySelector("nav");
if (nvEl) { let nh = 0; new ResizeObserver(([e]) => { const h = Math.round(e.borderBoxSize?.[0]?.blockSize || nvEl.offsetHeight); if (h !== nh) { nh = h; document.documentElement.style.setProperty("--navh", h + "px"); } }).observe(nvEl); }

// mobilné menu
const bg = $("burger"), mn = $("mnav");
if (bg && mn) {
  const set = (o) => {
    bg.setAttribute("aria-expanded", String(o));
    mn.classList.toggle("open", o); mn.toggleAttribute("inert", !o); mn.setAttribute("aria-hidden", String(!o));
    document.documentElement.classList.toggle("mnav-on", o);
    bg.querySelector(".b-t").textContent = o ? (document.documentElement.lang === "sk" ? "ZAVRIEŤ" : "CLOSE") : "MENU";
  };
  bg.addEventListener("click", () => set(bg.getAttribute("aria-expanded") !== "true"));
  mn.querySelectorAll(".mnav-l a").forEach((a) => a.addEventListener("click", () => set(false)));
  mn.querySelector(".mnav-th")?.addEventListener("click", () => $("th")?.click());
  addEventListener("keydown", (e) => { if (e.key === "Escape" && mn.classList.contains("open")) { set(false); bg.focus(); } });
  matchMedia("(min-width:821px)").addEventListener("change", (m) => m.matches && set(false));
}
