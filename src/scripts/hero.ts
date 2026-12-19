import { mountWaveType } from "./wavetype-core";
// Vlna v hero sa spustí až po prvom vykreslení stránky (neblokuje načítanie). Na mobile beží na 30 fps.
const host = document.getElementById("wt");
if (host) {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const fx = /[?&]fx=(full|lite)/.exec(location.search);
  const lite = fx ? fx[1] === "lite" : (!!nav.connection?.saveData || (nav.deviceMemory || 4) <= 2 || (nav.hardwareConcurrency || 4) <= 2);
  const small = matchMedia("(max-width: 820px)").matches;
  const go = () => mountWaveType(host, { phrases: JSON.parse(host.dataset.phrases || "[]"), sceneDuration: 2, speed: 1, font: '"Montserrat", "Arial Black", sans-serif', lite, fps: small ? 30 : 60 });
  requestAnimationFrame(() => setTimeout(go, 0));
}
