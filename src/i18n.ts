// Všetky texty webu na jednom mieste. SK je hlavná verzia, EN je preklad.
// Tón: profesionálne, ale mlado. Tretia osoba (štúdio), žiadne superlatívy, čísla len overené.

export type Lang = "sk" | "en";

const HIPERLINK = "https://hiperlink.digital/web-index/november-2026/slovakia/#high-schools";

export const dict = {
  sk: {
    meta: {
      title: "Kreatívne médiá: weby, grafika, sociálne siete a video",
      description: "Mladé štúdio z Bratislavy. Statické weby, WordPress, grafika, sociálne siete a video pre firmy, obchody a živnostníkov.",
    },
    skip: "Preskočiť na obsah",
    nav: { work: "Projekty", process: "Postup", pricing: "Cenník", about: "O štúdiu", contact: "Kontakt", write: "Napíšte →", dark: "Tmavý", light: "Svetlý", theme: "Prepnúť svetlý a tmavý režim", ascii: "ASCII", asciiLabel: "Prepnúť ASCII režim (celý web v znakoch)", other: "EN", otherHref: "/en/", otherLabel: "English version" },
    wave: { phrases: ["KREATÍVNE MÉDIÁ", "STUDIO", "WEBY VIDEO GRAFIKA", "OLIVER ZVERKO"], label: "Kreatívne médiá, štúdio pre weby, video a grafiku. Kliknutím prepnete scénu." },
    slug: ["KREATIVNE-MEDIA_WEB_v3.pdf", "Nátlačok 1/1", "Bratislava", "C · M · Y · K · LIME"],
    hero: {
      tag: "<h1> # weby / video / grafika </h1>",
      rows: [
        ["Weby", "Statické weby a WordPress. Rýchle, na mieru, bez šablón.", false],
        ["Video", "Reels, strih a obsah, ktorý ľudia dopozerajú.", true],
        ["Grafika", "Plagáty, príspevky a vizuál, ktorý si zapamätajú.", false],
      ] as [string, string, boolean][],
      lead: "Mladé štúdio z Bratislavy. Weby, grafika, sociálne siete a video pre firmy, obchody a živnostníkov, ktorí nechcú vyzerať ako všetci ostatní.",
      mark: "Každý projekt od nuly.",
      cta: "Cenník →", cta2: "Pozrieť projekty ↓",
      meta: [["Stack", "Statický kód", "+ vlastný admin"], ["Overené", "88/100 v indexe EÚ", "web Fajnorky"], ["Pre koho", "Firmy, obchody", "a živnostníci"]],
    },
    work: {
      tag: '<ul class="projekty">', title: "Portfólio", note: "Výtlačky skutočných projektov. Čísla pri nich sú merané, nie odhadované.",
      problem: "Zadanie", solution: "Riešenie", numbers: "Výsledky", visit: "Navštíviť", more: "Ďalšie zábery",
      reelsTitle: "Najlepšie reels Fajnorky (videnia)", reelsNote: "Bežný reels mal desiatky tisíc videní.",
      source: "Zdroj: Hiperlink Digital, Webový index EÚ, november 2026, licencia CC BY 4.0. Index meria mobilnú úvodnú stránku v piatich oblastiach: rýchlosť, prístupnosť, technické SEO, zabezpečenie a súkromie, e-mail.",
      sourceHref: HIPERLINK, sourceLink: "Výsledky pre Slovensko ↗",
      award: "Zdieľané 2. miesto",
      agv: {
        kicker: "05 · 3D dizajn robota · záverečná práca · 2026", title: "AGV",
        lead: "Šasi autonómneho vozidla s LiDARom, navrhnuté v Autodesk Inventor Professional na 3D tlač. Šesťuholníkový, modulárny tvar a namiesto väčšiny skrutiek neodymové magnety, takže sa robot rozoberie za pár sekúnd.",
        head: "Šesťuholníkový dizajn",
        points: ["Efektívne rozloženie komponentov", "Modulárna konštrukcia", "Lepšie možnosti uchytenia", "Navrhnuté na 3D tlač", "Čistý vzhľad"],
        magnets: "Väčšinu skrutiek nahrádzajú neodymové magnety, takže sa robot dá rýchlo rozobrať a jednotlivé moduly vymeniť.",
        tool: "Autodesk Inventor Professional", layout: "Rozloženie komponentov", simple: "Navrhnuté pre jednoduchosť.",
        ascii: "agv.txt · ten istý robot, len zo znakov",
        alts: ["AGV robot spredu sprava, sivý kryt, oranžové bočnice s plástom a LiDAR navrchu", "AGV bez krytu: batérie, jednodoskový počítač, ovládač motorov a motory", "AGV zozadu s portmi počítača", "AGV zhora: ventilátor, LiDAR a vetracie otvory", "Spodok AGV verzie 3 s guľovým kolieskom", "AGV bez krytu na tmavom pozadí"],
      },
      fajnorka: {
        kicker: "01 · Web + Instagram vlastnej školy · 2023 – 2026",
        problem: "Projekt vznikol ešte počas štúdia na Fajnorke. Škola potrebovala web, v ktorom sa rýchlo zorientuje uchádzač, študent aj rodič, a Instagram, ktorý budú sledovať samotní študenti. Prácu zaplatila, no nebola to klasická zákazka: vznikla zvnútra, pre vlastnú školu.",
        solution: "Štúdio navrhlo a postavilo web s oddelenými časťami pre každú skupinu, sprievodcom výberu odboru, kalendárom a mapou. Na slabšom telefóne sa efekty samy vypnú. Od decembra 2023 do júna 2026 zároveň viedlo školský Instagram: reels, príspevky aj príbehy, natáčané priamo medzi spolužiakmi.",
        stats: [["88/100", "skóre webu vo Webovom indexe EÚ"], ["2.", "miesto (zdieľané) zo 45 stredných škôl na Slovensku"], ["3,4×", "viac sledovateľov, z ~370 na ~1 250"], ["1,6 mil.", "videní najlepšieho reelsu"]],
        tags: ["Dizajn", "Vývoj", "Výkonnostné režimy", "Instagram", "Reels"],
      },
      others: [
        { kicker: "02 · Web projektu Erasmus+ · 2026", text: "Projekt Erasmus+ s 11 školami zo 6 krajín. Mapa partnerov s filtrom, časová os a aktuality z Instagramu na jednom mieste.", tags: ["Dizajn", "Vývoj", "Mapa partnerov"] },
        { kicker: "03 · WordPress · 2025", text: "Firma so štyrmi remeslami: kovovýroba, elektro, gastro a fotografia. Každá divízia dostala vlastnú farbu a podstránku.", tags: ["Dizajn", "WordPress"] },
        { kicker: "04 · WordPress · 2025", text: "Web integrátora autonómnych vysokozdvižných vozíkov VisionNav pre sklady a výrobu.", tags: ["WordPress"] },
      ],
      alts: {
        fajnorka: ["Fajnorka: úvodná obrazovka s budovou školy", "Fajnorka: karty študijných odborov", "Fajnorka: čísla a hodnotenie INEKO", "Fajnorka: rozvrh, kalendár a krúžky", "Fajnorka: časté otázky", "Fajnorka: kontaktný formulár s maskotom", "Fajnorka: pätička s mapou"],
        erasmus: ["Erasmus Choices: úvodná obrazovka", "Erasmus Choices: partneri s mapou Európy", "Erasmus Choices: piliere projektu", "Erasmus Choices: časová os projektu", "Erasmus Choices: pätička"],
        aterna: ["Aterna Solutions: úvodná obrazovka", "Aterna Solutions: štyri divízie", "Aterna Solutions: postup spolupráce"],
        projectum: ["Projectum: úvodná obrazovka so skladom"],
      },
    },
    calc: {
      tag: '<form id="kalkulacka">', title: "Čo vás stojí pomalý web",
      sliders: ["Návštev webu za mesiac", "Priemerná objednávka", "Načítanie webu teraz"],
      src: "Prepočet podľa bežne uvádzaného pravidla: každá sekunda navyše uberie zhruba 7 % objednávok. Cieľ je 1,0 s, čo je bežný čas statického webu. Je to odhad, nie meranie vašej stránky.",
      yearly: "Ročne vám uniká približne", lost: "Stratené objednávky / mesiac", gain: "Zrýchlenie o", now: "Teraz", after: "Po prerobení", cta: "Chcem rýchlejší web →",
    },
    process: {
      tag: '<ol class="postup">', title: "Ako to prebieha", step: "Krok", out: "( Výstup )",
      steps: [
        ["Najprv príbeh", "Štúdio zistí, čím sa líšite, komu sa chcete páčiť a čo má web urobiť. Z toho vznikne štruktúra, obsah a smer dizajnu.", "Brief · štruktúra · smer dizajnu"],
        ["Potom dizajn a kód", "Vznikne dizajn, web (statický kód alebo WordPress) a podľa potreby grafika či video na siete. Rozpracované časti vidíte priebežne, nie až na konci.", "Dizajn · web · admin panel · obsah"],
        ["Spustenie", "Web ide von, dostanete krátke zaškolenie, ako meniť obsah, a štúdio ostáva k dispozícii aj po spustení.", "Spustenie · zaškolenie · podpora"],
      ] as [string, string, string][],
      foot: "( Typicky 2 – 4 týždne od briefu po spustenie )", footLink: "↓ Cenník",
    },
    pricing: {
      tag: '<div class="cennik">', title: "Poskladajte si to", lead: "Vyberte základ a doplnky. Cena aj termín sa rátajú hneď, bez čakania na ponuku.",
      base: "Základ", addons: "Doplnky", picked: "[✓] vybrané", from: "od", total: "Spolu od", term: "Termín", weeks: "týždňov", go: "Poslať dopyt →",
      bases: [
        { id: "stat", badge: "Štart", name: "Statický web", text: "Statický web na mieru: dizajn, responzivita, rýchlosť a základ SEO." },
        { id: "adm", badge: "Najčastejšie", name: "Web + admin panel", text: "Všetko zo statického webu plus vlastný admin panel. Obsah meníte sami a web ostane rýchly." },
        { id: "wp", badge: "WordPress", name: "WordPress", text: "Vlastná téma, nie kúpená šablóna. Keď treba pluginy alebo veľa obsahu." },
      ],
      addonNames: { blog: "Blog a aktuality", form: "Rezervačný formulár", foto: "Fotky na mieru", video: "Video na web", soc: "Správa sociálnych sietí" } as Record<string, string>,
      month: "/ mesiac",
      admKicker: "Výhoda štúdia", adm1: "Admin panel,", adm2: "ktorý nespomalí web.", admCta: "Ukázať admin →",
      msg: (n: string, a: string[], p: string, w: string) => `Mám záujem o: ${n}` + (a.length ? `\nDoplnky: ${a.join(", ")}` : "") + `\nOdhad z konfigurátora: ${p}, ${w}\n\n`,
    },
    about: {
      tag: '<section id="o-studiu">', title: "Kto za tým je",
      p1: "Kreatívne médiá vedie {name}. Štúdio tvoria dvaja študenti robotiky, IT a elektrotechniky z Bratislavy, ktorí kreslia, strihajú aj programujú. Žiadna agentúra s piatimi úrovňami schvaľovania: s klientom hovorí ten, kto projekt aj robí.",
      p2: "Štúdio rado skúša nové veci a nebojí sa ich. Nálepky na tomto webe sú ručne vystrihnuté z papiera a naskenované. Rovnaký prístup dostane každý klient: nič z hotovej šablóny, všetko s dôvodom.",
      stats: [["88", "zo 100 bodov pre web Fajnorky v indexe EÚ"], ["0", "šablón, každý projekt od nuly"], ["4", "zamerania: web, grafika, siete, video"]] as [string, string][],
      cells: [["Statické weby", "Čistý HTML, CSS a JS bez zbytočného balastu. Pobežia aj na starom telefóne."], ["Vlastný admin panel", "Obsah zmeníte sami, bez programátora a bez WordPressu."], ["Dizajn na mieru", "Každý projekt vychádza z klienta, nie zo šablóny."]] as [string, string][],
    },
    faq: {
      tag: '<dl class="faq">', title: "Skôr než napíšete",
      items: [
        ["S kým štúdio pracuje?", "S malými firmami, obchodmi, živnostníkmi a kreatívcami, ktorí chcú web a vizuál lepší ako konkurencia. Väčšina projektov začína statickým webom."],
        ["Ako dlho projekt trvá?", "Statický web zvyčajne 2 až 4 týždne podľa rozsahu. Termín sa dohodne hneď na začiatku."],
        ["Statický web alebo WordPress?", "Statický web je najrýchlejší a najjednoduchší, s admin panelom si obsah upravíte sami. WordPress má zmysel, keď potrebujete pluginy alebo veľa obsahu."],
        ["Čo treba na začiatok?", "Stačí formulár nižšie alebo e-mail. Nasleduje krátky hovor, ponuka a po odsúhlasení sa začína."],
        ["Čo sa deje po spustení?", "Dostanete zaškolenie, ako web spravovať, a štúdio ostáva k dispozícii pre otázky a drobné úpravy. Dlhodobá správa sa dá dohodnúť ako balík."],
        ["Koľko to stojí?", "Statický web od 590 €, web s admin panelom od 890 €, WordPress od 690 € a video či grafika od 90 € za kus. Presnú cenu dostanete v ponuke."],
      ] as [string, string][],
    },
    contact: {
      tag: '<form action="kontakt">', title: "Napíšte", name: "Meno", email: "E-mail", need: "Čo potrebujete", budget: "Rozpočet", message: "Správa", send: "Odoslať →",
      placeholder: "Pár viet o projekte, firme alebo nápade…",
      types: ["Statický web", "Web + admin panel", "WordPress", "Video a grafika"],
      budgets: ["do 500 €", "500 – 1 000 €", "1 000 – 2 500 €", "nad 2 500 €", "zatiaľ neviem"],
      opening: "Otváram e-mail… ak sa neotvorí, napíšte na hello@kreativnemedia.sk",
      subject: "Nový projekt",
    },
    sheet: {
      tag: "<!-- zvyšky z archu -->", title: "Zvyšné nálepky",
      lead: "Tieto sa na web nezmestili. Potiahnite ich kamkoľvek na stránku, nikto vám to nezakáže.",
      leadTouch: "Ťuknite na nálepku a nalepí sa niekde na stránku.",
      reset: "Odlepiť všetko ↺", left: "zostáva",
    },
    footer: {
      motto: ["Nenechajte sa", "podceniť."], top: "Späť hore",
      address: ["Oliver Zverko", "Bratislava", "↳ Slovensko"], navTitle: "Navigácia", followTitle: "Sledujte",
      registry: "Štúdio pre weby, grafiku, sociálne siete a video", mail: "hello@kreativnemedia.sk",
    },
    ascii: { img: "[ obrázok ]" },
  },

  en: {
    meta: {
      title: "Kreatívne médiá: websites, design, social media and video",
      description: "A young studio from Bratislava, Slovakia. Static websites, WordPress, graphic design, social media and video for local businesses, shops and freelancers.",
    },
    skip: "Skip to content",
    nav: { work: "Work", process: "Process", pricing: "Pricing", about: "Studio", contact: "Contact", write: "Get in touch →", dark: "Dark", light: "Light", theme: "Toggle light and dark mode", ascii: "ASCII", asciiLabel: "Toggle ASCII mode (the whole site in characters)", other: "SK", otherHref: "/", otherLabel: "Slovenská verzia" },
    wave: { phrases: ["KREATÍVNE MÉDIÁ", "STUDIO", "WEB VIDEO DESIGN", "OLIVER ZVERKO"], label: "Kreatívne médiá, a studio for websites, video and design. Click to switch the scene." },
    slug: ["KREATIVNE-MEDIA_WEB_v3.pdf", "Proof 1/1", "Bratislava", "C · M · Y · K · LIME"],
    hero: {
      tag: "<h1> # web / video / design </h1>",
      rows: [
        ["Web", "Static sites and WordPress. Fast, custom, no templates.", false],
        ["Video", "Reels, editing and content people watch to the end.", true],
        ["Design", "Posters, posts and visuals that stick.", false],
      ] as [string, string, boolean][],
      lead: "A young studio from Bratislava. Websites, design, social media and video for businesses, shops and freelancers who don't want to look like everyone else.",
      mark: "Every project from scratch.",
      cta: "Pricing →", cta2: "See the work ↓",
      meta: [["Stack", "Static code", "+ custom admin"], ["Verified", "88/100 in the EU index", "Fajnorka website"], ["For", "Businesses, shops", "and freelancers"]],
    },
    work: {
      tag: '<ul class="work">', title: "Work", note: "Proofs of real projects. The numbers next to them are measured, not estimated.",
      problem: "Brief", solution: "What the studio did", numbers: "Results", visit: "Visit", more: "More shots",
      reelsTitle: "Fajnorka's top reels (views)", reelsNote: "A typical reel got tens of thousands of views.",
      source: "Source: Hiperlink Digital, EU Web Index, November 2026, CC BY 4.0. The index measures the mobile homepage in five areas: speed, accessibility, technical SEO, security and privacy, e-mail.",
      sourceHref: HIPERLINK, sourceLink: "Results for Slovakia ↗",
      award: "Shared 2nd place",
      agv: {
        kicker: "05 · Robot 3D design · final-year thesis · 2026", title: "AGV",
        lead: "The chassis of an autonomous vehicle with a LiDAR, designed in Autodesk Inventor Professional for 3D printing. A hexagonal, modular body, with neodymium magnets instead of most screws, so the robot comes apart in seconds.",
        head: "Hexagonal design",
        points: ["Efficient component layout", "Modular construction", "Improved mounting options", "Designed for 3D printing", "Sleek look"],
        magnets: "Neodymium magnets replace most screws, so the robot comes apart fast and modules swap easily.",
        tool: "Autodesk Inventor Professional", layout: "Component layout", simple: "Designed for simplicity.",
        ascii: "agv.txt · the same robot, in characters",
        alts: ["AGV robot from the front right, grey cover, orange honeycomb side panels and a LiDAR on top", "AGV without its cover: batteries, single-board computer, motor driver and motors", "AGV from the rear showing the computer ports", "AGV from above: fan, LiDAR and vents", "Underside of AGV version 3 with the caster", "AGV without its cover on a dark background"],
      },
      fajnorka: {
        kicker: "01 · Website + Instagram for their own school · 2023 – 2026",
        problem: "This project started while the studio's founders were still students at Fajnorka. The school needed a website where applicants, students and parents find their way fast, and an Instagram that students actually follow. It was paid work, but not a classic client job: it was made from the inside, for their own school.",
        solution: "The studio designed and built a site with separate sections for each group, a study-programme guide, a calendar and a map. On weaker phones the effects switch off on their own. From December 2023 to June 2026 it also ran the school's Instagram: reels, posts and stories, shot right among classmates.",
        stats: [["88/100", "website score in the EU Web Index"], ["2nd", "place (shared) among 45 Slovak high schools"], ["3.4×", "more followers, from ~370 to ~1,250"], ["1.6M", "views on the best reel"]],
        tags: ["Design", "Development", "Performance modes", "Instagram", "Reels"],
      },
      others: [
        { kicker: "02 · Erasmus+ project website · 2026", text: "An Erasmus+ project with 11 schools from 6 countries. A filterable partner map, a timeline and Instagram news in one place.", tags: ["Design", "Development", "Partner map"] },
        { kicker: "03 · WordPress · 2025", text: "A company with four trades: metalwork, electrical, gastro and photography. Each division got its own colour and subpage.", tags: ["Design", "WordPress"] },
        { kicker: "04 · WordPress · 2025", text: "Website of an integrator of VisionNav autonomous forklifts for warehouses and manufacturing.", tags: ["WordPress"] },
      ],
      alts: {
        fajnorka: ["Fajnorka: homepage with the school building", "Fajnorka: study programme cards", "Fajnorka: numbers and INEKO rating", "Fajnorka: timetable, calendar and clubs", "Fajnorka: FAQ", "Fajnorka: contact form with the mascot", "Fajnorka: footer with map"],
        erasmus: ["Erasmus Choices: homepage", "Erasmus Choices: partners on a map of Europe", "Erasmus Choices: project pillars", "Erasmus Choices: project timeline", "Erasmus Choices: footer"],
        aterna: ["Aterna Solutions: homepage", "Aterna Solutions: four divisions", "Aterna Solutions: how they work"],
        projectum: ["Projectum: homepage with a warehouse"],
      },
    },
    calc: {
      tag: '<form id="calculator">', title: "What a slow website costs you",
      sliders: ["Monthly website visits", "Average order", "Current load time"],
      src: "Based on a commonly cited rule: every extra second costs roughly 7% of orders. The target is 1.0 s, a typical time for a static site. It's an estimate, not a measurement of your site.",
      yearly: "Roughly lost per year", lost: "Lost orders / month", gain: "Faster by", now: "Now", after: "After rebuild", cta: "I want a faster site →",
    },
    process: {
      tag: '<ol class="process">', title: "How it works", step: "Step", out: "( Output )",
      steps: [
        ["Story first", "The studio finds out what sets you apart, who you want to win over and what the site should do. That becomes the structure, the content and the design direction.", "Brief · structure · design direction"],
        ["Then design and code", "Design, the website (static code or WordPress) and, if needed, graphics or video for social media. You see work in progress along the way, not only at the end.", "Design · website · admin panel · content"],
        ["Launch", "The site goes live, you get a short walkthrough on editing content, and the studio stays around after launch.", "Launch · training · support"],
      ] as [string, string, string][],
      foot: "( Usually 2 – 4 weeks from brief to launch )", footLink: "↓ Pricing",
    },
    pricing: {
      tag: '<div class="pricing">', title: "Build your package", lead: "Pick a base and add-ons. Price and timeline update instantly, no waiting for a quote.",
      base: "Base", addons: "Add-ons", picked: "[✓] selected", from: "from", total: "Total from", term: "Timeline", weeks: "weeks", go: "Send enquiry →",
      bases: [
        { id: "stat", badge: "Start", name: "Static website", text: "A custom static site: design, responsive layout, speed and SEO basics." },
        { id: "adm", badge: "Most popular", name: "Website + admin panel", text: "Everything from the static site plus a custom admin panel. You edit the content, the site stays fast." },
        { id: "wp", badge: "WordPress", name: "WordPress", text: "A custom theme, not a bought template. For when you need plugins or lots of content." },
      ],
      addonNames: { blog: "Blog and news", form: "Booking form", foto: "Custom photos", video: "Video for the site", soc: "Social media management" } as Record<string, string>,
      month: "/ month",
      admKicker: "The studio's edge", adm1: "An admin panel", adm2: "that won't slow you down.", admCta: "Show me the admin →",
      msg: (n: string, a: string[], p: string, w: string) => `I'm interested in: ${n}` + (a.length ? `\nAdd-ons: ${a.join(", ")}` : "") + `\nConfigurator estimate: ${p}, ${w}\n\n`,
    },
    about: {
      tag: '<section id="studio">', title: "Who's behind it",
      p1: "Kreatívne médiá is run by {name}. The studio is two robotics, IT and electrical engineering students from Bratislava who draw, edit and code. No agency with five layers of sign-off: the person you talk to is the person doing the work.",
      p2: "The studio likes trying new things and isn't scared of them. The stickers on this site are hand-cut from paper and scanned. Every client gets the same approach: nothing off a template, everything for a reason.",
      stats: [["88", "out of 100 for the Fajnorka site in the EU index"], ["0", "templates, every project from scratch"], ["4", "disciplines: web, design, social, video"]] as [string, string][],
      cells: [["Static websites", "Clean HTML, CSS and JS with no bloat. They run even on an old phone."], ["Custom admin panel", "Edit the content yourself, no developer and no WordPress needed."], ["Custom design", "Every project starts from the client, not from a template."]] as [string, string][],
    },
    faq: {
      tag: '<dl class="faq">', title: "Before you write",
      items: [
        ["Who does the studio work with?", "Small businesses, shops, freelancers and creatives who want a website and visuals better than the competition. Most projects start with a static site."],
        ["How long does a project take?", "A static site usually takes 2 to 4 weeks depending on scope. The timeline is agreed at the start."],
        ["Static site or WordPress?", "A static site is the fastest and simplest, and with the admin panel you edit content yourself. WordPress makes sense when you need plugins or a lot of content."],
        ["What's needed to start?", "The form below or an e-mail. Then a short call, a quote, and work starts once you approve."],
        ["What happens after launch?", "You get a walkthrough on running the site, and the studio stays available for questions and small changes. Ongoing care can be agreed as a package."],
        ["How much does it cost?", "Static site from €590, site with admin panel from €890, WordPress from €690 and video or design from €90 per piece. You get the exact price in the quote."],
      ] as [string, string][],
    },
    contact: {
      tag: '<form action="contact">', title: "Write", name: "Name", email: "E-mail", need: "What you need", budget: "Budget", message: "Message", send: "Send →",
      placeholder: "A few lines about the project, the business or the idea…",
      types: ["Static website", "Website + admin panel", "WordPress", "Video and design"],
      budgets: ["under €500", "€500 – 1,000", "€1,000 – 2,500", "over €2,500", "not sure yet"],
      opening: "Opening your e-mail app… if nothing happens, write to hello@kreativnemedia.sk",
      subject: "New project",
    },
    sheet: {
      tag: "<!-- leftovers from the sheet -->", title: "Leftover stickers",
      lead: "These didn't fit on the site. Drag them anywhere on the page, nobody's stopping you.",
      leadTouch: "Tap a sticker and it lands somewhere on the page.",
      reset: "Peel everything off ↺", left: "left",
    },
    footer: {
      motto: ["Don't let them", "underestimate you."], top: "Back to top",
      address: ["Oliver Zverko", "Bratislava", "↳ Slovakia"], navTitle: "Navigation", followTitle: "Follow",
      registry: "Studio for websites, design, social media and video", mail: "hello@kreativnemedia.sk",
    },
    ascii: { img: "[ image ]" },
  },
};

export type Dict = (typeof dict)["sk"];
export const t = (lang: Lang): Dict => dict[lang] as Dict;
