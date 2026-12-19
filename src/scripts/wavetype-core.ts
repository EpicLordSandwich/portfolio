export type WaveTypeScene = "wave" | "swell" | "ripple" | "lattice" | "confetti" | "hourglass" | "split" | "grid" | "vase" | "sway" | "dots" | "flow"
export interface WaveTypePalette { background: string; ink: string | string[] }
export interface WaveTypeProps { phrases?: string[]; scenes?: WaveTypeScene[]; palettes?: WaveTypePalette[]; speed?: number; sceneDuration?: number; font?: string; interactive?: boolean; className?: string; style?: unknown }

const TAU = Math.PI * 2
const DEFAULT_FONT = `"Helvetica Neue", Helvetica, Inter, Arial, sans-serif`
const DESIGN = 720
const CAP = 0.7
const BLUE = "#1148D7"
const BLUE_INK = "#1B44B4"
const GREEN_INK = "#17694A"
const RED_INK = "#AE3A2D"
const GREEN = "#118052"
const CREAM = "#ECE2D2"
const PINK = "#F58AB5"
const ICE = "#EEF9FF"
const MINT = "#E2FBEA"
const BLUSH = "#FFEAF8"
const BLACK = "#020002"
const CONFETTI = ["#E8473C", "#2F5BE0", "#2A9A62", "#F2C14E", "#F58AB5", "#F4F1EC"]
type Put = (ch: string, x: number, y: number, ink?: number, sx?: number) => void
interface Env { W: number; H: number; t: number; te: number; phrase: string; put: Put; setFont: (px: number, weight?: number) => void; advance: (ch: string) => number; zoom: (z: number, ox: number, oy: number) => void }
interface Recipe { palette: WaveTypePalette; length: number; draw: (e: Env) => void }

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (a: number, b: number, v: number) => { const x = clamp01((v - a) / (b - a)); return x * x * (3 - 2 * x) }
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const fract = (v: number) => v - Math.floor(v)
const tri = (v: number) => 1 - Math.abs(fract(v) * 2 - 1)
const bump = (d: number, s: number) => Math.exp(-(d / s) * (d / s))
function table(knots: readonly (readonly [number, number])[], x: number) { if (x <= knots[0][0]) return knots[0][1]; for (let i = 1; i < knots.length; i++) { const [x1, v1] = knots[i]; if (x <= x1) { const [x0, v0] = knots[i - 1]; return v0 + ((v1 - v0) * (x - x0)) / (x1 - x0) } } return knots[knots.length - 1][1] }
function rows(H: number, y0: number, pitch: number, fn: (y: number, r: number) => void) { const first = Math.floor((-pitch - y0) / pitch); const last = Math.ceil((H + pitch - y0) / pitch); for (let r = first; r <= last; r++) fn(y0 + r * pitch, r) }
function letters(phrase: string, keepSpaces: boolean) { const s = phrase.toUpperCase().trim(); return Array.from(keepSpaces ? s.replace(/\s+/g, " ") : s.replace(/\s+/g, "")) }
function firstWord(phrase: string) { return phrase.toUpperCase().trim().split(/\s+/)[0] || "TYPE" }
function clusterRow(e: Env, chars: string[], y: number, xA: number, xE: number, c: number, Q: number) { const n = chars.length; if (n === 1) { e.put(chars[0], xA, y); return } const q = Q / Math.max(c, n - 1 - c, 0.5); const r0 = Math.tan(q * -c); const r1 = Math.tan(q * (n - 1 - c)); const k = (xE - xA) / (r1 - r0); for (let i = 0; i < n; i++) e.put(chars[i], xA + (Math.tan(q * (i - c)) - r0) * k, y) }
function waveRow(e: Env, chars: string[], y: number, phase: number, cl: number, cr: number, xA0: number, inA: number, xE0: number, inE: number) { const v = Math.cos(TAU * phase); const n1 = chars.length - 1; const c = n1 * lerp(cl, cr, 0.5 + 0.5 * Math.sign(v) * Math.pow(Math.abs(v), 0.8)); const Q = 0.95 + (v > 0 ? 0.55 : 0.5) * Math.pow(Math.abs(v), 1.5); const s = 1 - v * v; clusterRow(e, chars, y, xA0 + inA * s, xE0 - inE * s, c, Q) }
function spreadWords(e: Env, word: string, y: number, x0: number, x1: number, count: number, ink?: (j: number) => number) { if (count <= 1) { e.put(word, (x0 + x1) / 2, y, ink ? ink(0) : 0); return } for (let j = 0; j < count; j++) e.put(word, x0 + ((x1 - x0) * j) / (count - 1), y, ink ? ink(j) : 0) }
function centredRow(e: Env, chars: string[], y: number, cx: number, w: number) { const n = chars.length; for (let i = 0; i < n; i++) e.put(chars[i], n > 1 ? cx - w / 2 + (w * i) / (n - 1) : cx, y) }

const WAVE_PHASE: readonly (readonly number[])[] = [[-0.02, -0.012, -0.004, 0.005, 0.046, 0.108, 0.242, 0.387, 0.467, 0.563, 0.684, 0.885, 0.98, 1.019, 1.103, 1.236, 1.351, 1.406, 1.442, 1.464, 1.572], [-0.062, -0.044, -0.011, -0.002, 0.007, 0.053, 0.135, 0.309, 0.43, 0.508, 0.616, 0.788, 0.943, 0.995, 1.041, 1.123, 1.259, 1.343, 1.387, 1.419, 1.431], [-0.145, -0.117, -0.084, -0.047, -0.013, 0.016, 0.057, 0.172, 0.346, 0.458, 0.556, 0.672, 0.858, 0.955, 0.994, 1.043, 1.118, 1.211, 1.288, 1.341, 1.363], [-0.276, -0.234, -0.16, -0.104, -0.052, -0.012, 0.019, 0.089, 0.248, 0.412, 0.511, 0.607, 0.76, 0.913, 0.99, 1.018, 1.056, 1.109, 1.167, 1.248, 1.279]]
function wavePhase(y: number, t: number) { const ft = clamp01((t * 30 - 1) / 27) * 3; const k = Math.min(2, Math.floor(ft)); const a = WAVE_PHASE[k]; const b = WAVE_PHASE[k + 1]; const at = (row: readonly number[]) => { const fy = y / 45; const i = Math.max(0, Math.min(row.length - 2, Math.floor(fy))); return row[i] + (row[i + 1] - row[i]) * (fy - i) }; const extra = t > 28 / 30 ? -0.13 * (t - 28 / 30) / 0.3 : 0; return lerp(at(a), at(b), ft - k) + extra }
const RIPPLE: readonly (readonly [number, number, number])[] = [[0, 0.727, 0.383], [11, 0.727, 0.383], [33, 0.723, 0.383], [56, 0.707, 0.367], [78, 0.673, 0.317], [100, 0.647, 0.300], [123, 0.600, 0.250], [145, 0.557, 0.217], [168, 0.517, 0.167], [190, 0.470, 0.200], [212, 0.397, 0.233], [235, 0.310, 0.317], [257, 0.183, 0.317], [280, 0.087, 0.167], [302, 0.023, 0.133], [325, -0.020, 0.133], [347, -0.070, 0.150], [370, -0.143, 0.317], [392, -0.220, 0.383], [414, -0.283, 0.350], [437, -0.340, 0.300], [700, -0.840, 0.300]]
const VASE: readonly (readonly [number, number])[] = [[-400, 1], [-150, 0.9], [-60, 0.6], [7, 0.29], [33, 0.115], [85, 0], [113, 0.024], [143, 0.1], [172, 0.27], [201, 0.54], [230, 0.79], [260, 0.93], [288, 0.99], [318, 1], [348, 0.99], [376, 0.94], [406, 0.85], [435, 0.66], [464, 0.42], [493, 0.24], [523, 0.127], [551, 0.061], [581, 0.024], [609, 0.005], [639, 0], [669, 0.005], [697, 0.02], [727, 0.051], [756, 0.098], [786, 0.161], [814, 0.246], [844, 0.351], [873, 0.468], [902, 0.583], [931, 0.68], [961, 0.756], [990, 0.815], [1018, 0.856], [1048, 0.885], [1077, 0.907], [1150, 0.96], [1250, 1]]
const SWAY: readonly (readonly [number, number])[] = [[0, 1], [0.06, 0.972], [0.12, 0.89], [0.181, 0.712], [0.241, 0.423], [0.302, 0.182], [0.363, 0.061], [0.424, 0.012], [0.484, 0], [0.544, 0.021], [0.605, 0.084], [0.665, 0.215], [0.726, 0.437], [0.76, 0.54], [0.786, 0.64], [0.819, 0.76], [0.846, 0.84], [0.879, 0.925], [0.939, 0.988], [1, 1]]
const SPLIT: readonly (readonly [number, number])[] = [[-459, 0], [-382, 0], [-329, 0.097], [-275, 0.257], [-221, 0.47], [-168, 0.697], [-114, 0.87], [-60, 0.97], [0, 1], [47, 0.98], [101, 0.9], [154, 0.73], [208, 0.49], [262, 0.25], [315, 0.075], [361, 0]]
const LATTICE: readonly (readonly [number, number])[] = [[0, 7.3], [35, 6.5], [140, 5.5], [195, 4.5], [250, 3.4], [380, 3.3], [385, 5], [470, 5.3], [540, 5.6], [590, 6.5], [620, 7.3]]
const DOTS_B: readonly (readonly [number, number])[] = [[-440, 9.5], [-360, 10], [-250, 11], [-60, 11], [-25, 9], [25, 9], [60, 10.4], [200, 10.6], [250, 9.5], [300, 8.4], [340, 7.4], [400, 6.2], [440, 6]]
const RECIPES: Record<WaveTypeScene, Recipe> = {
  wave: { palette: { background: BLUE, ink: ICE }, length: 30 / 30, draw(e) { const chars = letters(e.phrase, false); e.setFont(19.5); rows(e.H, 13, 22.4, (y) => { const ph = wavePhase(y, e.t); waveRow(e, chars, y, ph, 0.23, 0.93, 62, 69, 650, 60) }) } },
  swell: { palette: { background: CREAM, ink: BLUE_INK }, length: 36 / 30, draw(e) { const chars = letters(e.phrase, false); e.setFont(31, 700); rows(e.H, 35, 38.3, (y) => { const ph = 0.5 + (y - 188 - 138 * (e.t - 0.033)) / 740; const v = Math.cos(TAU * ph); const n1 = chars.length - 1; const c = n1 * lerp(0.125, 1.1, clamp01(0.5 + 0.65 * Math.sign(v) * Math.pow(Math.abs(v), 0.6))); const Q = 0.95 + (v > 0 ? 0.6 : 0.45) * Math.pow(Math.abs(v), 1.5); const s = 1 - v * v; clusterRow(e, chars, y, 75 + 128 * s, 75 + 128 * s + 700 + 150 * Math.max(0, v) + 1000 * s, c, Q) }) } },
  lattice: { palette: { background: GREEN, ink: MINT }, length: 24 / 30, draw(e) { const word = firstWord(e.phrase); e.setFont(15); rows(e.H, 14, 27.3, (y) => { const x0 = 45 + 106 * tri((y - 150 - 131 * (e.t - 0.033)) / 287); const r = (((y - 268.5 - 75 * e.t) % 620) + 620) % 620; const n = Math.max(1, Math.round(table(LATTICE, r) - 0.001)); spreadWords(e, word, y, x0, e.W - x0, n) }) } },
  confetti: { palette: { background: BLACK, ink: CONFETTI }, length: 24 / 30, draw(e) { const word = firstWord(e.phrase); e.setFont(17.5); const p = 179 + 72 * e.t; rows(e.H, 15, 25.6, (y, r) => { const x0 = 55 + 83 * fract((y - 72 * e.t) / 154); const d = y - p; const f = 3 + 9 * bump(d, 115) + 2.3 * bump(d - 590, 130) + 9 * bump(d - 830, 115) + 9 * bump(d + 830, 115); const n = Math.max(2, Math.min(12, Math.round(f))); spreadWords(e, word, y, x0, e.W - x0, n, (j) => (((j + r * 5) % 6) + 6) % 6) }) } },
  hourglass: { palette: { background: BLUE, ink: ICE }, length: 31 / 30, draw(e) { const chars = letters(firstWord(e.phrase), false); const L = chars.length; e.setFont(15); rows(e.H, 19, 25.3, (y) => { const K = 1 + Math.round(8 * tri((y - 60 * e.t) / 405 + 0.895)); const n = K * L; const v = Math.max(0, y) / 830; const t0 = 0.1 + 0.12 * v * v; const dur = 0.19 + 0.37 * Math.pow(v, 0.8); const open = clamp01((e.te - t0) / dur); const wide = Math.min(e.W - 140, 580 - ((9 - K) / 8) * 150 * clamp01(1 - (e.te - 0.55) / 0.5)); const w = n > 1 ? lerp((n - 1) * 16.2, Math.max((n - 1) * 16.2, wide), open) : 0; centredRow(e, Array.from({ length: n }, (_, i) => chars[i % L]), y, e.W / 2, w) }) } },
  split: { palette: { background: GREEN, ink: MINT }, length: 46 / 30, draw(e) { const words = e.phrase.toUpperCase().trim().split(/\s+/); const left = Array.from(words[0] || "TYPE"); const right = Array.from((words.slice(1).join(" ") || "IN MOTION").replace(/\s+/g, " ")); const nL = left.length; const nR = right.length; if (e.te >= 0.9) e.zoom(1.79, 17, 0); e.setFont(16.5); const p = e.te < 0.9 ? 559 + 128 * (e.t - 0.1) : 624 + 30 * (e.t - (0.9 * e.t) / e.te); rows(e.H, 15, 27, (y) => { const g = table(SPLIT, ((((y - p + 459) % 820) + 820) % 820) - 459); const tl = nL > 1 ? (136 + 372 * g) / (nL - 1) : 0; for (let i = 0; i < nL; i++) e.put(left[i], 30 + i * tl, y); const wr = lerp(468, 100, g); const tr = nR > 1 ? wr / (nR - 1) : 0; for (let j = 0; j < nR; j++) e.put(right[j], 683 - (nR - 1 - j) * tr, y + 13.5) }) } },
  grid: { palette: { background: CREAM, ink: BLUE_INK }, length: 26 / 30, draw(e) { const word = firstWord(e.phrase); e.setFont(14); const p = 292 + 66 * e.t; rows(e.H, 15, 25.6, (y) => { const block = Math.floor((y - 166 * e.t) / 153.6 + 0.49); const x0 = (block & 1) === 0 ? 54 : 139; const d = y - p; const f = 3 + 11 * bump(d, 97) + 5 * bump(d - 447, 90) + 2.2 * bump(d + 260, 150); const n = Math.max(2, Math.min(14, Math.round(f))); spreadWords(e, word, y, x0, e.W - x0, n) }) } },
  ripple: { palette: { background: BLUE, ink: ICE }, length: 23 / 30, draw(e) { const chars = letters(e.phrase, true); e.setFont(18.5); const cy = e.H / 2; rows(e.H, cy + 11.2, 22.4, (y) => { const d = Math.abs(y - cy); let i = 1; while (i < RIPPLE.length - 1 && RIPPLE[i][0] < d) i++; const [d0, b0, r0] = RIPPLE[i - 1]; const [d1, b1, r1] = RIPPLE[i]; const k = clamp01((d - d0) / (d1 - d0)); const ph = lerp(b0, b1, k) + lerp(r0, r1, k) * (e.t - 0.4); waveRow(e, chars, y, ph, 0.2, 0.86, 55, 75, 660, 60) }) } },
  vase: { palette: { background: PINK, ink: BLUSH }, length: 22 / 30, draw(e) { const chars = letters(e.phrase, true); const n = chars.length; e.setFont(14.5); const natural = (n - 1) * 11.3; const full = Math.min(557, e.W - 150); const s = Math.exp(-0.38 * Math.max(0, e.t - 0.033)); rows(e.H, 7, 25.5, (y) => { const u = (y + 490) / s - 490; centredRow(e, chars, y, e.W / 2, lerp(natural, Math.max(natural, full), table(VASE, u))) }) } },
  sway: { palette: { background: CREAM, ink: GREEN_INK }, length: 28 / 30, draw(e) { const chars = letters(e.phrase, true); const w0 = firstWord(e.phrase).length; const a = Math.max(1, Math.min(w0 - 1, chars.length - 1)); e.setFont(36.5); rows(e.H, 12, 48.5, (y) => { const k = table(SWAY, fract((y - 204 + 530 * (e.t - 0.5)) / 800)); const xA = 84 + 428 * k; const T = (663 - xA) / (0.52 + a); const Y = 650 - 0.52 * (T - 25); for (let i = 0; i < chars.length; i++) e.put(chars[i], Y - (a - i) * T, y) }) } },
  dots: { palette: { background: CREAM, ink: RED_INK }, length: 41 / 30, draw(e) { const word = firstWord(e.phrase); e.setFont(16); const cy = e.H / 2; const k = 1 - Math.exp(-Math.max(0, e.te - 0.067) / 0.28); const fold = clamp01((e.te - 0.87) / 0.22); const amp = 200 * clamp01((e.te - 0.87) / 0.28); rows(e.H, cy - 12 - Math.floor((cy - 15) / 23.3) * 23.3, 23.3, (y) => { const d = y - cy; const nA = 1 + 2 * k + (8 + 8 * k) * Math.pow(Math.min(1, Math.abs(d) / 431), 0.85); const nB = table(DOTS_B, d); const n = Math.max(1, Math.round(lerp(nA, nB, fold))); const x0 = 44 + amp * tri(Math.abs(d) / 607); spreadWords(e, word, y, x0, e.W - x0, n) }) } },
  flow: { palette: { background: GREEN, ink: MINT }, length: 45 / 30, draw(e) { const stream = letters(e.phrase + " ", true); const Ls = stream.length; const a = 30; const lam = 800; const N = 160; const cum = new Float64Array(N + 1); const dens = new Float64Array(N); e.setFont(19); const yc = 28 - 23 * e.t; const shift = 12 * e.t; rows(e.H, 11, 23.3, (y) => { const C = Math.cos((TAU * (y - yc)) / 675); const f = Math.pow(Math.abs(C), 0.3); const xs = C >= 0 ? 447 + 200 * (1 - C) : 270 - 170 * (1 + C); const kf = C >= 0 ? 1 - 264 / lam : 206 / lam; for (let i = 0; i < N; i++) { const th = (i + 0.5) / N; const dk = Math.min(Math.abs(th - kf), 1 - Math.abs(th - kf)) * TAU; const dh = (Math.min(th, 1 - th) * TAU) / 1.05; dens[i] = 1 + f * (4.5 * Math.exp(-(dk / 0.32) * (dk / 0.32)) - 0.95 * Math.exp(-dh * dh * dh * dh)); cum[i + 1] = cum[i] + dens[i] } const total = cum[N]; const j0 = Math.floor((-80 - xs - lam - shift) / a); const j1 = Math.ceil((e.W + 80 - xs + lam - shift) / a); let lo = 0; let lastK = NaN; for (let j = j0; j <= j1; j++) { const u = j * a + shift; const k = Math.floor(u / lam); if (k !== lastK) { lo = 0; lastK = k } const r = ((u - k * lam) / lam) * total; while (lo < N - 1 && cum[lo + 1] <= r) lo++; const x = xs + k * lam + (lam * (lo + (r - cum[lo]) / dens[lo])) / N; if (x < -40 || x > e.W + 40) continue; const ch = stream[((j % Ls) + Ls) % Ls]; if (ch === " ") continue; const gap = (a * total) / N / dens[lo]; e.put(ch, x, y, 0, Math.min(1, (gap * 0.85) / e.advance(ch))) } }) } },
}
const DEFAULT_SCENES: WaveTypeScene[] = ["wave", "swell", "lattice", "confetti", "hourglass", "split", "grid", "ripple", "vase", "sway", "dots", "flow"]
const DEFAULT_PHRASES = ["ART OF TYPE", "ART OF TYPE", "ART", "OF", "TYPE", "TYPOGRAPHY IN MOTION", "ART", "ART OF TYPE", "LOUIS STUDIOS", "MOTION IS FUN", "OO", "TYPE IN MOTION"]
const EMPTY: WaveTypePalette[] = []
function timeline(scenes: WaveTypeScene[], sceneDuration: number) { const list = scenes.length ? scenes : DEFAULT_SCENES; const dur = list.map((sc) => (sceneDuration > 0 ? Math.max(0.2, sceneDuration) : (RECIPES[sc] || RECIPES.wave).length)); return { list, dur, total: dur.reduce((a, b) => a + b, 0) } }

// ---- vanilla mount (prenesené z React verzie DVOJBODKA, bez Reactu) ----
export function mountWaveType(host: HTMLElement, opts: { phrases: string[]; sceneDuration?: number; speed?: number; font?: string; lite?: boolean; fps?: number }) {
  const canvas = document.createElement("canvas")
  canvas.setAttribute("aria-hidden", "true")
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"
  host.appendChild(canvas)
  const ctx = canvas.getContext("2d"); if (!ctx) return
  const p = { phrases: opts.phrases, scenes: DEFAULT_SCENES, sceneDuration: opts.sceneDuration ?? 2, speed: opts.speed ?? 1, font: opts.font ?? DEFAULT_FONT, interactive: true }
  const css = getComputedStyle(document.documentElement)
  let pal: WaveTypePalette = { background: "#141416", ink: "#f4f2ee" }
  const readPal = () => { const s = getComputedStyle(document.documentElement); pal = { background: s.getPropertyValue("--wt-bg").trim() || s.getPropertyValue("--bg").trim() || "#141416", ink: s.getPropertyValue("--wt-ink").trim() || s.getPropertyValue("--fg").trim() || "#f4f2ee" } }
  void css; readPal()
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  let cssW = 1, cssH = 1, dpr = 1, raf = 0, visible = true, onScreen = true, clock = 0, last = -1, skip = 0
  const ptr = { x: 0, y: 0, on: false, k: 0 }
  const maxDpr = opts.lite ? 1 : 2
  const resize = () => { const r = host.getBoundingClientRect(); cssW = Math.max(1, r.width); cssH = Math.max(1, r.height); dpr = Math.min(window.devicePixelRatio || 1, maxDpr); canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr) }
  const still = () => reduced.matches || p.speed === 0 || !!opts.lite
  const draw = () => {
    const tm = timeline(p.scenes, p.sceneDuration); let k = 0; let ts = 0
    if (still()) { k = skip % tm.list.length; ts = tm.dur[k] * 0.45 } else { let tl = ((clock % tm.total) + tm.total) % tm.total; while (k < tm.list.length - 1 && tl > tm.dur[k] + 1e-6) { tl -= tm.dur[k]; k++ } ts = tl }
    const recipe = RECIPES[tm.list[k]] || RECIPES.wave; const phrase = p.phrases[k % p.phrases.length] || "TYPE"; const inks = Array.isArray(pal.ink) ? pal.ink : [pal.ink]
    const s = Math.min(cssW, cssH) / DESIGN; const Wf = cssW / s; const W = Math.min(Wf, 1180); const ox = (Wf - W) / 2; const H = cssH / s
    ctx.setTransform(1, 0, 0, 1, 0, 0); if (pal.background === "transparent") ctx.clearRect(0, 0, canvas.width, canvas.height); else { ctx.fillStyle = pal.background; ctx.fillRect(0, 0, canvas.width, canvas.height) } ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * s * ox, 0); ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = inks[0]; let ink = 0; let capShift = 0; let z = 1; let zx = 0; let zy = 0; const bendR = 170; const bend = ptr.k * 1.2
    const put: Put = (ch, x, y, i = 0, squeeze = 1) => { if (ch === " ") return; let sx = zx + (x - zx) * z; const sy = zy + (y - zy) * z; if (sy < -60 || sy > H + 60) return; if (bend > 0.001) { const dx = sx - ptr.x; const dy = sy - ptr.y; const g = Math.exp(-(dx * dx + dy * dy) / (bendR * bendR)); sx += dx * bend * g } if (sx < -120 || sx > W + 120) return; const c = i % inks.length; if (c !== ink) { ink = c; ctx.fillStyle = inks[c] } if (squeeze < 0.999) { const m = dpr * s; ctx.setTransform(m * squeeze, 0, 0, m, m * (sx + ox), 0); ctx.fillText(ch, 0, sy + capShift); ctx.setTransform(m, 0, 0, m, m * ox, 0) } else ctx.fillText(ch, sx, sy + capShift) }
    const env: Env = { W, H, t: ts, te: (ts * recipe.length) / tm.dur[k], phrase, advance: (ch) => ctx.measureText(ch).width / z, put, setFont: (px, weight = 700) => { const size = px * z; capShift = (size * CAP) / 2; ctx.font = `${Math.max(700, weight)} ${size}px ${p.font}` }, zoom: (zz, ox, oy) => { z = zz; zx = ox; zy = oy } }
    recipe.draw(env)
  }
  let drawn = 0; const minDt = 1000 / (opts.fps || 60) - 2
  const loop = (now: number) => { raf = 0; if (now - drawn < minDt) { schedule(); return } drawn = now; if (last >= 0) clock += Math.min(0.1, Math.max(0, (now - last) / 1000)) * p.speed; last = now; const target = ptr.on ? 1 : 0; ptr.k += (target - ptr.k) * 0.12; if (Math.abs(target - ptr.k) < 0.002) ptr.k = target; draw(); schedule() }
  const schedule = () => { if (raf || !visible || !onScreen) return; if (still() && ptr.k === (ptr.on ? 1 : 0)) { last = -1; return } raf = requestAnimationFrame(loop) }
  resize(); draw(); schedule()
  new ResizeObserver(() => { resize(); draw() }).observe(host)
  new IntersectionObserver((en) => { onScreen = en.some((x) => x.isIntersecting); last = -1; schedule() }).observe(host)
  document.addEventListener("visibilitychange", () => { visible = document.visibilityState !== "hidden"; last = -1; schedule() })
  new MutationObserver(() => { readPal(); draw() }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-mode"] })
  document.fonts?.ready.then(() => draw()).catch(() => {})
  const toDesign = (ev: PointerEvent) => { const r = host.getBoundingClientRect(); const s = Math.min(r.width, r.height) / DESIGN; const Wf = r.width / s; ptr.x = (ev.clientX - r.left) / s - (Wf - Math.min(Wf, 1180)) / 2; ptr.y = (ev.clientY - r.top) / s }
  host.addEventListener("pointermove", (ev) => { if (ev.pointerType === "touch") return; toDesign(ev); ptr.on = true; schedule() })
  host.addEventListener("pointerleave", () => { ptr.on = false; schedule() })
  host.addEventListener("click", () => { const tm = timeline(p.scenes, p.sceneDuration); if (still()) skip++; else { const tl = ((clock % tm.total) + tm.total) % tm.total; let end = 0; for (const d of tm.dur) { end += d; if (tl <= end + 1e-6) break } clock = end % tm.total } draw(); schedule() })
}
