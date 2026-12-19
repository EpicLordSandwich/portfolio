# KREATÍVNE MÉDIÁ v3 (Astro)

```bash
npm install
npm run dev      # vývoj na http://localhost:4321
npm run build    # výstup v dist/ (SK na /, EN na /en/)
npm run preview
```

## Čo je kde
- `src/i18n.ts` všetky texty webu, slovensky aj anglicky. Texty meň len tu.
- `src/components/Page.astro` poradie sekcií. `src/pages/index.astro` (SK) a `src/pages/en/index.astro` (EN).
- `src/components/Sticker.astro` jedna nálepka: `<Sticker n="check" r="1rem" y="0" rot={-8} w={4} a="[v]" />`
  (`x/y/r/b` = left/top/right/bottom, `rot` = natočenie, `w` = šírka v rem, `a` = náhrada v ASCII režime).
- `src/components/Sheet.astro` arch so zvyšnými nálepkami (siluety = nálepky použité na webe).
- `src/scripts/wavetype-core.ts` pohyblivý text v hero (prenesený zo starej verzie DVOJBODKA, bez Reactu).
- `src/scripts/kiln-core.ts` + `kiln.ts` + `components/Footer.astro` špeciálna pätička zo starej verzie (s diakritikou í, é, á).
- `src/scripts/stickers.js` plesknutie nálepiek, ťahanie, ASCII režim. `work.js` „tlač“ snímok v portfóliu.
- `src/styles/km.css` všetko nové v3 (nálepky, nátlačok, portfólio, ASCII, pätička).
- `public/stickers/` vyrezané nálepky (WebP), rozmery v `src/stickers.json`.

## Nové nálepky zo skenu
`tools/stickers/seg.py sken.png vystup dark2 45` vyreže biele výrezy z čierneho podkladu (300 dpi),
`finalize.py` z nich spraví WebP. Pri svetlom podklade (podpis, nápisy) použi režim `light`.

## Režimy
- `?fx=lite` / `?fx=full` vynúti slabú alebo plnú verziu. Slabé zariadenie (≤2 jadrá, ≤2 GB RAM, šetrenie dát)
  dostane nálepky bez animácie a portfólio bez efektu tlače.
- ASCII režim a svetlý režim sa pamätajú v localStorage.

E-mail, odkazy na sociálne siete a ceny doplnkov sú zástupné.

## Výkon (december 2026)
Lighthouse po optimalizácii: mobil 99 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100
(výkon / prístupnosť / best practices / SEO). Prvá obrazovka ~120 kB s kompresiou.
- Logo v hero je LCP: `loading="eager"` + `fetchpriority="high"` + menšia verzia `logo-arch-s.webp`.
- Nálepky, screenshoty aj AGV majú `srcset` s menšími verziami (`-s.webp`, `-sm.webp`).
- Binárna mriežka v O štúdiu je canvas (predtým 648 DOM prvkov).
- WebGL CRT sa spúšťa až pri priblížení, vlna v hero až po prvom vykreslení, na mobile 30 fps.
- CSS je prečistené (PurgeCSS), `public/_headers` a `vercel.json` nastavujú cache.
- `assets-src/` sa na server nedáva (sú to originály screenshotov).

## GitHub Pages
Po každom pushi do `main` ho GitHub Actions (`.github/workflows/pages.yml`) zbuildí s `BASE_PATH=/portfolio/`
a nasadí na https://epiclordsandwich.github.io/portfolio/. Raz treba zapnúť: Settings → Pages → Source: GitHub Actions.
Pri vlastnej doméne netreba nič meniť, bežný `npm run build` stavia na koreň `/`.
