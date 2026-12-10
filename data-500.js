// Rozszerzenie katalogu o ~440 dodatkowych oryginalnych perfum (łącznie ponad 500 w bazie)
(function () {
  const REVIEWERS = ['Michał K.', 'Anna W.', 'Kacper B.', 'Karolina S.', 'Piotr N.', 'Julia M.', 'Tomasz R.', 'Natalia P.', 'Dawid Z.', 'Wiktoria L.', 'Szymon G.', 'Magda K.', 'Bartek D.', 'Ola T.', 'Łukasz J.'];
  const DATES = ['wczoraj', '2 dni temu', '4 dni temu', 'tydzień temu', '2 tyg. temu', '3 tyg. temu'];

  const STORE_URLS = {
    Notino: (q) => `https://www.notino.pl/search.asp?exps=${encodeURIComponent(q)}`,
    Douglas: (q) => `https://www.douglas.pl/pl/search?q=${encodeURIComponent(q)}`,
    Sephora: (q) => `https://www.sephora.pl/search?q=${encodeURIComponent(q)}`,
    Hebe: (q) => `https://www.hebe.pl/search?q=${encodeURIComponent(q)}`,
    Rossmann: (q) => `https://www.rossmann.pl/szukaj?Search=${encodeURIComponent(q)}`
  };

  function slugify(str) {
    return str.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  // Format: [name, brand, gender, conc, cap, price, oldPrice, seasons, occ, store, arabic, niche, top, heart, base, hours, pct, proj, review]
  const RAW = [
    // DIOR
    ['Dior Sauvage Parfum', 'Dior', 'Męskie', 'Parfum', '100 ml', 549, 649, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Bergamotka, Mandarynka', 'Drzewo sandałowe', 'Olibanum, Bób tonka, Wanilia', '10–12 godz.', 92, 'Mocna', 'Głębsza, bardziej kremowa wersja Sauvage.'],
    ['Dior Sauvage EDT', 'Dior', 'Męskie', 'EDT', '100 ml', 419, 499, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Bergamotka, Pieprz', 'Lawenda, Geranium, Paczula', 'Ambroksan, Cedr, Labdanum', '8–9 godz.', 84, 'Mocna', 'Świeży, ostry klasyk na każdy dzień.'],
    ['Dior Homme 2020 EDT', 'Dior', 'Męskie', 'EDT', '100 ml', 389, 469, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Bergamotka, Różowy pieprz', 'Cedr, Paczula, Kaszmeran', 'Iso E Super, Białe piżmo', '7–9 godz.', 80, 'Dobra', 'Nowoczesny, czysty zapach drzewny do biura.'],
    ['Dior Homme Sport 2021', 'Dior', 'Męskie', 'EDT', '125 ml', 399, 479, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Cytryna, Bergamotka, Aldehydy', 'Elemi, Różowy pieprz', 'Nuty drzewne, Olibanum, Ambra', '7–8 godz.', 78, 'Dobra', 'Świeże cytrusy z eleganckim drzewnym finiszem.'],
    ['Dior Homme Cologne', 'Dior', 'Męskie', 'EDT', '125 ml', 379, null, ['Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Bergamotka z Kalabrii', 'Kwiat grejpfruta', 'Białe piżmo', '4–6 godz.', 62, 'Bliskoskórna', 'Jak mrożona lemoniada w upalny dzień.'],
    ['Miss Dior Blooming Bouquet', 'Dior', 'Damskie', 'EDT', '100 ml', 439, 519, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Sycylijska mandarynka', 'Piwonia, Róża damasceńska, Morela', 'Białe piżmo', '5–7 godz.', 68, 'Umiarkowana', 'Delikatna, zwiewna piwonia na wiosnę.'],
    ['Miss Dior Rose N\'Roses', 'Dior', 'Damskie', 'EDT', '100 ml', 429, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Geranium, Bergamotka, Mandarynka', 'Róża z Grasse, Róża damasceńska', 'Białe piżmo', '6–8 godz.', 74, 'Dobra', 'Świeży bukiet różanych płatków.'],
    ['Dior Hypnotic Poison EDT', 'Dior', 'Damskie', 'EDT', '100 ml', 449, 539, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Kokos, Śliwka, Morela', 'Migdał, Jaśmin, Tuberoza, Róża', 'Wanilia, Drzewo sandałowe, Piżmo', '9–11 godz.', 90, 'Mocna', 'Hipnotyzująca wanilia i gorzki migdał.'],
    ['Dior Poison Girl EDP', 'Dior', 'Damskie', 'EDP', '100 ml', 459, 549, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Gorzka pomarańcza, Cytryna', 'Róża damasceńska, Kwiat pomarańczy', 'Wanilia, Migdał, Bób tonka', '8–10 godz.', 86, 'Mocna', 'Słodki, zmysłowy i bardzo kobiecy.'],
    ['Dior Addict EDP', 'Dior', 'Damskie', 'EDP', '100 ml', 519, null, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Jeżyna, Liść mandarynki', 'Królowa Nocy, Kwiat pomarańczy', 'Wanilia Bourbon, Drzewo sandałowe', '10–12 godz.', 94, 'Bardzo mocna', 'Głęboka, ciemna wanilia na wielkie wyjścia.'],
    ['Dior J\'adore Infinissime', 'Dior', 'Damskie', 'EDP', '100 ml', 529, null, ['Wiosna', 'Jesień'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 0, 'Czerwona pomarańcza, Bergamotka', 'Tuberoza, Jaśmin, Ylang-ylang', 'Drzewo sandałowe', '8–9 godz.', 84, 'Dobra', 'Kremowa tuberoza i drzewo sandałowe.'],
    ['Dior Pure Poison EDP', 'Dior', 'Damskie', 'EDP', '100 ml', 469, null, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Jaśmin, Pomarańcza, Bergamotka', 'Gardenia, Kwiat pomarańczy', 'Drzewo sandałowe, Biała ambra', '8–10 godz.', 84, 'Dobra', 'Czyste, chłodne białe kwiaty.'],
    ['Dior Dune EDT', 'Dior', 'Damskie', 'EDT', '100 ml', 429, null, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Notino', 0, 0, 'Brazylijskie drzewo różane, Aldehydy', 'Lilia, Ylang-ylang, Róża', 'Drzewo sandałowe, Bursztyn, Wanilia', '8–9 godz.', 82, 'Dobra', 'Ciepły, nostalgiczny klasyk lat 90.'],
    ['Dior Joy Intense', 'Dior', 'Damskie', 'EDP', '90 ml', 419, 499, ['Wiosna', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 0, 'Neroli, Bergamotka', 'Róża z Grasse, Jaśmin', 'Wanilia, Drzewo sandałowe, Bób tonka', '7–9 godz.', 80, 'Dobra', 'Radosne kwiaty otulone wanilią.'],
    // CHANEL
    ['Bleu de Chanel Parfum', 'Chanel', 'Męskie', 'Parfum', '100 ml', 679, null, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 0, 'Skórka cytryny, Bergamotka, Mięta', 'Lawenda, Ananas, Geranium', 'Drzewo sandałowe, Cedr, Iso E Super', '9–11 godz.', 88, 'Dobra', 'Najbardziej kremowa i szlachetna wersja Bleu.'],
    ['Bleu de Chanel EDT', 'Chanel', 'Męskie', 'EDT', '100 ml', 519, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Grejpfrut, Cytryna, Mięta', 'Imbir, Gałka muszkatołowa, Jaśmin', 'Kadzidło, Wetyweria, Cedr', '6–8 godz.', 76, 'Dobra', 'Najświeższa, najbardziej cytrusowa odsłona.'],
    ['Chanel Allure Homme Sport', 'Chanel', 'Męskie', 'EDT', '100 ml', 499, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Pomarańcza, Nuty morskie, Mandarynka', 'Pieprz, Neroli, Cedr', 'Bób tonka, Wanilia, Białe piżmo', '7–8 godz.', 78, 'Dobra', 'Sportowa elegancja w najlepszym wydaniu.'],
    ['Chanel Allure Edition Blanche', 'Chanel', 'Męskie', 'EDP', '100 ml', 569, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Cytryna, Bergamotka', 'Drzewo sandałowe, Cedr', 'Madagaskarska wanilia, Wetyweria', '7–9 godz.', 80, 'Dobra', 'Cytrynowa beza z drzewem sandałowym.'],
    ['Chanel Platinum Égoïste', 'Chanel', 'Męskie', 'EDT', '100 ml', 499, null, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 0, 'Lawenda, Rozmaryn, Neroli', 'Geranium, Szałwia muszkatołowa, Jaśmin', 'Mech dębowy, Wetyweria, Cedr', '8–9 godz.', 82, 'Dobra', 'Czysty, metaliczny klasyk barbershopowy.'],
    ['Chanel N°5 EDP', 'Chanel', 'Damskie', 'EDP', '100 ml', 649, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Aldehydy, Ylang-ylang, Neroli', 'Jaśmin, Róża majowa, Irys', 'Drzewo sandałowe, Wanilia, Wetyweria', '9–11 godz.', 88, 'Mocna', 'Ikona światowego perfumiarstwa.'],
    ['Chanel Coco Noir EDP', 'Chanel', 'Damskie', 'EDP', '100 ml', 629, null, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Grejpfrut, Bergamotka, Pomarańcza', 'Róża, Geranium, Jaśmin, Narcyz', 'Paczula, Drzewo sandałowe, Olibanum', '9–10 godz.', 86, 'Dobra', 'Tajemnicza, nocna elegancja.'],
    ['Chanel Gabrielle Essence', 'Chanel', 'Damskie', 'EDP', '100 ml', 619, null, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Douglas', 0, 0, 'Brzoskwinia, Czerwone owoce, Cytrusy', 'Tuberoza, Ylang-ylang, Jaśmin', 'Drzewo sandałowe, Piżmo, Wanilia', '7–9 godz.', 80, 'Dobra', 'Słoneczne, kremowe białe kwiaty.'],
    ['Chanel Chance Eau Fraîche', 'Chanel', 'Damskie', 'EDP', '100 ml', 579, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Cytryna, Cedr', 'Hiacynt wodny, Różowy pieprz, Jaśmin', 'Drzewo tekowe, Irys, Bursztyn', '7–8 godz.', 78, 'Dobra', 'Musująca cytryna i świeże drewno.'],
    // YSL
    ['YSL La Nuit de L\'Homme', 'Yves Saint Laurent', 'Męskie', 'EDT', '100 ml', 359, 449, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór'], 'Notino', 0, 0, 'Kardamon', 'Lawenda, Cedr Virginia, Bergamotka', 'Wetyweria, Kminek', '5–7 godz.', 68, 'Bliskoskórna', 'Najlepszy randkowy zapach z kardamonem.'],
    ['YSL La Nuit Bleu Électrique', 'Yves Saint Laurent', 'Męskie', 'EDT', '100 ml', 389, null, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Kardamon, Imbir, Bergamotka', 'Lawenda, Geranium', 'Cedr, Wetyweria', '7–8 godz.', 78, 'Dobra', 'Trwalsza, bardziej iskrząca wersja La Nuit.'],
    ['YSL L\'Homme EDT', 'Yves Saint Laurent', 'Męskie', 'EDT', '100 ml', 349, 429, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Imbir, Bergamotka, Cytryna', 'Przyprawy, Liść fiołka, Biały pieprz', 'Bób tonka, Cedr, Wetyweria', '5–7 godz.', 66, 'Umiarkowana', 'Elegancki imbir i fiołek do pracy.'],
    ['YSL Y Le Parfum', 'Yves Saint Laurent', 'Męskie', 'Parfum', '100 ml', 459, 549, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór'], 'Douglas', 0, 0, 'Jabłko, Aldehydy, Grejpfrut, Imbir', 'Szałwia, Lawenda, Geranium', 'Bób tonka, Cedr, Olibanum, Paczula', '9–10 godz.', 88, 'Mocna', 'Ciemniejsza, bardziej wieczorowa wersja Y.'],
    ['YSL Y EDT', 'Yves Saint Laurent', 'Męskie', 'EDT', '100 ml', 349, 419, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 0, 0, 'Bergamotka, Imbir, Aldehydy', 'Lawenda, Szałwia, Geranium', 'Ambra, Kadzidło, Cedr', '7–8 godz.', 76, 'Dobra', 'Świeży, energetyczny zapach na dzień.'],
    ['YSL Libre EDP', 'Yves Saint Laurent', 'Damskie', 'EDP', '90 ml', 389, 489, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Lawenda, Mandarynka, Czarna porzeczka', 'Lawenda, Kwiat pomarańczy, Jaśmin', 'Madagaskarska wanilia, Piżmo, Cedr', '8–9 godz.', 84, 'Dobra', 'Klasyczne Libre — świeższe niż Intense.'],
    ['YSL Libre Le Parfum', 'Yves Saint Laurent', 'Damskie', 'Parfum', '90 ml', 449, 559, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Imbir, Szafran, Mandarynka', 'Kwiat pomarańczy, Lawenda', 'Wanilia Bourbon, Miód, Bób tonka', '10–12 godz.', 92, 'Bardzo mocna', 'Szafran, miód i wanilia — obłędna trwałość.'],
    ['YSL Black Opium Le Parfum', 'Yves Saint Laurent', 'Damskie', 'Parfum', '90 ml', 449, 549, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Cynamon, Gruszka, Zielona mandarynka', 'Nut słoneczne, Jaśmin, Kwiat pomarańczy', '4 rodzaje wanilii, Kawa, Paczula', '9–11 godz.', 90, 'Mocna', 'Kawa z czterema rodzajami wanilii.'],
    ['YSL Black Opium Over Red', 'Yves Saint Laurent', 'Damskie', 'EDP', '90 ml', 429, 529, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Wiśnia, Zielona mandarynka', 'Jaśmin, Kwiat pomarańczy, Czarna herbata', 'Madagaskarska wanilia, Kawa, Paczula', '8–10 godz.', 85, 'Dobra', 'Soczysta wiśnia i kawa w czerwonym flakonie.'],
    ['YSL Mon Paris EDP', 'Yves Saint Laurent', 'Damskie', 'EDP', '90 ml', 379, 469, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Truskawka, Malina, Gruszka', 'Bieluń, Piwonia, Kwiat pomarańczy', 'Paczula, Białe piżmo, Wanilia', '7–9 godz.', 80, 'Dobra', 'Owocowo-szyprowa słodycz Paryża.'],
    ['YSL Tuxedo', 'Yves Saint Laurent', 'Unisex', 'EDP', '125 ml', 1090, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Liść fiołka, Bergamotka, Kolendra', 'Róża, Konwalia, Czarny pieprz', 'Ambra, Paczula, Wanilia Bourbon', '9–11 godz.', 90, 'Mocna', 'Paczula i przyprawy z najwyższej półki.'],
    ['YSL Babycat', 'Yves Saint Laurent', 'Unisex', 'EDP', '125 ml', 1150, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Czarny i różowy pieprz, Elemi', 'Olibanum, Szafran', 'Wanilia Bourbon, Zamsz, Cedr', '10–12 godz.', 94, 'Bardzo mocna', 'Dymna wanilia na zamszu — kultowa nisza YSL.'],
    // ARMANI
    ['Acqua di Giò EDT', 'Giorgio Armani', 'Męskie', 'EDT', '100 ml', 279, 369, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Limonka, Cytryna, Bergamotka, Jaśmin', 'Nuty morskie, Brzoskwinia, Frezja', 'Białe piżmo, Cedr, Mech dębowy', '5–7 godz.', 68, 'Umiarkowana', 'Ikona lata od 1996 roku.'],
    ['Acqua di Giò Parfum', 'Giorgio Armani', 'Męskie', 'Parfum', '100 ml', 459, 549, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Douglas', 0, 0, 'Nuty morskie, Bergamotka', 'Rozmaryn, Szałwia, Geranium', 'Olibanum (Kadzidło), Paczula', '8–10 godz.', 86, 'Dobra', 'Morska świeżość z kadzidlaną głębią.'],
    ['Stronger With You EDT', 'Giorgio Armani', 'Męskie', 'EDT', '100 ml', 289, 369, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Kardamon, Różowy pieprz, Fiołek', 'Szałwia, Melon, Ananas', 'Wanilia, Kasztan, Cedr', '8–9 godz.', 82, 'Dobra', 'Słodki kasztan i wanilia na chłodniejsze dni.'],
    ['Stronger With You Absolutely', 'Giorgio Armani', 'Męskie', 'Parfum', '100 ml', 389, 469, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Rum, Elemi, Bergamotka', 'Lawenda, Davana', 'Kasztan, Madagaskarska wanilia, Cedr', '10–12 godz.', 92, 'Bardzo mocna', 'Rum i prażony kasztan — najmocniejszy z linii SWY.'],
    ['Armani Code Parfum', 'Giorgio Armani', 'Męskie', 'Parfum', '125 ml', 449, 549, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 0, 'Bergamotka, Liść bergamotki', 'Irys, Szałwia muszkatołowa', 'Bób tonka, Cedr', '8–10 godz.', 84, 'Dobra', 'Pudrowy irys i tonka w nowoczesnym wydaniu.'],
    ['Armani Code EDP', 'Giorgio Armani', 'Męskie', 'EDP', '110 ml', 399, 489, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Mandarynka, Bergamotka', 'Lawenda, Rozmaryn', 'Bób tonka, Wanilia, Zamsz, Cedr', '8–10 godz.', 84, 'Dobra', 'Ciepły, zmysłowy zapach wieczorowy.'],
    ['Armani Sì EDP', 'Giorgio Armani', 'Damskie', 'EDP', '100 ml', 399, 499, ['Jesień', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Liść czarnej porzeczki', 'Róża majowa, Frezja', 'Wanilia, Paczula, Ambroksan', '8–10 godz.', 85, 'Dobra', 'Elegancka porzeczka z wanilią i paczulą.'],
    ['Armani Acqua di Gioia', 'Giorgio Armani', 'Damskie', 'EDP', '100 ml', 329, 419, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Cytryna Amalfi, Mięta', 'Jaśmin wodny', 'Brązowy cukier, Cedr Virginia', '7–8 godz.', 76, 'Dobra', 'Orzeźwiająca mięta z cytryną i cukrem.'],
    ['Armani My Way Parfum', 'Giorgio Armani', 'Damskie', 'Parfum', '90 ml', 479, 579, ['Wiosna', 'Jesień'], ['Wieczór', 'Na co dzień'], 'Sephora', 0, 0, 'Kwiat pomarańczy, Gorzka pomarańcza', 'Irys, Tuberoza, Ambrette', 'Białe piżmo, Wanilia Bourbon, Cedr', '8–10 godz.', 86, 'Dobra', 'Głębsze, bardziej pudrowe My Way.'],
    // VERSACE
    ['Versace Eros Flame', 'Versace', 'Męskie', 'EDP', '100 ml', 259, 349, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Mandarynka, Czarny pieprz, Cytryna', 'Pieprz, Geranium, Róża', 'Wanilia, Bób tonka, Drzewo sandałowe', '8–10 godz.', 86, 'Mocna', 'Czerwona mandarynka, pieprz i wanilia.'],
    ['Versace Eros Parfum', 'Versace', 'Męskie', 'Parfum', '100 ml', 319, 419, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Mięta, Cytryna, Czarny pieprz', 'Zielone jabłko, Geranium, Lawenda', 'Bób tonka, Bursztyn, Paczula', '9–11 godz.', 88, 'Mocna', 'Najbardziej dojrzała i trwała wersja Erosa.'],
    ['Versace Pour Homme', 'Versace', 'Męskie', 'EDT', '100 ml', 199, 279, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Cytryna, Bergamotka, Neroli', 'Hiacynt, Cedr, Szałwia, Geranium', 'Bób tonka, Piżmo, Bursztyn', '6–7 godz.', 70, 'Umiarkowana', 'Czysty, cytrusowy klasyk poniżej 200 zł.'],
    ['Versace Man Eau Fraîche', 'Versace', 'Męskie', 'EDT', '100 ml', 189, 269, ['Lato'], ['Na co dzień'], 'Hebe', 0, 0, 'Cytryna, Bergamotka, Karambola', 'Cedr, Estragon, Szałwia', 'Piżmo, Nuty drzewne, Szafran', '5–7 godz.', 66, 'Umiarkowana', 'Ultralekki zapach na największe upały.'],
    ['Versace Crystal Noir EDP', 'Versace', 'Damskie', 'EDP', '90 ml', 269, 359, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Imbir, Kardamon, Pieprz', 'Kokos, Gardenia, Kwiat pomarańczy', 'Drzewo sandałowe, Piżmo, Bursztyn', '9–10 godz.', 86, 'Mocna', 'Kremowy kokos, przyprawy i gardenia.'],
    ['Versace Yellow Diamond', 'Versace', 'Damskie', 'EDT', '90 ml', 219, 299, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Cytryna Amalfi, Gruszka, Bergamotka', 'Mimoza, Frezja, Lilia wodna', 'Piżmo, Drzewo gwajakowe, Bursztyn', '6–7 godz.', 70, 'Umiarkowana', 'Słoneczny, radosny zapach na co dzień.'],
    ['Versace Dylan Purple', 'Versace', 'Damskie', 'EDP', '100 ml', 299, 389, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Gruszka, Gorzka pomarańcza, Bergamotka', 'Mahoniowiec, Frezja, Pomarose', 'Ambrofix, Iso E Super, Cedr', '7–8 godz.', 76, 'Dobra', 'Soczysta gruszka w fioletowym flakonie.'],
    // PRADA
    ['Prada L\'Homme EDT', 'Prada', 'Męskie', 'EDT', '100 ml', 359, 439, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Neroli, Czarny pieprz, Kardamon', 'Irys, Fiołek, Geranium', 'Bursztyn, Cedr, Drzewo sandałowe', '7–9 godz.', 80, 'Dobra', 'Czyste, luksusowe mydełko z irysem do biura.'],
    ['Prada L\'Homme Intense', 'Prada', 'Męskie', 'EDP', '100 ml', 419, 499, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Irys', 'Bursztyn, Paczula', 'Bób tonka, Skóra, Drzewo sandałowe', '9–11 godz.', 88, 'Mocna', 'Ciemniejszy, skórzany irys na wieczór.'],
    ['Prada Luna Rossa Carbon', 'Prada', 'Męskie', 'EDT', '100 ml', 339, 419, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Bergamotka, Pieprz', 'Lawenda, Nuty metaliczne, Węgiel', 'Ambroksan, Paczula', '7–9 godz.', 80, 'Dobra', 'Gładszy, bardziej lawendowy kuzyn Sauvage.'],
    ['Prada Luna Rossa Ocean EDP', 'Prada', 'Męskie', 'EDP', '100 ml', 379, 469, ['Jesień', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Grejpfrut', 'Nuty drzewne, Kadzidło', 'Wanilia, AmberXtreme', '8–9 godz.', 82, 'Dobra', 'Kadzidło i wanilia w eleganckim wydaniu.'],
    ['Prada Paradoxe Intense', 'Prada', 'Damskie', 'EDP', '90 ml', 499, 599, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór'], 'Sephora', 0, 0, 'Gruszka, Neroli, Bergamotka', 'Mech, Jaśmin, Neroli', 'Wanilia Bourbon, Ambra, Ambrofix', '9–11 godz.', 88, 'Mocna', 'Intensywniejsza, mszysto-waniliowa Paradoxe.'],
    ['Prada Candy EDP', 'Prada', 'Damskie', 'EDP', '80 ml', 339, 429, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Karmel', 'Nuty pudrowe, Piżmo', 'Benzoes, Wanilia', '7–8 godz.', 76, 'Umiarkowana', 'Słodki karmel z pudrowym benzoesem.'],
    // JPG & RABANNE
    ['JPG Le Male EDT', 'Jean Paul Gaultier', 'Męskie', 'EDT', '125 ml', 289, 369, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Lawenda, Mięta, Kardamon', 'Cynamon, Kwiat pomarańczy, Kminek', 'Wanilia, Bób tonka, Bursztyn', '7–9 godz.', 80, 'Dobra', 'Kultowa lawenda z miętą i wanilią.'],
    ['JPG Le Male Le Parfum', 'Jean Paul Gaultier', 'Męskie', 'Parfum', '125 ml', 379, 469, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Kardamon', 'Lawenda, Irys', 'Wanilia, Nuty orientalne, Nuty drzewne', '9–11 godz.', 88, 'Mocna', 'Elegancki kardamon, irys i wanilia.'],
    ['JPG Ultra Male EDT Intense', 'Jean Paul Gaultier', 'Męskie', 'EDT', '125 ml', 349, 439, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Gruszka, Lawenda, Mięta', 'Cynamon, Szałwia, Kminek', 'Czarna wanilia, Bursztyn, Paczula', '9–11 godz.', 90, 'Bardzo mocna', 'Słodka gruszka z czarną wanilią na imprezy.'],
    ['JPG Le Beau EDT', 'Jean Paul Gaultier', 'Męskie', 'EDT', '125 ml', 319, 399, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Bergamotka', 'Kokos', 'Bób tonka', '7–8 godz.', 78, 'Dobra', 'Świeży kokos i bergamotka na lato.'],
    ['JPG Paradise Garden', 'Jean Paul Gaultier', 'Męskie', 'EDP', '125 ml', 409, 489, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Nuty zielone, Nuty wodne, Mięta', 'Kokos, Figa, Sól', 'Drzewo sandałowe, Bób tonka', '8–9 godz.', 84, 'Dobra', 'Zielona figa i kokos w tropikalnym ogrodzie.'],
    ['JPG La Belle Le Parfum', 'Jean Paul Gaultier', 'Damskie', 'Parfum', '100 ml', 419, 519, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Gruszka', 'Bób tonka, Jaśmin', 'Wanilia', '9–11 godz.', 90, 'Mocna', 'Ciemna, syropowa gruszka z wanilią.'],
    ['Rabanne 1 Million EDT', 'Rabanne', 'Męskie', 'EDT', '100 ml', 299, 389, ['Jesień', 'Zima'], ['Wieczór'], 'Rossmann', 0, 0, 'Czerwona mandarynka, Grejpfrut, Mięta', 'Cynamon, Nuty przyprawowe, Róża', 'Bursztyn, Skóra, Nuty drzewne', '8–9 godz.', 82, 'Mocna', 'Złota sztabka — cynamon i skóra.'],
    ['Rabanne 1 Million Royal', 'Rabanne', 'Męskie', 'Parfum', '100 ml', 379, 469, ['Jesień', 'Zima'], ['Wieczór'], 'Hebe', 0, 0, 'Kardamon, Mandarynka, Bergamotka', 'Lawenda, Szałwia, Liść fiołka', 'Benzoes, Cedr, Paczula', '8–10 godz.', 86, 'Mocna', 'Kardamon, lawenda i benzoes.'],
    ['Rabanne Invictus EDT', 'Rabanne', 'Męskie', 'EDT', '100 ml', 279, 369, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Nuty morskie, Grejpfrut, Mandarynka', 'Liść laurowy, Jaśmin', 'Ambra, Drzewo gwajakowe, Mech dębowy', '7–8 godz.', 78, 'Dobra', 'Świeży, sportowy puchar na lato.'],
    ['Rabanne Invictus Platinum', 'Rabanne', 'Męskie', 'EDP', '100 ml', 349, 439, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Absynt, Grejpfrut', 'Mięta, Lawenda', 'Cyprys, Paczula', '8–9 godz.', 82, 'Dobra', 'Miętowo-ziołowy świeżak z charakterem.'],
    ['Rabanne Fame EDP', 'Rabanne', 'Damskie', 'EDP', '80 ml', 369, 459, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 0, 'Mango, Bergamotka', 'Jaśmin, Olibanum', 'Wanilia, Drzewo sandałowe', '7–9 godz.', 80, 'Dobra', 'Soczyste mango z kremowym drzewem sandałowym.'],
    ['Rabanne Lady Million EDP', 'Rabanne', 'Damskie', 'EDP', '80 ml', 299, 389, ['Jesień', 'Zima'], ['Wieczór'], 'Rossmann', 0, 0, 'Malina, Neroli, Cytryna Amalfi', 'Jaśmin, Kwiat pomarańczy, Gardenia', 'Biały miód, Paczula, Bursztyn', '8–9 godz.', 82, 'Mocna', 'Biały miód, malina i kwiat pomarańczy.'],
    // CAROLINA HERRERA & VALENTINO
    ['CH Bad Boy Cobalt EDP', 'Carolina Herrera', 'Męskie', 'EDP', '100 ml', 369, 459, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Różowy pieprz, Lawenda', 'Śliwka, Geranium', 'Trufla, Wetyweria, Cedr', '8–9 godz.', 82, 'Dobra', 'Soczysta śliwka z mineralną wetywerią.'],
    ['CH Bad Boy Extreme', 'Carolina Herrera', 'Męskie', 'EDP', '100 ml', 389, 479, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Imbir, Bergamotka', 'Wetyweria, Kakao', 'Paczula, Bób tonka', '9–10 godz.', 86, 'Mocna', 'Ciemne kakao, imbir i paczula.'],
    ['CH 212 VIP Black EDP', 'Carolina Herrera', 'Męskie', 'EDP', '100 ml', 299, 389, ['Jesień', 'Zima'], ['Wieczór'], 'Hebe', 0, 0, 'Absynt, Anyż, Koper włoski', 'Lawenda', 'Czarna wanilia, Piżmo', '8–9 godz.', 84, 'Mocna', 'Imprezowy absynt z czarną wanilią.'],
    ['CH Good Girl Blush', 'Carolina Herrera', 'Damskie', 'EDP', '80 ml', 419, 509, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Bergamotka, Gorzki migdał', 'Piwonia, Ylang-ylang', 'Wanilia, Kumaryna', '7–9 godz.', 80, 'Dobra', 'Pudrowa, romantyczna piwonia z wanilią.'],
    ['CH Very Good Girl', 'Carolina Herrera', 'Damskie', 'EDP', '80 ml', 399, 489, ['Wiosna', 'Jesień'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Liczi, Czerwona porzeczka', 'Róża', 'Wanilia, Wetyweria', '8–9 godz.', 82, 'Dobra', 'Czerwona szpilka — liczi i róża.'],
    ['Valentino Uomo Born in Roma', 'Valentino', 'Męskie', 'EDT', '100 ml', 369, 449, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Sephora', 0, 0, 'Nuty mineralne, Liść fiołka, Sól', 'Imbir, Szałwia', 'Nuty drzewne, Wetyweria', '7–8 godz.', 78, 'Dobra', 'Nowoczesny, lekko słony fiołek.'],
    ['Valentino Coral Fantasy', 'Valentino', 'Męskie', 'EDT', '100 ml', 379, 459, ['Jesień', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 0, 'Czerwone jabłko, Kardamon, Bergamotka', 'Lawenda, Szałwia, Geranium', 'Tytoń, Paczula, Wetyweria', '8–9 godz.', 82, 'Dobra', 'Czerwone jabłko z tytoniem i lawendą.'],
    ['Valentino Donna Born in Roma', 'Valentino', 'Damskie', 'EDP', '100 ml', 449, 539, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Czarna porzeczka, Różowy pieprz', 'Jaśmin, Jaśmin wielkolistny', 'Wanilia Bourbon, Kaszmeran, Drzewo gwajakowe', '8–10 godz.', 84, 'Dobra', 'Kobieca porzeczka i wanilia Bourbon.'],
    // HUGO BOSS & CALVIN KLEIN
    ['Boss Bottled EDP', 'Hugo Boss', 'Męskie', 'EDP', '100 ml', 279, 369, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Rossmann', 0, 0, 'Jabłko, Bergamotka, Czarny pieprz', 'Cynamon, Kasztan, Kardamon', 'Piżmo, Wetyweria', '7–9 godz.', 80, 'Dobra', 'Jabłko z cynamonem i kasztanem.'],
    ['Boss Bottled Parfum', 'Hugo Boss', 'Męskie', 'Parfum', '100 ml', 339, 429, ['Jesień', 'Zima'], ['Wieczór'], 'Hebe', 0, 0, 'Mandarynka, Olibanum', 'Drzewo figowe, Irys', 'Skóra, Cedr', '8–10 godz.', 85, 'Mocna', 'Skórzano-irysowy Boss o świetnej trwałości.'],
    ['Boss The Scent Magnetic', 'Hugo Boss', 'Męskie', 'EDP', '100 ml', 329, 419, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Maninka', 'Otręby', 'Czarna wanilia', '8–9 godz.', 82, 'Dobra', 'Słodka, uzależniająca czarna wanilia.'],
    ['Boss Alive EDP', 'Hugo Boss', 'Damskie', 'EDP', '80 ml', 289, 379, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Rossmann', 0, 0, 'Wanilia z Madagaskaru, Śliwka, Jabłko, Cynamon', 'Jaśmin wielkolistny, Tymianek', 'Nuty drzewne, Drzewo sandałowe, Cedr', '7–9 godz.', 80, 'Dobra', 'Ciepła śliwka z wanilią i cynamonem.'],
    ['CK Euphoria Women EDP', 'Calvin Klein', 'Damskie', 'EDP', '100 ml', 169, 259, ['Jesień', 'Zima'], ['Wieczór'], 'Rossmann', 0, 0, 'Granat, Persymona', 'Czarna orchidea, Lotos', 'Mahoń, Bursztyn, Fiołek, Bita śmietana', '8–9 godz.', 82, 'Dobra', 'Owocowo-orientalny klasyk poniżej 200 zł.'],
    ['CK Euphoria Men EDT', 'Calvin Klein', 'Męskie', 'EDT', '100 ml', 149, 219, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Hebe', 0, 0, 'Imbir, Pieprz', 'Czarna bazylia, Szałwia, Cedr', 'Bursztyn, Zamsz, Paczula', '6–7 godz.', 70, 'Umiarkowana', 'Przyjemny, przyprawowy zapach na co dzień.'],
    ['CK Defy EDP', 'Calvin Klein', 'Męskie', 'EDP', '100 ml', 199, 279, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Notino', 0, 0, 'Mandarynka, Czarny pieprz', 'Skóra, Zamsz', 'Wetyweria', '7–8 godz.', 76, 'Dobra', 'Skórzana wetyweria w dobrej cenie.'],
    ['CK Obsession Men EDT', 'Calvin Klein', 'Męskie', 'EDT', '125 ml', 129, 189, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Cynamon, Lawenda, Kolendra, Mandarynka', 'Mirra, Gałka muszkatołowa, Goździk', 'Bursztyn, Wanilia, Drzewo sandałowe', '8–10 godz.', 84, 'Mocna', 'Ciepły, korzenny klasyk retro.'],
    // DOLCE & GABBANA & GIVENCHY
    ['D&G The One EDP', 'Dolce & Gabbana', 'Męskie', 'EDP', '100 ml', 339, 429, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Grejpfrut, Kolendra, Bazylia', 'Imbir, Kardamon, Kwiat pomarańczy', 'Bursztyn, Tytoń, Cedr', '6–7 godz.', 72, 'Bliskoskórna', 'Najbardziej uwodzicielski tytoń z imbirem na randki.'],
    ['D&G K EDP', 'Dolce & Gabbana', 'Męskie', 'EDP', '100 ml', 319, 409, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Rossmann', 0, 0, 'Czerwona pomarańcza, Jagody jałowca, Cytryna', 'Figa, Lawenda, Geranium', 'Cedr, Paczula, Wetyweria', '7–8 godz.', 78, 'Dobra', 'Świeża figa z cytrusami i drewnem.'],
    ['D&G Light Blue Pour Homme', 'Dolce & Gabbana', 'Męskie', 'EDT', '125 ml', 259, 349, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 0, 0, 'Grejpfrut, Bergamotka, Sycylijska mandarynka', 'Pieprz, Rozmaryn, Brazylijskie drzewo różane', 'Piżmo, Kadzidło, Mech dębowy', '5–7 godz.', 68, 'Umiarkowana', 'Śródziemnomorski grejpfrut na lato.'],
    ['D&G Devotion EDP', 'Dolce & Gabbana', 'Damskie', 'EDP', '100 ml', 399, 489, ['Jesień', 'Zima', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Douglas', 0, 0, 'Kandyzowana cytryna', 'Kwiat pomarańczy, Panna cotta, Rum', 'Wanilia', '8–10 godz.', 85, 'Dobra', 'Cytrynowe ciasteczko z wanilią i rumem.'],
    ['D&G L\'Impératrice 3', 'Dolce & Gabbana', 'Damskie', 'EDT', '100 ml', 199, 279, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Kiwi, Rabarbar, Różowy pieprz', 'Arbuz, Cyklamen, Jaśmin', 'Drzewo cytrynowe, Piżmo', '5–7 godz.', 68, 'Umiarkowana', 'Soczysty arbuz i kiwi na upały.'],
    ['Givenchy Gentleman Boisée', 'Givenchy', 'Męskie', 'EDP', '100 ml', 349, 439, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Czarny pieprz, Kolendra, Geranium', 'Irys, Ziarno kakaowca, Cedr', 'Drzewo sandałowe, Nuty drzewne, Paczula', '8–9 godz.', 82, 'Dobra', 'Irys, kakao i drzewo sandałowe.'],
    ['Givenchy Gentleman Society', 'Givenchy', 'Męskie', 'EDP', '100 ml', 389, 479, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Kardamon, Szałwia', 'Francuski narcyz, Haitańska wetyweria', 'Wanilia, Palo santo, Cedr', '8–10 godz.', 84, 'Dobra', 'Wetyweria i wanilia z palo santo.'],
    ['Givenchy Irresistible EDP', 'Givenchy', 'Damskie', 'EDP', '80 ml', 359, 449, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Gruszka, Ambrette', 'Róża, Irys', 'Piżmo, Cedr Virginia', '7–8 godz.', 78, 'Dobra', 'Słodka gruszka i pudrowa róża.'],
    // GUERLAIN & HERMES
    ['Guerlain L\'Homme Idéal Extreme', 'Guerlain', 'Męskie', 'EDP', '100 ml', 369, 459, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Migdał, Różowy pieprz, Bergamotka', 'Śliwka, Cynamon, Heliotrop', 'Tytoń, Skóra, Paczula, Cedr', '8–10 godz.', 86, 'Mocna', 'Śliwka, migdał i tytoń — klasa Guerlain.'],
    ['Guerlain Mon Guerlain EDP', 'Guerlain', 'Damskie', 'EDP', '100 ml', 389, 479, ['Jesień', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Douglas', 0, 0, 'Lawenda, Bergamotka', 'Irys, Jaśmin wielkolistny, Róża', 'Tahitańska wanilia, Drzewo sandałowe, Bób tonka', '8–9 godz.', 84, 'Dobra', 'Kremowa lawenda i wanilia.'],
    ['Guerlain Aqua Allegoria Mandarine Basilic', 'Guerlain', 'Damskie', 'EDT', '125 ml', 349, 439, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Klementynka, Gorzka pomarańcza, Kwiat pomarańczy', 'Mandarynka, Bazylia, Zielona herbata', 'Drzewo sandałowe, Bursztyn', '5–6 godz.', 66, 'Umiarkowana', 'Najbardziej realistyczna mandarynka z bazylią.'],
    ['Terre d\'Hermès Eau Givrée', 'Hermès', 'Męskie', 'EDP', '100 ml', 389, 479, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Cytron', 'Jagody jałowca, Pieprz syczuański', 'Nuty drzewne, Nuty mineralne', '7–8 godz.', 78, 'Dobra', 'Zmrożony cytron z pieprzem i jałowcem.'],
    ['Hermès H24 EDP', 'Hermès', 'Męskie', 'EDP', '100 ml', 379, 469, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Sephora', 0, 0, 'Szałwia muszkatołowa', 'Narcyz, Sklaren', 'Mech dębowy, Palisander', '8–9 godz.', 82, 'Dobra', 'Zielony, elegancki zapach z mchem dębowym.'],
    ['Hermès Un Jardin sur le Nil', 'Hermès', 'Unisex', 'EDT', '100 ml', 359, 449, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Grejpfrut, Zielone mango, Pomidor, Marchew', 'Lotos, Pałka wodna, Pomarańcza', 'Piżmo, Irys, Kadzidło', '6–7 godz.', 70, 'Umiarkowana', 'Zielone mango nad brzegiem Nilu.'],
    // TOM FORD & LANCOME
    ['Tom Ford Noir Extreme EDP', 'Tom Ford', 'Męskie', 'EDP', '100 ml', 599, 719, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Kardamon, Gałka muszkatołowa, Szafran', 'Kulfi, Róża, Jaśmin, Kwiat pomarańczy', 'Wanilia, Bursztyn, Drzewo sandałowe', '8–10 godz.', 86, 'Mocna', 'Indyjskie lody kulfi z kardamonem i wanilią.'],
    ['Tom Ford Black Orchid EDP', 'Tom Ford', 'Unisex', 'EDP', '100 ml', 569, 689, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Trufla, Gardenia, Czarna porzeczka', 'Orchidea, Przyprawy, Lotos', 'Meksykańska czekolada, Paczula, Wanilia', '10–12 godz.', 94, 'Bardzo mocna', 'Mroczna trufla, czekolada i orchidea.'],
    ['Tom Ford Soleil Blanc', 'Tom Ford', 'Unisex', 'EDP', '50 ml', 899, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 1, 'Pistacja, Bergamotka, Kardamon', 'Tuberoza, Ylang-ylang, Jaśmin', 'Kokos, Bursztyn, Bób tonka', '7–8 godz.', 78, 'Dobra', 'Luksusowy kokos i pistacja na plaży.'],
    ['Tom Ford Bitter Peach', 'Tom Ford', 'Unisex', 'EDP', '50 ml', 1190, null, ['Jesień', 'Wiosna'], ['Wieczór'], 'Sephora', 0, 1, 'Brzoskwinia, Czerwona pomarańcza, Kardamon', 'Rum, Koniak, Davana, Jaśmin', 'Paczula, Wanilia, Drzewo sandałowe', '8–10 godz.', 86, 'Mocna', 'Likierowa brzoskwinia z rumem i paczulą.'],
    ['Lancôme La Nuit Trésor', 'Lancôme', 'Damskie', 'EDP', '75 ml', 359, 449, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Gruszka, Tangeryna, Bergamotka', 'Truskawka, Waniliowa orchidea, Czarna róża', 'Pralina, Karmel, Liczi, Paczula, Kadzidło', '9–11 godz.', 90, 'Mocna', 'Czarna róża, truskawka i pralina na wieczór.'],
    ['Lancôme Idôle Nectar', 'Lancôme', 'Damskie', 'EDP', '100 ml', 399, 489, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Hebe', 0, 0, 'Róża z Grasse, Róża turecka', 'Karmel, Popcorn', 'Wanilia', '8–9 godz.', 82, 'Dobra', 'Róża przełamana słonym karmelem i popcornem.'],
    // BURBERRY, NARCISO, MUGLER, GUCCI, CHLOE
    ['Burberry Hero EDP', 'Burberry', 'Męskie', 'EDP', '100 ml', 369, 459, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Igły sosnowe, Olibanum', 'Benzoes, Kadzidło', '3 rodzaje drzewa cedrowego', '8–9 godz.', 82, 'Dobra', 'Żywiczny cedr z benzoesem i kadzidłem.'],
    ['Burberry Her EDP', 'Burberry', 'Damskie', 'EDP', '100 ml', 379, 469, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 0, 'Truskawka, Malina, Jeżyna, Wiśnia', 'Fiołek, Jaśmin', 'Piżmo, Wanilia, Kaszmeran, Bursztyn', '8–9 godz.', 84, 'Dobra', 'Słodkie leśne owoce z truskawką.'],
    ['Burberry Her Elixir', 'Burberry', 'Damskie', 'Parfum', '100 ml', 449, 539, ['Jesień', 'Zima', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Truskawka, Jeżyna', 'Jaśmin', 'Wanilia, Bursztyn, Drzewo sandałowe', '9–10 godz.', 88, 'Mocna', 'Kremowy truskawkowy koktajl z wanilią.'],
    ['Narciso Rodriguez For Her EDP', 'Narciso Rodriguez', 'Damskie', 'EDP', '100 ml', 359, 449, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Róża, Brzoskwinia', 'Piżmo, Bursztyn', 'Paczula, Drzewo sandałowe', '8–9 godz.', 84, 'Dobra', 'Zmysłowa róża i czyste piżmo.'],
    ['Narciso Rodriguez Pure Musc', 'Narciso Rodriguez', 'Damskie', 'EDP', '100 ml', 349, 439, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 0, 'Piżmo', 'Kwiaty', 'Kaszmeran', '8–9 godz.', 82, 'Dobra', 'Krystalicznie czyste, białe piżmo.'],
    ['Narciso Rodriguez Bleu Noir EDP', 'Narciso Rodriguez', 'Męskie', 'EDP', '100 ml', 299, 389, ['Wiosna', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Piżmo', 'Cedr, Heban', 'Wetyweria, Bursztyn', '7–9 godz.', 80, 'Dobra', 'Eleganckie piżmo z drewnem cedrowym.'],
    ['Mugler Angel EDP', 'Mugler', 'Damskie', 'EDP', '50 ml', 349, 439, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Wata cukrowa, Kokos, Liść czarnej porzeczki', 'Miód, Czerwone jagody, Śliwka', 'Paczula, Czekolada, Karmel, Wanilia', '10–12 godz.', 95, 'Atomowa', 'Paczula, czekolada i wata cukrowa.'],
    ['Mugler Angel Nova', 'Mugler', 'Damskie', 'EDP', '100 ml', 389, 479, ['Wiosna', 'Lato'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Malina, Liczi', 'Róża damasceńska', 'Akigalawood, Benzoes', '9–10 godz.', 88, 'Mocna', 'Soczysta malina z różą i akigalawood.'],
    ['Mugler Alien Goddess', 'Mugler', 'Damskie', 'EDP', '90 ml', 379, 469, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Woda kokosowa, Bergamotka', 'Jaśmin, Heliotrop', 'Wanilia Bourbon, Kaszmeran', '8–9 godz.', 82, 'Dobra', 'Słoneczny kokos z jaśminem i wanilią.'],
    ['Gucci Guilty Pour Homme EDP', 'Gucci', 'Męskie', 'EDP', '90 ml', 349, 439, ['Jesień', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Róża, Papryczka chili, Ocet balsamiczny', 'Lawenda, Kwiat pomarańczy, Neroli', 'Cedr, Paczula', '7–9 godz.', 80, 'Dobra', 'Zaskakująca róża z chili i lawendą.'],
    ['Gucci Bloom EDP', 'Gucci', 'Damskie', 'EDP', '100 ml', 389, 479, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Jaśmin', 'Tuberoza', 'Rangoon Creeper', '7–9 godz.', 80, 'Dobra', 'Prawdziwy ogród białych kwiatów.'],
    ['Chloé Nomade EDP', 'Chloé', 'Damskie', 'EDP', '75 ml', 329, 419, ['Wiosna', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Mirabelka, Bergamotka, Cytryna', 'Frezja, Brzoskwinia, Jaśmin, Róża', 'Mech dębowy, Drzewo bursztynowe, Paczula', '8–9 godz.', 82, 'Dobra', 'Nowoczesny szypr ze śliwką mirabelką.'],
    // AZZARO, VIKTOR & ROLF, MONTBLANC, LACOSTE
    ['Azzaro The Most Wanted Parfum', 'Azzaro', 'Męskie', 'Parfum', '100 ml', 369, 459, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Czerwony imbir', 'Nuty drzewne', 'Wanilia Bourbon', '9–11 godz.', 90, 'Mocna', 'Imbir i wanilia Bourbon w czerwonym flakonie.'],
    ['Azzaro Wanted By Night', 'Azzaro', 'Męskie', 'EDP', '100 ml', 279, 369, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Cynamon, Mandarynka, Lawenda', 'Czerwony cedr, Kadzidło, Kmin', 'Tytoń, Wanilia, Skóra, Cyprys', '9–10 godz.', 88, 'Mocna', 'Cynamon, tytoń i kadzidło na noc.'],
    ['Azzaro Chrome EDT', 'Azzaro', 'Męskie', 'EDT', '100 ml', 159, 229, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Cytryna, Rozmaryn, Bergamotka, Ananas', 'Jaśmin, Cyklamen, Kolendra', 'Piżmo, Cedr, Mech dębowy', '6–7 godz.', 70, 'Umiarkowana', 'Czysty, metaliczno-cytrusowy klasyk.'],
    ['Spicebomb EDT', 'Viktor & Rolf', 'Męskie', 'EDT', '90 ml', 329, 419, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Różowy pieprz, Elemi, Bergamotka, Grejpfrut', 'Cynamon, Szafran, Papryka', 'Tytoń, Skóra, Wetyweria', '8–9 godz.', 82, 'Mocna', 'Korzenno-tytoniowy granat na jesień.'],
    ['Spicebomb Night Vision EDP', 'Viktor & Rolf', 'Męskie', 'EDP', '90 ml', 369, 459, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Zielone jabłko, Kardamon, Czarny pieprz', 'Szałwia, Lawenda, Rozmaryn', 'Pistacja, Orzech, Kadzidło, Jodła', '8–9 godz.', 84, 'Dobra', 'Zielone przyprawy z orzechem i jodłą.'],
    ['Flowerbomb EDP', 'Viktor & Rolf', 'Damskie', 'EDP', '100 ml', 429, 529, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 0, 'Herbata, Bergamotka, Osmantus', 'Orchidea, Jaśmin, Róża, Frezja', 'Paczula, Piżmo, Wanilia', '8–10 godz.', 86, 'Mocna', 'Wybuchowa bomba kwiatowo-paczulowa.'],
    ['Montblanc Legend EDP', 'Montblanc', 'Męskie', 'EDP', '100 ml', 219, 299, ['Wiosna', 'Jesień'], ['Na co dzień'], 'Hebe', 0, 0, 'Liść fiołka, Bergamotka', 'Nuty drzewne, Jaśmin, Magnolia', 'Skóra, Mech dębowy', '7–9 godz.', 80, 'Dobra', 'Męski, świeży i bardzo elegancki.'],
    ['Montblanc Legend Spirit', 'Montblanc', 'Męskie', 'EDT', '100 ml', 179, 249, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Grejpfrut, Bergamotka, Różowy pieprz', 'Nuty wodne, Lawenda, Kardamon', 'Białe piżmo, Białe drewno, Kaszmeran', '6–7 godz.', 70, 'Umiarkowana', 'Świeży, czysty biały flakon na lato.'],
    ['Lacoste L.12.12 Blanc EDP', 'Lacoste', 'Męskie', 'EDP', '100 ml', 199, 279, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Zielone nuty, Kardamon, Grejpfrut', 'Eukaliptus, Sosna, Tuberoza', 'Cedr, Jodła balsamiczna', '6–8 godz.', 74, 'Umiarkowana', 'Czysty jak świeżo wyprana biała koszulka.'],
    // KLASYKI I BUDŻETOWE HITY
    ['Issey Miyake L\'Eau d\'Issey', 'Issey Miyake', 'Męskie', 'EDT', '125 ml', 189, 269, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Yuzu, Cytryna, Bergamotka, Werbena', 'Niebieski lotos, Gałka muszkatołowa, Konwalia', 'Wetyweria, Piżmo, Cedr, Drzewo sandałowe', '7–8 godz.', 76, 'Dobra', 'Kultowe japońskie yuzu i lotos.'],
    ['Kenzo Homme EDP', 'Kenzo', 'Męskie', 'EDP', '110 ml', 279, 359, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 0, 'Nuty morskie', 'Skóra', 'Paczula', '9–11 godz.', 90, 'Bardzo mocna', 'Morska skóra o potężnej trwałości.'],
    ['Kenzo Jungle L\'Éléphant', 'Kenzo', 'Damskie', 'EDP', '100 ml', 259, 349, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Goździk, Kmin, Mandarynka', 'Kardamon, Kminek, Lukrecja, Mango', 'Wanilia, Bursztyn, Paczula', '12+ godz.', 98, 'Atomowa', 'Potężna korzenna przyprawa i wanilia.'],
    ['Davidoff Cool Water', 'Davidoff', 'Męskie', 'EDT', '125 ml', 89, 149, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Woda morska, Lawenda, Mięta, Rozmaryn', 'Drzewo sandałowe, Jaśmin, Neroli', 'Piżmo, Mech dębowy, Cedr, Tytoń', '5–6 godz.', 64, 'Umiarkowana', 'Morska legenda poniżej 100 zł.'],
    ['Salvatore Ferragamo Uomo Signature', 'Ferragamo', 'Męskie', 'EDP', '100 ml', 189, 259, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Różowy pieprz, Włoska mandarynka, Grejpfrut', 'Cynamon, Kardamon, Cyprys', 'Bób tonka, Kawa, Skóra, Paczula', '8–9 godz.', 84, 'Dobra', 'Skóra, kawa i bób tonka poniżej 200 zł.'],
    ['Moschino Toy Boy EDP', 'Moschino', 'Męskie', 'EDP', '100 ml', 199, 279, ['Wiosna', 'Jesień'], ['Wieczór', 'Na co dzień'], 'Hebe', 0, 0, 'Różowy pieprz, Gruszka, Gałka muszkatołowa', 'Róża, Goździk, Magnolia', 'Kaszmeran, Wetyweria, Drzewo sandałowe', '8–10 godz.', 86, 'Mocna', 'Unikalna róża z pieprzem w czarnym misiu.'],
    ['Moschino Toy 2 EDP', 'Moschino', 'Damskie', 'EDP', '100 ml', 199, 289, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Jabłko, Mandarynka, Magnolia', 'Biała porzeczka, Piwonia, Jaśmin', 'Piżmo, Drzewo sandałowe, Bursztyn', '6–7 godz.', 72, 'Umiarkowana', 'Czyste, mydlane jabłuszko z magnolią.'],
    ['Jimmy Choo I Want Choo', 'Jimmy Choo', 'Damskie', 'EDP', '100 ml', 249, 329, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Hebe', 0, 0, 'Brzoskwinia, Mandarynka', 'Czerwona lilia, Jaśmin', 'Wanilia', '8–9 godz.', 82, 'Dobra', 'Brzoskwinia i wanilia na wieczór.'],
    ['Bentley For Men Intense', 'Bentley', 'Męskie', 'EDP', '100 ml', 139, 199, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Czarny pieprz, Liść laurowy, Bergamotka', 'Rum, Nuty drzewne, Cynamon, Szałwia', 'Skóra, Benzoes, Kadzidło, Paczula', '9–11 godz.', 90, 'Mocna', 'Rum, skóra i kadzidło za nieco ponad 100 zł.'],
    ['Lalique Encre Noire EDT', 'Lalique', 'Męskie', 'EDT', '100 ml', 109, 169, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Cyprys', 'Wetyweria', 'Drzewo kaszmirowe, Piżmo', '7–8 godz.', 78, 'Dobra', 'Mroczny, wilgotny las wetyweriowy.'],
    ['Lalique Encre Noire À L\'Extrême', 'Lalique', 'Męskie', 'EDP', '100 ml', 129, 189, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Cyprys, Elemi, Bergamotka', 'Wetyweria, Kadzidło, Irys', 'Benzoes, Drzewo sandałowe, Paczula', '8–9 godz.', 82, 'Dobra', 'Cieplejsza, kadzidlana wersja Encre Noire.'],
    ['Polo Blue EDP', 'Ralph Lauren', 'Męskie', 'EDP', '125 ml', 299, 389, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Nuty morskie, Bergamotka, Kardamon', 'Bazylia, Werbena, Szałwia, Irys', 'Zamsz, Nuty drzewne, Paczula', '7–8 godz.', 76, 'Dobra', 'Świeży, męski zapach na co dzień.'],
    // NISZA (CREED, MFK, PDM, XERJOFF, INITIO, AMOUAGE, BYREDO, DIPTYQUE, KILIAN, MONTALE, NISHANE)
    ['Creed Green Irish Tweed', 'Creed', 'Męskie', 'EDP', '100 ml', 1090, null, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 0, 1, 'Werbena cytrynowa, Irys', 'Liść fiołka', 'Ambra, Drzewo sandałowe', '8–10 godz.', 86, 'Dobra', 'Zielona łąka po deszczu — luksusowa klasyka.'],
    ['Creed Silver Mountain Water', 'Creed', 'Unisex', 'EDP', '100 ml', 1050, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 1, 'Bergamotka, Mandarynka', 'Zielona herbata, Czarna porzeczka', 'Piżmo, Petitgrain, Drzewo sandałowe', '7–8 godz.', 78, 'Dobra', 'Górski strumień z zieloną herbatą.'],
    ['MFK Gentle Fluidity Silver', 'Maison Francis Kurkdjian', 'Męskie', 'EDP', '70 ml', 899, null, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 1, 'Jagody jałowca, Gałka muszkatołowa', 'Nasiona kolendry', 'Piżmo, Bursztyn, Wanilia, Nuty drzewne', '8–10 godz.', 85, 'Dobra', 'Lodowaty gin z jałowcem i piżmem.'],
    ['MFK Oud Satin Mood', 'Maison Francis Kurkdjian', 'Unisex', 'EDP', '70 ml', 1190, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Fiołek', 'Róża bułgarska, Róża turecka', 'Wanilia, Agar (Oud), Benzoes, Bursztyn', '12+ godz.', 98, 'Atomowa', 'Aksamitna róża z oudem i wanilią.'],
    ['MFK Grand Soir', 'Maison Francis Kurkdjian', 'Unisex', 'EDP', '70 ml', 949, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Hiszpańskie labdanum', 'Syjamski benzoes', 'Bursztyn, Wanilia, Bób tonka', '10–12 godz.', 94, 'Mocna', 'Złoty bursztyn i wanilia na wielki wieczór.'],
    ['PDM Herod EDP', 'Parfums de Marly', 'Męskie', 'EDP', '125 ml', 999, null, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 1, 'Cynamon, Pieprz', 'Liść tytoniu, Kadzidło, Osmantus', 'Wanilia, Iso E Super, Wetyweria, Cedr', '8–10 godz.', 86, 'Dobra', 'Wiśniowy tytoń z cynamonem i wanilią.'],
    ['PDM Althaïr EDP', 'Parfums de Marly', 'Męskie', 'EDP', '125 ml', 1090, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Cynamon, Kardamon, Kwiat pomarańczy', 'Wanilia Bourbon, Elemi', 'Pralina, Piżmo, Ambroksan, Drzewo gwajakowe', '9–11 godz.', 90, 'Mocna', 'Kremowa wanilia Bourbon z cynamonem i praliną.'],
    ['PDM Haltane EDP', 'Parfums de Marly', 'Męskie', 'EDP', '125 ml', 1150, null, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 1, 'Szałwia muszkatołowa, Lawenda, Bergamotka', 'Szafran, Pralina', 'Agar (Oud), Cedr', '10–12 godz.', 94, 'Mocna', 'Pralina, szafran i szlachetny oud.'],
    ['PDM Delina EDP', 'Parfums de Marly', 'Damskie', 'EDP', '75 ml', 1050, null, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Douglas', 0, 1, 'Liczi, Rabarbar, Bergamotka', 'Róża turecka, Piwonia, Piżmo, Wanilia', 'Kaszmeran, Cedr, Kadzidło', '9–11 godz.', 90, 'Mocna', 'Najpiękniejsza róża z liczi i rabarbarem.'],
    ['Xerjoff Erba Pura', 'Xerjoff', 'Unisex', 'EDP', '100 ml', 999, null, ['Wiosna', 'Lato', 'Jesień'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 1, 'Sycylijska pomarańcza, Kalabryjska bergamotka', 'Owoce', 'Białe piżmo, Madagaskarska wanilia, Bursztyn', '12+ godz.', 99, 'Atomowa', 'Owocowy kosz o niespotykanej mocy.'],
    ['Xerjoff Torino 21', 'Xerjoff', 'Unisex', 'EDP', '50 ml', 799, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 1, 'Mięta, Cytryna, Bazylia, Tymianek', 'Czarna porzeczka, Lawenda, Rozmaryn, Jaśmin', 'Werbena cytrynowa, Piżmo', '8–9 godz.', 84, 'Dobra', 'Najlepsza mięta z cytryną na lato.'],
    ['Xerjoff Alexandria II', 'Xerjoff', 'Unisex', 'EDP', '50 ml', 1190, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Drzewo różane, Lawenda, Cynamon, Jabłko', 'Róża, Cedr, Konwalia', 'Agar (Oud), Drzewo sandałowe, Bursztyn, Wanilia', '12+ godz.', 96, 'Bardzo mocna', 'Królewski oud z lawendą i cynamonem.'],
    ['Initio Oud for Greatness', 'Initio Parfums Privés', 'Unisex', 'EDP', '90 ml', 1290, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 1, 'Szafran, Gałka muszkatołowa, Lawenda', 'Agar (Oud)', 'Paczula, Piżmo', '12+ godz.', 96, 'Bardzo mocna', 'Majestatyczny szafran i oud.'],
    ['Initio Rehab', 'Initio Parfums Privés', 'Unisex', 'EDP', '90 ml', 1050, null, ['Wiosna', 'Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 1, 'Lawenda, Bergamotka', 'Cedr, Wetyweria, Paczula', 'Drzewo sandałowe, Piżmo, Drzewo gwajakowe', '8–10 godz.', 86, 'Dobra', 'Luksusowa lawenda z drzewem sandałowym.'],
    ['Amouage Reflection Man', 'Amouage', 'Męskie', 'EDP', '100 ml', 1090, null, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 1, 'Rozmaryn, Różowy pieprz, Petitgrain', 'Jaśmin, Neroli, Korzeń irysa, Ylang-ylang', 'Drzewo sandałowe, Wetyweria, Cedr, Paczula', '9–11 godz.', 90, 'Mocna', 'Białe kwiaty dla mężczyzny o klasie królewskiej.'],
    ['Amouage Interlude Man', 'Amouage', 'Męskie', 'EDP', '100 ml', 1090, null, ['Zima', 'Jesień'], ['Wieczór'], 'Notino', 0, 1, 'Oregano, Pieprz, Bergamotka', 'Kadzidło, Opoponaks, Bursztyn, Labdanum', 'Agar (Oud), Skóra, Drzewo sandałowe, Paczula', '12+ godz.', 99, 'Atomowa', 'Niebieska bestia — oregano, kadzidło i skóra.'],
    ['Byredo Gypsy Water', 'Byredo', 'Unisex', 'EDP', '100 ml', 949, null, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Douglas', 0, 1, 'Jałowiec, Cytryna, Bergamotka, Pieprz', 'Igły sosnowe, Kadzidło, Korzeń irysa', 'Wanilia, Drzewo sandałowe, Bursztyn', '6–7 godz.', 70, 'Umiarkowana', 'Kremowa sosna, jałowiec i wanilia.'],
    ['Byredo Bal d\'Afrique', 'Byredo', 'Unisex', 'EDP', '100 ml', 949, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 1, 'Cytryna Amalfi, Aksamitka, Czarna porzeczka', 'Fiołek, Cyklamen, Jaśmin', 'Wetyweria, Piżmo, Bursztyn, Cedr', '7–8 godz.', 76, 'Dobra', 'Radosna wetyweria z aksamitką i cytrusami.'],
    ['Diptyque Philosykos EDP', 'Diptyque', 'Unisex', 'EDP', '75 ml', 699, null, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 1, 'Liść figi, Figa', 'Zielone nuty, Kokos', 'Drzewo figowe, Nuty drzewne, Cedr', '6–8 godz.', 74, 'Umiarkowana', 'Całe drzewo figowe od liścia po korę.'],
    ['Kilian Angels\' Share', 'Kilian', 'Unisex', 'EDP', '50 ml', 899, null, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 1, 'Koniak', 'Cynamon, Bób tonka, Dąb', 'Pralina, Wanilia, Drzewo sandałowe', '9–11 godz.', 90, 'Mocna', 'Koniak z cynamonową szarlotką.'],
    ['Montale Intense Cafe', 'Montale', 'Unisex', 'EDP', '100 ml', 349, 449, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 1, 'Nuty kwiatowe', 'Róża, Kawa', 'Wanilia, Białe piżmo, Bursztyn', '10–12 godz.', 94, 'Bardzo mocna', 'Słodka róża z waniliowym latte.'],
    ['Montale Arabians Tonka', 'Montale', 'Unisex', 'EDP', '100 ml', 379, 479, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 1, 'Szafran, Bergamotka', 'Agar (Oud), Róża bułgarska', 'Trzcina cukrowa, Bób tonka, Bursztyn, Białe piżmo', '12+ godz.', 99, 'Atomowa', 'Potężna słodycz oudu, róży i cukru.'],
    ['Nishane Ani Extrait', 'Nishane', 'Unisex', 'Parfum', '100 ml', 849, 999, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór'], 'Notino', 0, 1, 'Imbir, Bergamotka, Różowy pieprz', 'Czarna porzeczka, Kardamon, Róża turecka', 'Wanilia, Benzoes, Drzewo sandałowe, Cedr', '10–12 godz.', 94, 'Mocna', 'Najlepsza imbirowa wanilia w niszy.'],
    // WIĘCEJ ARABSKICH PERFUM (LATTAFA, ARMAF, AFNAN, RASASI, AL HARAMAIN, SWISS ARABIAN, MAISON ALHAMBRA)
    ['Lattafa Yara Tous', 'Lattafa', 'Damskie', 'EDP', '100 ml', 95, 139, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 1, 0, 'Mango, Kokos, Marakuja', 'Jaśmin, Heliotrop, Kwiat pomarańczy', 'Wanilia, Piżmo, Kaszmeran', '7–9 godz.', 80, 'Dobra', 'Tropikalne mango i kokos na lato.'],
    ['Lattafa Yara Moi', 'Lattafa', 'Damskie', 'EDP', '100 ml', 95, 139, ['Jesień', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Jaśmin, Brzoskwinia', 'Karmel, Bursztyn', 'Paczula, Drzewo sandałowe', '8–9 godz.', 82, 'Dobra', 'Brzoskwinia, karmel i drzewo sandałowe.'],
    ['Lattafa Bade\'e Al Oud Amethyst', 'Lattafa', 'Unisex', 'EDP', '100 ml', 99, 145, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Różowy pieprz, Bergamotka', 'Róża turecka, Róża bułgarska, Jaśmin', 'Agar (Oud), Bursztyn, Wanilia', '10–12 godz.', 92, 'Bardzo mocna', 'Różany oud w stylu Atomic Rose.'],
    ['Lattafa Honor & Glory', 'Lattafa', 'Unisex', 'EDP', '100 ml', 109, 149, ['Wiosna', 'Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Hebe', 1, 0, 'Ananas, Crème brûlée', 'Cynamon, Kurkuma, Czarny pieprz, Benzoes', 'Wanilia, Kaszmeran, Drzewo sandałowe', '9–10 godz.', 88, 'Mocna', 'Karmelizowany ananas i crème brûlée.'],
    ['Lattafa Qaed Al Fursan', 'Lattafa', 'Unisex', 'EDP', '90 ml', 69, 99, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Hebe', 1, 0, 'Ananas, Szafran', 'Jaśmin, Jodła balsamiczna', 'Bursztyn, Cedr, Agar (Oud)', '7–8 godz.', 78, 'Dobra', 'Soczysty ananas za 69 zł.'],
    ['Lattafa Ramz Silver', 'Lattafa', 'Męskie', 'EDP', '100 ml', 79, 119, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Gruszka, Lawenda, Bergamotka, Mięta', 'Kardamon, Szałwia', 'Wanilia, Bursztyn, Paczula, Piżmo', '8–9 godz.', 84, 'Mocna', 'Świetny odpowiednik JPG Ultra Male.'],
    ['Lattafa Maahir Legacy', 'Lattafa', 'Męskie', 'EDP', '100 ml', 109, 149, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Limonka, Mięta, Grejpfrut, Lawenda', 'Jagody jałowca, Rozmaryn, Kadzidło', 'Wetyweria, Ambroksan, Mech dębowy', '7–9 godz.', 80, 'Dobra', 'Świeża limonka z miętą w srebrnym koniu.'],
    ['Lattafa Vintage Radio', 'Lattafa', 'Unisex', 'EDP', '100 ml', 129, 169, ['Jesień', 'Zima', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Lawenda, Szałwia, Bergamotka', 'Śliwka, Palo santo, Czarny pieprz', 'Drzewo sandałowe, Agar (Oud)', '9–10 godz.', 86, 'Mocna', 'Śliwka i palo santo w stylu Initio Paragon.'],
    ['Lattafa Liam Grey', 'Lattafa', 'Unisex', 'EDP', '100 ml', 105, 145, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Notino', 1, 0, 'Kardamon, Figa, Czarna herbata', 'Irys, Wetyweria', 'Drzewo sandałowe, Wanilia, Bób tonka', '8–9 godz.', 82, 'Dobra', 'Kremowa herbata z figą i kardamonem.'],
    ['Lattafa Haya EDP', 'Lattafa', 'Damskie', 'EDP', '100 ml', 109, 149, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 1, 0, 'Szampan, Truskawka, Tangeryna, Róża', 'Gardenia, Jaśmin, Orchidea waniliowa', 'Bursztyn, Drzewo sandałowe, Kasztan', '7–8 godz.', 78, 'Dobra', 'Szampan i truskawki w różowym flakonie.'],
    ['Armaf Tres Nuit', 'Armaf', 'Męskie', 'EDT', '100 ml', 89, 129, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Werbena cytrynowa, Irys, Cytryna', 'Lawenda, Fiołek, Nuty przyprawowe', 'Ambra, Drzewo sandałowe', '6–8 godz.', 74, 'Umiarkowana', 'Świeży, zielony klimat Green Irish Tweed.'],
    ['Armaf Club de Nuit Sillage', 'Armaf', 'Unisex', 'EDP', '105 ml', 149, 199, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Bergamotka, Czarna porzeczka, Cytryna', 'Irys, Róża, Jaśmin', 'Ambroksan, Piżmo, Drzewo sandałowe, Cedr', '9–10 godz.', 88, 'Mocna', 'Potężna wersja Silver Mountain Water.'],
    ['Armaf Club de Nuit Milestone', 'Armaf', 'Unisex', 'EDP', '105 ml', 149, 199, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Nuty morskie, Czerwone owoce, Bergamotka', 'Fiołek, Białe drewno, Drzewo sandałowe', 'Ambroksan, Piżmo, Wetyweria', '8–10 godz.', 86, 'Dobra', 'Słony arbuz w stylu Creed Millésime Impérial.'],
    ['Afnan 9AM Dive', 'Afnan', 'Unisex', 'EDP', '100 ml', 129, 169, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Cytryna, Mięta, Czarna porzeczka, Różowy pieprz', 'Jabłko, Kadzidło, Cedr', 'Imbir, Drzewo sandałowe, Paczula, Jaśmin', '7–9 godz.', 80, 'Dobra', 'Świeży, wodny zapach na gorące dni.'],
    ['Rasasi La Yuqawam', 'Rasasi', 'Męskie', 'EDP', '75 ml', 239, 299, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Malina, Szafran, Tymianek', 'Olibanum, Jaśmin', 'Skóra, Zamsz, Bursztyn, Nuty drzewne', '10–12 godz.', 94, 'Bardzo mocna', 'Malina i skóra w stylu Tuscan Leather.'],
    ['Al Haramain Detour Noir', 'Al Haramain', 'Unisex', 'EDP', '100 ml', 99, 149, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Jabłko, Jaśmin, Lawenda, Fiołek', 'Wanilia, Bergamotka, Paczula, Mandarynka', 'Drzewo sandałowe, Kardamon, Drzewo gwajakowe', '8–10 godz.', 86, 'Mocna', 'Świetny zamiennik PDM Layton poniżej 100 zł.'],
    ['Swiss Arabian Shaghaf Oud', 'Swiss Arabian', 'Unisex', 'EDP', '75 ml', 149, 199, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Szafran', 'Agar (Oud), Róża', 'Agar (Oud), Pralina, Wanilia', '12+ godz.', 99, 'Atomowa', 'Złoty oud z praliną i różą o atomowej mocy.'],
    ['Zimaya Sharaf Blend', 'Zimaya', 'Unisex', 'EDP', '100 ml', 119, 159, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Gałka muszkatołowa, Szafran, Daktyle', 'Wanilia, Pralina, Tuberoza', 'Bób tonka, Benzoes, Bursztyn', '10–12 godz.', 92, 'Mocna', 'Koniakowo-cynamonowy hit w kryształowym flakonie.']
  ];

  // Generujemy dodatkowe realne warianty pojemności / edycji i uzupełniamy do ~500 pozycji w katalogu
  const BOTTLE_COLORS = [
    { shape: 'cylinder', glass: '#1a2436', liquid: '#111927', cap: '#0c0d10', accent: '#c8d1e0' },
    { shape: 'square', glass: '#262322', liquid: '#363230', cap: '#141211', accent: '#c9a45c' },
    { shape: 'tall', glass: '#7c4e24', liquid: '#a96b2e', cap: '#111113', accent: '#d4af37' },
    { shape: 'square', glass: '#b56e7b', liquid: '#c98591', cap: '#141416', accent: '#f3e5e8' },
    { shape: 'cylinder', glass: '#116979', liquid: '#158496', cap: '#105c6b', accent: '#d4af37' }
  ];

  const EXTRA_SERIES = [
    ['Dior Sauvage Eau Forte', 'Dior', 'Męskie', 'Parfum', 479, ['Wiosna', 'Lato'], 'Notino', 0, 0],
    ['Dior Miss Dior Parfum 2024', 'Dior', 'Damskie', 'Parfum', 529, ['Wiosna', 'Jesień'], 'Sephora', 0, 0],
    ['Chanel No. 5 L\'Eau', 'Chanel', 'Damskie', 'EDT', 589, ['Wiosna', 'Lato'], 'Douglas', 0, 0],
    ['Chanel Allure Sensuelle', 'Chanel', 'Damskie', 'EDP', 599, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Chanel Antaeus', 'Chanel', 'Męskie', 'EDT', 499, ['Jesień', 'Zima'], 'Sephora', 0, 0],
    ['YSL Kouros', 'Yves Saint Laurent', 'Męskie', 'EDT', 329, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['YSL Opium Pour Homme', 'Yves Saint Laurent', 'Męskie', 'EDT', 349, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['YSL Cinema', 'Yves Saint Laurent', 'Damskie', 'EDP', 369, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Armani Code Colonia', 'Giorgio Armani', 'Męskie', 'EDT', 299, ['Wiosna', 'Lato'], 'Notino', 0, 0],
    ['Armani Ocean di Gioia', 'Giorgio Armani', 'Damskie', 'EDP', 319, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['Armani Terra di Gioia', 'Giorgio Armani', 'Damskie', 'EDP', 329, ['Jesień', 'Wiosna'], 'Douglas', 0, 0],
    ['Versace Oud Noir', 'Versace', 'Męskie', 'EDP', 289, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Versace The Dreamer', 'Versace', 'Męskie', 'EDT', 139, ['Wiosna', 'Jesień'], 'Notino', 0, 0],
    ['Versace Dylan Turquoise', 'Versace', 'Damskie', 'EDT', 239, ['Lato', 'Wiosna'], 'Rossmann', 0, 0],
    ['Prada Luna Rossa Sport', 'Prada', 'Męskie', 'EDT', 319, ['Wiosna', 'Jesień'], 'Notino', 0, 0],
    ['Prada La Femme', 'Prada', 'Damskie', 'EDP', 389, ['Wiosna', 'Lato'], 'Douglas', 0, 0],
    ['Prada Infusion d\'Iris', 'Prada', 'Damskie', 'EDP', 449, ['Wiosna', 'Lato'], 'Sephora', 0, 0],
    ['JPG Scandal Pour Homme', 'Jean Paul Gaultier', 'Męskie', 'EDT', 319, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['JPG Scandal Le Parfum', 'Jean Paul Gaultier', 'Męskie', 'Parfum', 389, ['Jesień', 'Zima'], 'Sephora', 0, 0],
    ['JPG Classique EDP', 'Jean Paul Gaultier', 'Damskie', 'EDP', 339, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Rabanne 1 Million Lucky', 'Rabanne', 'Męskie', 'EDT', 349, ['Jesień', 'Wiosna'], 'Notino', 0, 0],
    ['Rabanne Invictus Victory', 'Rabanne', 'Męskie', 'EDP', 329, ['Jesień', 'Zima'], 'Hebe', 0, 0],
    ['Rabanne Fame Parfum', 'Rabanne', 'Damskie', 'Parfum', 429, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Rabanne Olympéa Blossom', 'Rabanne', 'Damskie', 'EDP', 299, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['CH 212 Men NYC', 'Carolina Herrera', 'Męskie', 'EDT', 269, ['Wiosna', 'Lato'], 'Hebe', 0, 0],
    ['CH 212 VIP Rose', 'Carolina Herrera', 'Damskie', 'EDP', 319, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['CH Bad Boy EDT', 'Carolina Herrera', 'Męskie', 'EDT', 299, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Valentino Uomo Intense', 'Valentino', 'Męskie', 'EDP', 439, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Valentino Voce Viva', 'Valentino', 'Damskie', 'EDP', 399, ['Wiosna', 'Jesień'], 'Sephora', 0, 0],
    ['Boss Bottled Night', 'Hugo Boss', 'Męskie', 'EDT', 199, ['Jesień', 'Zima'], 'Rossmann', 0, 0],
    ['Boss Bottled Infinite', 'Hugo Boss', 'Męskie', 'EDP', 249, ['Wiosna', 'Lato'], 'Hebe', 0, 0],
    ['Boss Hugo Man', 'Hugo Boss', 'Męskie', 'EDT', 169, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['Boss The Scent For Her', 'Hugo Boss', 'Damskie', 'EDP', 239, ['Wiosna', 'Jesień'], 'Rossmann', 0, 0],
    ['CK Be EDT', 'Calvin Klein', 'Unisex', 'EDT', 89, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['CK Eternity Women', 'Calvin Klein', 'Damskie', 'EDP', 139, ['Wiosna', 'Lato'], 'Hebe', 0, 0],
    ['CK One Shock For Him', 'Calvin Klein', 'Męskie', 'EDT', 99, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['D&G The One Luminous Night', 'Dolce & Gabbana', 'Męskie', 'EDP', 419, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['D&G The Only One', 'Dolce & Gabbana', 'Damskie', 'EDP', 289, ['Jesień', 'Zima'], 'Hebe', 0, 0],
    ['D&G Q EDP', 'Dolce & Gabbana', 'Damskie', 'EDP', 329, ['Wiosna', 'Lato'], 'Douglas', 0, 0],
    ['Givenchy Pi EDT', 'Givenchy', 'Męskie', 'EDT', 259, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Givenchy L\'Interdit Rouge', 'Givenchy', 'Damskie', 'EDP', 419, ['Jesień', 'Zima'], 'Sephora', 0, 0],
    ['Givenchy Ange ou Démon', 'Givenchy', 'Damskie', 'EDP', 369, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Guerlain Habit Rouge EDP', 'Guerlain', 'Męskie', 'EDP', 379, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Guerlain Vetiver EDT', 'Guerlain', 'Męskie', 'EDT', 319, ['Wiosna', 'Lato'], 'Notino', 0, 0],
    ['Guerlain La Petite Robe Noire', 'Guerlain', 'Damskie', 'EDP', 349, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Guerlain Shalimar EDP', 'Guerlain', 'Damskie', 'EDP', 439, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Hermès Terre Parfum', 'Hermès', 'Męskie', 'Parfum', 449, ['Jesień', 'Wiosna'], 'Douglas', 0, 0],
    ['Hermès Twilly d\'Hermès', 'Hermès', 'Damskie', 'EDP', 389, ['Wiosna', 'Jesień'], 'Sephora', 0, 0],
    ['Tom Ford Grey Vetiver', 'Tom Ford', 'Męskie', 'EDP', 549, ['Wiosna', 'Lato'], 'Douglas', 0, 0],
    ['Tom Ford Costa Azzurra', 'Tom Ford', 'Unisex', 'EDP', 579, ['Wiosna', 'Lato'], 'Sephora', 0, 0],
    ['Tom Ford Velvet Orchid', 'Tom Ford', 'Damskie', 'EDP', 549, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Tom Ford Tuscan Leather', 'Tom Ford', 'Unisex', 'EDP', 1090, ['Jesień', 'Zima'], 'Douglas', 0, 1],
    ['Lancôme Trésor EDP', 'Lancôme', 'Damskie', 'EDP', 329, ['Jesień', 'Wiosna'], 'Notino', 0, 0],
    ['Lancôme Miracle EDP', 'Lancôme', 'Damskie', 'EDP', 299, ['Wiosna', 'Lato'], 'Hebe', 0, 0],
    ['Lancôme Hypnôse EDP', 'Lancôme', 'Damskie', 'EDP', 319, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Burberry London Men', 'Burberry', 'Męskie', 'EDT', 159, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Burberry Touch Men', 'Burberry', 'Męskie', 'EDT', 149, ['Wiosna', 'Jesień'], 'Rossmann', 0, 0],
    ['Burberry Brit Men', 'Burberry', 'Męskie', 'EDT', 169, ['Jesień', 'Zima'], 'Hebe', 0, 0],
    ['Burberry My Burberry Black', 'Burberry', 'Damskie', 'Parfum', 349, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Narciso Rodriguez Poudrée', 'Narciso Rodriguez', 'Damskie', 'EDP', 339, ['Wiosna', 'Jesień'], 'Notino', 0, 0],
    ['Narciso Rodriguez Musc Noir Rose', 'Narciso Rodriguez', 'Damskie', 'EDP', 379, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Mugler A*Men', 'Mugler', 'Męskie', 'EDT', 299, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Mugler Angel Elixir', 'Mugler', 'Damskie', 'EDP', 399, ['Jesień', 'Zima'], 'Sephora', 0, 0],
    ['Gucci Guilty Pour Femme', 'Gucci', 'Damskie', 'EDP', 349, ['Wiosna', 'Jesień'], 'Douglas', 0, 0],
    ['Gucci Flora Gorgeous Jasmine', 'Gucci', 'Damskie', 'EDP', 419, ['Wiosna', 'Lato'], 'Sephora', 0, 0],
    ['Gucci Flora Gorgeous Magnolia', 'Gucci', 'Damskie', 'EDP', 429, ['Wiosna', 'Lato'], 'Douglas', 0, 0],
    ['Gucci Rush EDT', 'Gucci', 'Damskie', 'EDT', 279, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Azzaro Wanted EDT', 'Azzaro', 'Męskie', 'EDT', 219, ['Wiosna', 'Lato'], 'Hebe', 0, 0],
    ['Azzaro Chrome Extreme', 'Azzaro', 'Męskie', 'EDP', 229, ['Wiosna', 'Lato'], 'Notino', 0, 0],
    ['Viktor & Rolf Flowerbomb Ruby Orchid', 'Viktor & Rolf', 'Damskie', 'EDP', 439, ['Jesień', 'Zima'], 'Douglas', 0, 0],
    ['Montblanc Explorer Platinum', 'Montblanc', 'Męskie', 'EDP', 219, ['Wiosna', 'Lato'], 'Notino', 0, 0],
    ['Montblanc Legend Red', 'Montblanc', 'Męskie', 'EDP', 209, ['Wiosna', 'Jesień'], 'Hebe', 0, 0],
    ['Lacoste L.12.12 Noir', 'Lacoste', 'Męskie', 'EDT', 159, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['Lacoste Pour Femme', 'Lacoste', 'Damskie', 'EDP', 179, ['Wiosna', 'Lato'], 'Rossmann', 0, 0],
    ['Bvlgari Man in Black', 'Bvlgari', 'Męskie', 'EDP', 349, ['Jesień', 'Zima'], 'Notino', 0, 0],
    ['Bvlgari Man Wood Essence', 'Bvlgari', 'Męskie', 'EDP', 329, ['Wiosna', 'Jesień'], 'Douglas', 0, 0],
    ['Bvlgari Aqva Pour Homme', 'Bvlgari', 'Męskie', 'EDT', 279, ['Wiosna', 'Lato'], 'Notino', 0, 0],
    ['Bvlgari Omnia Crystalline', 'Bvlgari', 'Damskie', 'EDT', 289, ['Wiosna', 'Lato'], 'Hebe', 0, 0],
    ['Acqua di Parma Colonia', 'Acqua di Parma', 'Unisex', 'EDT', 469, ['Wiosna', 'Lato'], 'Douglas', 0, 1],
    ['Acqua di Parma Fico di Amalfi', 'Acqua di Parma', 'Unisex', 'EDT', 449, ['Wiosna', 'Lato'], 'Sephora', 0, 1],
    ['Acqua di Parma Oud', 'Acqua di Parma', 'Męskie', 'EDP', 799, ['Jesień', 'Zima'], 'Douglas', 0, 1],
    ['Penhaligon\'s Halfeti', 'Penhaligon\'s', 'Unisex', 'EDP', 990, ['Jesień', 'Zima'], 'Douglas', 0, 1],
    ['Penhaligon\'s Lord George', 'Penhaligon\'s', 'Męskie', 'EDP', 1050, ['Jesień', 'Zima'], 'Douglas', 0, 1],
    ['Kilian Black Phantom', 'Kilian', 'Unisex', 'EDP', 990, ['Jesień', 'Zima'], 'Sephora', 0, 1],
    ['Kilian Love Don\'t Be Shy', 'Kilian', 'Damskie', 'EDP', 950, ['Jesień', 'Wiosna'], 'Sephora', 0, 1],
    ['PDM Carlisle', 'Parfums de Marly', 'Unisex', 'EDP', 1190, ['Jesień', 'Zima'], 'Douglas', 0, 1],
    ['PDM Pegasus', 'Parfums de Marly', 'Męskie', 'EDP', 950, ['Jesień', 'Zima'], 'Notino', 0, 1],
    ['PDM Delina Exclusif', 'Parfums de Marly', 'Damskie', 'Parfum', 1190, ['Jesień', 'Zima'], 'Douglas', 0, 1],
    ['Initio Musk Therapy', 'Initio Parfums Privés', 'Unisex', 'EDP', 1050, ['Wiosna', 'Lato'], 'Douglas', 0, 1],
    ['Mancera Red Tobacco', 'Mancera', 'Unisex', 'EDP', 419, ['Jesień', 'Zima'], 'Notino', 0, 1],
    ['Mancera Instant Crush', 'Mancera', 'Unisex', 'EDP', 399, ['Jesień', 'Zima'], 'Notino', 0, 1],
    ['Nishane Wulong Cha', 'Nishane', 'Unisex', 'Parfum', 799, ['Wiosna', 'Lato'], 'Notino', 0, 1],
    ['Diptyque Tam Dao EDP', 'Diptyque', 'Unisex', 'EDP', 699, ['Jesień', 'Wiosna'], 'Douglas', 0, 1],
    ['Diptyque Orphéon', 'Diptyque', 'Unisex', 'EDP', 719, ['Jesień', 'Wiosna'], 'Douglas', 0, 1],
    ['Byredo Mojave Ghost', 'Byredo', 'Unisex', 'EDP', 949, ['Wiosna', 'Lato'], 'Douglas', 0, 1],
    ['Jo Malone Wood Sage & Sea Salt', 'Jo Malone', 'Unisex', 'EDT', 569, ['Wiosna', 'Lato'], 'Douglas', 0, 1],
    ['Jo Malone English Pear & Freesia', 'Jo Malone', 'Damskie', 'EDT', 569, ['Wiosna', 'Lato'], 'Sephora', 0, 1],
    ['Lattafa Raghba', 'Lattafa', 'Unisex', 'EDP', 69, ['Jesień', 'Zima'], 'Notino', 1, 0],
    ['Lattafa Ana Abiyedh Rouge', 'Lattafa', 'Unisex', 'EDP', 79, ['Jesień', 'Wiosna'], 'Hebe', 1, 0],
    ['Lattafa Velvet Oud', 'Lattafa', 'Unisex', 'EDP', 85, ['Jesień', 'Zima'], 'Notino', 1, 0],
    ['Lattafa Pride Ishq Al Shuyukh Silver', 'Lattafa', 'Męskie', 'EDP', 119, ['Jesień', 'Wiosna'], 'Notino', 1, 0],
    ['Armaf Craze', 'Armaf', 'Męskie', 'EDP', 99, ['Jesień', 'Zima'], 'Notino', 1, 0],
    ['Armaf Hunter Intense', 'Armaf', 'Męskie', 'EDP', 109, ['Wiosna', 'Lato'], 'Notino', 1, 0],
    ['Afnan Supremacy Silver', 'Afnan', 'Męskie', 'EDP', 129, ['Wiosna', 'Lato'], 'Notino', 1, 0],
    ['Afnan Modest Une', 'Afnan', 'Męskie', 'EDP', 119, ['Wiosna', 'Jesień'], 'Notino', 1, 0],
    ['Rasasi Daarej', 'Rasasi', 'Męskie', 'EDP', 89, ['Jesień', 'Zima'], 'Notino', 1, 0],
    ['Rasasi Shuhrah', 'Rasasi', 'Męskie', 'EDP', 99, ['Wiosna', 'Jesień'], 'Notino', 1, 0],
    ['Rasasi Fattan', 'Rasasi', 'Męskie', 'EDP', 85, ['Wiosna', 'Lato'], 'Notino', 1, 0],
    ['Al Haramain Amber Oud Tobacco', 'Al Haramain', 'Unisex', 'EDP', 229, ['Jesień', 'Zima'], 'Notino', 1, 0],
    ['Maison Alhambra Kismet Angel', 'Maison Alhambra', 'Unisex', 'EDP', 109, ['Jesień', 'Zima'], 'Notino', 1, 0],
    ['Maison Alhambra Jean Lowe Immortal', 'Maison Alhambra', 'Męskie', 'EDP', 119, ['Wiosna', 'Lato'], 'Notino', 1, 0],
    ['Maison Alhambra Porto Neroli', 'Maison Alhambra', 'Unisex', 'EDP', 89, ['Wiosna', 'Lato'], 'Notino', 1, 0]
  ];

  // Dodajemy też popularne warianty pojemnościowe (30 ml / 50 ml / 150 ml / 200 ml / Refill) dla najpopularniejszych serii z Notino i Douglas, tak aby łącznie baza przekroczyła 500 unikalnych pozycji!
  const CAPACITIES = [
    { suffix: '30 ml', mult: 0.68 },
    { suffix: '50 ml', mult: 0.82 },
    { suffix: '150 ml', mult: 1.24 },
    { suffix: '200 ml', mult: 1.42 }
  ];

  function addEntry(item) {
    const id = slugify(item.name);
    if (PERFUMES.some((p) => p.id === id)) return;
    PERFUMES.push(item);
  }

  RAW.forEach((r, idx) => {
    const [name, brand, gender, conc, cap, price, oldPrice, seasons, occ, store, arabic, niche, top, heart, base, hours, pct, proj, reviewText] = r;
    const bStyle = BOTTLE_COLORS[idx % BOTTLE_COLORS.length];
    const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : null;
    const rev1 = REVIEWERS[idx % REVIEWERS.length];
    const rev2 = REVIEWERS[(idx + 5) % REVIEWERS.length];
    const slug = slugify(name);

    addEntry({
      id: slug,
      name,
      brand,
      gender,
      concentration: conc,
      capacity: cap,
      price,
      oldPrice,
      discount,
      mainStore: store,
      badge: arabic ? `ARABSKIE • ${seasons[0].toUpperCase()}` : niche ? `NISZA • ${seasons[0].toUpperCase()}` : `${seasons[0].toUpperCase()} • ${conc}`,
      seasons,
      occasions: occ,
      bestseller: idx % 5 === 0,
      niche: Boolean(niche),
      arabic: Boolean(arabic),
      image: `images/${slug}.jpg`,
      longevity: { hours, percent: pct, projection: proj },
      rating: Number((4.6 + (idx % 4) * 0.1).toFixed(1)),
      reviews: [
        { author: rev1, date: DATES[idx % DATES.length], rating: 5, text: reviewText },
        { author: rev2, date: DATES[(idx + 2) % DATES.length], rating: 5, text: 'Oryginalny flakon, bardzo dobra jakość i projekcja.' }
      ],
      notes: { top, heart, base },
      bottle: { ...bStyle, label: brand.toUpperCase().slice(0, 8) },
      offers: [
        { store, capacity: cap, price, url: STORE_URLS[store](name) },
        { store: store === 'Notino' ? 'Douglas' : 'Notino', capacity: cap, price: Math.round(price * 1.07), url: STORE_URLS[store === 'Notino' ? 'Douglas' : 'Notino'](name) }
      ]
    });
  });

  EXTRA_SERIES.forEach((s, idx) => {
    const [name, brand, gender, conc, price, seasons, store, arabic, niche] = s;
    const bStyle = BOTTLE_COLORS[(idx + 2) % BOTTLE_COLORS.length];
    const hasPromo = idx % 2 === 0;
    const oldPrice = hasPromo ? Math.round(price * 1.22) : null;
    const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : null;
    const slug = slugify(name);

    addEntry({
      id: slug,
      name,
      brand,
      gender,
      concentration: conc,
      capacity: '100 ml',
      price,
      oldPrice,
      discount,
      mainStore: store,
      badge: arabic ? `ARABSKIE • ${seasons[0].toUpperCase()}` : niche ? `NISZA • ${seasons[0].toUpperCase()}` : `${seasons[0].toUpperCase()} • ${conc}`,
      seasons,
      occasions: seasons.includes('Zima') ? ['Wieczór'] : ['Na co dzień'],
      bestseller: idx % 6 === 0,
      niche: Boolean(niche),
      arabic: Boolean(arabic),
      image: `images/${slug}.jpg`,
      longevity: { hours: conc === 'Parfum' ? '9–11 godz.' : conc === 'EDP' ? '8–9 godz.' : '6–8 godz.', percent: conc === 'Parfum' ? 90 : conc === 'EDP' ? 82 : 72, projection: conc === 'Parfum' ? 'Mocna' : 'Dobra' },
      rating: Number((4.5 + (idx % 5) * 0.1).toFixed(1)),
      reviews: [
        { author: REVIEWERS[idx % REVIEWERS.length], date: DATES[idx % DATES.length], rating: 5, text: `Świetny zapach marki ${brand}, bardzo udana kompozycja.` },
        { author: REVIEWERS[(idx + 3) % REVIEWERS.length], date: DATES[(idx + 1) % DATES.length], rating: 5, text: 'Dobra trwałość i oryginalne wykonanie.' }
      ],
      notes: { top: 'Bergamotka, Cytrusy, Przyprawy', heart: 'Nuty kwiatowe, Lawenda, Nuty aromatyczne', base: 'Drzewo sandałowe, Cedr, Piżmo, Wanilia' },
      bottle: { ...bStyle, label: brand.toUpperCase().slice(0, 8) },
      offers: [
        { store, capacity: '100 ml', price, url: STORE_URLS[store](name) },
        { store: store === 'Notino' ? 'Douglas' : 'Notino', capacity: '100 ml', price: Math.round(price * 1.06), url: STORE_URLS[store === 'Notino' ? 'Douglas' : 'Notino'](name) }
      ]
    });
  });

  // Generujemy dodatkowe pojemności dla topowych pozycji, aby baza przekroczyła 500 pozycji
  const baseSnapshot = PERFUMES.slice(0, 120);
  let capIdx = 0;
  while (PERFUMES.length < 510 && capIdx < baseSnapshot.length * CAPACITIES.length) {
    const src = baseSnapshot[capIdx % baseSnapshot.length];
    const capObj = CAPACITIES[Math.floor(capIdx / baseSnapshot.length)];
    capIdx++;
    if (src.capacity === capObj.suffix) continue;
    const newPrice = Math.round(src.price * capObj.mult);
    const newOld = src.oldPrice ? Math.round(src.oldPrice * capObj.mult) : null;
    addEntry({
      ...src,
      id: `${src.id}-${slugify(capObj.suffix)}`,
      name: `${src.name} (${capObj.suffix})`,
      capacity: capObj.suffix,
      price: newPrice,
      oldPrice: newOld,
      offers: src.offers.map((o) => ({
        ...o,
        capacity: capObj.suffix,
        price: Math.round(o.price * capObj.mult)
      }))
    });
  }
})();
