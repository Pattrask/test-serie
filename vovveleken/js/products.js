/* ============================================================
   VovveLeken – produktdata och illustrationer
   ============================================================ */

const CATEGORIES = {
  tuggleksaker:       { name: "Tuggleksaker",          blurb: "Slitstarka favoriter" },
  aktiveringsleksaker:{ name: "Aktiveringsleksaker",   blurb: "Tränar nos och hjärna" },
  bollar:             { name: "Bollar",                 blurb: "För alla apportörer" },
  repleksaker:        { name: "Repleksaker",            blurb: "Dragkamp och lek" },
  mjukisdjur:         { name: "Mjukisdjur",             blurb: "Mysiga kompisar" },
  valpleksaker:       { name: "Leksaker för valpar",    blurb: "Snällt mot valptänder" }
};

const SIZE_LABELS = { liten: "Liten hund", mellan: "Mellanhund", stor: "Stor hund" };

const STOCK_LABELS = {
  in:  { text: "I lager", cls: "stock-in" },
  low: { text: "Få kvar i lager", cls: "stock-low" },
  out: { text: "Tillfälligt slut", cls: "stock-out" }
};

const PRODUCTS = [
  {
    id: "tuggbenet-rex",
    name: "Tuggbenet Rex",
    category: "tuggleksaker",
    price: 129,
    desc: "Slitstarkt tuggben i naturgummi som masserar tandköttet och håller käkarna sysselsatta – perfekt för hundar som älskar att tugga.",
    longDesc: "Tuggbenet Rex är tillverkat i 100 % naturgummi och framtaget för hundar som tuggar med stor entusiasm. Den räfflade ytan masserar tandköttet, motverkar tandsten och gör tuggstunden både nyttig och rolig. Tål tuffa tag och kan sköljas av under kranen.",
    sizes: ["mellan", "stor"],
    sizeText: "18 cm – passar mellanstora och stora hundar",
    material: "Naturgummi",
    materialTags: ["naturgummi"],
    stock: "in",
    rating: 4.8,
    reviews: 214,
    badges: ["bastsaljare"],
    art: "bone",
    artBg: "#fbe3ce"
  },
  {
    id: "godisgomman-gosta",
    name: "Godisgömman Gösta",
    category: "tuggleksaker",
    price: 159,
    desc: "Fyll med godis och låt hunden jobba! Rolig aktivering och belöning i ett – en riktig kundfavorit.",
    longDesc: "Godisgömman Gösta är den perfekta kombinationen av tuggleksak och hjärngympa. Fyll gummikonens hålighet med torrgodis eller leverpastej och låt hunden klura ut hur belöningen ska plockas fram. Studsar oberäkneligt och håller hunden sysselsatt länge – idealisk för hemmastunder eller när hunden behöver landa i lugn.",
    sizes: ["liten", "mellan", "stor"],
    sizeText: "Finns i storlek S–L – passar alla hundar",
    material: "Naturgummi",
    materialTags: ["naturgummi"],
    stock: "in",
    rating: 4.9,
    reviews: 327,
    badges: ["bastsaljare", "favorit"],
    art: "treatball",
    artBg: "#e4efd9"
  },
  {
    id: "aktiveringspusslet-einstein",
    name: "Aktiveringspusslet Einstein",
    category: "aktiveringsleksaker",
    price: 299,
    desc: "Nivåbaserat hundpussel med luckor och skjutreglage som utmanar hundens problemlösning.",
    longDesc: "Aktiveringspusslet Einstein är ett interaktivt hundpussel i nivå 2 där hunden får skjuta reglage och öppna luckor för att hitta gömda godbitar. Mental aktivering är lika viktigt som fysisk motion – tio minuter med Einstein tröttar ut hunden lika mycket som en lång promenad. Halkfri botten och tåligt, giftfritt material som torkas av med fuktig trasa.",
    sizes: ["liten", "mellan", "stor"],
    sizeText: "27 × 27 cm – passar alla hundar",
    material: "BPA-fri plast",
    materialTags: ["bpa-fri-plast"],
    stock: "in",
    rating: 4.7,
    reviews: 98,
    badges: ["nyhet"],
    art: "puzzle",
    artBg: "#fbe3ce"
  },
  {
    id: "nosmattan-freja",
    name: "Nosmattan Freja",
    category: "aktiveringsleksaker",
    price: 249,
    desc: "Mjuk nosarbetsmatta där du gömmer godis i fleeceremsorna – nosarbete som lugnar och stimulerar.",
    longDesc: "Nosmattan Freja förvandlar godisstunden till ett spännande sökuppdrag. Strö torrgodis bland de täta fleeceremsorna och låt hunden använda sitt fantastiska luktsinne. Nosarbete sänker stressnivån, bygger självförtroende och passar hundar i alla åldrar – från nyfikna valpar till lugna seniorer. Maskintvätt 30 grader.",
    sizes: ["liten", "mellan", "stor"],
    sizeText: "45 × 60 cm – passar alla hundar",
    material: "Fleece och polyester",
    materialTags: ["fleece"],
    stock: "low",
    rating: 4.9,
    reviews: 156,
    badges: ["favorit"],
    art: "snufflemat",
    artBg: "#e4efd9"
  },
  {
    id: "studsbollen-sigge",
    name: "Studsbollen Sigge",
    category: "bollar",
    price: 79,
    desc: "Klassisk apportboll i naturgummi med hög studs och räfflad yta för säkert grepp.",
    longDesc: "Studsbollen Sigge är bollen som aldrig tröttnar. Naturgummit ger en hög, livlig studs som väcker jaktlusten hos även den lataste soffhunden. Den räfflade ytan gör bollen lätt att gripa och bära – och skonsam mot tänderna. Flyter dessutom, så den klarar både badstranden och vattenpölen.",
    sizes: ["liten", "mellan"],
    sizeText: "Ø 6 cm – passar små och mellanstora hundar",
    material: "Naturgummi",
    materialTags: ["naturgummi"],
    stock: "in",
    rating: 4.6,
    reviews: 88,
    badges: ["bastsaljare"],
    art: "ball",
    artBg: "#e4efd9"
  },
  {
    id: "kastbollen-turbo",
    name: "Kastbollen Turbo med rep",
    category: "bollar",
    price: 119,
    desc: "Boll med flätat kastrep – släng den extra långt och gör apporteringen till en heldagsaktivitet.",
    longDesc: "Kastbollen Turbo kombinerar en tålig gummiboll med ett flätat bomullsrep som ger extra fart och längd i kastet. Repet gör den också perfekt för dragkamp och enkel att plocka upp utan kladdiga fingrar. En favorit på hundängen!",
    sizes: ["mellan", "stor"],
    sizeText: "Ø 7 cm, rep 30 cm – passar mellanstora och stora hundar",
    material: "Naturgummi och bomullsrep",
    materialTags: ["naturgummi", "bomullsrep"],
    stock: "in",
    rating: 4.7,
    reviews: 132,
    badges: [],
    art: "ropeball",
    artBg: "#fbe3ce"
  },
  {
    id: "flytbollen-splash",
    name: "Flytbollen Splash",
    category: "bollar",
    price: 99,
    desc: "Lätt boll som flyter högt i vattnet och syns tydligt – självklar följeslagare till badglada hundar.",
    longDesc: "Flytbollen Splash är gjord för hundar som älskar vatten. Det lätta, mjuka materialet flyter högt så att bollen är lätt att se och greppa, även i vågor. Den klarglada färgen syns på långt håll och materialet är snällt mot tänderna. Sommarens självklara badleksak!",
    sizes: ["liten", "mellan", "stor"],
    sizeText: "Ø 8 cm – passar alla hundar",
    material: "Flytande EVA-skum",
    materialTags: ["eva-skum"],
    stock: "out",
    rating: 4.5,
    reviews: 41,
    badges: ["nyhet"],
    art: "floatball",
    artBg: "#ddebe7"
  },
  {
    id: "dragkampsrepet-bruno",
    name: "Dragkampsrepet Bruno",
    category: "repleksaker",
    price: 99,
    desc: "Kraftigt flätat bomullsrep med dubbla knutar – byggt för hundar som älskar dragkamp.",
    longDesc: "Dragkampsrepet Bruno är flätat av kraftig bomull med rejäla knutar i båda ändar för säkert grepp – både för hand och käft. Dragkamp stärker banden mellan dig och din hund, och repets fibrer fungerar dessutom som tandtråd när hunden tuggar. Skaka, dra och låt leken börja!",
    sizes: ["mellan", "stor"],
    sizeText: "40 cm – passar mellanstora och stora hundar",
    material: "Bomullsrep",
    materialTags: ["bomullsrep"],
    stock: "in",
    rating: 4.7,
    reviews: 143,
    badges: ["bastsaljare"],
    art: "rope",
    artBg: "#e4efd9"
  },
  {
    id: "flatade-frasse",
    name: "Flätade Frasse",
    category: "repleksaker",
    price: 149,
    desc: "Tredubbelt flätad ring i bomull och gummi – rolig att kasta, dra och tugga på.",
    longDesc: "Flätade Frasse är en ringformad repleksak där mjukt bomullsrep flätas samman med tåliga gummidetaljer. Ringformen gör den enkel att apportera, perfekt för dragkamp mellan två hundar och skön att tugga på. En mångsidig leksak som håller länge.",
    sizes: ["liten", "mellan", "stor"],
    sizeText: "Ø 16 cm – passar alla hundar",
    material: "Bomullsrep och naturgummi",
    materialTags: ["bomullsrep", "naturgummi"],
    stock: "in",
    rating: 4.6,
    reviews: 67,
    badges: [],
    art: "braid",
    artBg: "#fbe3ce"
  },
  {
    id: "mjukisraven-rut",
    name: "Mjukisräven Rut",
    category: "mjukisdjur",
    price: 149,
    desc: "Gosig mjukisräv med pip i magen och prasslande öron – mysig lekkamrat och sovkompis.",
    longDesc: "Mjukisräven Rut blir snabbt hundens bästa vän. Den mjuka plyschen är skön att bära runt och sova mot, medan pipet i magen och de prasslande öronen väcker leklusten. Förstärkta sömmar och dubbla tyglager gör Rut mer hållbar än en vanlig mjukis. Maskintvätt 30 grader.",
    sizes: ["liten", "mellan"],
    sizeText: "28 cm – passar små och mellanstora hundar",
    material: "Plysch med förstärkta sömmar",
    materialTags: ["plysch"],
    stock: "in",
    rating: 4.8,
    reviews: 189,
    badges: ["favorit"],
    art: "fox",
    artBg: "#fbe3ce"
  },
  {
    id: "pipankan-agda",
    name: "Pipankan Agda",
    category: "mjukisdjur",
    price: 129,
    desc: "Klassisk pipande mjukisanka som får svansen att vifta – omöjlig att motstå.",
    longDesc: "Pipankan Agda är mjukisen som får varenda svans att vifta. Det inbyggda pipet triggar lekinstinkten, och den mjuka, slitstarka plyschen tål många glada kastlekar. Lagom stor att bära runt på, gömma och kasta – en tidlös favorit hos hundar i alla åldrar.",
    sizes: ["liten", "mellan"],
    sizeText: "22 cm – passar små och mellanstora hundar",
    material: "Plysch",
    materialTags: ["plysch"],
    stock: "in",
    rating: 4.5,
    reviews: 76,
    badges: [],
    art: "duck",
    artBg: "#e4efd9"
  },
  {
    id: "valpsetet-lilla-ludde",
    name: "Valpsetet Lilla Ludde",
    category: "valpleksaker",
    price: 199,
    desc: "Komplett startpaket för valpen: mjuk boll, litet rep och gosig mjukis i valpanpassad storlek.",
    longDesc: "Valpsetet Lilla Ludde innehåller allt din nya familjemedlem behöver för lek och utveckling: en mjuk liten boll, ett tunt bomullsrep anpassat för mjölktänder och en gosig mjukis att somna mot. Alla delar är gjorda i extra mjuka, säkra material och lagom små för valptassar och valpkäftar.",
    sizes: ["liten"],
    sizeText: "Valpstorlek – från 8 veckor",
    material: "Plysch, bomullsrep och naturgummi",
    materialTags: ["plysch", "bomullsrep", "naturgummi"],
    stock: "in",
    rating: 4.9,
    reviews: 241,
    badges: ["bastsaljare", "favorit"],
    art: "puppyset",
    artBg: "#e4efd9"
  },
  {
    id: "valpringen-bella",
    name: "Valpringen Bella",
    category: "valpleksaker",
    price: 89,
    desc: "Mjuk bitring som kyler och lindrar när valpen tappar tänderna – snäll mot ömma gommar.",
    longDesc: "Valpringen Bella är framtagen för perioden när valpen tappar mjölktänderna och behöver något skönt att bita i. Det mjuka gummit ger lagom motstånd utan att skada, och ringen kan läggas i kylskåpet för extra svalkande lindring. De knottriga ytorna masserar tandköttet där det kliar som mest.",
    sizes: ["liten"],
    sizeText: "Ø 11 cm – valpstorlek",
    material: "Mjukt naturgummi",
    materialTags: ["naturgummi"],
    stock: "in",
    rating: 4.7,
    reviews: 118,
    badges: ["nyhet"],
    art: "ring",
    artBg: "#fbe3ce"
  }
];

const MATERIAL_FILTERS = [
  { id: "naturgummi", label: "Naturgummi" },
  { id: "bomullsrep", label: "Bomullsrep" },
  { id: "plysch", label: "Plysch" },
  { id: "fleece", label: "Fleece" },
  { id: "bpa-fri-plast", label: "BPA-fri plast" },
  { id: "eva-skum", label: "EVA-skum" }
];

/* ------------------------------------------------------------
   Illustrationer (inline-SVG, lekfull flat-stil)
   ------------------------------------------------------------ */

function productArt(p, opts = {}) {
  const bg = p.artBg || "#f3ead7";
  const body = ART[p.art] ? ART[p.art]() : ART.ball();
  const label = opts.decorative ? 'aria-hidden="true"' : `role="img" aria-label="Illustration: ${p.name}"`;
  return `<svg viewBox="0 0 200 200" ${label} xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="88" fill="${bg}"/>
    ${body}
  </svg>`;
}

const ART = {
  bone: () => `
    <g>
      <path d="M64 84a16 16 0 0 1 14-8h44a16 16 0 0 1 14 8 16 16 0 1 1 0 32 16 16 0 0 1-14 8H78a16 16 0 0 1-14-8 16 16 0 1 1 0-32z" fill="#e8b072"/>
      <circle cx="62" cy="84" r="17" fill="#f0c48c"/>
      <circle cx="62" cy="116" r="17" fill="#f0c48c"/>
      <circle cx="138" cy="84" r="17" fill="#f0c48c"/>
      <circle cx="138" cy="116" r="17" fill="#f0c48c"/>
      <rect x="72" y="86" width="56" height="28" rx="14" fill="#f0c48c"/>
      <path d="M84 96h32" stroke="#d99a55" stroke-width="5" stroke-linecap="round"/>
      <path d="M90 106h20" stroke="#d99a55" stroke-width="5" stroke-linecap="round"/>
    </g>`,

  treatball: () => `
    <g>
      <path d="M100 48c26 0 40 20 40 44 0 30-16 50-40 50s-40-20-40-50c0-24 14-44 40-44z" fill="#e8762c"/>
      <path d="M100 48c26 0 40 20 40 44 0 6-1 12-2 17-24 8-52 8-76 0-1-5-2-11-2-17 0-24 14-44 40-44z" fill="#f0894a"/>
      <ellipse cx="100" cy="142" rx="18" ry="8" fill="#b95415"/>
      <circle cx="120" cy="160" r="7" fill="#8a5a34"/>
      <circle cx="138" cy="150" r="6" fill="#a56b3d"/>
      <circle cx="80" cy="162" r="6" fill="#8a5a34"/>
      <path d="M76 84c4-10 12-18 24-20" stroke="#fbe3ce" stroke-width="6" stroke-linecap="round" fill="none"/>
    </g>`,

  puzzle: () => `
    <g>
      <rect x="42" y="62" width="116" height="76" rx="18" fill="#6fa05e"/>
      <rect x="42" y="62" width="116" height="66" rx="18" fill="#7db06b"/>
      <rect x="56" y="78" width="40" height="16" rx="8" fill="#faf4e8"/>
      <circle cx="66" cy="86" r="6" fill="#e8762c"/>
      <rect x="104" y="78" width="40" height="16" rx="8" fill="#faf4e8"/>
      <circle cx="134" cy="86" r="6" fill="#e8762c"/>
      <rect x="56" y="102" width="88" height="16" rx="8" fill="#faf4e8"/>
      <circle cx="84" cy="110" r="6" fill="#8a5a34"/>
      <circle cx="112" cy="110" r="6" fill="#e8762c"/>
      <circle cx="152" cy="58" r="10" fill="#f0a93b"/>
      <circle cx="48" cy="52" r="6" fill="#e8762c"/>
    </g>`,

  snufflemat: () => `
    <g>
      <rect x="40" y="70" width="120" height="66" rx="16" fill="#7db06b"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
        const colors = ["#e8762c", "#faf4e8", "#f0a93b", "#7db06b"];
        const x = 50 + i * 13;
        return `<rect x="${x}" y="${62 + (i % 2) * 4}" width="9" height="26" rx="4.5" fill="${colors[i % 4]}"/>`;
      }).join("")}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
        const colors = ["#f0a93b", "#e8762c", "#faf4e8", "#5c8d50"];
        const x = 46 + i * 13;
        return `<rect x="${x}" y="${92 + (i % 2) * 5}" width="9" height="28" rx="4.5" fill="${colors[i % 4]}"/>`;
      }).join("")}
      <circle cx="70" cy="128" r="5" fill="#8a5a34"/>
      <circle cx="120" cy="124" r="5" fill="#8a5a34"/>
      <circle cx="146" cy="130" r="4" fill="#8a5a34"/>
    </g>`,

  ball: () => `
    <g>
      <circle cx="100" cy="100" r="48" fill="#e8762c"/>
      <path d="M56 84c28 14 60 14 88 0" stroke="#faf4e8" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M56 116c28-14 60-14 88 0" stroke="#faf4e8" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="82" cy="76" r="10" fill="#f5a06b" opacity="0.9"/>
      <path d="M156 66l8-8M162 84l10-4M146 54l4-10" stroke="#b9ac99" stroke-width="4" stroke-linecap="round"/>
    </g>`,

  ropeball: () => `
    <g>
      <path d="M118 118c14 14 22 30 18 44" stroke="#d9a05b" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M118 118c14 14 22 30 18 44" stroke="#f0c48c" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="10 10"/>
      <circle cx="140" cy="168" r="11" fill="#e8b072"/>
      <circle cx="94" cy="92" r="44" fill="#e8762c"/>
      <path d="M54 78c26 12 54 12 80 0" stroke="#faf4e8" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M54 106c26-12 54-12 80 0" stroke="#faf4e8" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="78" cy="70" r="9" fill="#f5a06b" opacity="0.9"/>
    </g>`,

  floatball: () => `
    <g>
      <path d="M34 138c12-10 32-10 44 0s32 10 44 0 32-10 44 0" stroke="#7fb5a6" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M42 158c12-10 32-10 44 0s32 10 44 0 24-8 36-2" stroke="#a3cabf" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="96" r="42" fill="#f0a93b"/>
      <path d="M62 84c24 12 52 12 76 0" stroke="#faf4e8" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="86" cy="76" r="9" fill="#f6c26e"/>
      <path d="M64 52l-6-8M136 52l6-8M100 42v-10" stroke="#7fb5a6" stroke-width="4" stroke-linecap="round"/>
    </g>`,

  rope: () => `
    <g>
      <circle cx="58" cy="140" r="20" fill="#e8b072"/>
      <circle cx="58" cy="140" r="12" fill="#f0c48c"/>
      <circle cx="142" cy="60" r="20" fill="#e8b072"/>
      <circle cx="142" cy="60" r="12" fill="#f0c48c"/>
      <path d="M70 128L130 72" stroke="#d9a05b" stroke-width="18" stroke-linecap="round"/>
      <path d="M70 128L130 72" stroke="#f0c48c" stroke-width="18" stroke-linecap="round" stroke-dasharray="12 12"/>
      <path d="M40 108l-10 4M46 168l-8 8M162 36l8-8M170 82l10-2" stroke="#b9ac99" stroke-width="4" stroke-linecap="round"/>
    </g>`,

  braid: () => `
    <g>
      <circle cx="100" cy="100" r="46" fill="none" stroke="#d9a05b" stroke-width="22"/>
      <circle cx="100" cy="100" r="46" fill="none" stroke="#f0c48c" stroke-width="22" stroke-dasharray="16 16"/>
      <circle cx="100" cy="100" r="46" fill="none" stroke="#7db06b" stroke-width="22" stroke-dasharray="8 40" stroke-dashoffset="8"/>
      <path d="M160 56l8-8M40 152l-8 8" stroke="#b9ac99" stroke-width="4" stroke-linecap="round"/>
    </g>`,

  fox: () => `
    <g>
      <path d="M56 66L80 88M144 66L120 88" fill="none"/>
      <path d="M54 60c14 2 24 8 30 18L62 92c-8-8-11-20-8-32z" fill="#c9571f"/>
      <path d="M146 60c-14 2-24 8-30 18l22 14c8-8 11-20 8-32z" fill="#c9571f"/>
      <path d="M100 68c30 0 48 20 48 42 0 24-20 38-48 38s-48-14-48-38c0-22 18-42 48-42z" fill="#e8762c"/>
      <path d="M100 106c12 0 22 8 22 20 0 14-10 22-22 22s-22-8-22-22c0-12 10-20 22-20z" fill="#faf4e8"/>
      <ellipse cx="100" cy="118" rx="9" ry="7" fill="#3b3228"/>
      <path d="M100 126v8M92 138c4 4 12 4 16 0" stroke="#3b3228" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M74 96c3-4 9-4 12 0M114 96c3-4 9-4 12 0" stroke="#3b3228" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="66" cy="112" r="7" fill="#f5a06b" opacity="0.8"/>
      <circle cx="134" cy="112" r="7" fill="#f5a06b" opacity="0.8"/>
    </g>`,

  duck: () => `
    <g>
      <ellipse cx="104" cy="124" rx="46" ry="32" fill="#f0c045"/>
      <path d="M64 116c-10-2-18-8-20-16 10-2 20 0 26 6" fill="#e8b02e"/>
      <circle cx="128" cy="84" r="26" fill="#f0c045"/>
      <path d="M150 84c10-2 18 2 22 8-6 6-16 8-24 4z" fill="#e8762c"/>
      <circle cx="130" cy="78" r="4.5" fill="#3b3228"/>
      <path d="M96 118c10-6 24-6 32 2" stroke="#e8b02e" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M58 152c30 10 62 10 92 0" stroke="#d9cbb2" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M164 58l8-6M170 74l10-2" stroke="#b9ac99" stroke-width="4" stroke-linecap="round"/>
    </g>`,

  puppyset: () => `
    <g>
      <rect x="52" y="92" width="96" height="62" rx="12" fill="#e8762c"/>
      <rect x="52" y="92" width="96" height="18" rx="9" fill="#cf5f17"/>
      <rect x="92" y="92" width="16" height="62" fill="#f0a93b"/>
      <circle cx="76" cy="76" r="16" fill="#7db06b"/>
      <path d="M62 70c8 6 20 6 28 0" stroke="#faf4e8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M112 64a10 10 0 0 1 10-8h6a10 10 0 0 1 10 8 9 9 0 1 1 0 18 10 10 0 0 1-10 8h-6a10 10 0 0 1-10-8 9 9 0 1 1 0-18z" fill="#f0c48c" transform="rotate(-14 125 73)"/>
      <path d="M44 60l-8-6M156 48l8-8M40 130l-10 2" stroke="#b9ac99" stroke-width="4" stroke-linecap="round"/>
    </g>`,

  ring: () => `
    <g>
      <circle cx="100" cy="100" r="44" fill="none" stroke="#7db06b" stroke-width="26"/>
      <circle cx="100" cy="56" r="7" fill="#a5c795"/>
      <circle cx="138" cy="78" r="7" fill="#a5c795"/>
      <circle cx="138" cy="122" r="7" fill="#a5c795"/>
      <circle cx="100" cy="144" r="7" fill="#a5c795"/>
      <circle cx="62" cy="122" r="7" fill="#a5c795"/>
      <circle cx="62" cy="78" r="7" fill="#a5c795"/>
      <path d="M158 46l8-8M170 100h12M42 46l-8-8" stroke="#b9ac99" stroke-width="4" stroke-linecap="round"/>
    </g>`
};

/* Kategori-ikoner till startsidans kategorirutor */
function categoryIcon(slug) {
  const wrap = (bg, inner) => `<svg viewBox="0 0 200 200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="88" fill="${bg}"/>${inner}</svg>`;
  switch (slug) {
    case "tuggleksaker": return wrap("#fbe3ce", ART.bone());
    case "aktiveringsleksaker": return wrap("#e4efd9", ART.puzzle());
    case "bollar": return wrap("#e4efd9", ART.ball());
    case "repleksaker": return wrap("#fbe3ce", ART.rope());
    case "mjukisdjur": return wrap("#fbe3ce", ART.fox());
    case "valpleksaker": return wrap("#e4efd9", ART.puppyset());
    default: return wrap("#f3ead7", ART.ball());
  }
}
