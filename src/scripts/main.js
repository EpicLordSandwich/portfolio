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

// portfolio hover: scramble + preview panel
const pn = $("pn"), pt = $("pt"), pv = $("pv");
document.querySelectorAll("#list .row").forEach((a) => {
  const n = a.querySelector(".n"), name = n.dataset.name;
  a.addEventListener("mouseenter", () => {
    scramble(n, name); scramble(pn, name);
    pt.textContent = a.dataset.label; pv.style.background = a.dataset.g;
  });
});

// binary grid: random pixel flips that revert
const bin = $("bin");
if (bin && !calm) {
  const cl = [...bin.children], ex = [];
  let vis = true;
  new IntersectionObserver((e) => { vis = e.some((x) => x.isIntersecting); }).observe(bin);
  setInterval(() => {
    if (!vis || document.hidden) return;
    const now = Date.now();
    for (let k = 0; k < 12; k++) {
      const i = Math.floor(Math.random() * cl.length);
      if (!ex[i]) { ex[i] = now + 1200 + Math.random() * 4500; cl[i].classList.toggle("on"); }
    }
    for (let i = 0; i < cl.length; i++) if (ex[i] && ex[i] < now) { ex[i] = 0; cl[i].classList.toggle("on"); }
  }, 100);
}

// scroll: headline shift, ruler, active nav link
const hl = document.querySelectorAll(".hl"), nl = document.querySelectorAll("nav a.t");
const ids = ["hero", "about", "work", "process", "pricing", "faq", "contact"];
const ri = $("ri"), rp = $("rp"), rul = $("rul"), rticks = $("rul-ticks");
let busy = false;
let ticksBuilt = false;
function buildTicks() {
  if (!rticks || !rul) return;
  rticks.innerHTML = "";
  const h = rul.clientHeight;
  for (let i = 0; i <= 100; i += 5) {
    const t = document.createElement("div");
    t.style.position = "absolute";
    t.style.right = "0";
    t.style.top = (i / 100 * h) + "px";
    t.style.height = "1px";
    t.style.background = "var(--fg)";
    t.style.opacity = "0.45";
    if (i % 10 === 0) {
      t.style.width = "1.25rem";
      const n = document.createElement("span");
      n.textContent = i;
      n.style.position = "absolute";
      n.style.right = "1.75rem";
      n.style.top = "-0.35rem";
      n.style.font = "500 0.625rem var(--mo)";
      n.style.color = "var(--fg)";
      n.style.opacity = "0.6";
      t.appendChild(n);
    } else {
      t.style.width = "0.625rem";
    }
    rticks.appendChild(t);
  }
  ticksBuilt = true;
}
function sync() {
  busy = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight, q = h > 0 ? Math.min(1, y / h) : 0;
  if (y < innerHeight * 1.5) hl.forEach((e) => { e.style.transform = `translate3d(${e.dataset.d * y * 0.18}px,0,0)`; });
  if (!ticksBuilt) buildTicks();
  ri.style.top = q * (rul.clientHeight - 2) + "px";
  rp.textContent = String(Math.round(q * 100)).padStart(3, "0") + "%";
  let a = 0;
  ids.forEach((id, i) => { if ($(id).getBoundingClientRect().top < innerHeight * 0.4) a = i; });
  nl.forEach((e) => e.classList.toggle("on", e.getAttribute("href") === "#" + ids[a]));
}
addEventListener("scroll", () => { if (!busy) { busy = true; requestAnimationFrame(sync); } }, { passive: true });
addEventListener("resize", () => { ticksBuilt = false; sync(); });
sync();

// custom square cursor
if (matchMedia("(pointer:fine)").matches) {
  const c = $("cur");
  document.body.classList.add("cc");
  addEventListener("mousemove", (e) => {
    c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    c.classList.toggle("g", !!e.target.closest("a,.cell"));
  });
}

// clock
const tick = () => { try { $("clk").textContent = new Date().toLocaleTimeString("sk-SK", { timeZone: "Europe/Bratislava", hour: "2-digit", minute: "2-digit" }) + " : BA"; } catch (e) {} };
tick(); setInterval(tick, 10000);
