# DVOJBODKA: — Design language „Betónový terminál“

Vytvorené podľa metodiky Hue (design language ako systém, nie ako obrazovka) a overené pravidlami Impeccable, Taste Skill a Better Typography.

## Filozofia
Dvaja študenti IT, elektrotechniky a robotiky z Bratislavy. Betón (Most SNP, paneláky) a terminál (kód, mriežka). Štúdio, ktoré robí rýchle, presné a viditeľne premyslené weby. Dvojbodka je značka aj interpunkcia: oddeľuje, otvára zoznam, bliká raz na stránke.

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
