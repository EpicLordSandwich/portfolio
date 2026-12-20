// Svetlý / tmavý režim. Východisko je tmavý (značka), voľba sa pamätá.
const d = document.documentElement;
const btn = document.getElementById("th");
const meta = document.querySelector('meta[name="theme-color"]');

function apply(t) {
  if (d.getAttribute("data-theme") !== t) d.setAttribute("data-theme", t);
  btn?.setAttribute("aria-pressed", String(t === "light"));
  btn?.querySelector(".t-d")?.classList.toggle("on", t === "dark");
  btn?.querySelector(".t-l")?.classList.toggle("on", t === "light");
  meta?.setAttribute("content", t === "light" ? "#f7f0dc" : "#141416");
}

let cur = d.getAttribute("data-theme") || "dark";
apply(cur);
btn?.addEventListener("click", () => {
  cur = cur === "dark" ? "light" : "dark";
  apply(cur);
  try { localStorage.setItem("theme", cur); } catch {}
});
