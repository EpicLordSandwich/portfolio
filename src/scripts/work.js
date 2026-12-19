// Portfólio: náhľady menia hlavný obrázok (bez prechodu), graf reels sa vykreslí pri príchode.
const BASE = document.documentElement.dataset.base || "/";
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.35 });
document.querySelectorAll(".reels").forEach((p) => io.observe(p));
document.querySelectorAll(".proj").forEach((proj) => {
  const pc = proj.querySelector(".proof .pc"); if (!pc) return;
  proj.querySelectorAll(".thumb").forEach((t) => t.addEventListener("click", () => {
    pc.src = `${BASE}work/${t.dataset.file}.webp`; pc.srcset = `${BASE}work/${t.dataset.file}-sm.webp 360w, ${BASE}work/${t.dataset.file}.webp 1200w`; pc.alt = t.dataset.alt;
    proj.querySelectorAll(".thumb").forEach((x) => { x.classList.toggle("on", x === t); x.setAttribute("aria-current", String(x === t)); });
  }));
});
