// Menu pubu – jedna lista dla obu języków, więc cenę zmienia się tylko raz.
// Tekst taki sam w PL i EN to zwykły napis, a różny: { pl: "...", en: "..." }.
export const menuSections = [
  {
    id: "draftBeer",
    title: { pl: "Piwa lane", en: "Draft beer" },
    items: [
      { id: 1, name: "Holba - lager (0,5 l)", price: 15 },
      { id: 2, name: { pl: "Holba - lager(0,3 l)", en: "Holba - lager (0,3 l)" }, price: 10 },
      { id: 3, name: "Svijany - lager (0,5 l)", price: 17 },
      { id: 4, name: { pl: "Svijany - lager(0,3 l)", en: "Svijany - lager (0,3 l)" }, price: 12 },
      { id: 5, name: { pl: "Litovel - ciemny lager  (0,5 l)", en: "Litovel - dark lager  (0,5 l)" }, price: 15 },
      { id: 6, name: { pl: "Litovel - ciemny lager (0,3 l)", en: "Litovel - dark lager (0,3 l)" }, price: 10 },
    ],
  },
  {
    id: "craftBeer",
    title: { pl: "Piwa kraftowe", en: "Craft beer" },
    items: [
      { id: 1, name: "Vermont IPA (0,5 l)", price: 20 },
      { id: 2, name: "Cherry Sour (0,5 l)", price: 20 },
      { id: 3, name: "Double IPA (0,5 l)", price: 20 },
    ],
  },
  {
    id: "wheatBeer",
    title: { pl: "Piwa pszeniczne", en: "Wheat beer" },
    items: [
      { id: 1, name: "Litovel Pszeniczne (0,5 l)", price: 16 },
      { id: 2, name: "Żywiec Biały (0,5 l)", price: 16 },
    ],
  },
  {
    id: "noAlcoBeer",
    title: { pl: "Piwa bezalkoholowe", en: "Non-alcoholic beer" },
    items: [
      { id: 1, name: "Zlaty Bažant Citron (0,5 l)", price: 16 },
      { id: 2, name: "Bavaria (0,33 l)", price: 16 },
      { id: 3, name: "Miłosław IPA (0,5 l)", price: 16 },
    ],
  },
  {
    id: "freeGluten",
    title: { pl: "Piwo bezglutenowe", en: "Gluten-free beer" },
    items: [
      { id: 1, name: "Cecilia (0,5 l)", price: 18 },
    ],
  },
  {
    id: "bottleBeer",
    title: { pl: "Pozostałe piwa butelkowe", en: "Other bottled beers" },
    items: [
      { id: 1, name: "Litovel Premium (0,5 l)", price: 15 },
      { id: 3, name: "Litovel Citron (0,5 l)", price: 16 },
      { id: 4, name: "Kozel Cerny (0,5 l)", price: 16 },
      { id: 5, name: "Desperados (0,4 l)", price: 16 },
    ],
  },
  {
    id: "cider",
    title: { pl: "Cydr", en: "Cider" },
    items: [
      { id: 1, name: "Miłosław (0,5 l)", price: 18 },
    ],
  },
  {
    id: "shots",
    title: { pl: "Szoty", en: "Shots" },
    items: [
      {
        id: 1,
        name: { pl: "Wściekły pies (20 ml)", en: "Mad Dog (20 ml)" },
        price: 14,
        composition: { pl: "spirytus, sok malinowy, tabasco", en: "spirytus 15 ml, rasberry syrup, tabasco" },
      },
      {
        id: 2,
        name: "Baby Guinness (40 ml)",
        price: 18,
        composition: "kahlua, bailey's irish cream",
      },
      {
        id: 3,
        name: { pl: "Czupa-czups (40 ml)", en: "Chupa Chups (40 ml)" },
        price: 14,
        composition: { pl: "wódka, syrop imbirowy, sok z cytryny, pieprz", en: "vodka, ginger syrup, lemon juice" },
      },
      {
        id: 4,
        name: "Monte (40 ml)",
        price: 16,
        composition: { pl: "soplica orzech laskowy, mleko", en: "soplica hazelnut, milk" },
      },
    ],
  },
  {
    id: "coctails",
    title: { pl: "Koktaile", en: "Cocktails" },
    items: [
      {
        id: 1,
        name: { pl: "Krwawa Mary", en: "Bloody Mary" },
        price: 26,
        composition: { pl: "wódka 40 ml, sok pomidorowy, tabasco", en: "vodka 40 ml, tomato juice, tabasco" },
      },
      {
        id: 2,
        name: { pl: "Szarlotka", en: "Tatanka" },
        price: 25,
        composition: { pl: "żubrówka 40 ml, sok jabłkowy, cynamon", en: "bison grass 40 ml, apple juice, cinnamon" },
      },
      {
        id: 3,
        name: { pl: "Jager Bomba", en: "Jager Bomb" },
        price: 30,
        composition: "jagermeister 40 ml, red bull",
      },
      {
        id: 4,
        name: "Tequila Sunrise",
        price: 28,
        composition: { pl: "tequila 40 ml, sok pomarańczowy, grenadyna", en: "tequila 40 ml, orange juice, grenadine" },
      },
      {
        id: 6,
        name: { pl: "Oko Stalina", en: "Stalin's Eye" },
        price: 25,
        composition: { pl: "piwo 250 ml, wiśniówka 20 ml, sok grejfrutowy", en: "beer 250 ml, juice, cherry vodka 20 ml" },
      },
      {
        id: 7,
        name: "Whiskey Sour",
        price: 22,
        composition: { pl: "jameson 40 ml, sok z cytryny, syrop cukrowy", en: "jameson 40 ml, sweet syrup, lemon juice" },
      },
      {
        id: 8,
        name: "Skinny Bitch",
        price: 24,
        composition: { pl: "wódka 40 ml, woda gazowana, sok z cytryny", en: "vodka 40 ml, sparkling water, lemon juice" },
      },
    ],
  },
  {
    id: "vodkaLikier",
    title: { pl: "Wódki i likiery", en: "Vodkas and liqueurs" },
    items: [
      { id: 1, name: "Wyborowa (40 ml)", price: 14 },
      { id: 2, name: "Bison Grass (40 ml)", price: 14 },
      { id: 3, name: "Żołądkowa Gorzka (40 ml)", price: 14 },
      { id: 4, name: "Żołądkowa Miętowa (40 ml)", price: 14 },
      { id: 5, name: "Soplica Wiśniowa (40 ml)", price: 14 },
      { id: 6, name: "Soplica Śliwkowa (40 ml)", price: 14 },
      { id: 7, name: "Soplica Pigwowa (40 ml)", price: 14 },
      { id: 8, name: "Soplica Pistacjowa (40 ml)", price: 14 },
      { id: 9, name: "Baileys (40 ml)", price: 18 },
      { id: 10, name: "Kahlua (40 ml)", price: 18 },
      { id: 11, name: "Jegermaister (40 ml)", price: 16 },
      { id: 12, name: "Jegermaister Orange (40 ml)", price: 16 },
      { id: 13, name: "Śliwowica Podbeskidzka (40 ml)", price: 22 },
      { id: 14, name: "Piołunówka (40 ml)", price: 16 },
    ],
  },
  {
    id: "whisky",
    title: "Whisky, bourbon, brandy",
    items: [
      { id: 1, name: "Macallan 12 (40 ml)", price: 46 },
      { id: 2, name: "Lagavulin 16 (40 ml)", price: 46 },
      { id: 3, name: "Talisker 10 (40 ml)", price: 30 },
      { id: 4, name: "Marker's Mark (40 ml)", price: 22 },
      { id: 5, name: "Wild Turkey (40 ml)", price: 20 },
      { id: 6, name: "Jameson (40 ml)", price: 18 },
      { id: 7, name: "Jack Daniels (40 ml)", price: 18 },
      { id: 8, name: "Jim Beam (40 ml)", price: 17 },
      { id: 9, name: "Ballantines (40 ml)", price: 17 },
      { id: 10, name: "Johnny Walker (40 ml)", price: 16 },
    ],
  },
  {
    id: "gin",
    title: "Gin",
    items: [
      { id: 1, name: "Gin Seagrams (40 ml)", price: 16 },
      { id: 2, name: "Gin Bombay (40 ml)", price: 20 },
    ],
  },
  {
    id: "rum",
    title: "Rum",
    items: [
      { id: 1, name: "Kraken Black Spiced (40 ml)", price: 18 },
      { id: 2, name: "Havana Club (40 ml)", price: 16 },
      { id: 3, name: "Capitan Morgan Dark (40 ml)", price: 16 },
      { id: 4, name: "Capitan Spiced (40 ml)", price: 16 },
      { id: 5, name: "Malibu (40 ml)", price: 16 },
    ],
  },
  {
    id: "tequila",
    title: "Tequila",
    items: [
      { id: 1, name: "Tequila Sierra Silver (40 ml)", price: 16 },
      { id: 2, name: "Tequila Olmeca (40 ml)", price: 18 },
    ],
  },
  {
    id: "wins",
    title: { pl: "Wina i wermuty", en: "Wines and vermouths" },
    items: [
      { id: 1, name: "Cabernet Sauvignon (100 ml)", price: 14 },
      { id: 2, name: "Chardonnay (100 ml)", price: 14 },
      { id: 3, name: "Martini Bianco (100 ml)", price: 14 },
      { id: 4, name: "Martini Dry (100 ml)", price: 14 },
    ],
  },
  {
    id: "noAlco",
    title: { pl: "Napoje bezalkoholowe", en: "Non-alcoholic drinks" },
    items: [
      { id: 1, name: "Coca cola (250 ml)", price: 10 },
      { id: 2, name: "Coca cola Zero (250 ml)", price: 10 },
      { id: 3, name: "Tonik (but 250 ml)", price: 10 },
      { id: 4, name: "Sprite (but 250 ml)", price: 10 },
      { id: 5, name: "Fanta (but 250 ml)", price: 10 },
      { id: 6, name: "Red bull (250 ml)", price: 14 },
      { id: 7, name: "Red bull light (250 ml)", price: 14 },
      { id: 8, name: { pl: "Sok pomarańczowy (250 ml)", en: "Orange juice (250 ml)" }, price: 10 },
      { id: 9, name: { pl: "Sok grejpfrutowy (250 ml)", en: "Grapefruit juice (250 ml)" }, price: 10 },
      { id: 10, name: { pl: "Sok jabłkowy (250 ml)", en: "Apple juice (250 ml)" }, price: 10 },
      { id: 11, name: { pl: "Sok porzeczkowy (250 ml)", en: "Currant juice (250 ml)" }, price: 10 },
      { id: 12, name: { pl: "Sok pomidorowy (200 ml)", en: "Tomato juice (200 ml)" }, price: 10 },
      { id: 13, name: { pl: "Woda Kinga (but 350 ml)", en: "Still water (but 350 ml)" }, price: 9 },
      { id: 14, name: { pl: "Woda Kinga gaz.(but 350 ml)", en: "Sparkling water (but 350 ml)" }, price: 9 },
      { id: 15, name: { pl: "Kawa", en: "Coffee" }, price: 10 },
      { id: 16, name: { pl: "Herbata", en: "Tea" }, price: 10 },
    ],
  },
  {
    id: "merches",
    title: { pl: "Inne towary", en: "Merches" },
    items: [
      { id: 1, name: { pl: "T-shirt z logo", en: "T-shirt with logo" }, price: 70 },
      { id: 2, name: { pl: "Zapalniczka z logo", en: "Lighter with logo" }, price: 15 },
    ],
  },
];
