// Nálepky: plesknutie pri scrolle a ťahanie myšou.
const d = document.documentElement;
const BASE = d.dataset.base || "/";
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const nav = navigator, mem = nav.deviceMemory || 4, cpu = nav.hardwareConcurrency || 4;
const fx = /[?&]fx=(full|lite)/.exec(location.search);
const lite = fx ? fx[1] === "lite" : (calm || (nav.connection && nav.connection.saveData) || mem <= 2 || cpu <= 2);
d.classList.toggle("lite", lite);
d.classList.add("js");

/* 1. plesknutie pri príchode na obrazovku */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.55, rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".stk").forEach((s) => s.closest(".wt-wrap, #hero") ? null : io.observe(s));
// nálepky v hero sa nalepia hneď po načítaní
const heroSlap = () => document.querySelectorAll(".wt-wrap .stk, #hero .stk").forEach((s, i) => setTimeout(() => s.classList.add("in"), 120 + i * 140));
document.readyState === "complete" ? heroSlap() : addEventListener("load", heroSlap);

/* 2. vrstva pre nalepené nálepky (súradnice dokumentu) */
const layer = document.createElement("div");
layer.id = "stk-layer"; layer.setAttribute("aria-hidden", "true");
document.body.appendChild(layer);
const placed = [];
const slap = (el) => { el.classList.remove("in"); void el.offsetWidth; el.classList.add("in"); };

function makeSticker(n, a, wRem, rot) {
  const s = document.createElement("span");
  s.className = "stk free"; s.dataset.a = a; s.dataset.n = n;
  s.style.setProperty("--w", wRem + "rem"); s.style.setProperty("--rot", rot + "deg"); s.style.setProperty("--d", "0ms");
  const img = new Image(); img.src = `${BASE}stickers/${n}.webp`; img.alt = ""; img.draggable = false;
  s.appendChild(img); layer.appendChild(s); return s;
}
const rootPx = () => parseFloat(getComputedStyle(d).fontSize);

/* ťahanie: funguje pre nálepky na webe aj tie z archu */
function drag(el, e, onDrop) {
  e.preventDefault();
  const r = el.getBoundingClientRect();
  const ox = e.clientX - r.left, oy = e.clientY - r.top;
  if (el.parentElement !== layer) { // prenes do vrstvy presne tam, kde je (bez skoku)
    el.style.width = el.offsetWidth + "px";
    el.classList.remove("mega", "inl", "pt");
    el.style.left = r.left + scrollX + "px"; el.style.top = r.top + scrollY + "px"; el.style.right = el.style.bottom = "auto";
    el.style.setProperty("--d", "0ms"); el.classList.remove("in"); el.style.opacity = "1"; el.style.animation = "none"; layer.appendChild(el); el.classList.add("free");
    const r2 = el.getBoundingClientRect(); // dorovnaj rozdiel po zmene rodiča
    el.style.left = parseFloat(el.style.left) + (r.left - r2.left) + "px"; el.style.top = parseFloat(el.style.top) + (r.top - r2.top) + "px";
  }
  el.classList.add("lift"); el.setPointerCapture?.(e.pointerId);
  const move = (ev) => { el.style.left = ev.clientX - ox + scrollX + "px"; el.style.top = ev.clientY - oy + scrollY + "px"; };
  const up = () => { el.classList.remove("lift"); el.style.animation = ""; slap(el); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); onDrop && onDrop(); };
  el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
}
if (fine) document.addEventListener("pointerdown", (e) => {
  const s = e.target.closest(".stk"); if (!s || e.button !== 0 || s.closest(".sqc")) return;
  drag(s, e);
});

export {};
