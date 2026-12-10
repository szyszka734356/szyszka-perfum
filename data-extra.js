// Dodatkowa baza perfum: Arabskie hity + bestsellery Notino i Douglas
const EXTRA_PERFUMES = [
  // === ARABSKIE PERFUMY ===
  {
    id: 'lattafa-khamrah-qahwa',
    name: 'Lattafa Khamrah Qahwa',
    brand: 'Lattafa',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 156.50,
    oldPrice: 174.50,
    discount: 10,
    mainStore: 'Notino',
    badge: 'ARABSKIE • KAWA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    arabic: true,
    image: 'images/lattafa-khamrah-qahwa.jpg',
    longevity: { hours: '10–12 godz.', percent: 95, projection: 'Bardzo mocna' },
    rating: 4.9,
    reviews: [
      { author: 'Patryk W.', date: '2 dni temu', rating: 5, text: 'Khamrah z nutą palonej kawy i kardamonu — mniej słodki, bardziej męski.' },
      { author: 'Kasia M.', date: 'tydzień temu', rating: 5, text: 'Trwałość kosmiczna, czuć na swetrze nawet po kilku dniach.' }
    ],
    notes: { top: 'Kardamon, Imbir, Cynamon', heart: 'Pralina, Kandyzowane owoce, Białe kwiaty', base: 'Kawa, Wanilia, Bób tonka, Benzoes, Piżmo' },
    bottle: { shape: 'square', glass: '#4a2b13', liquid: '#6b3e1b', cap: '#2b1c12', accent: '#e0b86b', label: 'QAHWA' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 156.50, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Khamrah%20Qahwa' },
      { store: 'Hebe', capacity: '100 ml', price: 169.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Khamrah%20Qahwa' },
      { store: 'Douglas', capacity: '100 ml', price: 174.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Khamrah%20Qahwa' }
    ]
  },
  {
    id: 'afnan-9pm',
    name: 'Afnan 9PM EDP',
    brand: 'Afnan',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 155.50,
    oldPrice: 199.00,
    discount: 22,
    mainStore: 'Notino',
    badge: 'ARABSKIE • IMPREZA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    arabic: true,
    image: 'images/afnan-9pm.jpg',
    longevity: { hours: '9–11 godz.', percent: 92, projection: 'Bardzo mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Jakub D.', date: 'wczoraj', rating: 5, text: 'Król imprez i klubów w stylu Ultra Male. Jabłko, cynamon i wanilia.' },
      { author: 'Dawid S.', date: '6 dni temu', rating: 5, text: 'W tej cenie na Notino nie ma lepszego wieczornego zapachu.' }
    ],
    notes: { top: 'Jabłko, Cynamon, Dzika lawenda, Bergamotka', heart: 'Kwiat pomarańczy, Konwalia', base: 'Wanilia, Bób tonka, Bursztyn, Paczula' },
    bottle: { shape: 'square', glass: '#14151a', liquid: '#0b0c10', cap: '#9ca3af', accent: '#e5e7eb', label: '9PM' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 155.50, url: 'https://www.notino.pl/search.asp?exps=Afnan%209PM%20EDP' },
      { store: 'Hebe', capacity: '100 ml', price: 168.00, url: 'https://www.hebe.pl/search?q=Afnan%209PM%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 173.00, url: 'https://www.douglas.pl/pl/search?q=Afnan%209PM%20EDP' }
    ]
  },
  {
    id: 'rasasi-hawas',
    name: 'Rasasi Hawas For Him',
    brand: 'Rasasi',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 113.50,
    oldPrice: 169.00,
    discount: 33,
    mainStore: 'Notino',
    badge: 'ARABSKIE • LATO',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    arabic: true,
    image: 'images/rasasi-hawas.jpg',
    longevity: { hours: '8–10 godz.', percent: 88, projection: 'Mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Mikołaj G.', date: '3 dni temu', rating: 5, text: 'Świeży, owocowo-wodny sztos ze śliwką. Trzyma jak szalony w upały.' },
      { author: 'Filip K.', date: '2 tyg. temu', rating: 5, text: 'Najbardziej komplementowany letni arab za lekko ponad stówkę.' }
    ],
    notes: { top: 'Jabłko, Bergamotka, Cytryna, Cynamon', heart: 'Nuty wodne, Śliwka, Kwiat pomarańczy, Kardamon', base: 'Ambra, Piżmo, Paczula, Drzewo z morza' },
    bottle: { shape: 'square', glass: '#6e5c82', liquid: '#8a75a1', cap: '#9ca3af', accent: '#e5e7eb', label: 'HAWAS' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 113.50, url: 'https://www.notino.pl/search.asp?exps=Rasasi%20Hawas%20For%20Him' },
      { store: 'Hebe', capacity: '100 ml', price: 123.00, url: 'https://www.hebe.pl/search?q=Rasasi%20Hawas%20For%20Him' },
      { store: 'Douglas', capacity: '100 ml', price: 126.00, url: 'https://www.douglas.pl/pl/search?q=Rasasi%20Hawas%20For%20Him' }
    ]
  },
  {
    id: 'afnan-turathi-blue',
    name: 'Afnan Turathi Blue',
    brand: 'Afnan',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 129.00,
    oldPrice: 169.00,
    discount: 24,
    mainStore: 'Notino',
    badge: 'ARABSKIE • CYTRUSY',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/afnan-turathi-blue.jpg',
    longevity: { hours: '7–9 godz.', percent: 82, projection: 'Dobra' },
    rating: 4.7,
    reviews: [
      { author: 'Bartek R.', date: '4 dni temu', rating: 5, text: 'Soczysty grejpfrut i ambroksan w stylu Bvlgari Tygar. Świetny na lato.' },
      { author: 'Kuba P.', date: 'tydzień temu', rating: 5, text: 'Piękny niebieski flakon i bardzo świeży zapach.' }
    ],
    notes: { top: 'Cytrusy, Grejpfrut', heart: 'Bursztyn, Nuty drzewne', base: 'Piżmo, Paczula, Przyprawy' },
    bottle: { shape: 'square', glass: '#1a3a6c', liquid: '#234e91', cap: '#d4af37', accent: '#f3d078', label: 'TURATHI' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 129.00, url: 'https://www.notino.pl/search.asp?exps=Afnan%20Turathi%20Blue' },
      { store: 'Hebe', capacity: '90 ml', price: 139.00, url: 'https://www.hebe.pl/search?q=Afnan%20Turathi%20Blue' },
      { store: 'Douglas', capacity: '90 ml', price: 143.00, url: 'https://www.douglas.pl/pl/search?q=Afnan%20Turathi%20Blue' }
    ]
  },
  {
    id: 'lattafa-fakhar-black',
    name: 'Lattafa Fakhar Black',
    brand: 'Lattafa',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 89.00,
    oldPrice: 129.00,
    discount: 31,
    mainStore: 'Notino',
    badge: 'ARABSKIE • BUDŻET',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/lattafa-fakhar-black.jpg',
    longevity: { hours: '6–8 godz.', percent: 75, projection: 'Umiarkowana' },
    rating: 4.6,
    reviews: [
      { author: 'Kamil Z.', date: '5 dni temu', rating: 5, text: 'Bardzo podobny do YSL Y EDP za mniej niż 90 zł!' },
      { author: 'Oskar T.', date: '2 tyg. temu', rating: 4, text: 'Świeży, jabłkowo-szałwiowy, idealny na co dzień.' }
    ],
    notes: { top: 'Jabłko, Bergamotka, Imbir', heart: 'Lawenda, Szałwia, Jagody jałowca, Geranium', base: 'Bób tonka, Drzewo bursztynowe, Cedr, Wetyweria' },
    bottle: { shape: 'cylinder', glass: '#1a1b1f', liquid: '#111214', cap: '#9ca3af', accent: '#e5e7eb', label: 'FAKHAR' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 89.00, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Fakhar%20Black' },
      { store: 'Hebe', capacity: '100 ml', price: 96.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Fakhar%20Black' },
      { store: 'Douglas', capacity: '100 ml', price: 99.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Fakhar%20Black' }
    ]
  },
  {
    id: 'lattafa-oud-for-glory',
    name: 'Lattafa Bade\'e Al Oud',
    brand: 'Lattafa',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 95.00,
    oldPrice: 139.00,
    discount: 32,
    mainStore: 'Hebe',
    badge: 'ARABSKIE • OUD',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/lattafa-oud-for-glory.jpg',
    longevity: { hours: '10–12 godz.', percent: 94, projection: 'Bardzo mocna' },
    rating: 4.7,
    reviews: [
      { author: 'Rafał K.', date: 'tydzień temu', rating: 5, text: 'Szafran, gałka muszkatołowa i agar — klimat Initio Oud for Greatness.' },
      { author: 'Marek L.', date: '3 tyg. temu', rating: 5, text: 'Mroczny, luksusowy i niesamowicie trwały.' }
    ],
    notes: { top: 'Szafran, Gałka muszkatołowa, Lawenda', heart: 'Agar (Oud), Paczula', base: 'Agar (Oud), Paczula, Piżmo' },
    bottle: { shape: 'square', glass: '#111214', liquid: '#09090b', cap: '#d4af37', accent: '#f3d078', label: 'OUD GLORY' },
    offers: [
      { store: 'Hebe', capacity: '100 ml', price: 95.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Bade%27e%20Al%20Oud' },
      { store: 'Notino', capacity: '100 ml', price: 103.00, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Bade%27e%20Al%20Oud' },
      { store: 'Douglas', capacity: '100 ml', price: 105.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Bade%27e%20Al%20Oud' }
    ]
  },
  {
    id: 'lattafa-eclaire',
    name: 'Lattafa Eclaire EDP',
    brand: 'Lattafa',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 129.00,
    oldPrice: 169.00,
    discount: 24,
    mainStore: 'Notino',
    badge: 'ARABSKIE • GOURMAND',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    arabic: true,
    image: 'images/lattafa-eclaire.jpg',
    longevity: { hours: '9–11 godz.', percent: 90, projection: 'Mocna' },
    rating: 4.9,
    reviews: [
      { author: 'Wiktoria P.', date: 'wczoraj', rating: 5, text: 'Karmel, mleko i wanilia — pachnie jak Bianco Latte za ułamek ceny!' },
      { author: 'Ola S.', date: '4 dni temu', rating: 5, text: 'Słodki deser w butelce, absolutny viral.' }
    ],
    notes: { top: 'Karmel, Mleko, Cukier', heart: 'Miód, Białe kwiaty', base: 'Wanilia, Pralina, Piżmo' },
    bottle: { shape: 'square', glass: '#d6bfa8', liquid: '#ebd7c3', cap: '#b58d67', accent: '#ffffff', label: 'ECLAIRE' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 129.00, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Eclaire%20EDP' },
      { store: 'Hebe', capacity: '100 ml', price: 139.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Eclaire%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 143.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Eclaire%20EDP' }
    ]
  },
  {
    id: 'armaf-cdn-untold',
    name: 'Armaf Club de Nuit Untold',
    brand: 'Armaf',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '105 ml',
    price: 159.00,
    oldPrice: 219.00,
    discount: 27,
    mainStore: 'Notino',
    badge: 'ARABSKIE • LUXURY',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/armaf-cdn-untold.jpg',
    longevity: { hours: '10–12 godz.', percent: 92, projection: 'Bardzo mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Julia N.', date: '3 dni temu', rating: 5, text: 'Najwierniejsza arabska interpretacja Baccarat Rouge 540, mega trwała.' },
      { author: 'Karol B.', date: '2 tyg. temu', rating: 5, text: 'Piękny opalizujący flakon i potężny ogon.' }
    ],
    notes: { top: 'Szafran, Jaśmin', heart: 'Drzewo bursztynowe, Ambra', base: 'Żywica jodłowa, Cedr' },
    bottle: { shape: 'square', glass: '#b8869b', liquid: '#d1a3b6', cap: '#d4af37', accent: '#ffffff', label: 'UNTOLD' },
    offers: [
      { store: 'Notino', capacity: '105 ml', price: 159.00, url: 'https://www.notino.pl/search.asp?exps=Armaf%20Club%20de%20Nuit%20Untold' },
      { store: 'Hebe', capacity: '105 ml', price: 172.00, url: 'https://www.hebe.pl/search?q=Armaf%20Club%20de%20Nuit%20Untold' },
      { store: 'Douglas', capacity: '105 ml', price: 176.00, url: 'https://www.douglas.pl/pl/search?q=Armaf%20Club%20de%20Nuit%20Untold' }
    ]
  },
  {
    id: 'armaf-odyssey-mandarin-sky',
    name: 'Armaf Odyssey Mandarin Sky',
    brand: 'Armaf',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 129.00,
    oldPrice: 169.00,
    discount: 24,
    mainStore: 'Notino',
    badge: 'ARABSKIE • KARMEL',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/armaf-mandarin-sky.jpg',
    longevity: { hours: '8–10 godz.', percent: 86, projection: 'Mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Szymon K.', date: '5 dni temu', rating: 5, text: 'Mandarynka i karmel w stylu JPG Scandal Pour Homme. Zbiera mnóstwo komplementów.' },
      { author: 'Natan G.', date: '2 tyg. temu', rating: 5, text: 'Słodki, energiczny i bardzo trwały.' }
    ],
    notes: { top: 'Mandarynka, Pomarańcza, Szafran, Szałwia', heart: 'Karmel, Bób tonka, Aksamitka', base: 'Ambroksan, Wetyweria, Cedr' },
    bottle: { shape: 'cylinder', glass: '#1a3b6e', liquid: '#245299', cap: '#f97316', accent: '#fdba74', label: 'ODYSSEY' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 129.00, url: 'https://www.notino.pl/search.asp?exps=Armaf%20Odyssey%20Mandarin%20Sky' },
      { store: 'Hebe', capacity: '100 ml', price: 139.00, url: 'https://www.hebe.pl/search?q=Armaf%20Odyssey%20Mandarin%20Sky' },
      { store: 'Douglas', capacity: '100 ml', price: 143.00, url: 'https://www.douglas.pl/pl/search?q=Armaf%20Odyssey%20Mandarin%20Sky' }
    ]
  },
  {
    id: 'afnan-supremacy-noi',
    name: 'Afnan Supremacy Not Only Intense',
    brand: 'Afnan',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '100 ml',
    price: 169.00,
    oldPrice: 229.00,
    discount: 26,
    mainStore: 'Notino',
    badge: 'ARABSKIE • BESTIA',
    seasons: ['Wiosna', 'Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/afnan-supremacy-noi.jpg',
    longevity: { hours: '10–12 godz.', percent: 94, projection: 'Bardzo mocna' },
    rating: 4.9,
    reviews: [
      { author: 'Tomasz B.', date: '3 dni temu', rating: 5, text: 'Czarna porzeczka, mech dębowy i ambra — lepszy niż wiele nisz za 1000 zł.' },
      { author: 'Adrian P.', date: 'tydzień temu', rating: 5, text: 'Ekstrakt o niesamowitej trwałości.' }
    ],
    notes: { top: 'Czarna porzeczka, Bergamotka, Jabłko', heart: 'Mech dębowy, Paczula, Lawenda', base: 'Ambra, Piżmo, Szafran' },
    bottle: { shape: 'square', glass: '#27272a', liquid: '#18181b', cap: '#111214', accent: '#d4d4d8', label: 'SNOI' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 169.00, url: 'https://www.notino.pl/search.asp?exps=Afnan%20Supremacy%20Not%20Only%20Intense' },
      { store: 'Hebe', capacity: '100 ml', price: 183.00, url: 'https://www.hebe.pl/search?q=Afnan%20Supremacy%20Not%20Only%20Intense' },
      { store: 'Douglas', capacity: '100 ml', price: 188.00, url: 'https://www.douglas.pl/pl/search?q=Afnan%20Supremacy%20Not%20Only%20Intense' }
    ]
  },
  {
    id: 'al-haramain-amber-oud-gold',
    name: 'Al Haramain Amber Oud Gold',
    brand: 'Al Haramain',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '120 ml',
    price: 219.00,
    oldPrice: 289.00,
    discount: 24,
    mainStore: 'Notino',
    badge: 'ARABSKIE • OWOCE',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/al-haramain-amber-oud-gold.jpg',
    longevity: { hours: '12+ godz.', percent: 98, projection: 'Atomowa' },
    rating: 4.8,
    reviews: [
      { author: 'Kacper R.', date: '4 dni temu', rating: 5, text: 'Najtrwalsze perfumy jakie miałem — melon, ananas i wanilia w stylu Erba Pura.' },
      { author: 'Maja K.', date: '2 tyg. temu', rating: 5, text: 'Jeden psik i czuć cały dzień.' }
    ],
    notes: { top: 'Bergamotka, Nuty zielone', heart: 'Melon, Ananas, Nuty słodkie, Bursztyn', base: 'Piżmo, Wanilia, Nuty drzewne' },
    bottle: { shape: 'square', glass: '#b5892e', liquid: '#d4a644', cap: '#111214', accent: '#fef08a', label: 'AMBER OUD' },
    offers: [
      { store: 'Notino', capacity: '120 ml', price: 219.00, url: 'https://www.notino.pl/search.asp?exps=Al%20Haramain%20Amber%20Oud%20Gold' },
      { store: 'Hebe', capacity: '120 ml', price: 237.00, url: 'https://www.hebe.pl/search?q=Al%20Haramain%20Amber%20Oud%20Gold' },
      { store: 'Douglas', capacity: '120 ml', price: 243.00, url: 'https://www.douglas.pl/pl/search?q=Al%20Haramain%20Amber%20Oud%20Gold' }
    ]
  },
  {
    id: 'lattafa-nebras',
    name: 'Lattafa Nebras EDP',
    brand: 'Lattafa',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 119.00,
    oldPrice: 159.00,
    discount: 25,
    mainStore: 'Hebe',
    badge: 'ARABSKIE • KAKAO',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: false,
    arabic: true,
    image: 'images/lattafa-nebras.jpg',
    longevity: { hours: '8–10 godz.', percent: 85, projection: 'Mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Zuzia W.', date: '5 dni temu', rating: 5, text: 'Czerwone jagody, kakao i wanilia — bardzo zbliżony do Billie Eilish.' },
      { author: 'Natalia G.', date: '2 tyg. temu', rating: 5, text: 'Ciepły, czekoladowo-waniliowy otulacz.' }
    ],
    notes: { top: 'Czerwone jagody, Mandarynka', heart: 'Wanilia, Kakao, Róża', base: 'Cukier, Bób tonka, Bursztyn, Piżmo' },
    bottle: { shape: 'square', glass: '#1a1a1d', liquid: '#0f0f12', cap: '#d4af37', accent: '#f3d078', label: 'NEBRAS' },
    offers: [
      { store: 'Hebe', capacity: '100 ml', price: 119.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Nebras%20EDP' },
      { store: 'Notino', capacity: '100 ml', price: 129.00, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Nebras%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 132.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Nebras%20EDP' }
    ]
  },

  // === DODATKOWE HITY NOTINO & DOUGLAS ===
  {
    id: 'dior-homme-intense',
    name: 'Dior Homme Intense EDP',
    brand: 'Dior',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 372.00,
    oldPrice: 469.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'ZIMA • IRYS',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/dior-homme-intense.jpg',
    longevity: { hours: '9–11 godz.', percent: 90, projection: 'Dobra / Mocna' },
    rating: 4.9,
    reviews: [
      { author: 'Mateusz R.', date: 'wczoraj', rating: 5, text: 'Pudrowy irys, ambrette i cedr — absolutne arcydzieło elegancji.' },
      { author: 'Piotr K.', date: 'tydzień temu', rating: 5, text: 'Najlepszy męski zapach do garnituru na wieczór.' }
    ],
    notes: { top: 'Lawenda', heart: 'Irys, Ambrette (piżmian właściwy), Gruszka', base: 'Cedr Virginia, Wetyweria' },
    bottle: { shape: 'square', glass: '#3b2416', liquid: '#54331f', cap: '#111214', accent: '#e5c185', label: 'HOMME' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 372.00, url: 'https://www.notino.pl/search.asp?exps=Dior%20Homme%20Intense%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 402.00, url: 'https://www.douglas.pl/pl/search?q=Dior%20Homme%20Intense%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 413.00, url: 'https://www.sephora.pl/search?q=Dior%20Homme%20Intense%20EDP' }
    ]
  },
  {
    id: 'hermes-terre-dhermes',
    name: 'Terre d\'Hermès EDT',
    brand: 'Hermès',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 359.00,
    oldPrice: 449.00,
    discount: 20,
    mainStore: 'Notino',
    badge: 'WIOSNA • JESIEŃ',
    seasons: ['Wiosna', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: true,
    niche: false,
    image: 'images/terre-dhermes.jpg',
    longevity: { hours: '7–9 godz.', percent: 82, projection: 'Dobra' },
    rating: 4.9,
    reviews: [
      { author: 'Grzegorz M.', date: '3 dni temu', rating: 5, text: 'Gorzka pomarańcza, krzemień i wetyweria. Klasa sama w sobie.' },
      { author: 'Michał S.', date: '2 tyg. temu', rating: 5, text: 'Dojrzały, męski klasyk na każdą okazję.' }
    ],
    notes: { top: 'Pomarańcza, Grejpfrut', heart: 'Pieprz, Pelargonia, Krzemień', base: 'Wetyweria, Cedr, Paczula, Benzoes' },
    bottle: { shape: 'square', glass: '#a86428', liquid: '#cc7b33', cap: '#111214', accent: '#f3d078', label: 'HERMES' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 359.00, url: 'https://www.notino.pl/search.asp?exps=Terre%20d%27Herm%C3%A8s%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 388.00, url: 'https://www.douglas.pl/pl/search?q=Terre%20d%27Herm%C3%A8s%20EDT' },
      { store: 'Sephora', capacity: '100 ml', price: 398.00, url: 'https://www.sephora.pl/search?q=Terre%20d%27Herm%C3%A8s%20EDT' }
    ]
  },
  {
    id: 'tom-ford-ombre-leather',
    name: 'Tom Ford Ombré Leather',
    brand: 'Tom Ford',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 649.00,
    oldPrice: 789.00,
    discount: 18,
    mainStore: 'Douglas',
    badge: 'JESIEŃ • SKÓRA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/tom-ford-ombre-leather.jpg',
    longevity: { hours: '9–11 godz.', percent: 90, projection: 'Mocna' },
    rating: 4.9,
    reviews: [
      { author: 'Konrad B.', date: '4 dni temu', rating: 5, text: 'Czarna skóra, kardamon i jaśmin. Pachnie jak nowa skórzana kurtka.' },
      { author: 'Adam W.', date: '3 tyg. temu', rating: 5, text: 'Najbardziej noszalny skórzany zapach na rynku.' }
    ],
    notes: { top: 'Kardamon', heart: 'Skóra, Jaśmin wielkolistny', base: 'Bursztyn, Mech, Paczula' },
    bottle: { shape: 'cylinder', glass: '#141518', liquid: '#09090b', cap: '#0a0a0c', accent: '#e5e7eb', label: 'OMBRE' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 649.00, url: 'https://www.douglas.pl/pl/search?q=Tom%20Ford%20Ombr%C3%A9%20Leather' },
      { store: 'Sephora', capacity: '100 ml', price: 701.00, url: 'https://www.sephora.pl/search?q=Tom%20Ford%20Ombr%C3%A9%20Leather' },
      { store: 'Notino', capacity: '100 ml', price: 720.00, url: 'https://www.notino.pl/search.asp?exps=Tom%20Ford%20Ombr%C3%A9%20Leather' }
    ]
  },
  {
    id: 'tom-ford-tobacco-vanille',
    name: 'Tom Ford Tobacco Vanille',
    brand: 'Tom Ford',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '50 ml',
    price: 949.00,
    oldPrice: null,
    discount: null,
    mainStore: 'Sephora',
    badge: 'NISZA • ZIMA',
    seasons: ['Zima', 'Jesień'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/tom-ford-tobacco-vanille.jpg',
    longevity: { hours: '10–12 godz.', percent: 95, projection: 'Bardzo mocna' },
    rating: 4.9,
    reviews: [
      { author: 'Kamil G.', date: '5 dni temu', rating: 5, text: 'Liść tytoniu, suszone owoce, kakao i wanilia. Król zimy.' },
      { author: 'Julia D.', date: 'miesiąc temu', rating: 5, text: 'Niesamowicie bogaty i otulający.' }
    ],
    notes: { top: 'Liść tytoniu, Przyprawy', heart: 'Wanilia, Kakao, Bób tonka, Kwiat tytoniu', base: 'Suszone owoce, Nuty drzewne' },
    bottle: { shape: 'square', glass: '#2b1d14', liquid: '#3d281c', cap: '#1a120d', accent: '#d4af37', label: 'TOBACCO' },
    offers: [
      { store: 'Sephora', capacity: '50 ml', price: 949.00, url: 'https://www.sephora.pl/search?q=Tom%20Ford%20Tobacco%20Vanille' },
      { store: 'Douglas', capacity: '50 ml', price: 1025.00, url: 'https://www.douglas.pl/pl/search?q=Tom%20Ford%20Tobacco%20Vanille' },
      { store: 'Notino', capacity: '50 ml', price: 1053.00, url: 'https://www.notino.pl/search.asp?exps=Tom%20Ford%20Tobacco%20Vanille' }
    ]
  },
  {
    id: 'guerlain-lhomme-ideal-edp',
    name: 'Guerlain L\'Homme Idéal EDP',
    brand: 'Guerlain',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 349.00,
    oldPrice: 439.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'JESIEŃ • WIŚNIA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/guerlain-lhomme-ideal-edp.jpg',
    longevity: { hours: '8–10 godz.', percent: 85, projection: 'Dobra' },
    rating: 4.9,
    reviews: [
      { author: 'Wojtek K.', date: '4 dni temu', rating: 5, text: 'Wiśnia, migdał, skóra i kadzidło. Najlepszy zapach na randkę.' },
      { author: 'Marek P.', date: '2 tyg. temu', rating: 5, text: 'Francuska perfekcja w każdym calu.' }
    ],
    notes: { top: 'Migdał, Przyprawy, Lawenda, Bergamotka', heart: 'Wiśnia, Wanilia, Kadzidło, Róża', base: 'Skóra, Bób tonka, Drzewo sandałowe' },
    bottle: { shape: 'square', glass: '#753428', liquid: '#994333', cap: '#141518', accent: '#e5e7eb', label: 'IDEAL' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 349.00, url: 'https://www.notino.pl/search.asp?exps=Guerlain%20L%27Homme%20Id%C3%A9al%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 377.00, url: 'https://www.douglas.pl/pl/search?q=Guerlain%20L%27Homme%20Id%C3%A9al%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 387.00, url: 'https://www.sephora.pl/search?q=Guerlain%20L%27Homme%20Id%C3%A9al%20EDP' }
    ]
  },
  {
    id: 'chanel-chance-eau-tendre',
    name: 'Chanel Chance Eau Tendre',
    brand: 'Chanel',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 579.00,
    oldPrice: null,
    discount: null,
    mainStore: 'Douglas',
    badge: 'WIOSNA • LATO',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: true,
    niche: false,
    image: 'images/chanel-chance-eau-tendre.jpg',
    longevity: { hours: '7–8 godz.', percent: 78, projection: 'Umiarkowana' },
    rating: 4.9,
    reviews: [
      { author: 'Ania W.', date: '2 dni temu', rating: 5, text: 'Pigwa, grejpfrut i jaśmin — lekki, radosny i bardzo elegancki.' },
      { author: 'Karolina B.', date: 'tydzień temu', rating: 5, text: 'Mój ulubiony zapach na wiosnę i lato.' }
    ],
    notes: { top: 'Pigwa, Grejpfrut', heart: 'Róża, Jaśmin', base: 'Białe piżmo' },
    bottle: { shape: 'cylinder', glass: '#d99aa8', liquid: '#ebb4c0', cap: '#e5e7eb', accent: '#ffffff', label: 'CHANCE' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 579.00, url: 'https://www.douglas.pl/pl/search?q=Chanel%20Chance%20Eau%20Tendre' },
      { store: 'Sephora', capacity: '100 ml', price: 625.00, url: 'https://www.sephora.pl/search?q=Chanel%20Chance%20Eau%20Tendre' },
      { store: 'Notino', capacity: '100 ml', price: 643.00, url: 'https://www.notino.pl/search.asp?exps=Chanel%20Chance%20Eau%20Tendre' }
    ]
  },
  {
    id: 'givenchy-linterdit-edp',
    name: 'Givenchy L\'Interdit EDP',
    brand: 'Givenchy',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '80 ml',
    price: 369.00,
    oldPrice: 469.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'JESIEŃ • WIECZÓR',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/givenchy-linterdit.jpg',
    longevity: { hours: '8–10 godz.', percent: 86, projection: 'Mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Dominika K.', date: 'wczoraj', rating: 5, text: 'Białe kwiaty przełamane paczulą i wetywerią. Bardzo zmysłowy.' },
      { author: 'Ewa S.', date: '2 tyg. temu', rating: 5, text: 'Utrzymuje się cały dzień i zbiera mnóstwo pytań.' }
    ],
    notes: { top: 'Gruszka, Bergamotka', heart: 'Tuberoza, Kwiat pomarańczy, Jaśmin wielkolistny', base: 'Paczula, Wanilia, Ambroksan, Wetyweria' },
    bottle: { shape: 'square', glass: '#c98888', liquid: '#df9e9e', cap: '#111214', accent: '#ffffff', label: 'LINTERDIT' },
    offers: [
      { store: 'Notino', capacity: '80 ml', price: 369.00, url: 'https://www.notino.pl/search.asp?exps=Givenchy%20L%27Interdit%20EDP' },
      { store: 'Douglas', capacity: '80 ml', price: 399.00, url: 'https://www.douglas.pl/pl/search?q=Givenchy%20L%27Interdit%20EDP' },
      { store: 'Sephora', capacity: '80 ml', price: 410.00, url: 'https://www.sephora.pl/search?q=Givenchy%20L%27Interdit%20EDP' }
    ]
  },
  {
    id: 'burberry-goddess-edp',
    name: 'Burberry Goddess EDP',
    brand: 'Burberry',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 429.00,
    oldPrice: 529.00,
    discount: 19,
    mainStore: 'Douglas',
    badge: 'JESIEŃ • WANILIA',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/burberry-goddess.jpg',
    longevity: { hours: '8–9 godz.', percent: 84, projection: 'Dobra' },
    rating: 4.9,
    reviews: [
      { author: 'Marta P.', date: '3 dni temu', rating: 5, text: 'Trzy rodzaje wanilii z lawendą — najpiękniejsza wanilia ostatnich lat.' },
      { author: 'Zofia R.', date: 'tydzień temu', rating: 5, text: 'Ciepły, kremowy i niezwykle elegancki.' }
    ],
    notes: { top: 'Wanilia, Lawenda, Kakao, Imbir', heart: 'Kawior waniliowy', base: 'Absolut wanilii' },
    bottle: { shape: 'square', glass: '#b58d50', liquid: '#cfa86b', cap: '#d4af37', accent: '#fef08a', label: 'GODDESS' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 429.00, url: 'https://www.douglas.pl/pl/search?q=Burberry%20Goddess%20EDP' },
      { store: 'Notino', capacity: '100 ml', price: 463.00, url: 'https://www.notino.pl/search.asp?exps=Burberry%20Goddess%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 476.00, url: 'https://www.sephora.pl/search?q=Burberry%20Goddess%20EDP' }
    ]
  },
  {
    id: 'jpg-scandal-edp',
    name: 'Jean Paul Gaultier Scandal',
    brand: 'Jean Paul Gaultier',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '80 ml',
    price: 379.00,
    oldPrice: 469.00,
    discount: 19,
    mainStore: 'Notino',
    badge: 'ZIMA • MIÓD',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/jpg-scandal.jpg',
    longevity: { hours: '9–11 godz.', percent: 90, projection: 'Bardzo mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Klaudia M.', date: '4 dni temu', rating: 5, text: 'Miód, czerwona pomarańcza i karmel — słodki i niesamowicie trwały.' },
      { author: 'Paulina Z.', date: '2 tyg. temu', rating: 5, text: 'Idealny na wieczór, zostawia długi ogon.' }
    ],
    notes: { top: 'Czerwona pomarańcza, Mandarynka', heart: 'Miód, Gardenia, Kwiat pomarańczy, Jaśmin', base: 'Wosk pszczeli, Karmel, Paczula, Lukrecja' },
    bottle: { shape: 'cylinder', glass: '#c97b88', liquid: '#df919e', cap: '#d4af37', accent: '#fef08a', label: 'SCANDAL' },
    offers: [
      { store: 'Notino', capacity: '80 ml', price: 379.00, url: 'https://www.notino.pl/search.asp?exps=Jean%20Paul%20Gaultier%20Scandal' },
      { store: 'Douglas', capacity: '80 ml', price: 409.00, url: 'https://www.douglas.pl/pl/search?q=Jean%20Paul%20Gaultier%20Scandal' },
      { store: 'Sephora', capacity: '80 ml', price: 421.00, url: 'https://www.sephora.pl/search?q=Jean%20Paul%20Gaultier%20Scandal' }
    ]
  },
  {
    id: 'paco-rabanne-phantom',
    name: 'Rabanne Phantom EDT',
    brand: 'Rabanne',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 299.00,
    oldPrice: 389.00,
    discount: 23,
    mainStore: 'Rossmann',
    badge: 'CAŁOROCZNE',
    seasons: ['Wiosna', 'Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/paco-phantom.jpg',
    longevity: { hours: '7–9 godz.', percent: 80, projection: 'Dobra' },
    rating: 4.6,
    reviews: [
      { author: 'Igor S.', date: '5 dni temu', rating: 5, text: 'Cytryna, lawenda i kremowa wanilia w kultowym flakonie robota.' },
      { author: 'Bartek W.', date: '3 tyg. temu', rating: 4, text: 'Bardzo nowoczesny, słodko-świeży zapach.' }
    ],
    notes: { top: 'Lawenda, Skórka cytryny, Cytryna Amalfi', heart: 'Lawenda, Dym, Jabłko, Nuty ziemiste, Paczula', base: 'Wanilia, Lawenda, Wetyweria' },
    bottle: { shape: 'cylinder', glass: '#6b7280', liquid: '#9ca3af', cap: '#111214', accent: '#f3f4f6', label: 'PHANTOM' },
    offers: [
      { store: 'Rossmann', capacity: '100 ml', price: 299.00, url: 'https://www.rossmann.pl/szukaj?Search=Rabanne%20Phantom%20EDT' },
      { store: 'Notino', capacity: '100 ml', price: 323.00, url: 'https://www.notino.pl/search.asp?exps=Rabanne%20Phantom%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 332.00, url: 'https://www.douglas.pl/pl/search?q=Rabanne%20Phantom%20EDT' }
    ]
  },
  {
    id: 'maison-margiela-by-the-fireplace',
    name: 'Replica By the Fireplace',
    brand: 'Maison Margiela',
    gender: 'Unisex',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 449.00,
    oldPrice: 549.00,
    discount: 18,
    mainStore: 'Notino',
    badge: 'ZIMA • KOMINEK',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: false,
    niche: true,
    image: 'images/margiela-fireplace.jpg',
    longevity: { hours: '8–10 godz.', percent: 84, projection: 'Dobra' },
    rating: 4.9,
    reviews: [
      { author: 'Wiktor K.', date: '3 dni temu', rating: 5, text: 'Prażone kasztany, dym z kominka i wanilia. Najbardziej klimatyczny zapach na zimę.' },
      { author: 'Zuzia M.', date: '2 tyg. temu', rating: 5, text: 'Dosłownie jak wieczór pod kocem przy kominku.' }
    ],
    notes: { top: 'Goździki, Różowy pieprz, Kwiat pomarańczy', heart: 'Kasztan, Drzewo gwajakowe, Jałowiec', base: 'Wanilia, Balsam peruwiański, Kaszmeran' },
    bottle: { shape: 'cylinder', glass: '#8a5228', liquid: '#a86736', cap: '#d1d5db', accent: '#f8fafc', label: 'REPLICA' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 449.00, url: 'https://www.notino.pl/search.asp?exps=Replica%20By%20the%20Fireplace' },
      { store: 'Douglas', capacity: '100 ml', price: 485.00, url: 'https://www.douglas.pl/pl/search?q=Replica%20By%20the%20Fireplace' },
      { store: 'Sephora', capacity: '100 ml', price: 498.00, url: 'https://www.sephora.pl/search?q=Replica%20By%20the%20Fireplace' }
    ]
  },
  {
    id: 'maison-margiela-jazz-club',
    name: 'Replica Jazz Club',
    brand: 'Maison Margiela',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 439.00,
    oldPrice: 549.00,
    discount: 20,
    mainStore: 'Notino',
    badge: 'JESIEŃ • RUM',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/margiela-jazz-club.jpg',
    longevity: { hours: '8–9 godz.', percent: 82, projection: 'Dobra' },
    rating: 4.9,
    reviews: [
      { author: 'Paweł Z.', date: '4 dni temu', rating: 5, text: 'Rum, tytoń i wanilia — elegancki wieczorowy klasyk.' },
      { author: 'Oskar L.', date: '3 tyg. temu', rating: 5, text: 'Pachnie jak ekskluzywny klub jazzowy z dobrym koktajlem.' }
    ],
    notes: { top: 'Różowy pieprz, Neroli, Cytryna', heart: 'Rum, Olejek z wetywerii jawajskiej, Szałwia', base: 'Liść tytoniu, Laska wanilii, Styraks' },
    bottle: { shape: 'cylinder', glass: '#9e6224', liquid: '#bd762d', cap: '#d1d5db', accent: '#f8fafc', label: 'JAZZ CLUB' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 439.00, url: 'https://www.notino.pl/search.asp?exps=Replica%20Jazz%20Club' },
      { store: 'Douglas', capacity: '100 ml', price: 474.00, url: 'https://www.douglas.pl/pl/search?q=Replica%20Jazz%20Club' },
      { store: 'Sephora', capacity: '100 ml', price: 487.00, url: 'https://www.sephora.pl/search?q=Replica%20Jazz%20Club' }
    ]
  },
  {
    id: 'mancera-cedrat-boise',
    name: 'Mancera Cedrat Boise EDP',
    brand: 'Mancera',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '120 ml',
    price: 369.00,
    oldPrice: 469.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'NISZA • CAŁOROCZNE',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/mancera-cedrat-boise.jpg',
    longevity: { hours: '9–11 godz.', percent: 90, projection: 'Mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Radek P.', date: '3 dni temu', rating: 5, text: 'Sycylijska cytryna, czarna porzeczka i skóra — świetna nisza w rozsądnej cenie.' },
      { author: 'Kuba K.', date: '2 tyg. temu', rating: 5, text: 'Bardzo uniwersalny, flakon 120 ml wystarcza na lata.' }
    ],
    notes: { top: 'Sycylijska cytryna, Czarna porzeczka, Bergamotka, Przyprawy', heart: 'Nuty owocowe, Liść paczuli, Jaśmin wodny', base: 'Cedr, Skóra, Drzewo sandałowe, Wanilia, Białe piżmo' },
    bottle: { shape: 'cylinder', glass: '#9e8442', liquid: '#bfa054', cap: '#d4af37', accent: '#fef08a', label: 'CEDRAT' },
    offers: [
      { store: 'Notino', capacity: '120 ml', price: 369.00, url: 'https://www.notino.pl/search.asp?exps=Mancera%20Cedrat%20Boise%20EDP' },
      { store: 'Douglas', capacity: '120 ml', price: 399.00, url: 'https://www.douglas.pl/pl/search?q=Mancera%20Cedrat%20Boise%20EDP' },
      { store: 'Sephora', capacity: '120 ml', price: 410.00, url: 'https://www.sephora.pl/search?q=Mancera%20Cedrat%20Boise%20EDP' }
    ]
  },
  {
    id: 'nishane-hacivat',
    name: 'Nishane Hacivat Extrait',
    brand: 'Nishane',
    gender: 'Unisex',
    concentration: 'Parfum',
    capacity: '100 ml',
    price: 899.00,
    oldPrice: 1090.00,
    discount: 18,
    mainStore: 'Notino',
    badge: 'NISZA • ANANAS',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/nishane-hacivat.jpg',
    longevity: { hours: '12+ godz.', percent: 98, projection: 'Atomowa' },
    rating: 4.9,
    reviews: [
      { author: 'Szymon B.', date: '4 dni temu', rating: 5, text: 'Ananas, grejpfrut i mech dębowy o sile ekstraktu. Parametry nie z tej ziemi.' },
      { author: 'Patryk L.', date: '3 tyg. temu', rating: 5, text: 'Najtrwalszy świeżo-drzewny zapach na rynku.' }
    ],
    notes: { top: 'Ananas, Grejpfrut, Bergamotka', heart: 'Cedr, Paczula, Jaśmin', base: 'Mech dębowy, Nuty drzewne' },
    bottle: { shape: 'square', glass: '#e5e7eb', liquid: '#f3f4f6', cap: '#d4af37', accent: '#111214', label: 'HACIVAT' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 899.00, url: 'https://www.notino.pl/search.asp?exps=Nishane%20Hacivat%20Extrait' },
      { store: 'Douglas', capacity: '100 ml', price: 971.00, url: 'https://www.douglas.pl/pl/search?q=Nishane%20Hacivat%20Extrait' },
      { store: 'Sephora', capacity: '100 ml', price: 998.00, url: 'https://www.sephora.pl/search?q=Nishane%20Hacivat%20Extrait' }
    ]
  },
  {
    id: 'dior-fahrenheit-edt',
    name: 'Dior Fahrenheit EDT',
    brand: 'Dior',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 419.00,
    oldPrice: 499.00,
    discount: 16,
    mainStore: 'Douglas',
    badge: 'JESIEŃ • KLASYK',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/dior-fahrenheit.jpg',
    longevity: { hours: '8–9 godz.', percent: 84, projection: 'Mocna' },
    rating: 4.8,
    reviews: [
      { author: 'Tomasz N.', date: '6 dni temu', rating: 5, text: 'Kultowy liść fiołka, skóra i nuta benzynowa. Niepowtarzalna legenda.' },
      { author: 'Adam S.', date: 'miesiąc temu', rating: 5, text: 'Klasyk z 1988 roku, który nadal robi ogromne wrażenie.' }
    ],
    notes: { top: 'Kwiat muszkatołowca, Lawenda, Cedr, Mandarynka, Bergamotka', heart: 'Liść fiołka, Gałka muszkatołowa, Cedr, Drzewo sandałowe', base: 'Skóra, Wetyweria, Piżmo, Ambra, Paczula' },
    bottle: { shape: 'tall', glass: '#9e1919', liquid: '#c43b1f', cap: '#111214', accent: '#f97316', label: 'FAHRENHEIT' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 419.00, url: 'https://www.douglas.pl/pl/search?q=Dior%20Fahrenheit%20EDT' },
      { store: 'Sephora', capacity: '100 ml', price: 453.00, url: 'https://www.sephora.pl/search?q=Dior%20Fahrenheit%20EDT' },
      { store: 'Notino', capacity: '100 ml', price: 465.00, url: 'https://www.notino.pl/search.asp?exps=Dior%20Fahrenheit%20EDT' }
    ]
  }
];

PERFUMES.push(...EXTRA_PERFUMES);