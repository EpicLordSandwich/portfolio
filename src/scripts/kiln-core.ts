export type Pt = [number, number]
export const XH = 100
export const ASC = 36
export const DESC = 36
export const SQUARE = 2.4
const PI = Math.PI
const TAU = PI * 2
export const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v)
export const signedArea = (p: Pt[]): number => { let a = 0; for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length; a += p[i][0] * p[j][1] - p[j][0] * p[i][1] } return a / 2 }
export const orient = (p: Pt[], sign: 1 | -1): Pt[] => (signedArea(p) * sign >= 0 ? p : p.slice().reverse())
const sePt = (cx: number, cy: number, rx: number, ry: number, t: number): Pt => { const c = Math.cos(t); const s = Math.sin(t); return [cx + rx * Math.sign(c) * Math.pow(Math.abs(c), 2 / SQUARE), cy + ry * Math.sign(s) * Math.pow(Math.abs(s), 2 / SQUARE)] }
export const ring = (x0: number, y0: number, x1: number, y1: number, V: number, h: number): Pt[][] => { const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2; const rx = (x1 - x0) / 2; const ry = (y1 - y0) / 2; const irx = Math.max(1, rx - V); const iry = Math.max(1, ry - h); const outer: Pt[] = []; const inner: Pt[] = []; for (let i = 0; i < 96; i++) { const t = (i / 96) * TAU; outer.push(sePt(cx, cy, rx, ry, t)); inner.push(sePt(cx, cy, irx, iry, t)) } return [orient(outer, 1), orient(inner, -1)] }
export type Half = [axis: 0 | 1, at: number, side: 1 | -1]
export const clipHalf = (poly: Pt[], [axis, at, side]: Half): Pt[] => { const out: Pt[] = []; const inside = (p: Pt) => (p[axis] - at) * side <= 0; for (let i = 0; i < poly.length; i++) { const a = poly[i]; const b = poly[(i + 1) % poly.length]; const ia = inside(a); const ib = inside(b); if (ia) out.push(a); if (ia !== ib) { const u = (at - a[axis]) / (b[axis] - a[axis]); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]) } } return out }
export const keep = (shape: Pt[][], ...halves: Half[]): Pt[][] => shape.map((poly) => halves.reduce(clipHalf, poly)).filter((poly) => poly.length >= 3 && Math.abs(signedArea(poly)) > 1e-6)
export const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => orient([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 1)
export const diag = (xa: number, ya: number, xb: number, yb: number, t: number): Pt[] => orient([[xa, ya], [xa + t, ya], [xb + t, yb], [xb, yb]], 1)
type GlyphFn = (V: number, h: number) => Pt[][]
const B = 112
export const GLYPHS: Record<string, [number, GlyphFn]> = {
  a: [B, (V, h) => [...ring(0, 0, B, XH, V, h), rect(B - V, 0, B, XH)]],
  b: [B, (V, h) => [rect(0, -ASC, V, XH), ...ring(0, 0, B, XH, V, h)]],
  c: [82, (V, h) => keep(ring(0, 0, 122, XH, V, h), [0, 82, 1])],
  d: [B, (V, h) => [...ring(0, 0, B, XH, V, h), rect(B - V, -ASC, B, XH)]],
  e: [B, (V, h) => { const o = ring(0, 0, B, XH, V, h); return [...keep(o, [1, XH / 2, 1]), ...keep(o, [1, XH / 2, -1], [0, 82, 1]), rect(V * 0.5, XH / 2 - h / 2, B, XH / 2 + h / 2)] }],
  f: [78, (V, h) => [rect(10, 26, 10 + V, XH), ...keep(ring(10, -ASC, 110, 88, V, h), [1, 26, 1], [0, 78, 1]), rect(0, 0, 74, h)]],
  g: [B, (V, h) => [...ring(0, 0, B, XH, V, h), rect(B - V, 0, B, 92), ...keep(ring(0, 48, B, XH + DESC, V, h), [1, 92, -1], [0, 14, -1])]],
  h: [B, (V, h) => [rect(0, -ASC, V, XH), ...keep(ring(0, 0, B, XH, V, h), [1, XH / 2, 1]), rect(B - V, XH / 2, B, XH)]],
  i: [30, (V) => [rect(15 - V / 2, 0, 15 + V / 2, XH)]],
  j: [46, (V, h) => [rect(31 - V / 2, 0, 31 + V / 2, XH + DESC), rect(0, XH + DESC - h, 31, XH + DESC)]],
  k: [100, (V) => [rect(0, -ASC, V, XH), diag(V * 0.7, 66, 100 - V * 1.1, 0, V * 1.1), diag(36, 44, 100 - V, XH, V)]],
  l: [30, (V) => [rect(15 - V / 2, -ASC, 15 + V / 2, XH)]],
  m: [184, (V, h) => [rect(0, 0, V, XH), ...keep(ring(0, 0, 92 + V / 2, XH, V, h), [1, XH / 2, 1]), ...keep(ring(92 - V / 2, 0, 184, XH, V, h), [1, XH / 2, 1]), rect(92 - V / 2, XH / 2, 92 + V / 2, XH), rect(184 - V, XH / 2, 184, XH)]],
  n: [B, (V, h) => [rect(0, 0, V, XH), ...keep(ring(0, 0, B, XH, V, h), [1, XH / 2, 1]), rect(B - V, XH / 2, B, XH)]],
  o: [B, (V, h) => ring(0, 0, B, XH, V, h)],
  p: [B, (V, h) => [rect(0, 0, V, XH + DESC), ...ring(0, 0, B, XH, V, h)]],
  q: [B, (V, h) => [...ring(0, 0, B, XH, V, h), rect(B - V, 0, B, XH + DESC)]],
  r: [84, (V, h) => [rect(0, 0, V, XH), ...keep(ring(0, 0, 108, XH + 10, V, h), [1, (XH + 10) / 2, 1], [0, 84, 1])]],
  s: [104, (V, h) => { const m = XH / 2; const up = ring(0, 0, 104, m + h / 2, V, h); const lo = ring(0, m - h / 2, 104, XH, V, h); return [...keep(up, [0, 52, 1]), ...keep(up, [0, 52, -1], [0, 90, 1], [1, (m + h / 2) / 2, 1]), ...keep(lo, [0, 52, -1]), ...keep(lo, [0, 52, 1], [0, 14, -1], [1, (m - h / 2 + XH) / 2, -1])] }],
  t: [80, (V, h) => [rect(12, -ASC * 0.8, 12 + V, 56), rect(0, 0, 76, h), ...keep(ring(12, 12, 112, XH, V, h), [1, 56, -1], [0, 80, 1])]],
  u: [B, (V, h) => [...keep(ring(0, 0, B, XH, V, h), [1, XH / 2, -1]), rect(0, 0, V, XH / 2), rect(B - V, 0, B, XH)]],
  v: [106, (V) => [diag(0, 0, 53 - V / 2, XH, V), diag(106 - V, 0, 53 - V / 2, XH, V)]],
  w: [176, (V) => [diag(0, 0, 44 - V / 2, XH, V), diag(88 - V / 2, 0, 44 - V / 2, XH, V), diag(88 - V / 2, 0, 132 - V / 2, XH, V), diag(176 - V, 0, 132 - V / 2, XH, V)]],
  x: [106, (V) => [diag(0, 0, 106 - V, XH, V), diag(106 - V, 0, 0, XH, V)]],
  y: [106, (V) => { const foot = 53 - V / 2; const slope = (foot - (106 - V)) / XH; return [diag(0, 0, foot, XH, V), diag(106 - V, 0, 106 - V + slope * (XH + DESC), XH + DESC, V)] }],
  z: [98, (V, h) => [rect(0, 0, 98, h), rect(0, XH - h, 98, XH), diag(98 - V * 1.15, h * 0.5, 0, XH - h * 0.5, V * 1.15)]],
  "-": [60, (_V, h) => [rect(0, XH / 2 - h / 2, 60, XH / 2 + h / 2)]],
  ".": [30, (V) => [rect(15 - V / 2, XH - V, 15 + V / 2, XH)]],
  " ": [46, () => []],
}
// diakritika pre slovenčinu: dĺžeň ako šikmý ťah nad písmenom
const acute = (cx: number, V: number): Pt[] => diag(cx + 4, -34, cx - 12, -6, Math.max(14, V * 0.78))
const withAcute = (base: string): [number, GlyphFn] => { const [w, f] = GLYPHS[base]; return [w, (V, h) => [...f(V, h), acute(w / 2, V)]] }
GLYPHS["í"] = withAcute("i"); GLYPHS["é"] = withAcute("e"); GLYPHS["á"] = withAcute("a"); GLYPHS["ó"] = withAcute("o"); GLYPHS["ú"] = withAcute("u"); GLYPHS["ý"] = withAcute("y")
export const strokes = (k: number): { V: number; h: number } => { const w = clamp(Number.isFinite(k) ? k : 1, 0.4, 1.6); return { V: 30 * w, h: 19 * (0.55 + 0.45 * w) } }
const n1 = (v: number): string => String(Math.round(v * 10) / 10)
export const glyphPath = (ch: string, k: number, dx: number = 0): string => { const g = GLYPHS[ch]; if (!g) return ""; const { V, h } = strokes(k); return g[1](V, h).map((poly) => "M" + poly.map((p) => n1(p[0] + dx) + " " + n1(p[1])).join("L") + "Z").join("") }
export const supported = (word: string): boolean => word.length > 0 && [...word].every((c) => c in GLYPHS)
export type Placed = { ch: string; x: number; w: number }
export const layoutWord = (word: string, tracking: number = 10): { letters: Placed[]; width: number; top: number; bottom: number } => { const letters: Placed[] = []; let x = 0; for (const ch of word) { const g = GLYPHS[ch]; if (!g) continue; letters.push({ ch, x, w: g[0] }); x += g[0] + tracking } const width = letters.length ? x - tracking : 0; const top = /[bdfhkltíéáóúý]/.test(word) ? -ASC : 0; const bottom = /[gjpqy]/.test(word) ? XH + DESC : XH; return { letters, width, top, bottom } }
export const lensWeights = (centres: number[], px: number | null, base: number, boost: number, radius: number): number[] => centres.map((c) => { if (px === null || !Number.isFinite(px) || !(radius > 0)) return base; const d = (c - px) / radius; return base + boost * Math.exp(-d * d) })
export const approach = (from: number, to: number, k: number, dt: number): number => to + (from - to) * Math.pow(1 - clamp(k, 0, 1), clamp(dt, 0, 0.1) * 60)
export type Tile = { cx: number; cy: number; r: number; sx: number; sw: number }
export const TILES: Tile[] = [{ cx: 0.385, cy: 0.5, r: 0.415, sx: 0.755, sw: 0.245 }, { cx: 0.615, cy: 0.5, r: 0.415, sx: 0, sw: 0.245 }, { cx: 0.5, cy: 1.04, r: 0.5, sx: 0.5, sw: 0 }, { cx: 1, cy: 0, r: 0.6, sx: 0, sw: 0.3 }]
export const nextTile = (i: number, n: number = TILES.length): number => { if (!(n > 0)) return 0; const v = Number.isFinite(i) ? Math.trunc(i) : 0; return (((v + 1) % n) + n) % n }
export const leanTile = (t: Tile, px: number, py: number, amount: number = 0.035): Tile => ({ ...t, cx: t.cx + amount * clamp(Number.isFinite(px) ? px : 0, -1, 1), cy: t.cy + amount * 1.6 * clamp(Number.isFinite(py) ? py : 0, -1, 1) })
