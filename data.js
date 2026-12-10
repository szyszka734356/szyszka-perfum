// Baza 48 oryginalnych perfum ze sprawdzonych perfumerii (Notino, Douglas, Sephora, Hebe, Rossmann)
const PERFUMES = [
  {
    id: 'dior-sauvage-edp',
    name: 'Dior Sauvage EDP',
    brand: 'Dior',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 552.00,
    oldPrice: 690.00,
    discount: 20,
    mainStore: 'Douglas',
    badge: 'ZIMA • JESIEŃ',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/dior-sauvage-edp.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Michał K.', date: '2 dni temu', rating: 5, text: 'Mega trwałość, po 8 godzinach dalej czuć go na skórze i kurtce.' },
      { author: 'Kamil W.', date: 'tydzień temu', rating: 5, text: 'Klasyk, który zawsze zbiera komplementy. Bardzo uniwersalny.' }
    ],
    notes: { top: 'Bergamotka z Kalabrii', heart: 'Pieprz syczuański, Lawenda, Anyż', base: 'Ambroksan, Wanilia' },
    bottle: { shape: 'cylinder', glass: '#1a2436', liquid: '#111927', cap: '#0c0d10', accent: '#c8d1e0', label: 'SAUVAGE' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 552.00, url: 'https://www.douglas.pl/pl/search?q=Dior%20Sauvage%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 589.00, url: 'https://www.sephora.pl/search?q=Dior%20Sauvage%20EDP' }
    ]
  },
  {
    id: 'dior-sauvage-elixir',
    name: 'Dior Sauvage Elixir',
    brand: 'Dior',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '60 ml',
    price: 660.00,
    oldPrice: 825.00,
    discount: 20,
    mainStore: 'Douglas',
    badge: 'ZIMA • BESTIA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/dior-sauvage-elixir.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Mateusz P.', date: 'wczoraj', rating: 5, text: 'Jeden psik wystarczy na 14 godzin. Korzenno-lawendowy potwór.' },
      { author: 'Rafał B.', date: 'tydzień temu', rating: 5, text: 'Najmocniejszy flakon w mojej kolekcji, idealny na mrozy.' }
    ],
    notes: { top: 'Cynamon, Gałka muszkatołowa, Kardamon, Grejpfrut', heart: 'Lawenda', base: 'Lukrecja, Drzewo sandałowe, Ambra, Paczula' },
    bottle: { shape: 'cylinder', glass: '#111827', liquid: '#090d16', cap: '#05070a', accent: '#d1d5db', label: 'ELIXIR' },
    offers: [
      { store: 'Douglas', capacity: '60 ml', price: 660.00, url: 'https://www.douglas.pl/pl/search?q=Dior%20Sauvage%20Elixir' },
      { store: 'Sephora', capacity: '60 ml', price: 713.00, url: 'https://www.sephora.pl/search?q=Dior%20Sauvage%20Elixir' },
      { store: 'Notino', capacity: '60 ml', price: 733.00, url: 'https://www.notino.pl/search.asp?exps=Dior%20Sauvage%20Elixir' }
    ]
  },
  {
    id: 'bleu-de-chanel-edp',
    name: 'Bleu de Chanel EDP',
    brand: 'Chanel',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 567.20,
    oldPrice: 709.00,
    discount: 20,
    mainStore: 'Douglas',
    badge: 'CAŁOROCZNE',
    seasons: ['Wiosna', 'Lato', 'Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/bleu-de-chanel-edp.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Piotr N.', date: '4 dni temu', rating: 5, text: 'Najbardziej elegancki zapach do biura i na wyjście. Zero przesady.' },
      { author: 'Tomek B.', date: '2 tyg. temu', rating: 5, text: 'Świetnie zbalansowane cytrusy z kadzidłem. Warto dopłacić do EDP.' }
    ],
    notes: { top: 'Grejpfrut, Cytryna, Mięta, Różowy pieprz', heart: 'Imbir, Gałka muszkatołowa, Jaśmin', base: 'Kadzidło, Wetyweria, Cedr, Drzewo sandałowe' },
    bottle: { shape: 'square', glass: '#111a2b', liquid: '#0b1220', cap: '#0a0d14', accent: '#d6d9e0', label: 'BLEU' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 567.20, url: 'https://www.douglas.pl/pl/search?q=Bleu%20de%20Chanel%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 613.00, url: 'https://www.sephora.pl/search?q=Bleu%20de%20Chanel%20EDP' },
      { store: 'Notino', capacity: '100 ml', price: 630.00, url: 'https://www.notino.pl/search.asp?exps=Bleu%20de%20Chanel%20EDP' }
    ]
  },
  {
    id: 'chanel-allure-homme-sport-ee',
    name: 'Allure Homme Sport Eau Extrême',
    brand: 'Chanel',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 567.20,
    oldPrice: 709.00,
    discount: 20,
    mainStore: 'Douglas',
    badge: 'WIOSNA • LATO',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: true,
    niche: false,
    image: 'images/chanel-allure-homme-sport-ee.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Marcin L.', date: '3 dni temu', rating: 5, text: 'Kremowa tonka z miętą i mandarynką. Świeży, ale bardzo męski.' },
      { author: 'Grzegorz W.', date: '2 tyg. temu', rating: 5, text: 'Mój numer jeden na wiosnę i cieplejsze dni.' }
    ],
    notes: { top: 'Mandarynka, Mięta, Cyprys, Szałwia', heart: 'Pieprz', base: 'Bób tonka, Piżmo, Drzewo sandałowe, Cedr' },
    bottle: { shape: 'square', glass: '#343842', liquid: '#24272f', cap: '#14161b', accent: '#e5e7eb', label: 'ALLURE' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 567.20, url: 'https://www.douglas.pl/pl/search?q=Allure%20Homme%20Sport%20Eau%20Extr%C3%AAme' },
      { store: 'Sephora', capacity: '100 ml', price: 613.00, url: 'https://www.sephora.pl/search?q=Allure%20Homme%20Sport%20Eau%20Extr%C3%AAme' },
      { store: 'Notino', capacity: '100 ml', price: 630.00, url: 'https://www.notino.pl/search.asp?exps=Allure%20Homme%20Sport%20Eau%20Extr%C3%AAme' }
    ]
  },
  {
    id: 'ysl-libre-intense',
    name: 'YSL Libre Intense',
    brand: 'Yves Saint Laurent',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 535.00,
    oldPrice: 629.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'JESIEŃ • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/ysl-libre-intense.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Karolina M.', date: 'wczoraj', rating: 5, text: 'Ciepła wanilia z lawendą, na wieczór i jesień absolutny top.' },
      { author: 'Zuzanna P.', date: '5 dni temu', rating: 5, text: 'Utrzymuje się na szaliku nawet kilka dni. Bardzo kobiecy.' }
    ],
    notes: { top: 'Lawenda, Mandarynka, Bergamotka', heart: 'Lawenda, Kwiat pomarańczy, Orchidea', base: 'Madagaskarska wanilia, Bób tonka, Ambra' },
    bottle: { shape: 'tall', glass: '#7c4e24', liquid: '#a96b2e', cap: '#111113', accent: '#d4af37', label: 'LIBRE' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 535.00, url: 'https://www.notino.pl/search.asp?exps=YSL%20Libre%20Intense' },
      { store: 'Douglas', capacity: '90 ml', price: 578.00, url: 'https://www.douglas.pl/pl/search?q=YSL%20Libre%20Intense' },
      { store: 'Sephora', capacity: '90 ml', price: 594.00, url: 'https://www.sephora.pl/search?q=YSL%20Libre%20Intense' }
    ]
  },
  {
    id: 'ysl-black-opium-edp',
    name: 'YSL Black Opium EDP',
    brand: 'Yves Saint Laurent',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 525.00,
    oldPrice: 619.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'WIECZÓR • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/ysl-black-opium-edp.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Weronika G.', date: '2 dni temu', rating: 5, text: 'Kawa i wanilia — klasyk na randki i imprezy, zawsze robi robotę.' },
      { author: 'Kasia D.', date: 'tydzień temu', rating: 5, text: 'Słodki, zmysłowy i bardzo komplementogenny.' }
    ],
    notes: { top: 'Gruszka, Różowy pieprz, Kwiat pomarańczy', heart: 'Kawa, Jaśmin, Gorzki migdał', base: 'Wanilia, Paczula, Cedr, Drewno kaszmirowe' },
    bottle: { shape: 'square', glass: '#18141c', liquid: '#2b1e2e', cap: '#111113', accent: '#f5b8c8', label: 'OPIUM' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 525.00, url: 'https://www.notino.pl/search.asp?exps=YSL%20Black%20Opium%20EDP' },
      { store: 'Douglas', capacity: '90 ml', price: 567.00, url: 'https://www.douglas.pl/pl/search?q=YSL%20Black%20Opium%20EDP' },
      { store: 'Sephora', capacity: '90 ml', price: 583.00, url: 'https://www.sephora.pl/search?q=YSL%20Black%20Opium%20EDP' }
    ]
  },
  {
    id: 'ysl-y-edp',
    name: 'YSL Y Eau de Parfum',
    brand: 'Yves Saint Laurent',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 420.50,
    oldPrice: 519.00,
    discount: 19,
    mainStore: 'Notino',
    badge: 'CAŁOROCZNE',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/ysl-y-edp.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Igor K.', date: 'wczoraj', rating: 5, text: 'Zielone jabłko, szałwia i ambra. Świeżak o potężnych parametrach.' },
      { author: 'Hubert M.', date: '6 dni temu', rating: 5, text: 'Na uczelnię i do pracy strzał w dziesiątkę.' }
    ],
    notes: { top: 'Jabłko, Imbir, Bergamotka', heart: 'Szałwia, Jagody jałowca, Geranium', base: 'Drzewo bursztynowe, Bób tonka, Cedr, Wetyweria' },
    bottle: { shape: 'square', glass: '#1a273b', liquid: '#111b2b', cap: '#0c0d10', accent: '#d1d5db', label: 'Y EDP' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 420.50, url: 'https://www.notino.pl/search.asp?exps=YSL%20Y%20Eau%20de%20Parfum' },
      { store: 'Douglas', capacity: '100 ml', price: 454.00, url: 'https://www.douglas.pl/pl/search?q=YSL%20Y%20Eau%20de%20Parfum' },
      { store: 'Sephora', capacity: '100 ml', price: 467.00, url: 'https://www.sephora.pl/search?q=YSL%20Y%20Eau%20de%20Parfum' }
    ]
  },
  {
    id: 'ysl-myslf-edp',
    name: 'YSL MYSLF EDP',
    brand: 'Yves Saint Laurent',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 482.90,
    oldPrice: 569.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'WIOSNA • LATO',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/ysl-myslf-edp.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Krystian S.', date: '4 dni temu', rating: 5, text: 'Czysty, nowoczesny kwiat pomarańczy z bergamotką. Bardzo przyjemny.' },
      { author: 'Natan W.', date: '2 tyg. temu', rating: 4, text: 'Świetny na co dzień, elegancki flakon.' }
    ],
    notes: { top: 'Bergamotka z Kalabrii', heart: 'Kwiat pomarańczy z Tunezji', base: 'Ambrofix, Paczula' },
    bottle: { shape: 'tall', glass: '#141519', liquid: '#0c0d10', cap: '#0a0a0c', accent: '#e5e7eb', label: 'MYSLF' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 482.90, url: 'https://www.notino.pl/search.asp?exps=YSL%20MYSLF%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 522.00, url: 'https://www.douglas.pl/pl/search?q=YSL%20MYSLF%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 536.00, url: 'https://www.sephora.pl/search?q=YSL%20MYSLF%20EDP' }
    ]
  },
  {
    id: 'versace-eros-edt',
    name: 'Versace Eros EDT',
    brand: 'Versace',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 289.50,
    oldPrice: 369.00,
    discount: 22,
    mainStore: 'Notino',
    badge: 'WIECZÓR • ZIMA',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/versace-eros-edt.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Dawid R.', date: '3 dni temu', rating: 5, text: 'Świetna projekcja na imprezy i chłodne wieczory, słodko-miętowy sztos.' },
      { author: 'Bartek S.', date: '2 tyg. temu', rating: 4, text: 'W tej cenie na promocji bezkonkurencyjny klasyk.' }
    ],
    notes: { top: 'Mięta, Zielone jabłko, Cytryna', heart: 'Bób tonka, Ambroksan, Geranium', base: 'Wanilia z Madagaskaru, Cedr, Wetyweria' },
    bottle: { shape: 'square', glass: '#116979', liquid: '#158496', cap: '#105c6b', accent: '#d4af37', label: 'EROS' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 289.50, url: 'https://www.notino.pl/search.asp?exps=Versace%20Eros%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 313.00, url: 'https://www.douglas.pl/pl/search?q=Versace%20Eros%20EDT' },
      { store: 'Sephora', capacity: '100 ml', price: 321.00, url: 'https://www.sephora.pl/search?q=Versace%20Eros%20EDT' }
    ]
  },
  {
    id: 'versace-dylan-blue',
    name: 'Versace Dylan Blue EDT',
    brand: 'Versace',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 189.00,
    oldPrice: 289.00,
    discount: 35,
    mainStore: 'Notino',
    badge: 'CAŁOROCZNE',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/versace-dylan-blue.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Daniel P.', date: '4 dni temu', rating: 5, text: 'Świeży, lekko kadzidlany, świetna alternatywa dla droższych niebieskich zapachów.' },
      { author: 'Adrian Z.', date: '2 tyg. temu', rating: 5, text: 'Bardzo dobra trwałość jak na EDT, spokojnie 7 godzin.' }
    ],
    notes: { top: 'Nuty wodne, Bergamotka, Grejpfrut, Liść figi', heart: 'Liść fiołka, Papirus, Paczula, Czarny pieprz', base: 'Piżmo, Kadzidło, Bób tonka, Szafran' },
    bottle: { shape: 'square', glass: '#12284c', liquid: '#183666', cap: '#12284c', accent: '#d4af37', label: 'DYLAN' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 189.00, url: 'https://www.notino.pl/search.asp?exps=Versace%20Dylan%20Blue%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 204.00, url: 'https://www.douglas.pl/pl/search?q=Versace%20Dylan%20Blue%20EDT' },
      { store: 'Sephora', capacity: '100 ml', price: 210.00, url: 'https://www.sephora.pl/search?q=Versace%20Dylan%20Blue%20EDT' }
    ]
  },
  {
    id: 'versace-bright-crystal',
    name: 'Versace Bright Crystal EDT',
    brand: 'Versace',
    gender: 'Damskie',
    concentration: 'EDT',
    capacity: '90 ml',
    price: 239.00,
    oldPrice: 319.00,
    discount: 25,
    mainStore: 'Rossmann',
    badge: 'WIOSNA • LATO',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/versace-bright-crystal.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Magda N.', date: '3 dni temu', rating: 5, text: 'Lekka, świeża piwonia z granatem. Idealna na słoneczne dni.' },
      { author: 'Justyna K.', date: 'tydzień temu', rating: 5, text: 'Nigdy się nie nudzi, bardzo dziewczęcy i czysty zapach.' }
    ],
    notes: { top: 'Yuzu, Granat, Nuty wodne', heart: 'Piwonia, Lotos, Magnolia', base: 'Piżmo, Mahoń, Bursztyn' },
    bottle: { shape: 'square', glass: '#c9889e', liquid: '#df9fb4', cap: '#f1c6d5', accent: '#ffffff', label: 'CRYSTAL' },
    offers: [
      { store: 'Rossmann', capacity: '90 ml', price: 239.00, url: 'https://www.rossmann.pl/szukaj?Search=Versace%20Bright%20Crystal%20EDT' },
      { store: 'Notino', capacity: '90 ml', price: 258.00, url: 'https://www.notino.pl/search.asp?exps=Versace%20Bright%20Crystal%20EDT' },
      { store: 'Douglas', capacity: '90 ml', price: 265.00, url: 'https://www.douglas.pl/pl/search?q=Versace%20Bright%20Crystal%20EDT' }
    ]
  },
  {
    id: 'giorgio-armani-acqua-di-gio-profondo',
    name: 'Acqua di Giò Profondo',
    brand: 'Giorgio Armani',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '40–100 ml',
    price: 252.90,
    oldPrice: 349.00,
    discount: 28,
    mainStore: 'Notino',
    badge: 'LATO • WIOSNA',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/acqua-di-gio-profondo.jpg',
    longevity: { hours: '7–9 godz.', percent: 80, projection: 'Dobra (świeży morski ogon)' },
    rating: 4.8,
    reviews: [
      { author: 'Łukasz G.', date: '5 dni temu', rating: 5, text: 'Najlepszy morski zapach na lato, świeży ale z charakterem i dobrą trwałością.' },
      { author: 'Adam K.', date: '3 tyg. temu', rating: 5, text: 'Czysta elegancja w upalne dni. Nie męczy otoczenia.' }
    ],
    notes: { top: 'Nuty morskie, Aquozone, Bergamotka, Zielona mandarynka', heart: 'Rozmaryn, Lawenda, Cyprys', base: 'Nuty mineralne, Piżmo, Paczula, Ambra' },
    bottle: { shape: 'cylinder', glass: '#162f4d', liquid: '#1b3b61', cap: '#111419', accent: '#b7c4d6', label: 'ACQUA' },
    offers: [
      { store: 'Notino', capacity: 'od 40 ml', price: 252.90, url: 'https://www.notino.pl/search.asp?exps=Acqua%20di%20Gi%C3%B2%20Profondo' },
      { store: 'Douglas', capacity: 'od 40 ml', price: 273.00, url: 'https://www.douglas.pl/pl/search?q=Acqua%20di%20Gi%C3%B2%20Profondo' },
      { store: 'Sephora', capacity: 'od 40 ml', price: 281.00, url: 'https://www.sephora.pl/search?q=Acqua%20di%20Gi%C3%B2%20Profondo' }
    ]
  },
  {
    id: 'armani-stronger-with-you-intensely',
    name: 'Stronger With You Intensely',
    brand: 'Giorgio Armani',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 336.00,
    oldPrice: 480.00,
    discount: 30,
    mainStore: 'Notino',
    badge: 'ZIMA • RANDKA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/armani-swy-intensely.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Szymon R.', date: 'wczoraj', rating: 5, text: 'Karmel, toffi i cynamon — absolutny magnes na komplementy zimą.' },
      { author: 'Mikołaj T.', date: 'tydzień temu', rating: 5, text: 'Ciepły, słodki i niesamowicie trwały.' }
    ],
    notes: { top: 'Różowy pieprz, Jałowiec, Fiołek', heart: 'Toffi, Cynamon, Lawenda, Szałwia', base: 'Wanilia, Bób tonka, Bursztyn, Zamsz' },
    bottle: { shape: 'cylinder', glass: '#753819', liquid: '#99481f', cap: '#26211e', accent: '#d9b589', label: 'SWY' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 336.00, url: 'https://www.notino.pl/search.asp?exps=Stronger%20With%20You%20Intensely' },
      { store: 'Douglas', capacity: '100 ml', price: 363.00, url: 'https://www.douglas.pl/pl/search?q=Stronger%20With%20You%20Intensely' },
      { store: 'Sephora', capacity: '100 ml', price: 373.00, url: 'https://www.sephora.pl/search?q=Stronger%20With%20You%20Intensely' }
    ]
  },
  {
    id: 'armani-my-way-edp',
    name: 'Giorgio Armani My Way EDP',
    brand: 'Giorgio Armani',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 433.90,
    oldPrice: 549.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'WIOSNA • KWIATOWE',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/armani-my-way-edp.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Paulina G.', date: '3 dni temu', rating: 5, text: 'Tuberoza i kwiat pomarańczy — kobiecy, elegancki i bardzo trwały.' },
      { author: 'Ania B.', date: '2 tyg. temu', rating: 5, text: 'Jeden z najładniejszych kwiatowych zapachów na rynku.' }
    ],
    notes: { top: 'Kwiat pomarańczy, Bergamotka', heart: 'Tuberoza, Indyjski jaśmin', base: 'Madagaskarska wanilia, Białe piżmo, Cedr' },
    bottle: { shape: 'square', glass: '#c97b8e', liquid: '#df91a4', cap: '#1e3a6e', accent: '#d4af37', label: 'MY WAY' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 433.90, url: 'https://www.notino.pl/search.asp?exps=Giorgio%20Armani%20My%20Way%20EDP' },
      { store: 'Douglas', capacity: '90 ml', price: 469.00, url: 'https://www.douglas.pl/pl/search?q=Giorgio%20Armani%20My%20Way%20EDP' },
      { store: 'Sephora', capacity: '90 ml', price: 482.00, url: 'https://www.sephora.pl/search?q=Giorgio%20Armani%20My%20Way%20EDP' }
    ]
  },
  {
    id: 'armani-si-passione',
    name: 'Giorgio Armani Sì Passione',
    brand: 'Giorgio Armani',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 433.90,
    oldPrice: 529.00,
    discount: 18,
    mainStore: 'Notino',
    badge: 'WIOSNA • JESIEŃ',
    seasons: ['Wiosna', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/armani-si-passione.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Monika F.', date: '5 dni temu', rating: 5, text: 'Soczysta czarna porzeczka i róża w pięknym czerwonym flakonie.' },
      { author: 'Beata L.', date: '3 tyg. temu', rating: 5, text: 'Dodaje pewności siebie, idealny do pracy i na kolację.' }
    ],
    notes: { top: 'Gruszka, Czarna porzeczka, Różowy pieprz', heart: 'Ananas, Róża, Jaśmin, Heliotrop', base: 'Wanilia, Cedr, Drzewo bursztynowe, Paczula' },
    bottle: { shape: 'tall', glass: '#9e1924', liquid: '#b8212e', cap: '#111214', accent: '#d4af37', label: 'SI' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 433.90, url: 'https://www.notino.pl/search.asp?exps=Giorgio%20Armani%20S%C3%AC%20Passione' },
      { store: 'Douglas', capacity: '100 ml', price: 469.00, url: 'https://www.douglas.pl/pl/search?q=Giorgio%20Armani%20S%C3%AC%20Passione' },
      { store: 'Sephora', capacity: '100 ml', price: 482.00, url: 'https://www.sephora.pl/search?q=Giorgio%20Armani%20S%C3%AC%20Passione' }
    ]
  },
  {
    id: 'prada-paradoxe',
    name: 'Prada Paradoxe EDP',
    brand: 'Prada',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 509.00,
    oldPrice: 599.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'WIOSNA • JESIEŃ',
    seasons: ['Wiosna', 'Jesień', 'Lato'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/prada-paradoxe.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Natalia S.', date: '2 dni temu', rating: 5, text: 'Przepiękne białe kwiaty z gruszką i wanilią. Flakon wygląda obłędnie.' },
      { author: 'Ola W.', date: 'tydzień temu', rating: 5, text: 'Dostaję pytania co to za perfumy praktycznie codziennie.' }
    ],
    notes: { top: 'Gruszka, Tangeryna, Bergamotka', heart: 'Kwiat pomarańczy, Neroli, Jaśmin', base: 'Wanilia Bourbon, Białe piżmo, Ambra' },
    bottle: { shape: 'triangle', glass: '#b56e7b', liquid: '#c98591', cap: '#141416', accent: '#f3e5e8', label: 'PRADA' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 509.00, url: 'https://www.notino.pl/search.asp?exps=Prada%20Paradoxe%20EDP' },
      { store: 'Douglas', capacity: '90 ml', price: 550.00, url: 'https://www.douglas.pl/pl/search?q=Prada%20Paradoxe%20EDP' },
      { store: 'Sephora', capacity: '90 ml', price: 565.00, url: 'https://www.sephora.pl/search?q=Prada%20Paradoxe%20EDP' }
    ]
  },
  {
    id: 'prada-luna-rossa-black',
    name: 'Prada Luna Rossa Black',
    brand: 'Prada',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 396.90,
    oldPrice: 489.00,
    discount: 19,
    mainStore: 'Notino',
    badge: 'JESIEŃ • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/prada-luna-rossa-black.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Łukasz K.', date: '4 dni temu', rating: 5, text: 'Pudrowa ambra z bobem tonka. Bardzo uwodzicielski zapach na noc.' },
      { author: 'Dominik P.', date: '2 tyg. temu', rating: 5, text: 'Ciepły, kremowy i niezwykle elegancki.' }
    ],
    notes: { top: 'Bergamotka', heart: 'Dzięgiel, Paczula', base: 'Kumaryna, Ambra, Piżmo' },
    bottle: { shape: 'cylinder', glass: '#141518', liquid: '#09090b', cap: '#111214', accent: '#ef4444', label: 'BLACK' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 396.90, url: 'https://www.notino.pl/search.asp?exps=Prada%20Luna%20Rossa%20Black' },
      { store: 'Douglas', capacity: '100 ml', price: 429.00, url: 'https://www.douglas.pl/pl/search?q=Prada%20Luna%20Rossa%20Black' },
      { store: 'Sephora', capacity: '100 ml', price: 441.00, url: 'https://www.sephora.pl/search?q=Prada%20Luna%20Rossa%20Black' }
    ]
  },
  {
    id: 'jpg-le-male-elixir',
    name: 'Le Male Elixir Parfum',
    brand: 'Jean Paul Gaultier',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '125 ml',
    price: 466.65,
    oldPrice: 549.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'ZIMA • WIECZÓR',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/jpg-le-male-elixir.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Kacper W.', date: '2 dni temu', rating: 5, text: 'Miód, wanilia i tytoń w idealnych proporcjach. Bestia na zimę.' },
      { author: 'Oskar B.', date: 'tydzień temu', rating: 5, text: 'Projekcja wypełnia cały pokój, 2 psiki całkowicie wystarczą.' }
    ],
    notes: { top: 'Lawenda, Mięta', heart: 'Wanilia, Benzoes', base: 'Miód, Bób tonka, Tytoń' },
    bottle: { shape: 'cylinder', glass: '#8a611c', liquid: '#b5822a', cap: '#1b1610', accent: '#f3d078', label: 'ELIXIR' },
    offers: [
      { store: 'Notino', capacity: '125 ml', price: 466.65, url: 'https://www.notino.pl/search.asp?exps=Le%20Male%20Elixir%20Parfum' },
      { store: 'Douglas', capacity: '125 ml', price: 504.00, url: 'https://www.douglas.pl/pl/search?q=Le%20Male%20Elixir%20Parfum' },
      { store: 'Sephora', capacity: '125 ml', price: 518.00, url: 'https://www.sephora.pl/search?q=Le%20Male%20Elixir%20Parfum' }
    ]
  },
  {
    id: 'jpg-le-beau-le-parfum',
    name: 'Le Beau Le Parfum',
    brand: 'Jean Paul Gaultier',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '125 ml',
    price: 437.50,
    oldPrice: 519.00,
    discount: 16,
    mainStore: 'Notino',
    badge: 'LATO • KOKOS',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/jpg-le-beau-le-parfum.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Janek M.', date: '3 dni temu', rating: 5, text: 'Ananas, kokos i drzewo sandałowe — wakacje w butelce, świetna trwałość.' },
      { author: 'Bartosz K.', date: 'tydzień temu', rating: 5, text: 'Bardzo tropikalny, słodki ale nie męczący.' }
    ],
    notes: { top: 'Ananas, Irys, Imbir, Cyprys', heart: 'Kokos, Nuty drzewne', base: 'Bób tonka, Drzewo sandałowe, Ambra' },
    bottle: { shape: 'cylinder', glass: '#183d42', liquid: '#21545b', cap: '#0d1517', accent: '#d4af37', label: 'LE BEAU' },
    offers: [
      { store: 'Notino', capacity: '125 ml', price: 437.50, url: 'https://www.notino.pl/search.asp?exps=Le%20Beau%20Le%20Parfum' },
      { store: 'Douglas', capacity: '125 ml', price: 473.00, url: 'https://www.douglas.pl/pl/search?q=Le%20Beau%20Le%20Parfum' },
      { store: 'Sephora', capacity: '125 ml', price: 486.00, url: 'https://www.sephora.pl/search?q=Le%20Beau%20Le%20Parfum' }
    ]
  },
  {
    id: 'paco-rabanne-1-million-elixir',
    name: '1 Million Elixir Parfum Intense',
    brand: 'Rabanne',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '100 ml',
    price: 460.00,
    oldPrice: 549.00,
    discount: 16,
    mainStore: 'Notino',
    badge: 'ZIMA • WIECZÓR',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/paco-1-million-elixir.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Kamil Z.', date: '4 dni temu', rating: 5, text: 'Dużo bardziej dojrzały niż klasyczny 1 Million, jabłko i wanilia wymiatają.' },
      { author: 'Patryk B.', date: '2 tyg. temu', rating: 5, text: 'Trzyma do rana, idealny na chłodne noce.' }
    ],
    notes: { top: 'Jabłko, Davana', heart: 'Róża damasceńska, Cedr, Osmantus', base: 'Absolut wanilii, Bób tonka, Paczula' },
    bottle: { shape: 'square', glass: '#b5892e', liquid: '#d4a644', cap: '#99701e', accent: '#fef08a', label: '1 MILLION' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 460.00, url: 'https://www.notino.pl/search.asp?exps=1%20Million%20Elixir%20Parfum%20Intense' },
      { store: 'Douglas', capacity: '100 ml', price: 497.00, url: 'https://www.douglas.pl/pl/search?q=1%20Million%20Elixir%20Parfum%20Intense' },
      { store: 'Sephora', capacity: '100 ml', price: 511.00, url: 'https://www.sephora.pl/search?q=1%20Million%20Elixir%20Parfum%20Intense' }
    ]
  },
  {
    id: 'paco-rabanne-invictus-victory-elixir',
    name: 'Invictus Victory Elixir',
    brand: 'Rabanne',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '100 ml',
    price: 369.00,
    oldPrice: 449.00,
    discount: 18,
    mainStore: 'Hebe',
    badge: 'JESIEŃ • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/paco-invictus-victory-elixir.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Tomasz W.', date: '3 dni temu', rating: 5, text: 'Kadzidło, wanilia i bób tonka — potężny zapach na wyjścia.' },
      { author: 'Radek M.', date: 'tydzień temu', rating: 5, text: 'Długo utrzymuje się na ubraniach i skórze.' }
    ],
    notes: { top: 'Lawenda, Zielony kardamon, Czarny pieprz', heart: 'Kadzidło, Paczula', base: 'Laska wanilii, Bób tonka' },
    bottle: { shape: 'cylinder', glass: '#1a2033', liquid: '#111522', cap: '#0b0c10', accent: '#d4af37', label: 'VICTORY' },
    offers: [
      { store: 'Hebe', capacity: '100 ml', price: 369.00, url: 'https://www.hebe.pl/search?q=Invictus%20Victory%20Elixir' },
      { store: 'Notino', capacity: '100 ml', price: 399.00, url: 'https://www.notino.pl/search.asp?exps=Invictus%20Victory%20Elixir' },
      { store: 'Douglas', capacity: '100 ml', price: 410.00, url: 'https://www.douglas.pl/pl/search?q=Invictus%20Victory%20Elixir' }
    ]
  },
  {
    id: 'valentino-born-in-roma-intense',
    name: 'Valentino Born in Roma Intense',
    brand: 'Valentino',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 659.00,
    oldPrice: 749.00,
    discount: 12,
    mainStore: 'Sephora',
    badge: 'WIECZÓR • JESIEŃ',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: true,
    niche: false,
    image: 'images/valentino-born-in-roma-intense.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Mateusz G.', date: '2 dni temu', rating: 5, text: 'Słodka wanilia z lawendą i wetywerią, bardzo nowoczesny i seksowny.' },
      { author: 'Jakub S.', date: 'tydzień temu', rating: 5, text: 'Jeden z najlepszych premierowych zapachów ostatnich lat.' }
    ],
    notes: { top: 'Wanilia', heart: 'Lawenda', base: 'Wetyweria' },
    bottle: { shape: 'square', glass: '#26121c', liquid: '#3b182a', cap: '#111113', accent: '#f472b6', label: 'VALENTINO' },
    offers: [
      { store: 'Sephora', capacity: '100 ml', price: 659.00, url: 'https://www.sephora.pl/search?q=Valentino%20Born%20in%20Roma%20Intense' },
      { store: 'Notino', capacity: '100 ml', price: 712.00, url: 'https://www.notino.pl/search.asp?exps=Valentino%20Born%20in%20Roma%20Intense' },
      { store: 'Douglas', capacity: '100 ml', price: 731.00, url: 'https://www.douglas.pl/pl/search?q=Valentino%20Born%20in%20Roma%20Intense' }
    ]
  },
  {
    id: 'azzaro-most-wanted-edp',
    name: 'Azzaro The Most Wanted EDP',
    brand: 'Azzaro',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 419.00,
    oldPrice: 499.00,
    discount: 16,
    mainStore: 'Notino',
    badge: 'ZIMA • SŁODKIE',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/azzaro-most-wanted.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Damian P.', date: 'wczoraj', rating: 5, text: 'Karmel i kardamon w czarnym rewolwerze — komplementy gwarantowane.' },
      { author: 'Karol W.', date: '5 dni temu', rating: 5, text: 'Mega słodki, męski i bardzo trwały.' }
    ],
    notes: { top: 'Kardamon', heart: 'Toffi, Karmel', base: 'Drzewo bursztynowe' },
    bottle: { shape: 'cylinder', glass: '#141518', liquid: '#09090b', cap: '#1c1e22', accent: '#9ca3af', label: 'AZZARO' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 419.00, url: 'https://www.notino.pl/search.asp?exps=Azzaro%20The%20Most%20Wanted%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 453.00, url: 'https://www.douglas.pl/pl/search?q=Azzaro%20The%20Most%20Wanted%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 465.00, url: 'https://www.sephora.pl/search?q=Azzaro%20The%20Most%20Wanted%20EDP' }
    ]
  },
  {
    id: 'viktor-rolf-spicebomb-extreme',
    name: 'Spicebomb Extreme EDP',
    brand: 'Viktor & Rolf',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 277.90,
    oldPrice: 389.00,
    discount: 29,
    mainStore: 'Notino',
    badge: 'ZIMA • PRZYPRAWY',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/spicebomb-extreme.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Maciej K.', date: '4 dni temu', rating: 5, text: 'Wanilia, czarny pieprz i tytoń. Najlepszy zapach na święta i mróz.' },
      { author: 'Artur Z.', date: '2 tyg. temu', rating: 5, text: 'Bomba przyprawowa o niesamowitej projekcji.' }
    ],
    notes: { top: 'Czarny pieprz, Kmin', heart: 'Lawenda, Szafran', base: 'Tytoń, Wanilia Bourbon' },
    bottle: { shape: 'cylinder', glass: '#1b1918', liquid: '#2b221e', cap: '#111214', accent: '#d97706', label: 'SPICE' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 277.90, url: 'https://www.notino.pl/search.asp?exps=Spicebomb%20Extreme%20EDP' },
      { store: 'Douglas', capacity: '90 ml', price: 300.00, url: 'https://www.douglas.pl/pl/search?q=Spicebomb%20Extreme%20EDP' },
      { store: 'Sephora', capacity: '90 ml', price: 308.00, url: 'https://www.sephora.pl/search?q=Spicebomb%20Extreme%20EDP' }
    ]
  },
  {
    id: 'boss-bottled-elixir',
    name: 'Boss Bottled Elixir',
    brand: 'Hugo Boss',
    gender: 'Męskie',
    concentration: 'Parfum',
    capacity: '100 ml',
    price: 407.50,
    oldPrice: 499.00,
    discount: 18,
    mainStore: 'Notino',
    badge: 'JESIEŃ • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/boss-bottled-elixir.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Wojtek D.', date: '6 dni temu', rating: 5, text: 'Kadzidło i wetyweria — zaskakująco niszowy, poważny Boss.' },
      { author: 'Paweł M.', date: '3 tyg. temu', rating: 5, text: 'Bardzo trwały i elegancki, świetny na jesień.' }
    ],
    notes: { top: 'Kadzidło, Kardamon', heart: 'Wetyweria, Paczula', base: 'Labdanum, Cedr' },
    bottle: { shape: 'cylinder', glass: '#261b12', liquid: '#3d2817', cap: '#111214', accent: '#d4af37', label: 'BOSS' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 407.50, url: 'https://www.notino.pl/search.asp?exps=Boss%20Bottled%20Elixir' },
      { store: 'Douglas', capacity: '100 ml', price: 440.00, url: 'https://www.douglas.pl/pl/search?q=Boss%20Bottled%20Elixir' },
      { store: 'Sephora', capacity: '100 ml', price: 452.00, url: 'https://www.sephora.pl/search?q=Boss%20Bottled%20Elixir' }
    ]
  },
  {
    id: 'lancome-la-vie-est-belle',
    name: 'Lancôme La Vie Est Belle',
    brand: 'Lancôme',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 514.00,
    oldPrice: 649.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'JESIEŃ • ZIMA',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/lancome-la-vie-est-belle.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Anna K.', date: 'wczoraj', rating: 5, text: 'Słodka pralina, irys i gruszka. Klasyk, który trzyma cały dzień.' },
      { author: 'Ewelina B.', date: 'tydzień temu', rating: 5, text: 'Ciepły, kobiecy i rozpoznawalny z daleka.' }
    ],
    notes: { top: 'Czarna porzeczka, Gruszka', heart: 'Irys, Jaśmin, Kwiat pomarańczy', base: 'Pralina, Wanilia, Paczula, Bób tonka' },
    bottle: { shape: 'square', glass: '#c9888e', liquid: '#df9fa5', cap: '#e5e7eb', accent: '#f3f4f6', label: 'LVEB' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 514.00, url: 'https://www.notino.pl/search.asp?exps=Lanc%C3%B4me%20La%20Vie%20Est%20Belle' },
      { store: 'Douglas', capacity: '100 ml', price: 555.00, url: 'https://www.douglas.pl/pl/search?q=Lanc%C3%B4me%20La%20Vie%20Est%20Belle' },
      { store: 'Sephora', capacity: '100 ml', price: 571.00, url: 'https://www.sephora.pl/search?q=Lanc%C3%B4me%20La%20Vie%20Est%20Belle' }
    ]
  },
  {
    id: 'lancome-idole-edp',
    name: 'Lancôme Idôle EDP',
    brand: 'Lancôme',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 509.00,
    oldPrice: 599.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'WIOSNA • LATO',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/lancome-idole.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Marta W.', date: '3 dni temu', rating: 5, text: 'Świeża róża z gruszką i czystym piżmem. Najcieńszy flakon świata!' },
      { author: 'Kinga S.', date: '2 tyg. temu', rating: 5, text: 'Idealny do biura i na wiosenne spacery.' }
    ],
    notes: { top: 'Gruszka, Bergamotka, Różowy pieprz', heart: 'Róża, Jaśmin', base: 'Białe piżmo, Wanilia, Paczula, Cedr' },
    bottle: { shape: 'tall', glass: '#d6a4aa', liquid: '#ebbcc2', cap: '#d4af37', accent: '#fef3c7', label: 'IDOLE' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 509.00, url: 'https://www.notino.pl/search.asp?exps=Lanc%C3%B4me%20Id%C3%B4le%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 550.00, url: 'https://www.douglas.pl/pl/search?q=Lanc%C3%B4me%20Id%C3%B4le%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 565.00, url: 'https://www.sephora.pl/search?q=Lanc%C3%B4me%20Id%C3%B4le%20EDP' }
    ]
  },
  {
    id: 'dior-jadore-edp',
    name: 'Dior J\'adore EDP',
    brand: 'Dior',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 589.00,
    oldPrice: 689.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'WIOSNA • KLASYK',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/dior-jadore.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Katarzyna R.', date: '4 dni temu', rating: 5, text: 'Ponadczasowa złota elegancja. Kwiaty najwyższej klasy.' },
      { author: 'Joanna P.', date: 'miesiąc temu', rating: 5, text: 'Mój ulubiony zapach od lat, zawsze wracam do J\'adore.' }
    ],
    notes: { top: 'Gruszka, Melon, Magnolia, Brzoskwinia', heart: 'Jaśmin, Konwalia, Tuberoza, Frezja, Róża', base: 'Piżmo, Wanilia, Jeżyna, Cedr' },
    bottle: { shape: 'tall', glass: '#b89446', liquid: '#d9b563', cap: '#e5c97b', accent: '#fef08a', label: 'JADORE' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 589.00, url: 'https://www.notino.pl/search.asp?exps=Dior%20J%27adore%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 636.00, url: 'https://www.douglas.pl/pl/search?q=Dior%20J%27adore%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 654.00, url: 'https://www.sephora.pl/search?q=Dior%20J%27adore%20EDP' }
    ]
  },
  {
    id: 'dior-miss-dior-edp',
    name: 'Miss Dior EDP',
    brand: 'Dior',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 489.00,
    oldPrice: 579.00,
    discount: 16,
    mainStore: 'Sephora',
    badge: 'WIOSNA • ROMANTYCZNE',
    seasons: ['Wiosna', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/miss-dior-edp.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Wiktoria M.', date: '2 dni temu', rating: 5, text: 'Aksamitna róża, irys i wanilia. Cudowna kokardka na flakonie.' },
      { author: 'Patrycja N.', date: '2 tyg. temu', rating: 5, text: 'Bardzo kobiecy, elegancki i trwały.' }
    ],
    notes: { top: 'Irys, Piwonia, Konwalia', heart: 'Morela, Róża, Brzoskwinia', base: 'Wanilia, Piżmo, Bób tonka, Benzoes' },
    bottle: { shape: 'square', glass: '#d18e98', liquid: '#e5a4ae', cap: '#e5e7eb', accent: '#ffffff', label: 'MISS DIOR' },
    offers: [
      { store: 'Sephora', capacity: '100 ml', price: 489.00, url: 'https://www.sephora.pl/search?q=Miss%20Dior%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 528.00, url: 'https://www.douglas.pl/pl/search?q=Miss%20Dior%20EDP' },
      { store: 'Notino', capacity: '100 ml', price: 543.00, url: 'https://www.notino.pl/search.asp?exps=Miss%20Dior%20EDP' }
    ]
  },
  {
    id: 'chanel-coco-mademoiselle',
    name: 'Coco Mademoiselle EDP',
    brand: 'Chanel',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 663.20,
    oldPrice: 829.00,
    discount: 20,
    mainStore: 'Douglas',
    badge: 'CAŁOROCZNE',
    seasons: ['Wiosna', 'Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/coco-mademoiselle.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Aleksandra K.', date: 'wczoraj', rating: 5, text: 'Pomarańcza, róża i paczula — definicja klasy i szyku.' },
      { author: 'Iwona G.', date: 'tydzień temu', rating: 5, text: 'Niesamowita trwałość, czuć ją nawet po praniu.' }
    ],
    notes: { top: 'Pomarańcza, Mandarynka, Bergamotka', heart: 'Róża turecka, Jaśmin, Mimoza, Ylang-ylang', base: 'Paczula, Białe piżmo, Wanilia, Wetyweria' },
    bottle: { shape: 'square', glass: '#d49a89', liquid: '#e5ae9e', cap: '#f3f4f6', accent: '#d4af37', label: 'COCO' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 663.20, url: 'https://www.douglas.pl/pl/search?q=Coco%20Mademoiselle%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 716.00, url: 'https://www.sephora.pl/search?q=Coco%20Mademoiselle%20EDP' },
      { store: 'Notino', capacity: '100 ml', price: 736.00, url: 'https://www.notino.pl/search.asp?exps=Coco%20Mademoiselle%20EDP' }
    ]
  },
  {
    id: 'mugler-alien-edp',
    name: 'Mugler Alien EDP',
    brand: 'Mugler',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 529.00,
    oldPrice: 619.00,
    discount: 15,
    mainStore: 'Notino',
    badge: 'ZIMA • WIECZÓR',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/mugler-alien.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Sylwia T.', date: '5 dni temu', rating: 5, text: 'Hipnotyzujący jaśmin wielkolistny i ambra. Kosmiczna trwałość.' },
      { author: 'Maja L.', date: '2 tyg. temu', rating: 5, text: 'Zapach z charakterem, wystarczy jedno psiknięcie.' }
    ],
    notes: { top: 'Jaśmin wielkolistny', heart: 'Nuty drzewne, Kaszmeran', base: 'Biała ambra' },
    bottle: { shape: 'tall', glass: '#4c1d6e', liquid: '#6d289c', cap: '#d4af37', accent: '#f3d078', label: 'ALIEN' },
    offers: [
      { store: 'Notino', capacity: '90 ml', price: 529.00, url: 'https://www.notino.pl/search.asp?exps=Mugler%20Alien%20EDP' },
      { store: 'Douglas', capacity: '90 ml', price: 571.00, url: 'https://www.douglas.pl/pl/search?q=Mugler%20Alien%20EDP' },
      { store: 'Sephora', capacity: '90 ml', price: 587.00, url: 'https://www.sephora.pl/search?q=Mugler%20Alien%20EDP' }
    ]
  },
  {
    id: 'carolina-herrera-good-girl',
    name: 'Good Girl EDP',
    brand: 'Carolina Herrera',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '80 ml',
    price: 409.50,
    oldPrice: 577.00,
    discount: 29,
    mainStore: 'Notino',
    badge: 'WIECZÓR • JESIEŃ',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    image: 'images/carolina-herrera-good-girl.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Martyna K.', date: '4 dni temu', rating: 5, text: 'Seksowny, słodko-kawowy zapach na randki i wieczorne wyjścia.' },
      { author: 'Agnieszka Z.', date: '2 tyg. temu', rating: 5, text: 'Uwielbiam połączenie migdałów, jaśminu i kakao.' }
    ],
    notes: { top: 'Migdał, Kawa, Bergamotka, Cytryna', heart: 'Tuberoza, Jaśmin, Kwiat pomarańczy, Róża', base: 'Bób tonka, Kakao, Wanilia, Pralina' },
    bottle: { shape: 'tall', glass: '#15223d', liquid: '#1c2f54', cap: '#d4af37', accent: '#f5d77a', label: 'GOOD GIRL' },
    offers: [
      { store: 'Notino', capacity: '80 ml', price: 409.50, url: 'https://www.notino.pl/search.asp?exps=Good%20Girl%20EDP' },
      { store: 'Douglas', capacity: '80 ml', price: 442.00, url: 'https://www.douglas.pl/pl/search?q=Good%20Girl%20EDP' },
      { store: 'Sephora', capacity: '80 ml', price: 455.00, url: 'https://www.sephora.pl/search?q=Good%20Girl%20EDP' }
    ]
  },
  {
    id: 'dolce-gabbana-light-blue',
    name: 'Light Blue Eau Intense',
    brand: 'Dolce & Gabbana',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 289.00,
    oldPrice: 369.00,
    discount: 22,
    mainStore: 'Notino',
    badge: 'LATO • ŚWIEŻE',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/dg-light-blue-intense.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Ewa P.', date: '5 dni temu', rating: 5, text: 'Cytrusowa świeżość na wakacje, trzyma znacznie dłużej niż zwykłe Light Blue.' },
      { author: 'Dominika R.', date: '3 tyg. temu', rating: 4, text: 'Bardzo rześki, idealny na gorące dni.' }
    ],
    notes: { top: 'Cytryna, Zielone jabłko Granny Smith', heart: 'Nagietek, Jaśmin', base: 'Piżmo, Drzewo bursztynowe' },
    bottle: { shape: 'tall', glass: '#5089a8', liquid: '#72b0d1', cap: '#2b5873', accent: '#e6f2f8', label: 'LIGHT BLUE' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 289.00, url: 'https://www.notino.pl/search.asp?exps=Light%20Blue%20Eau%20Intense' },
      { store: 'Douglas', capacity: '100 ml', price: 312.00, url: 'https://www.douglas.pl/pl/search?q=Light%20Blue%20Eau%20Intense' },
      { store: 'Sephora', capacity: '100 ml', price: 321.00, url: 'https://www.sephora.pl/search?q=Light%20Blue%20Eau%20Intense' }
    ]
  },
  {
    id: 'lattafa-khamrah',
    name: 'Lattafa Khamrah EDP',
    brand: 'Lattafa',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 143.50,
    oldPrice: 160.50,
    discount: 11,
    mainStore: 'Notino',
    badge: 'ARABSKIE • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: false,
    arabic: true,
    longevity: { hours: '10–12 godz.', percent: 94, projection: 'Bardzo mocna' },
    image: 'images/lattafa-khamrah.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Maciek D.', date: 'wczoraj', rating: 5, text: 'Szarlotka z cynamonem i praliną za ułamek ceny niszy. Trzyma 12h!' },
      { author: 'Wiktoria L.', date: '6 dni temu', rating: 5, text: 'Poniżej stówki nie ma lepszego otulacza na zimę.' }
    ],
    notes: { top: 'Cynamon, Gałka muszkatołowa, Bergamotka', heart: 'Daktyle, Pralina, Tuberoza', base: 'Wanilia, Bób tonka, Drzewo bursztynowe, Mirra' },
    bottle: { shape: 'square', glass: '#6b3e1b', liquid: '#8c5124', cap: '#2b1c12', accent: '#e0b86b', label: 'KHAMRAH' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 143.50, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Khamrah%20EDP' },
      { store: 'Hebe', capacity: '100 ml', price: 155.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Khamrah%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 159.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Khamrah%20EDP' }
    ]
  },
  {
    id: 'lattafa-asad',
    name: 'Lattafa Asad EDP',
    brand: 'Lattafa',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 108.90,
    oldPrice: 139.00,
    discount: 22,
    mainStore: 'Notino',
    badge: 'ARABSKIE • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: false,
    niche: false,
    arabic: true,
    longevity: { hours: '8–10 godz.', percent: 86, projection: 'Mocna' },
    image: 'images/lattafa-asad.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Kamil O.', date: '3 dni temu', rating: 5, text: 'Świetny przyprawowo-waniliowy klimat w stylu Sauvage Elixir za grosze.' },
      { author: 'Marek P.', date: 'tydzień temu', rating: 5, text: 'Trwałość spokojnie 8-9 godzin, bardzo opłacalny zakup.' }
    ],
    notes: { top: 'Czarny pieprz, Tytoń, Ananas', heart: 'Paczula, Kawa, Irys', base: 'Wanilia, Ambra, Suche drewno, Benzoes' },
    bottle: { shape: 'cylinder', glass: '#1a1a1c', liquid: '#0f0f10', cap: '#111214', accent: '#d4af37', label: 'ASAD' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 108.90, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Asad%20EDP' },
      { store: 'Hebe', capacity: '100 ml', price: 118.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Asad%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 121.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Asad%20EDP' }
    ]
  },
  {
    id: 'lattafa-yara',
    name: 'Lattafa Yara EDP',
    brand: 'Lattafa',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 111.50,
    oldPrice: 145.00,
    discount: 23,
    mainStore: 'Notino',
    badge: 'ARABSKIE • WIOSNA',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: true,
    niche: false,
    arabic: true,
    longevity: { hours: '7–9 godz.', percent: 80, projection: 'Umiarkowana / Dobra' },
    image: 'images/lattafa-yara.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Julia M.', date: '2 dni temu', rating: 5, text: 'Kremowy truskawkowy koktajl z wanilią. Poniżej 100 zł prawdziwy hit!' },
      { author: 'Sandra K.', date: 'tydzień temu', rating: 5, text: 'Delikatny, słodki i bardzo przyjemny.' }
    ],
    notes: { top: 'Orchidea, Heliotrop, Tangeryna', heart: 'Akord gourmand, Owoce tropikalne', base: 'Wanilia, Piżmo, Drzewo sandałowe' },
    bottle: { shape: 'tall', glass: '#e5a8b8', liquid: '#f2c2cf', cap: '#d1d5db', accent: '#ffffff', label: 'YARA' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 111.50, url: 'https://www.notino.pl/search.asp?exps=Lattafa%20Yara%20EDP' },
      { store: 'Hebe', capacity: '100 ml', price: 120.00, url: 'https://www.hebe.pl/search?q=Lattafa%20Yara%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 124.00, url: 'https://www.douglas.pl/pl/search?q=Lattafa%20Yara%20EDP' }
    ]
  },
  {
    id: 'nautica-voyage',
    name: 'Nautica Voyage EDT',
    brand: 'Nautica',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 82.90,
    oldPrice: 119.00,
    discount: 30,
    mainStore: 'Notino',
    badge: 'LATO • BUDŻET',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/nautica-voyage.jpg',
    rating: 4.6,
    reviews: [
      { author: 'Filip Z.', date: '4 dni temu', rating: 5, text: 'Świeże zielone jabłko i woda. Idealny na siłownię i upały poniżej 100 zł.' },
      { author: 'Kuba T.', date: '2 tyg. temu', rating: 4, text: 'Prosty, przyjemny i tani jak na oryginalny flakon.' }
    ],
    notes: { top: 'Zielone liście, Jabłko', heart: 'Lotos, Mimoza', base: 'Piżmo, Cedr, Mech dębowy, Bursztyn' },
    bottle: { shape: 'tall', glass: '#38768f', liquid: '#4b93b0', cap: '#9aa3ad', accent: '#e2e8f0', label: 'VOYAGE' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 82.90, url: 'https://www.notino.pl/search.asp?exps=Nautica%20Voyage%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 90.00, url: 'https://www.douglas.pl/pl/search?q=Nautica%20Voyage%20EDT' },
      { store: 'Sephora', capacity: '100 ml', price: 92.00, url: 'https://www.sephora.pl/search?q=Nautica%20Voyage%20EDT' }
    ]
  },
  {
    id: 'calvin-klein-ck-one',
    name: 'Calvin Klein CK One EDT',
    brand: 'Calvin Klein',
    gender: 'Unisex',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 90.50,
    oldPrice: 129.00,
    discount: 30,
    mainStore: 'Notino',
    badge: 'LATO • KLASYK',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/ck-one.jpg',
    rating: 4.6,
    reviews: [
      { author: 'Mateusz W.', date: '5 dni temu', rating: 5, text: 'Cytrusowa legenda lat 90., super na co dzień poniżej stówki.' },
      { author: 'Klaudia S.', date: '3 tyg. temu', rating: 4, text: 'Świeży, lekki i bardzo uniwersalny.' }
    ],
    notes: { top: 'Cytryna, Zielone nuty, Bergamotka, Ananas', heart: 'Jaśmin, Konwalia, Róża, Fiołek', base: 'Piżmo, Cedr, Drzewo sandałowe, Zielona herbata' },
    bottle: { shape: 'tall', glass: '#9ca3af', liquid: '#cbd5e1', cap: '#d1d5db', accent: '#111214', label: 'CK ONE' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 90.50, url: 'https://www.notino.pl/search.asp?exps=Calvin%20Klein%20CK%20One%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 98.00, url: 'https://www.douglas.pl/pl/search?q=Calvin%20Klein%20CK%20One%20EDT' },
      { store: 'Sephora', capacity: '100 ml', price: 100.00, url: 'https://www.sephora.pl/search?q=Calvin%20Klein%20CK%20One%20EDT' }
    ]
  },
  {
    id: 'david-beckham-classic-blue',
    name: 'David Beckham Classic Blue',
    brand: 'David Beckham',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 50.50,
    oldPrice: 89.00,
    discount: 43,
    mainStore: 'Notino',
    badge: 'LATO • BUDŻET',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/beckham-classic-blue.jpg',
    rating: 4.5,
    reviews: [
      { author: 'Krzysztof J.', date: 'tydzień temu', rating: 5, text: 'Za 69 zł w Rossmannie na co dzień do pracy jest super.' },
      { author: 'Piotr G.', date: '2 tyg. temu', rating: 4, text: 'Przyjemny grejpfrut i ananas, bardzo bezpieczny zapach.' }
    ],
    notes: { top: 'Ananas, Grejpfrut, Liść fiołka', heart: 'Szałwia, Geranium, Jabłko', base: 'Kaszmeran, Paczula, Mech' },
    bottle: { shape: 'square', glass: '#2d5c88', liquid: '#417ab0', cap: '#1e293b', accent: '#e2e8f0', label: 'CLASSIC' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 50.50, url: 'https://www.notino.pl/search.asp?exps=David%20Beckham%20Classic%20Blue' },
      { store: 'Douglas', capacity: '100 ml', price: 55.00, url: 'https://www.douglas.pl/pl/search?q=David%20Beckham%20Classic%20Blue' },
      { store: 'Sephora', capacity: '100 ml', price: 56.00, url: 'https://www.sephora.pl/search?q=David%20Beckham%20Classic%20Blue' }
    ]
  },
  {
    id: 'armaf-club-de-nuit',
    name: 'Club de Nuit Intense Man',
    brand: 'Armaf',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '105 ml',
    price: 172.90,
    oldPrice: 219.00,
    discount: 21,
    mainStore: 'Notino',
    badge: 'ARABSKIE • KLASYK',
    seasons: ['Wiosna', 'Lato', 'Jesień', 'Zima'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: false,
    arabic: true,
    longevity: { hours: '9–11 godz.', percent: 90, projection: 'Bardzo mocna' },
    image: 'images/armaf-cdnim.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Sebastian L.', date: '2 dni temu', rating: 5, text: 'Po 15 minutach od aplikacji pachnie niemal identycznie jak Aventus za ułamek ceny.' },
      { author: 'Damian K.', date: '10 dni temu', rating: 4, text: 'Otwarcie ostre cytrynowe, ale baza jest genialna i trzyma cały dzień.' }
    ],
    notes: { top: 'Cytryna, Ananas, Bergamotka, Czarna porzeczka', heart: 'Brzoza, Jaśmin, Róża', base: 'Piżmo, Ambra, Paczula, Wanilia' },
    bottle: { shape: 'square', glass: '#1a1b1f', liquid: '#24262c', cap: '#0e0f12', accent: '#b8bec9', label: 'CDNIM' },
    offers: [
      { store: 'Notino', capacity: '105 ml', price: 172.90, url: 'https://www.notino.pl/search.asp?exps=Club%20de%20Nuit%20Intense%20Man' },
      { store: 'Hebe', capacity: '105 ml', price: 187.00, url: 'https://www.hebe.pl/search?q=Club%20de%20Nuit%20Intense%20Man' },
      { store: 'Douglas', capacity: '105 ml', price: 192.00, url: 'https://www.douglas.pl/pl/search?q=Club%20de%20Nuit%20Intense%20Man' }
    ]
  },
  {
    id: 'mfk-baccarat-rouge-540',
    name: 'Baccarat Rouge 540 EDP',
    brand: 'Maison Francis Kurkdjian',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '70 ml',
    price: 1090.00,
    oldPrice: null,
    discount: null,
    mainStore: 'Douglas',
    badge: 'NISZA • LUXURY',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: true,
    image: 'images/baccarat-rouge-540.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Julia K.', date: '3 dni temu', rating: 5, text: 'Niepowtarzalny ogon szafranu i karmelizowanej ambry. Klasa sama w sobie.' },
      { author: 'Marek O.', date: 'miesiąc temu', rating: 5, text: 'Jedno psiknięcie wystarcza na cały dzień, absolutnie rozpoznawalny.' }
    ],
    notes: { top: 'Szafran, Jaśmin', heart: 'Drzewo bursztynowe, Ambra', base: 'Żywica jodłowa, Cedr' },
    bottle: { shape: 'square', glass: '#8a2323', liquid: '#b53434', cap: '#c9a44b', accent: '#f3d991', label: '540' },
    offers: [
      { store: 'Douglas', capacity: '70 ml', price: 1090.00, url: 'https://www.douglas.pl/pl/search?q=Baccarat%20Rouge%20540%20EDP' },
      { store: 'Sephora', capacity: '70 ml', price: 1177.00, url: 'https://www.sephora.pl/search?q=Baccarat%20Rouge%20540%20EDP' },
      { store: 'Notino', capacity: '70 ml', price: 1210.00, url: 'https://www.notino.pl/search.asp?exps=Baccarat%20Rouge%20540%20EDP' }
    ]
  },
  {
    id: 'creed-aventus',
    name: 'Creed Aventus EDP',
    brand: 'Creed',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 899.00,
    oldPrice: 1265.00,
    discount: 29,
    mainStore: 'Notino',
    badge: 'NISZA • KLASYK',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: true,
    niche: true,
    image: 'images/creed-aventus.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Patryk H.', date: '6 dni temu', rating: 5, text: 'Król męskiej niszy — dymny ananas i brzoza, zawsze robi wrażenie.' },
      { author: 'Szymon J.', date: '3 tyg. temu', rating: 5, text: 'Drogi, ale żadna kopia nie ma takiego otwarcia jak oryginał.' }
    ],
    notes: { top: 'Ananas, Bergamotka, Czarna porzeczka, Jabłko', heart: 'Brzoza, Paczula, Jaśmin, Róża', base: 'Piżmo, Mech dębowy, Ambra, Wanilia' },
    bottle: { shape: 'cylinder', glass: '#262930', liquid: '#3b3f4a', cap: '#111214', accent: '#d1d5db', label: 'AVENTUS' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 899.00, url: 'https://www.notino.pl/search.asp?exps=Creed%20Aventus%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 971.00, url: 'https://www.douglas.pl/pl/search?q=Creed%20Aventus%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 998.00, url: 'https://www.sephora.pl/search?q=Creed%20Aventus%20EDP' }
    ]
  },
  {
    id: 'tom-ford-oud-wood',
    name: 'Tom Ford Oud Wood',
    brand: 'Tom Ford',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '50 ml',
    price: 944.25,
    oldPrice: 1099.00,
    discount: 14,
    mainStore: 'Douglas',
    badge: 'NISZA • ZIMA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/tom-ford-oud-wood.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Robert C.', date: 'tydzień temu', rating: 5, text: 'Luksusowy, bardzo noszalny oud z kardamonem i drzewem sandałowym.' },
      { author: 'Konrad M.', date: 'miesiąc temu', rating: 5, text: 'Do garnituru i płaszcza jesienią nie ma sobie równych.' }
    ],
    notes: { top: 'Różowy pieprz, Kardamon', heart: 'Agar (Oud), Drzewo sandałowe, Wetyweria', base: 'Bób tonka, Wanilia, Ambra' },
    bottle: { shape: 'square', glass: '#262322', liquid: '#363230', cap: '#141211', accent: '#c9a45c', label: 'OUD WOOD' },
    offers: [
      { store: 'Douglas', capacity: '50 ml', price: 944.25, url: 'https://www.douglas.pl/pl/search?q=Tom%20Ford%20Oud%20Wood' },
      { store: 'Sephora', capacity: '50 ml', price: 1020.00, url: 'https://www.sephora.pl/search?q=Tom%20Ford%20Oud%20Wood' },
      { store: 'Notino', capacity: '50 ml', price: 1048.00, url: 'https://www.notino.pl/search.asp?exps=Tom%20Ford%20Oud%20Wood' }
    ]
  },
  {
    id: 'tom-ford-lost-cherry',
    name: 'Tom Ford Lost Cherry',
    brand: 'Tom Ford',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '50 ml',
    price: 1709.00,
    oldPrice: null,
    discount: null,
    mainStore: 'Douglas',
    badge: 'NISZA • WIŚNIA',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/tom-ford-lost-cherry.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Zofia K.', date: '3 dni temu', rating: 5, text: 'Likier wiśniowy z gorzkim migdałem i bobem tonka. Obłędny!' },
      { author: 'Lena B.', date: '2 tyg. temu', rating: 5, text: 'Najbardziej uzależniający wiśniowy zapach.' }
    ],
    notes: { top: 'Gorzki migdał, Czarna wiśnia, Likier wiśniowy', heart: 'Wiśnia, Śliwka, Róża turecka, Jaśmin', base: 'Bób tonka, Wanilia, Cynamon, Balsam peruwiański' },
    bottle: { shape: 'square', glass: '#6b1422', liquid: '#8c1b2d', cap: '#520f1a', accent: '#f3c6cf', label: 'CHERRY' },
    offers: [
      { store: 'Douglas', capacity: '50 ml', price: 1709.00, url: 'https://www.douglas.pl/pl/search?q=Tom%20Ford%20Lost%20Cherry' },
      { store: 'Sephora', capacity: '50 ml', price: 1846.00, url: 'https://www.sephora.pl/search?q=Tom%20Ford%20Lost%20Cherry' },
      { store: 'Notino', capacity: '50 ml', price: 1897.00, url: 'https://www.notino.pl/search.asp?exps=Tom%20Ford%20Lost%20Cherry' }
    ]
  },
  {
    id: 'xerjoff-naxos',
    name: 'Xerjoff XJ 1861 Naxos',
    brand: 'Xerjoff',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 949.00,
    oldPrice: null,
    discount: null,
    mainStore: 'Douglas',
    badge: 'NISZA • JESIEŃ',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/xerjoff-naxos.jpg',
    rating: 5.0,
    reviews: [
      { author: 'Wiktor S.', date: 'wczoraj', rating: 5, text: 'Miód, lawenda i słodki liść tytoniu — absolutne arcydzieło perfumerii.' },
      { author: 'Paweł R.', date: '2 tyg. temu', rating: 5, text: 'Najlepszy zakup w kolekcji, jakość składników czuć od pierwszej sekundy.' }
    ],
    notes: { top: 'Lawenda, Bergamotka, Cytryna', heart: 'Miód, Cynamon, Drewno kaszmirowe, Jaśmin', base: 'Liść tytoniu, Wanilia, Bób tonka' },
    bottle: { shape: 'cylinder', glass: '#7a5c28', liquid: '#a6803c', cap: '#d4af37', accent: '#f5e1a4', label: 'NAXOS' },
    offers: [
      { store: 'Douglas', capacity: '100 ml', price: 949.00, url: 'https://www.douglas.pl/pl/search?q=Xerjoff%20XJ%201861%20Naxos' },
      { store: 'Sephora', capacity: '100 ml', price: 1025.00, url: 'https://www.sephora.pl/search?q=Xerjoff%20XJ%201861%20Naxos' },
      { store: 'Notino', capacity: '100 ml', price: 1053.00, url: 'https://www.notino.pl/search.asp?exps=Xerjoff%20XJ%201861%20Naxos' }
    ]
  },
  {
    id: 'pdm-layton',
    name: 'Parfums de Marly Layton',
    brand: 'Parfums de Marly',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '125 ml',
    price: 999.00,
    oldPrice: 1149.00,
    discount: 13,
    mainStore: 'Notino',
    badge: 'NISZA • ZIMA',
    seasons: ['Jesień', 'Zima', 'Wiosna'],
    occasions: ['Wieczór'],
    bestseller: true,
    niche: true,
    image: 'images/pdm-layton.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Borys K.', date: '3 dni temu', rating: 5, text: 'Jabłko, kardamon i wanilia — niszowy król komplementów.' },
      { author: 'Mikołaj W.', date: 'tydzień temu', rating: 5, text: 'Bardzo trwały i niezwykle elegancki.' }
    ],
    notes: { top: 'Jabłko, Lawenda, Bergamotka, Mandarynka', heart: 'Geranium, Fiołek, Jaśmin', base: 'Wanilia, Kardamon, Drzewo sandałowe, Pieprz' },
    bottle: { shape: 'square', glass: '#18243b', liquid: '#111a2b', cap: '#9ca3af', accent: '#e5e7eb', label: 'LAYTON' },
    offers: [
      { store: 'Notino', capacity: '125 ml', price: 999.00, url: 'https://www.notino.pl/search.asp?exps=Parfums%20de%20Marly%20Layton' },
      { store: 'Douglas', capacity: '125 ml', price: 1079.00, url: 'https://www.douglas.pl/pl/search?q=Parfums%20de%20Marly%20Layton' },
      { store: 'Sephora', capacity: '125 ml', price: 1109.00, url: 'https://www.sephora.pl/search?q=Parfums%20de%20Marly%20Layton' }
    ]
  },
  {
    id: 'initio-side-effect',
    name: 'Initio Side Effect EDP',
    brand: 'Initio Parfums Privés',
    gender: 'Unisex',
    concentration: 'EDP',
    capacity: '90 ml',
    price: 1049.00,
    oldPrice: null,
    discount: null,
    mainStore: 'Douglas',
    badge: 'NISZA • WIECZÓR',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: true,
    image: 'images/initio-side-effect.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Kacper D.', date: '5 dni temu', rating: 5, text: 'Rum, tytoń, cynamon i wanilia. Najbardziej zmysłowa nisza na noc.' },
      { author: 'Weronika B.', date: '3 tyg. temu', rating: 5, text: 'Uzależniający i niesamowicie trwały.' }
    ],
    notes: { top: 'Rum, Cynamon', heart: 'Tytoń, Szafran', base: 'Drzewo sandałowe, Hedione' },
    bottle: { shape: 'square', glass: '#2d1624', liquid: '#3d1c30', cap: '#111214', accent: '#d4af37', label: 'INITIO' },
    offers: [
      { store: 'Douglas', capacity: '90 ml', price: 1049.00, url: 'https://www.douglas.pl/pl/search?q=Initio%20Side%20Effect%20EDP' },
      { store: 'Sephora', capacity: '90 ml', price: 1133.00, url: 'https://www.sephora.pl/search?q=Initio%20Side%20Effect%20EDP' },
      { store: 'Notino', capacity: '90 ml', price: 1164.00, url: 'https://www.notino.pl/search.asp?exps=Initio%20Side%20Effect%20EDP' }
    ]
  },
  {
    id: 'givenchy-gentleman-reserve-privee',
    name: 'Gentleman Réserve Privée',
    brand: 'Givenchy',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 389.00,
    oldPrice: 479.00,
    discount: 19,
    mainStore: 'Notino',
    badge: 'ZIMA • WHISKY',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/givenchy-reserve-privee.jpg',
    rating: 4.9,
    reviews: [
      { author: 'Michał T.', date: '2 dni temu', rating: 5, text: 'Irys, kasztan i whisky — pachnie jak drogi garnitur i wieczorny koktajl.' },
      { author: 'Tomasz R.', date: '2 tyg. temu', rating: 5, text: 'Bardzo szlachetny i ciepły zapach.' }
    ],
    notes: { top: 'Bergamotka', heart: 'Irys, Kasztan', base: 'Whisky, Nuty drzewne, Bursztyn' },
    bottle: { shape: 'tall', glass: '#6b3e1f', liquid: '#8a522b', cap: '#111214', accent: '#e5c185', label: 'GENTLEMAN' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 389.00, url: 'https://www.notino.pl/search.asp?exps=Gentleman%20R%C3%A9serve%20Priv%C3%A9e' },
      { store: 'Douglas', capacity: '100 ml', price: 420.00, url: 'https://www.douglas.pl/pl/search?q=Gentleman%20R%C3%A9serve%20Priv%C3%A9e' },
      { store: 'Sephora', capacity: '100 ml', price: 432.00, url: 'https://www.sephora.pl/search?q=Gentleman%20R%C3%A9serve%20Priv%C3%A9e' }
    ]
  },
  {
    id: 'calvin-klein-eternity-men',
    name: 'CK Eternity for Men EDT',
    brand: 'Calvin Klein',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 119.00,
    oldPrice: 179.00,
    discount: 34,
    mainStore: 'Rossmann',
    badge: 'WIOSNA • KLASYK',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/ck-eternity-men.jpg',
    rating: 4.6,
    reviews: [
      { author: 'Marek S.', date: '6 dni temu', rating: 5, text: 'Ponadczasowy świeżak za trochę ponad stówkę.' },
      { author: 'Andrzej K.', date: 'miesiąc temu', rating: 4, text: 'Czysty, ziołowo-cytrusowy klasyk do pracy.' }
    ],
    notes: { top: 'Lawenda, Cytryna, Bergamotka, Mandarynka', heart: 'Szałwia, Jagody jałowca, Bazylia, Geranium', base: 'Drzewo sandałowe, Wetyweria, Piżmo, Brazylijskie drzewo różane' },
    bottle: { shape: 'tall', glass: '#8da399', liquid: '#a9bfb5', cap: '#cbd5e1', accent: '#f1f5f9', label: 'ETERNITY' },
    offers: [
      { store: 'Rossmann', capacity: '100 ml', price: 119.00, url: 'https://www.rossmann.pl/szukaj?Search=CK%20Eternity%20for%20Men%20EDT' },
      { store: 'Notino', capacity: '100 ml', price: 129.00, url: 'https://www.notino.pl/search.asp?exps=CK%20Eternity%20for%20Men%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 132.00, url: 'https://www.douglas.pl/pl/search?q=CK%20Eternity%20for%20Men%20EDT' }
    ]
  },
  {
    id: 'joop-homme-edt',
    name: 'Joop! Homme EDT',
    brand: 'Joop!',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '125 ml',
    price: 95.00,
    oldPrice: 149.00,
    discount: 36,
    mainStore: 'Rossmann',
    badge: 'ZIMA • BUDŻET',
    seasons: ['Jesień', 'Zima'],
    occasions: ['Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/joop-homme.jpg',
    rating: 4.5,
    reviews: [
      { author: 'Łukasz B.', date: 'tydzień temu', rating: 5, text: 'Atomowa projekcja i trwałość za niecałe 100 zł.' },
      { author: 'Daniel N.', date: '2 tyg. temu', rating: 4, text: 'Słodko-cynamonowy klasyk na chłodne dni.' }
    ],
    notes: { top: 'Kwiat pomarańczy, Mandarynka, Bergamotka, Cytryna', heart: 'Cynamon, Heliotrop, Jaśmin, Kardamon', base: 'Wanilia, Bób tonka, Drzewo sandałowe, Paczula' },
    bottle: { shape: 'square', glass: '#8a1c4a', liquid: '#b0255f', cap: '#111214', accent: '#f9a8d4', label: 'JOOP!' },
    offers: [
      { store: 'Rossmann', capacity: '125 ml', price: 95.00, url: 'https://www.rossmann.pl/szukaj?Search=Joop!%20Homme%20EDT' },
      { store: 'Notino', capacity: '125 ml', price: 103.00, url: 'https://www.notino.pl/search.asp?exps=Joop!%20Homme%20EDT' },
      { store: 'Douglas', capacity: '125 ml', price: 105.00, url: 'https://www.douglas.pl/pl/search?q=Joop!%20Homme%20EDT' }
    ]
  },
  {
    id: 'chloe-edp',
    name: 'Chloé Eau de Parfum',
    brand: 'Chloé',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '75 ml',
    price: 349.00,
    oldPrice: 439.00,
    discount: 20,
    mainStore: 'Notino',
    badge: 'WIOSNA • RÓŻA',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: true,
    niche: false,
    image: 'images/chloe-edp.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Kasia W.', date: '3 dni temu', rating: 5, text: 'Czysta, pudrowa róża z liczi i piwonią. Piękny zapach na wiosnę.' },
      { author: 'Monika D.', date: 'tydzień temu', rating: 5, text: 'Bardzo elegancki i kobiecy, idealny na co dzień.' }
    ],
    notes: { top: 'Piwonia, Liczi, Frezja', heart: 'Róża, Konwalia, Magnolia', base: 'Cedr Virginia, Bursztyn' },
    bottle: { shape: 'square', glass: '#d9c0b2', liquid: '#ebd6cb', cap: '#cbd5e1', accent: '#f8fafc', label: 'CHLOE' },
    offers: [
      { store: 'Notino', capacity: '75 ml', price: 349.00, url: 'https://www.notino.pl/search.asp?exps=Chlo%C3%A9%20Eau%20de%20Parfum' },
      { store: 'Douglas', capacity: '75 ml', price: 377.00, url: 'https://www.douglas.pl/pl/search?q=Chlo%C3%A9%20Eau%20de%20Parfum' },
      { store: 'Sephora', capacity: '75 ml', price: 387.00, url: 'https://www.sephora.pl/search?q=Chlo%C3%A9%20Eau%20de%20Parfum' }
    ]
  },
  {
    id: 'gucci-flora-gorgeous-gardenia',
    name: 'Gucci Flora Gorgeous Gardenia',
    brand: 'Gucci',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 429.00,
    oldPrice: 519.00,
    discount: 17,
    mainStore: 'Sephora',
    badge: 'WIOSNA • LATO',
    seasons: ['Wiosna', 'Lato'],
    occasions: ['Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/gucci-flora-gardenia.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Oliwia P.', date: '4 dni temu', rating: 5, text: 'Słodka gardenia i brązowy cukier z kwiatem gruszy. Cudowny na wiosnę!' },
      { author: 'Natalia B.', date: '2 tyg. temu', rating: 5, text: 'Przepiękny różowy flakon i radosny zapach.' }
    ],
    notes: { top: 'Kwiat gruszy, Czerwone jagody, Mandarynka', heart: 'Gardenia, Jaśmin, Plumeria', base: 'Brązowy cukier, Paczula' },
    bottle: { shape: 'tall', glass: '#d98ca3', liquid: '#ebb0c2', cap: '#d4af37', accent: '#fef08a', label: 'FLORA' },
    offers: [
      { store: 'Sephora', capacity: '100 ml', price: 429.00, url: 'https://www.sephora.pl/search?q=Gucci%20Flora%20Gorgeous%20Gardenia' },
      { store: 'Notino', capacity: '100 ml', price: 463.00, url: 'https://www.notino.pl/search.asp?exps=Gucci%20Flora%20Gorgeous%20Gardenia' },
      { store: 'Douglas', capacity: '100 ml', price: 476.00, url: 'https://www.douglas.pl/pl/search?q=Gucci%20Flora%20Gorgeous%20Gardenia' }
    ]
  },
  {
    id: 'montblanc-explorer',
    name: 'Montblanc Explorer EDP',
    brand: 'Montblanc',
    gender: 'Męskie',
    concentration: 'EDP',
    capacity: '100 ml',
    price: 189.00,
    oldPrice: 259.00,
    discount: 27,
    mainStore: 'Notino',
    badge: 'CAŁOROCZNE',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień'],
    bestseller: true,
    niche: false,
    image: 'images/montblanc-explorer.jpg',
    rating: 4.7,
    reviews: [
      { author: 'Bartek N.', date: '2 dni temu', rating: 5, text: 'Świetna alternatywa dla Aventusa poniżej 200 zł. Elegancki i uniwersalny.' },
      { author: 'Kuba M.', date: 'tydzień temu', rating: 5, text: 'Bergamotka i wetyweria na każdy dzień do pracy.' }
    ],
    notes: { top: 'Bergamotka, Różowy pieprz, Szałwia', heart: 'Haitańska wetyweria, Skóra', base: 'Ambroksan, Akigalawood, Paczula, Ziarno kakaowca' },
    bottle: { shape: 'cylinder', glass: '#1f2229', liquid: '#2c303a', cap: '#111214', accent: '#d1d5db', label: 'EXPLORER' },
    offers: [
      { store: 'Notino', capacity: '100 ml', price: 189.00, url: 'https://www.notino.pl/search.asp?exps=Montblanc%20Explorer%20EDP' },
      { store: 'Douglas', capacity: '100 ml', price: 204.00, url: 'https://www.douglas.pl/pl/search?q=Montblanc%20Explorer%20EDP' },
      { store: 'Sephora', capacity: '100 ml', price: 210.00, url: 'https://www.sephora.pl/search?q=Montblanc%20Explorer%20EDP' }
    ]
  },
  {
    id: 'hugo-boss-the-scent',
    name: 'Hugo Boss The Scent EDT',
    brand: 'Hugo Boss',
    gender: 'Męskie',
    concentration: 'EDT',
    capacity: '100 ml',
    price: 239.00,
    oldPrice: 319.00,
    discount: 25,
    mainStore: 'Rossmann',
    badge: 'JESIEŃ • RANDKA',
    seasons: ['Wiosna', 'Jesień', 'Zima'],
    occasions: ['Wieczór', 'Na co dzień'],
    bestseller: false,
    niche: false,
    image: 'images/boss-the-scent.jpg',
    rating: 4.6,
    reviews: [
      { author: 'Adrian W.', date: '5 dni temu', rating: 5, text: 'Owoc maninka z imbirem i skórą — bardzo przyjemny, przyciągający zapach.' },
      { author: 'Szymon T.', date: '2 tyg. temu', rating: 4, text: 'Bardzo bezpieczny wybór na prezent lub randkę.' }
    ],
    notes: { top: 'Imbir, Mandarynka, Bergamotka', heart: 'Maninka, Lawenda', base: 'Skóra, Nuty drzewne' },
    bottle: { shape: 'cylinder', glass: '#754c24', liquid: '#966331', cap: '#262930', accent: '#d1d5db', label: 'THE SCENT' },
    offers: [
      { store: 'Rossmann', capacity: '100 ml', price: 239.00, url: 'https://www.rossmann.pl/szukaj?Search=Hugo%20Boss%20The%20Scent%20EDT' },
      { store: 'Notino', capacity: '100 ml', price: 258.00, url: 'https://www.notino.pl/search.asp?exps=Hugo%20Boss%20The%20Scent%20EDT' },
      { store: 'Douglas', capacity: '100 ml', price: 265.00, url: 'https://www.douglas.pl/pl/search?q=Hugo%20Boss%20The%20Scent%20EDT' }
    ]
  },
  {
    id: 'paco-rabanne-olympea',
    name: 'Rabanne Olympéa EDP',
    brand: 'Rabanne',
    gender: 'Damskie',
    concentration: 'EDP',
    capacity: '80 ml',
    price: 329.00,
    oldPrice: 419.00,
    discount: 21,
    mainStore: 'Hebe',
    badge: 'LATO • SŁONA WANILIA',
    seasons: ['Wiosna', 'Lato', 'Jesień'],
    occasions: ['Na co dzień', 'Wieczór'],
    bestseller: false,
    niche: false,
    image: 'images/paco-olympea.jpg',
    rating: 4.8,
    reviews: [
      { author: 'Karolina S.', date: '4 dni temu', rating: 5, text: 'Słona wanilia z wodnym jaśminem — oryginalna i bardzo trwała.' },
      { author: 'Magda P.', date: '3 tyg. temu', rating: 5, text: 'Jeden z najlepszych zapachów na lato i ciepłe wieczory.' }
    ],
    notes: { top: 'Jaśmin wodny, Zielona mandarynka, Kwiat imbiru', heart: 'Sól, Wanilia', base: 'Ambra, Drzewo kaszmirowe, Drzewo sandałowe' },
    bottle: { shape: 'cylinder', glass: '#c98880', liquid: '#df9e96', cap: '#d4af37', accent: '#fef08a', label: 'OLYMPEA' },
    offers: [
      { store: 'Hebe', capacity: '80 ml', price: 329.00, url: 'https://www.hebe.pl/search?q=Rabanne%20Olymp%C3%A9a%20EDP' },
      { store: 'Notino', capacity: '80 ml', price: 355.00, url: 'https://www.notino.pl/search.asp?exps=Rabanne%20Olymp%C3%A9a%20EDP' },
      { store: 'Douglas', capacity: '80 ml', price: 365.00, url: 'https://www.douglas.pl/pl/search?q=Rabanne%20Olymp%C3%A9a%20EDP' }
    ]
  }
];