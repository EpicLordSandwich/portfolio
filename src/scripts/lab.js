// Interaktívne sekcie: rýchlostný súboj, admin panel, kalkulačka, konfigurátor, výpis zariadenia.
// Všetko beží v prehliadači, nič sa neodosiela. Na slabom zariadení sa animácie vypnú.
const $ = (id) => document.getElementById(id);
const nav = navigator;
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const mem = nav.deviceMemory || 4, cpu = nav.hardwareConcurrency || 4;
const save = nav.connection && nav.connection.saveData;
const fx = /[?&]fx=(full|lite)/.exec(location.search);
const lite = fx ? fx[1] === "lite" : (calm || save || mem <= 2 || cpu <= 2);
const EN = document.documentElement.lang === "en";
const nf = (n, d = 0) => n.toLocaleString(EN ? "en-GB" : "sk-SK", { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n) => EN ? "€" + nf(n) : nf(n) + " €";

/* ---------------- 2. Kalkulačka straty ---------------- */
(() => {
  const v = $("ck-v"), o = $("ck-o"), t = $("ck-t"); if (!v) return;
  const TARGET = 1.0, DROP = 0.07; // 7 % objednávok na každú sekundu navyše
  const BASE_CONV = 0.02;          // východisková konverzia 2 %

  function calc() {
    const visits = +v.value, order = +o.value, now = +t.value;
    [[v, nf(visits)], [o, eur(order)], [t, nf(now, 1) + " s"]].forEach(([el, txt]) => {
      $(el.id + "-o").textContent = txt;
    });
    const gain = Math.max(0, now - TARGET);
    const convNow = BASE_CONV * Math.pow(1 - DROP, Math.max(0, now - TARGET));
    const lost = Math.max(0, Math.round(visits * (BASE_CONV - convNow)));
    $("ck-lost").textContent = nf(lost);
    $("ck-gain").textContent = nf(gain, 1) + " s";
    $("ck-money").textContent = eur(lost * order * 12);
    $("ck-b1").style.width = Math.min(100, (now / 10) * 100) + "%";
    $("ck-b2").style.width = (TARGET / 10) * 100 + "%";
    $("ck-t1").textContent = nf(now, 1) + " s";
  }
  [v, o, t].forEach((el) => el.addEventListener("input", calc));
  calc();
})();

/* ---------------- 3. Konfigurátor ---------------- */
(() => {
  const f = $("cfg"); if (!f) return;
  const price = $("cfg-price"), weeks = $("cfg-weeks");
  let picked = { name: "", adds: [] };

  function calc() {
    const base = f.querySelector('input[name="base"]:checked');
    let p = +base.dataset.price, w = +base.dataset.weeks;
    const adds = [...f.querySelectorAll('input[name="add"]:checked')];
    adds.forEach((a) => { p += +a.dataset.price; w += +a.dataset.weeks; });
    picked = { name: base.dataset.name, adds: adds.map((a) => a.dataset.name) };
    price.textContent = eur(p);
    weeks.textContent = `${nf(w)} – ${nf(w + 2)} ${$("pricing").dataset.weeks}`;
    f.querySelectorAll(".sqc").forEach((c) => c.classList.toggle("sel", c.contains(base)));
  }
  f.addEventListener("change", calc);

  $("cfg-go").addEventListener("click", () => {
    const radio = document.querySelector(`#contact input[name="t"][value="${picked.name}"]`);
    if (radio) radio.checked = true;
    const msg = document.getElementById("fm");
    if (msg) {
      const L = EN ? ["I'm interested in", "Add-ons", "Configurator estimate"] : ["Mám záujem o", "Doplnky", "Odhad z konfigurátora"];
      msg.value = `${L[0]}: ${picked.name}` + (picked.adds.length ? `\n${L[1]}: ${picked.adds.join(", ")}` : "") + `\n${L[2]}: ${price.textContent}, ${weeks.textContent}\n\n`;
      setTimeout(() => { msg.focus(); msg.setSelectionRange(msg.value.length, msg.value.length); }, 420);
    }
  });
  calc();
})();
