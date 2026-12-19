# Kreatívne médiá — Design language „Betónový terminál“

Vytvorené podľa metodiky Hue (design language ako systém, nie ako obrazovka) a overené pravidlami Impeccable, Taste Skill a Better Typography.

## Filozofia
Dvaja študenti IT, elektrotechniky a robotiky z Bratislavy. Betón (Most SNP, paneláky) a terminál (kód, mriežka). Štúdio, ktoré robí rýchle, presné a viditeľne premyslené weby. Kreatívne médiá ostáva len ako typografický motív (nadpisy, zoznamy, kurzor), už nie ako názov.

## Princípy
1. **Konštrukcia viditeľná.** Mriežka, čiary a hrany sú priznané. Nič neplatí „len tak“.
2. **Jedna vec naraz.** Jeden signálny akcent na obrazovku, jeden hlavný krok, jeden pohyb.
3. **Betón, nie sklo.** Plochy sú matné, ostré, bez zaoblenia a bez rozmazania.
4. **Rýchlosť je vzhľad.** Čo sa nenačíta do sekundy, nepatrí na stránku.
5. **Fakty pred slovami.** Žiadne superlatívy, žiadne vymyslené referencie.

## Farby
| Rola | Token | Hodnota |
|---|---|---|
| Podklad | `--ink` | `#141416` (+ matný šedý gradient) |
| Betón (sekundárny text, plochy) | `--concrete` | `#A7A7A7` |
| Papier (text, čiary) | `--paper` | `#F4F2EE` |
| Signál (jediný akcent) | `--signal` | `#DAF407` |
| Čierna (text na signáli, nadpisy na betóne) | | `#0A0A0A` |
Pravidlo: signál len na hlavné CTA, označenie a jednu plochu na sekciu. Text na signáli a betóne je vždy čierny. Žiadne gradienty v texte, žiadna fialová, žiadny glow.

## Typografia
- **Display/nadpisy:** Montserrat 900, veľké písmená, stiahnutie -0,02em, riadkovanie 1,05–1,15.
- **Telo a údaje:** Fira Code 400/700, 15 px (telo), 14 px (UI), 12 px (štítky, najmenej).
- Jedna rodina na rolu, žiadne kurzívne serify. Dĺžka riadka najviac 64 znakov, `text-wrap: balance` na nadpisoch a `pretty` na odstavcoch, `tabular-nums` na číslach.
- Stupnica (rem pri 16 px): 12 · 14 · 15 · 17 · 20–28 · 32–72 · 48–128.
- Texty sa ukladajú prirodzene a veľké písmená robí CSS.

## Priestor a mriežka
Rytmus 4 · 8 · 16 · 24 · 40 · 64 · 96. Sekcie oddeľuje jedna 1px čiara a priestor `--sp`, vo vnútri `--gp`. Všetko v `rem`, koreň rastie s oknom (16 px pri 1440 px, max 28 px), takže stránka sa škáluje bez orezaných okrajov.

## Tvar a hĺbka
`border-radius: 0` všade. Čiary 1 px. Jediný tieň: tvrdý posun 6 px na primárnom tlačidle (zámerný brutalizmus). Žiadne karty v kartách.

## Pohyb
Žiadne plynulé krivky: `steps()` alebo `linear`, najviac 150 ms. Hover = okamžitý invert. Jeden podpisový pohyb: písanie tagu na začiatku sekcie. Jeden blikajúci kurzor: dvojbodka v hlavnom nadpise. `prefers-reduced-motion` všetko vypne.

## Komponenty
Riadok s inverziou (projekt, krok, otázka), bunka, tlačidlo (plné signálne + obrysové), formulár (ostré polia, štítky, viditeľný focus 3 px), karta cenníka (betón / signál / čierna).

## Hlas
Krátko, vecne, po slovensky, v tretej osobe množného čísla („robíme“). Bez slov ako revolučný, inovatívny, na mieru bez dôkazu. Čísla len skutočné.

## Čo sa nepoužíva (tells)
Číslované štítky sekcií, kicker nad nadpisom, pulzujúce bodky, bežiaci pás, kurzívny serif v nadpise, bento karty s ikonami, fialové gradienty, sklenené panely.

---

## v3 (december 2026): Systém × Sample
Prirovnanie: Fred again.. — čistá produkcia, do ktorej sú vložené surové osobné samply.
- **Systém** = všetko vyššie (mriežka, Montserrat + Fira Code, ostré hrany). Ostáva.
- **Sample** = ručne vystrihnuté nálepky zo skenu, nalepené *na* systém ako samostatná vrstva. Web je „tlačový nátlačok“:
  farebný pruh, orezové značky, slug riadok tlačiarne.
- **Signál zjednotený s logom:** `#C5FA04` (predtým `#DAF407`).
- **Pohyb v dvoch úrovniach:** UI ostáva rýchle a strojové (`steps()`), nálepky sa hýbu fyzicky (plesknutie s pružinou, zdvihnutie, ťahanie).
- **Nálepky majú význam, nie sú konfety:** šípka ukazuje na CTA, fajka označí vybraný balík, `;` pri ocenení, podpis pri mene.
  Na obrazovku najviac 2–3.
- **Portfólio:** snímka sa pri príchode „vytlačí“ z halftonu do farby (riadkovo, s tlačovou hlavou). Halftone už nie je trvalý stav.
- **Čísla len overené:** Fajnorka 88/100 a zdieľané 2. miesto zo 45 škôl (Hiperlink Digital, Webový index EÚ, nov. 2026, CC BY 4.0),
  Instagram ~370 → ~1 250 sledovateľov, najlepšie reels 1,6 mil. / 300 tis. / 150 tis. / 75 tis.
- **ASCII režim** = celý web v znakoch (obrázky sa prepočítajú na ASCII art). **EN verzia** na `/en/`.
- Sekcia o rýchlosti (modelový WordPress vs. statický web) je zrušená: nahradilo ju skutočné meranie pri Fajnorke.
