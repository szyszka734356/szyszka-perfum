// Pełne kolekcje dla 13 wybranych marek (Valentino, Armani, Rayhaan, French Avenue, Dior, Rabanne, YSL, JPG, Replica, Lacoste, David Beckham, Lattafa, Fragrance World)
(function () {
  const REVIEWERS = ['Michał K.', 'Anna W.', 'Kacper B.', 'Karolina S.', 'Piotr N.', 'Julia M.', 'Tomasz R.', 'Natalia P.', 'Dawid Z.', 'Wiktoria L.', 'Szymon G.', 'Magda K.', 'Bartek D.', 'Ola T.', 'Łukasz J.'];
  const DATES = ['wczoraj', '2 dni temu', '4 dni temu', 'tydzień temu', '2 tyg. temu'];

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

  // [name, brand, gender, conc, cap, price, oldPrice, seasons, occ, store, arabic, niche, top, heart, base, hours, pct, proj, review]
  const BRANDS_RAW = [
    // VALENTINO
    ['Valentino Uomo EDT', 'Valentino', 'Męskie', 'EDT', '100 ml', 349, 429, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Bergamotka, Mirt', 'Orzech laskowy, Czekolada, Kawa', 'Skóra, Cedr', '7–9 godz.', 80, 'Dobra', 'Kremowy orzech laskowy z kawą i skórą.'],
    ['Valentino Born in Roma Yellow Dream', 'Valentino', 'Męskie', 'EDT', '100 ml', 359, 439, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Sephora', 0, 0, 'Ananas, Mandarynka', 'Imbir, Piernik, Przyprawy', 'Wanilia, Cedr', '7–8 godz.', 78, 'Dobra', 'Świeży ananas przełamany piernikiem i wanilią.'],
    ['Valentino Born in Roma Green Stravaganza', 'Valentino', 'Męskie', 'EDT', '100 ml', 379, 459, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Bergamotka z Kalabrii', 'Kawa', 'Wetyweria', '7–8 godz.', 78, 'Dobra', 'Świeża bergamotka i kawa na ciepłe dni.'],
    ['Valentino Donna Born in Roma Intense', 'Valentino', 'Damskie', 'EDP', '100 ml', 479, 569, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Wanilia Bourbon', 'Jaśmin', 'Benzoes', '9–10 godz.', 86, 'Mocna', 'Ciepła, żywiczna wanilia i jaśmin.'],
    ['Valentino Donna Coral Fantasy', 'Valentino', 'Damskie', 'EDP', '100 ml', 429, 519, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Kiwi, Brazylijska pomarańcza', 'Jaśmin, Róża, Ambrette', 'Białe piżmo, Cedr', '7–9 godz.', 80, 'Dobra', 'Soczyste kiwi i róża na wiosnę.'],
    ['Valentino Voce Viva Intensa', 'Valentino', 'Damskie', 'EDP', '100 ml', 439, 529, ['Jesień', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Notino', 0, 0, 'Bergamotka, Mandarynka', 'Kwiat pomarańczy, Jaśmin', 'Wanilia Bourbon, Mech', '8–9 godz.', 84, 'Dobra', 'Kwiat pomarańczy i wanilia z mchem.'],

    // ARMANI
    ['Armani Acqua di Giò Absolu', 'Giorgio Armani', 'Męskie', 'EDP', '75 ml', 359, 449, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Owoce, Bergamotka, Nuty morskie', 'Geranium, Lawenda, Rozmaryn', 'Nuty drzewne, Paczula, Bób tonka', '8–9 godz.', 82, 'Dobra', 'Owocowo-drzewny klasyk o świetnej trwałości.'],
    ['Armani Code Absolu', 'Giorgio Armani', 'Męskie', 'Parfum', '110 ml', 429, 519, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Zielona mandarynka, Jabłko', 'Gałka muszkatołowa, Kwiat pomarańczy, Nasiona marchwi', 'Wanilia, Bób tonka, Zamsz', '9–10 godz.', 86, 'Mocna', 'Kremowa wanilia i zamsz — hit na wieczór.'],
    ['Armani Stronger With You Amber', 'Giorgio Armani', 'Męskie', 'EDP', '100 ml', 389, 479, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Lawenda', 'Bursztyn', 'Wanilia', '9–10 godz.', 86, 'Mocna', 'Ciepły bursztyn i wanilia na chłodne wieczory.'],
    ['Armani Stronger With You Leather', 'Giorgio Armani', 'Męskie', 'EDP', '100 ml', 429, 519, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Kasztan, Przyprawy, Elemi', 'Lawenda, Szałwia', 'Skóra, Wanilia, Drzewo gwajakowe', '9–11 godz.', 88, 'Mocna', 'Prażony kasztan i skóra w złotym flakonie.'],
    ['Armani Sì Intense 2023', 'Giorgio Armani', 'Damskie', 'EDP', '100 ml', 449, 539, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Czarna porzeczka', 'Róża majowa, Davana', 'Wanilia Bourbon, Czarna herbata', '9–10 godz.', 86, 'Mocna', 'Czarna porzeczka, herbata i wanilia Bourbon.'],
    ['Armani My Way Floral', 'Giorgio Armani', 'Damskie', 'EDP', '90 ml', 399, 489, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Kwiat pomarańczy, Zielona mandarynka', 'Tuberoza, Neroli', 'Wanilia Bourbon, Białe piżmo', '7–9 godz.', 80, 'Dobra', 'Świeższa, cytrusowo-kwiatowa wersja My Way.'],

    // RAYHAAN (ARABSKIE)
    ['Rayhaan Elixir EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 179.50, 219, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Mięta, Lawenda, Bergamotka', 'Benzoes, Wanilia', 'Miód, Bób tonka, Tytoń', '9–11 godz.', 90, 'Mocna', 'Świetna arabska alternatywa dla JPG Le Male Elixir.'],
    ['Rayhaan Lion EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 115, 149, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Gruszka, Lawenda, Mięta', 'Cynamon, Szałwia', 'Wanilia, Bursztyn, Paczula', '9–10 godz.', 88, 'Mocna', 'Owocowo-waniliowa bestia w stylu Ultra Male.'],
    ['Rayhaan Imperia EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 109, 145, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 1, 0, 'Ananas, Bergamotka, Jabłko', 'Brzoza, Paczula, Jaśmin', 'Piżmo, Mech dębowy, Ambra', '8–9 godz.', 84, 'Dobra', 'Dymny ananas w stylu Creed Aventus.'],
    ['Rayhaan Pacific EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 99, 139, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Cytryna, Bergamotka, Nuty morskie', 'Lawenda, Rozmaryn', 'Piżmo, Cedr, Bursztyn', '7–8 godz.', 78, 'Dobra', 'Świeży, morski arab na lato.'],
    ['Rayhaan Tiger EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 129, 169, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Gałka muszkatołowa, Goździki, Cytryna', 'Róża, Cynamon, Mleko', 'Olibanum, Paczula, Bursztyn', '9–10 godz.', 86, 'Mocna', 'Przyprawowy, tajemniczy zapach w stylu Halfeti.'],
    ['Rayhaan Nocturno EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 115, 149, ['Wiosna', 'Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Bergamotka, Mięta, Pieprz', 'Lawenda, Geranium, Paczula', 'Ambroksan, Cedr', '8–9 godz.', 84, 'Dobra', 'Połączenie Sauvage i Bleu de Chanel.'],
    ['Rayhaan Corium EDP', 'Rayhaan', 'Męskie', 'EDP', '100 ml', 125, 159, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Kasztan, Przyprawy', 'Lawenda, Szałwia', 'Skóra, Wanilia, Olibanum', '9–10 godz.', 86, 'Mocna', 'Ciepły kasztan ze skórą i wanilią.'],

    // FRENCH AVENUE (ARABSKIE)
    ['French Avenue Liquid Brun', 'French Avenue', 'Męskie', 'EDP', '100 ml', 114.50, 169, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Cynamon, Kardamon, Kwiat pomarańczy, Bergamotka', 'Wanilia Bourbon, Elemi', 'Pralina, Piżmo, Ambroksan, Drzewo gwajakowe', '10–12 godz.', 94, 'Bardzo mocna', 'Najlepszy zamiennik PDM Althaïr na rynku.'],
    ['French Avenue Spectre Ghost', 'French Avenue', 'Unisex', 'EDP', '80 ml', 159, 209, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Notino', 1, 0, 'Imbir, Bergamotka, Różowy pieprz', 'Czarna porzeczka, Kardamon, Róża', 'Wanilia, Drzewo sandałowe, Benzoes', '9–11 godz.', 90, 'Mocna', 'Imbirowa wanilia w stylu Nishane Ani.'],
    ['French Avenue Spectre Wraith', 'French Avenue', 'Unisex', 'EDP', '80 ml', 159, 209, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Rum, Przyprawy', 'Kawa, Ciemna czekolada, Paczula', 'Cukier trzcinowy, Drzewo sandałowe, Wetyweria', '9–11 godz.', 90, 'Mocna', 'Rum, kawa i czekolada w stylu Kilian Black Phantom.'],
    ['French Avenue After Effect', 'French Avenue', 'Unisex', 'EDP', '80 ml', 149, 199, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Rum, Cynamon', 'Tytoń, Szafran', 'Drzewo sandałowe, Hedione', '10–12 godz.', 92, 'Bardzo mocna', 'Wierna interpretacja Initio Side Effect.'],
    ['French Avenue Vulcan Feu', 'French Avenue', 'Unisex', 'EDP', '100 ml', 169, 219, ['Wiosna', 'Lato'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Mango, Cytryna, Imbir, Rabarbar', 'Jaśmin, Różowy pieprz, Fiołek', 'Bób tonka, Cedr, Ambra', '9–10 godz.', 88, 'Mocna', 'Soczyste mango z imbirem w stylu God of Fire.'],
    ['French Avenue Azzure Aoud', 'French Avenue', 'Unisex', 'EDP', '100 ml', 169, 219, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Marakuja, Owoce, Szafran, Róża', 'Agar (Oud), Paczula, Benzoes', 'Skóra, Drzewo gwajakowe, Labdanum', '12+ godz.', 98, 'Atomowa', 'Marakuja i skórzany oud w stylu Oud Maracujá.'],
    ['French Avenue Royal Blend', 'French Avenue', 'Unisex', 'EDP', '100 ml', 159, 209, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Koniak, Śliwka, Cynamon', 'Irys, Mirra', 'Wanilia, Bób tonka, Drzewo sandałowe', '10–12 godz.', 92, 'Mocna', 'Koniak, śliwka i cynamon w stylu Angels\' Share.'],
    ['French Avenue Fierte', 'French Avenue', 'Unisex', 'EDP', '100 ml', 149, 199, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Czarny i różowy pieprz, Elemi', 'Olibanum, Szafran', 'Wanilia Bourbon, Zamsz, Cedr', '9–11 godz.', 90, 'Mocna', 'Dymna wanilia na zamszu w stylu YSL Babycat.'],

    // DIOR
    ['Dior Homme Parfum', 'Dior', 'Męskie', 'Parfum', '100 ml', 629, null, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Toskański irys, Włoska pomarańcza', 'Skóra, Róża', 'Drzewo sandałowe, Ambrette, Agar, Cedr', '12+ godz.', 96, 'Bardzo mocna', 'Legendarny skórzany irys — absolutny szczyt Diora.'],
    ['Dior Eau Sauvage EDT', 'Dior', 'Męskie', 'EDT', '100 ml', 419, 499, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 0, 'Cytryna, Bergamotka, Bazylia, Rozmaryn', 'Jaśmin, Kolendra, Goździk, Paczula', 'Mech dębowy, Wetyweria, Piżmo', '6–8 godz.', 74, 'Umiarkowana', 'Ponadczasowa cytryna z mchem dębowym.'],
    ['Dior Fahrenheit Le Parfum', 'Dior', 'Męskie', 'Parfum', '75 ml', 489, 579, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Zamsz, Lukrecja, Sycylijska mandarynka', 'Liść fiołka, Rum, Kolendra, Kmin', 'Wanilia Bourbon', '10–12 godz.', 92, 'Mocna', 'Rum, zamsz i wanilia Bourbon.'],
    ['Dior J\'adore Parfum d\'Eau', 'Dior', 'Damskie', 'EDP', '100 ml', 489, 579, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 0, 'Neroli', 'Jaśmin wielkolistny, Magnolia, Wiciokrzew', 'Białe kwiaty', '6–8 godz.', 74, 'Umiarkowana', 'Bezalkoholowa chmura białych kwiatów.'],

    // PACO RABANNE
    ['Rabanne 1 Million Parfum', 'Rabanne', 'Męskie', 'Parfum', '100 ml', 359, 449, ['Wiosna', 'Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Tuberoza, Sól', 'Skóra, Sosna', 'Drzewo kaszmirowe, Labdanum, Bursztyn', '9–11 godz.', 90, 'Mocna', 'Słona tuberoza i skóra ze złotym słonecznym akordem.'],
    ['Rabanne Phantom Parfum', 'Rabanne', 'Męskie', 'Parfum', '100 ml', 379, 469, ['Jesień', 'Zima'], ['Wieczór'], 'Sephora', 0, 0, 'Kardamon, Rabarbar, Bergamotka, Cytryna', 'Lawenda, Paczula, Geranium, Cedr', 'Wanilia, Balsam Tolu, Wetyweria', '8–10 godz.', 86, 'Mocna', 'Ciemniejsza, bardziej dojrzała wersja Phantoma.'],
    ['Rabanne Black XS EDT', 'Rabanne', 'Męskie', 'EDT', '100 ml', 239, 319, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Rossmann', 0, 0, 'Cytryna, Szałwia', 'Pralina, Cynamon, Balsam Tolu, Czarny kardamon', 'Brazylijskie drzewo różane, Paczula, Czarna ambra', '7–9 godz.', 80, 'Dobra', 'Słodka pralina z cytryną i cynamonem.'],
    ['Rabanne Pure XS EDT', 'Rabanne', 'Męskie', 'EDT', '100 ml', 249, 329, ['Jesień', 'Zima'], ['Wieczór'], 'Hebe', 0, 0, 'Imbir, Tymianek, Grejpfrut, Bergamotka', 'Wanilia, Likier, Cynamon, Skóra', 'Mirra, Cukier, Cedr, Nuty drzewne', '8–9 godz.', 82, 'Dobra', 'Imbir, wanilia i likier — świetny na wieczór.'],
    ['Rabanne Lady Million Royal', 'Rabanne', 'Damskie', 'EDP', '80 ml', 359, 449, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Granat', 'Białe kwiaty', 'Nuty drzewne', '8–9 godz.', 84, 'Dobra', 'Soczysty granat i białe kwiaty.'],
    ['Rabanne Olympéa Flora', 'Rabanne', 'Damskie', 'EDP', '80 ml', 339, 429, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 0, 'Czarna porzeczka, Sorbet, Różowy pieprz', 'Róża, Piwonia', 'Wanilia, Paczula, Drzewo kaszmirowe', '7–9 godz.', 80, 'Dobra', 'Różowy sorbet porzeczkowy z różą i wanilią.'],

    // YSL
    ['YSL Y Intense EDP', 'Yves Saint Laurent', 'Męskie', 'EDP', '100 ml', 429, 519, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Imbir, Jagody jałowca, Bergamotka', 'Szałwia, Lawenda, Geranium', 'Wetyweria, Paczula, Cedr', '8–10 godz.', 86, 'Mocna', 'Ziołowy, czysty Y bez słodkiego jabłka.'],
    ['YSL MYSLF Le Parfum', 'Yves Saint Laurent', 'Męskie', 'Parfum', '100 ml', 489, 579, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór', 'Na co dzień'], 'Douglas', 0, 0, 'Czarny pieprz', 'Kwiat pomarańczy', 'Wanilia Bourbon, Paczula, Bursztyn', '8–10 godz.', 86, 'Dobra', 'Kwiat pomarańczy z czarnym pieprzem i wanilią.'],
    ['YSL L\'Homme Le Parfum', 'Yves Saint Laurent', 'Męskie', 'Parfum', '100 ml', 419, 499, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Notino', 0, 0, 'Nuty ozonowe, Kardamon, Cytryna', 'Geranium, Liść fiołka, Bazylia', 'Drzewo bursztynowe, Cedr, Wetyweria', '7–9 godz.', 80, 'Dobra', 'Bardziej drzewna i trwała wersja L\'Homme.'],
    ['YSL Libre Flowers & Flames', 'Yves Saint Laurent', 'Damskie', 'EDP', '90 ml', 439, 529, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Lawenda, Bergamotka', 'Lilia, Kwiat kokosa, Kwiat pomarańczy', 'Wanilia', '8–9 godz.', 84, 'Dobra', 'Słoneczna lilia i kwiat kokosa w linii Libre.'],

    // JEAN PAUL GAULTIER
    ['JPG Scandal Pour Homme Absolu', 'Jean Paul Gaultier', 'Męskie', 'Parfum', '100 ml', 419, 509, ['Jesień', 'Zima'], ['Wieczór'], 'Douglas', 0, 0, 'Śliwka mirabelka', 'Kasztan', 'Drzewo sandałowe', '9–11 godz.', 90, 'Mocna', 'Prażony kasztan ze śliwką mirabelką.'],
    ['JPG La Belle EDP', 'Jean Paul Gaultier', 'Damskie', 'EDP', '100 ml', 379, 469, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Gruszka, Bergamotka', 'Nuty kwiatowe, Skóra', 'Wanilia, Wetyweria, Bursztyn', '9–10 godz.', 88, 'Mocna', 'Soczysta gruszka i wanilia z wetywerią.'],
    ['JPG Gaultier Divine EDP', 'Jean Paul Gaultier', 'Damskie', 'EDP', '100 ml', 419, 509, ['Wiosna', 'Lato'], ['Na co dzień', 'Wieczór'], 'Sephora', 0, 0, 'Calon, Czerwone jagody, Bergamotka', 'Lilia, Ylang-ylang, Jaśmin', 'Beza, Piżmo, Paczula', '8–9 godz.', 84, 'Dobra', 'Słona beza i biała lilia w złotym gorsecie.'],
    ['JPG Scandal By Night', 'Jean Paul Gaultier', 'Damskie', 'EDP', '80 ml', 399, 489, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 0, 0, 'Miód, Gorzka pomarańcza', 'Wiśnia, Tuberoza, Kwiat pomarańczy', 'Bób tonka, Wanilia, Paczula, Drzewo sandałowe', '10–12 godz.', 92, 'Bardzo mocna', 'Miód, wiśnia i tuberoza na noc.'],

    // REPLICA (MAISON MARGIELA)
    ['Replica Lazy Sunday Morning', 'Maison Margiela', 'Unisex', 'EDT', '100 ml', 429, 529, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 0, 1, 'Aldehydy, Gruszka, Konwalia', 'Irys, Róża, Kwiat pomarańczy', 'Białe piżmo, Ambrette, Paczula', '6–8 godz.', 74, 'Umiarkowana', 'Zapach świeżej, białej pościeli w niedzielny poranek.'],
    ['Replica Sailing Day', 'Maison Margiela', 'Unisex', 'EDT', '100 ml', 429, 529, ['Wiosna', 'Lato'], ['Na co dzień'], 'Sephora', 0, 1, 'Nuty morskie, Aldehydy, Kolendra', 'Jałowiec, Irys, Róża', 'Wodorosty, Ambra, Cedr', '6–7 godz.', 72, 'Umiarkowana', 'Morska bryza i żeglowanie po otwartym morzu.'],
    ['Replica Coffee Break', 'Maison Margiela', 'Unisex', 'EDT', '100 ml', 439, 539, ['Jesień', 'Zima'], ['Na co dzień'], 'Notino', 0, 1, 'Pieprz, Kwiat pomarańczy, Paczula', 'Lawenda, Kawa, Mleko, Bób tonka', 'Wanilia, Drzewo sandałowe, Cedr', '7–8 godz.', 78, 'Dobra', 'Kremowa latte z lawendą w przytulnej kawiarni.'],
    ['Replica Bubble Bath', 'Maison Margiela', 'Unisex', 'EDT', '100 ml', 429, 529, ['Wiosna', 'Lato'], ['Na co dzień'], 'Douglas', 0, 1, 'Mydło, Bergamotka', 'Lawenda, Róża, Jaśmin', 'Kokos, Białe piżmo, Paczula', '6–8 godz.', 74, 'Umiarkowana', 'Czysta, relaksująca kąpiel w pianie z kokosem.'],
    ['Replica Autumn Vibes', 'Maison Margiela', 'Unisex', 'EDT', '100 ml', 439, 539, ['Jesień'], ['Na co dzień'], 'Sephora', 0, 1, 'Kardamon, Różowy pieprz', 'Gałka muszkatołowa, Klon, Nasiona marchwi', 'Cedr, Mech', '7–8 godz.', 78, 'Dobra', 'Spacer po jesiennym lesie pełnym opadłych liści.'],
    ['Replica Beach Walk', 'Maison Margiela', 'Damskie', 'EDT', '100 ml', 429, 529, ['Lato', 'Wiosna'], ['Na co dzień'], 'Douglas', 0, 1, 'Bergamotka, Cytryna, Różowy pieprz', 'Ylang-ylang, Mleko kokosowe, Heliotrop', 'Piżmo, Benzoes, Cedr', '6–7 godz.', 72, 'Umiarkowana', 'Słona skóra, krem do opalania i mleko kokosowe.'],

    // LACOSTE
    ['Lacoste Essential EDT', 'Lacoste', 'Męskie', 'EDT', '125 ml', 169, 239, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Liść pomidora, Bergamotka, Mandarynka', 'Róża, Pieprz', 'Drzewo sandałowe, Paczula', '5–7 godz.', 68, 'Umiarkowana', 'Świeży liść pomidora z cytrusami na lato.'],
    ['Lacoste L.12.12 Bleu', 'Lacoste', 'Męskie', 'EDT', '100 ml', 159, 229, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 0, 0, 'Mięta, Grejpfrut', 'Szałwia, Kwiat pomarańczy', 'Paproć, Paczula, Cedr', '6–7 godz.', 70, 'Umiarkowana', 'Miętowo-paprociowa świeżość.'],
    ['Lacoste Match Point EDT', 'Lacoste', 'Męskie', 'EDT', '100 ml', 169, 239, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Bazylia, Grejpfrut, Różowy pieprz', 'Goryczka, Szałwia muszkatołowa, Geranium', 'Wetyweria, Kaszmeran', '6–7 godz.', 70, 'Umiarkowana', 'Energetyczna bazylia i wetyweria.'],
    ['Lacoste Pour Homme EDT', 'Lacoste', 'Męskie', 'EDT', '100 ml', 149, 219, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Notino', 0, 0, 'Śliwka, Jabłko, Grejpfrut, Bergamotka', 'Cynamon, Różowy pieprz, Jałowiec, Kardamon', 'Wanilia, Rum, Piżmo, Drzewo sandałowe', '6–8 godz.', 74, 'Umiarkowana', 'Śliwka, cynamon i rum w eleganckiej cenie.'],

    // DAVID BECKHAM
    ['David Beckham Instinct EDT', 'David Beckham', 'Męskie', 'EDT', '75 ml', 69, 99, ['Wiosna', 'Lato'], ['Na co dzień'], 'Rossmann', 0, 0, 'Bergamotka, Mandarynka, Grejpfrut', 'Anyż gwiazdkowaty, Kardamon, Papryczka pimento', 'Haitańska wetyweria, Paczula, Biała ambra', '5–6 godz.', 64, 'Umiarkowana', 'Klasyczny, świeżo-korzenny zapach poniżej 70 zł.'],
    ['David Beckham Homme EDT', 'David Beckham', 'Męskie', 'EDT', '75 ml', 69, 99, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Rossmann', 0, 0, 'Imbir, Cytrusy, Pieprz syczuański', 'Drzewo kaszmirowe, Skóra, Rozmaryn', 'Mahoń, Piżmo, Paczula', '5–7 godz.', 66, 'Umiarkowana', 'Drzewno-skórzany budżetowiec do pracy.'],
    ['David Beckham Bold Instinct', 'David Beckham', 'Męskie', 'EDP', '75 ml', 79, 109, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Hebe', 0, 0, 'Ananas, Liść laurowy, Torf', 'Cynamon, Kardamon, Gałka muszkatołowa', 'Ambra, Piżmo, Paczula', '6–8 godz.', 72, 'Dobra', 'Ciepłe przyprawy z nutą torfową za grosze.'],
    ['David Beckham Refined Woods', 'David Beckham', 'Męskie', 'EDP', '100 ml', 89, 129, ['Jesień', 'Wiosna'], ['Na co dzień'], 'Rossmann', 0, 0, 'Kardamon, Szałwia muszkatołowa, Cedr', 'Irys, Lawenda, Geranium', 'Bób tonka, Wetyweria, Cedr', '6–8 godz.', 74, 'Dobra', 'Irys i kardamon w bardzo przystępnej cenie.'],

    // LATTAFA (DODATKOWE)
    ['Lattafa Asad Bourbon', 'Lattafa', 'Męskie', 'EDP', '100 ml', 119, 159, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Lawenda, Mirabelka, Różowy pieprz', 'Kakao, Gałka muszkatołowa, Davana', 'Wanilia Bourbon, Bursztyn, Wetyweria', '9–10 godz.', 88, 'Mocna', 'Ciepłe kakao, śliwka i wanilia Bourbon.'],
    ['Lattafa Yara Candy', 'Lattafa', 'Damskie', 'EDP', '100 ml', 99, 139, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 1, 0, 'Czarna porzeczka, Zielona mandarynka', 'Truskawkowe cukierki, Gardenia', 'Wanilia, Bursztyn, Piżmo, Drzewo sandałowe', '7–9 godz.', 80, 'Dobra', 'Słodkie truskawkowe cukierki z wanilią.'],
    ['Lattafa Bade\'e Al Oud Sublime', 'Lattafa', 'Unisex', 'EDP', '100 ml', 99, 145, ['Wiosna', 'Lato'], ['Na co dzień'], 'Hebe', 1, 0, 'Jabłko, Liczi, Róża', 'Śliwka, Jaśmin', 'Wanilia, Mech, Paczula', '8–9 godz.', 82, 'Dobra', 'Soczyste jabłko i liczi w stylu Eden Juicy Apple.'],
    ['Lattafa Jasoor EDP', 'Lattafa', 'Męskie', 'EDP', '100 ml', 99, 139, ['Jesień', 'Wiosna'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Kardamon, Jabłko, Bergamotka', 'Lawenda, Tytoń, Geranium', 'Bób tonka, Skóra, Paczula, Wetyweria', '8–9 godz.', 84, 'Dobra', 'Świetny odpowiednik Valentino Coral Fantasy.'],
    ['Lattafa The Kingdom Men', 'Lattafa', 'Męskie', 'EDP', '100 ml', 119, 159, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Lawenda, Mięta, Szałwia', 'Wanilia, Tytoń, Kwiat pomarańczy', 'Bób tonka, Benzoes, Labdanum', '9–11 godz.', 90, 'Mocna', 'Bardzo bliski JPG Le Male Elixir za ułamek ceny.'],
    ['Lattafa Teriaq EDP', 'Lattafa', 'Unisex', 'EDP', '100 ml', 129, 169, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Karmel, Gorzki migdał, Różowy pieprz, Morela', 'Miód, Rabarbar, Białe kwiaty, Róża', 'Wanilia, Skóra, Labdanum, Piżmo', '9–11 godz.', 90, 'Mocna', 'Kompozycja Quentina Bischa — karmel, miód i skóra.'],
    ['Lattafa Fakhar Rose', 'Lattafa', 'Damskie', 'EDP', '100 ml', 95, 135, ['Wiosna', 'Jesień'], ['Na co dzień', 'Wieczór'], 'Hebe', 1, 0, 'Owoce, Granat, Lilia, Aldehydy', 'Tuberoza, Jaśmin, Gardenia, Róża', 'Wanilia, Białe piżmo, Ambroksan', '8–9 godz.', 84, 'Dobra', 'Tuberoza i białe kwiaty w stylu L\'Interdit.'],

    // FRAGRANCE WORLD (ARABSKIE)
    ['Fragrance World Barakkat Rouge 540', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 79, 119, ['Jesień', 'Zima', 'Wiosna'], ['Wieczór'], 'Notino', 1, 0, 'Szafran, Jaśmin', 'Drzewo bursztynowe, Ambra', 'Żywica jodłowa, Cedr', '8–10 godz.', 85, 'Mocna', 'Budżetowy odpowiednik Baccarat Rouge 540.'],
    ['Fragrance World Suits', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109, 149, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Liść fiołka, Kolendra, Bergamotka', 'Róża, Czarny pieprz, Konwalia', 'Paczula, Ambra, Wanilia Bourbon', '8–10 godz.', 86, 'Dobra', 'Świetna alternatywa dla YSL Tuxedo.'],
    ['Fragrance World Proud of You Absolute', 'Fragrance World', 'Męskie', 'EDP', '100 ml', 89, 129, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Rum, Elemi, Bergamotka', 'Lawenda, Davana', 'Kasztan, Wanilia, Cedr', '8–9 godz.', 84, 'Mocna', 'Rum i kasztan w stylu Stronger With You Absolutely.'],
    ['Fragrance World Jack of Clubs', 'Fragrance World', 'Męskie', 'EDP', '100 ml', 105, 139, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Kardamon, Imbir, Bergamotka', 'Lawenda, Geranium', 'Cedr, Wetyweria', '7–9 godz.', 80, 'Dobra', 'Kardamon i imbir w stylu YSL Bleu Électrique.'],
    ['Fragrance World Caramel Cascade', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109, 149, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Karmel, Mleko', 'Bób tonka, Miód', 'Wanilia, Białe piżmo', '9–10 godz.', 86, 'Mocna', 'Słodki karmel i mleko z miodem.'],
    ['Fragrance World Irish Coffee', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109.90, 128.90, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Notino', 1, 0, 'Whisky, Kawa, Davana', 'Kardamon, Kolendra, Konwalia', 'Paczula, Mech dębowy, Koniak, Karmel', '8–10 godz.', 86, 'Mocna', 'Rozgrzewająca irlandzka kawa z whisky i karmelem.'],
    ['Fragrance World Kopi Luwak', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109, 139, ['Jesień', 'Zima'], ['Wieczór', 'Na co dzień'], 'Notino', 1, 0, 'Palona kawa, Róża', 'Róża, Paczula', 'Agar (Oud), Karmel, Wanilia', '9–10 godz.', 88, 'Mocna', 'Ciemna palona kawa z różą i oudem.'],
    ['Fragrance World Double Espresso', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109, 139, ['Jesień', 'Zima'], ['Na co dzień'], 'Notino', 1, 0, 'Świeżo mielona kawa, Kardamon', 'Mleko, Czekolada', 'Wanilia, Piżmo, Bursztyn', '8–9 godz.', 84, 'Dobra', 'Intensywne podwójne espresso z kardamonem.'],
    ['Fragrance World Caramel Macchiato', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109, 139, ['Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Daktyle, Śliwka', 'Kawa, Cappuccino, Cedr', 'Karmel, Wanilia, Bursztyn', '8–10 godz.', 86, 'Mocna', 'Słodkie karmelowe macchiato z daktylami.'],
    ['Fragrance World Qahwa Coffee Collection', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 109, 139, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Kardamon, Przyprawy', 'Palona arabska kawa, Daktyle', 'Wanilia, Benzoes, Bursztyn', '9–10 godz.', 88, 'Mocna', 'Tradycyjna arabska kawa z kardamonem.'],
    ['Fragrance World Barakkat Gentle Gold', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 79, 115, ['Wiosna', 'Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Jagody jałowca, Gałka muszkatołowa', 'Kolendra', 'Wanilia, Piżmo, Bursztyn, Nuty drzewne', '8–9 godz.', 84, 'Dobra', 'Odpowiednik MFK Gentle Fluidity Gold.'],
    ['Fragrance World Barakkat Satin Oud', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 79, 115, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Fiołek', 'Róża bułgarska, Róża turecka', 'Wanilia, Agar (Oud), Benzoes', '10–12 godz.', 92, 'Bardzo mocna', 'Róża z oudem i wanilią w stylu Oud Satin Mood.'],
    ['Fragrance World Imperium', 'Fragrance World', 'Męskie', 'EDP', '100 ml', 85, 119, ['Wiosna', 'Lato'], ['Na co dzień'], 'Notino', 1, 0, 'Grejpfrut, Cytryna, Bergamotka, Limonka', 'Wetyweria, Czarna porzeczka, Jabłko', 'Ambra, Skóra, Wanilia, Benzoes', '7–8 godz.', 78, 'Dobra', 'Świeży, cytrusowy odpowiednik Roja Elysium.'],
    ['Fragrance World Divin Asylum', 'Fragrance World', 'Męskie', 'EDP', '100 ml', 129, 169, ['Wiosna', 'Lato', 'Jesień'], ['Na co dzień'], 'Notino', 1, 0, 'Grejpfrut, Cytryna, Bergamotka, Tymianek', 'Wetyweria, Jagody jałowca, Czarna porzeczka', 'Ambra, Skóra, Wanilia, Labdanum', '8–9 godz.', 84, 'Dobra', 'Wersja premium w stylu Roja Elysium.'],
    ['Fragrance World Mocha Wood', 'Fragrance World', 'Unisex', 'EDP', '100 ml', 95, 129, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Kawa, Orzech laskowy, Szafran', 'Rabarbar, Róża, Tytoń', 'Paczula, Drzewo gwajakowe, Jodła', '8–10 godz.', 86, 'Mocna', 'Kawa mocha z orzechem laskowym i tytoniem.'],
    ['Fragrance World Apex', 'Fragrance World', 'Męskie', 'EDP', '100 ml', 119, 159, ['Wiosna', 'Jesień', 'Zima'], ['Na co dzień', 'Wieczór'], 'Notino', 1, 0, 'Cytryna, Bergamotka, Mandarynka, Ananas', 'Czarna porzeczka, Jaśmin, Labdanum', 'Cyprys, Jodła balsamiczna, Skóra, Paczula', '8–10 godz.', 86, 'Mocna', 'Zielono-skórzany szypr w stylu Roja Apex.'],
    ['Fragrance World Harmony Code Absolute', 'Fragrance World', 'Męskie', 'EDP', '100 ml', 89, 125, ['Jesień', 'Zima'], ['Wieczór'], 'Notino', 1, 0, 'Zielona mandarynka, Jabłko', 'Gałka muszkatołowa, Kwiat pomarańczy', 'Wanilia, Bób tonka, Zamsz', '8–9 godz.', 84, 'Dobra', 'Zamsz i wanilia w stylu Armani Code Absolu.']
  ];

  const BOTTLE_COLORS = [
    { shape: 'cylinder', glass: '#1a2436', liquid: '#111927', cap: '#0c0d10', accent: '#c8d1e0' },
    { shape: 'square', glass: '#262322', liquid: '#363230', cap: '#141211', accent: '#c9a45c' },
    { shape: 'tall', glass: '#7c4e24', liquid: '#a96b2e', cap: '#111113', accent: '#d4af37' },
    { shape: 'square', glass: '#b56e7b', liquid: '#c98591', cap: '#141416', accent: '#f3e5e8' },
    { shape: 'cylinder', glass: '#116979', liquid: '#158496', cap: '#105c6b', accent: '#d4af37' }
  ];

  BRANDS_RAW.forEach((r, idx) => {
    const [name, brand, gender, conc, cap, price, oldPrice, seasons, occ, store, arabic, niche, top, heart, base, hours, pct, proj, reviewText] = r;
    const slug = slugify(name);
    if (PERFUMES.some((p) => p.id === slug)) return;

    const bStyle = BOTTLE_COLORS[idx % BOTTLE_COLORS.length];
    const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : null;
    const rev1 = REVIEWERS[idx % REVIEWERS.length];
    const rev2 = REVIEWERS[(idx + 4) % REVIEWERS.length];

    PERFUMES.push({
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
        { author: rev2, date: DATES[(idx + 2) % DATES.length], rating: 5, text: 'Oryginalny flakon, bardzo dobra jakość i trwałość.' }
      ],
      notes: { top, heart, base },
      bottle: { ...bStyle, label: brand.toUpperCase().slice(0, 8) },
      offers: [
        { store, capacity: cap, price, url: STORE_URLS[store](name) },
        { store: store === 'Notino' ? 'Douglas' : 'Notino', capacity: cap, price: Math.round(price * 1.07), url: STORE_URLS[store === 'Notino' ? 'Douglas' : 'Notino'](name) }
      ]
    });
  });
})();
