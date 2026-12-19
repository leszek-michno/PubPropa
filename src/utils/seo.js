// Centralna konfiguracja SEO.
// Używana w przeglądarce (komponent Seo) oraz przy buildzie (scripts/prerender-seo.mjs),
// który generuje osobny plik HTML z poprawnymi meta tagami dla każdej podstrony.

export const SITE_URL = "https://pubpropaganda.eu";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// Ścieżki podstron w obu językach – klucz łączy wersję PL z EN (hreflang).
export const routes = {
  home: { pl: "/", en: "/en" },
  news: { pl: "/aktualnosci", en: "/en/news" },
  menu: { pl: "/menu", en: "/en/menu" },
  gallery: { pl: "/galeria", en: "/en/gallery" },
  contact: { pl: "/kontakt", en: "/en/contact" },
};

const seo = {
  pl: {
    home: {
      title: "Pub Propaganda Kraków – kultowy pub na Kazimierzu",
      description:
        "Pub Propaganda – jeden z najstarszych pubów w Krakowie, ul. Miodowa 20 na Kazimierzu. Punk, ska, psychobilly, rockabilly, tanie piwo i wystrój z czasów PRL.",
    },
    news: {
      title: "Aktualności i wydarzenia | Pub Propaganda Kraków",
      description:
        "Imprezy, koncerty, święta i nowości w Pubie Propaganda na krakowskim Kazimierzu. Sprawdź, co dzieje się w pubie.",
    },
    menu: {
      title: "Menu – piwo, shoty i drinki | Pub Propaganda Kraków",
      description:
        "Menu Pubu Propaganda w Krakowie: czeskie piwo z beczki (Holba, Litovel), kraftowe, bezglutenowe i bezalkoholowe, cydr, wódki i whisky w dobrych cenach.",
    },
    gallery: {
      title: "Galeria zdjęć | Pub Propaganda Kraków",
      description:
        "Zdjęcia wnętrza Pubu Propaganda na Kazimierzu – pamiątki z PRL, bar i klimat jednego z najstarszych pubów w Krakowie.",
    },
    contact: {
      title: "Kontakt i godziny otwarcia | Pub Propaganda Kraków",
      description:
        "Pub Propaganda, ul. Miodowa 20/3, 31-055 Kraków (Kazimierz). Godziny otwarcia, mapa dojazdu, e-mail i formularz kontaktowy.",
    },
  },

  en: {
    home: {
      title: "Pub Propaganda Kraków – one of the oldest pubs in Kazimierz",
      description:
        "Pub Propaganda – one of the oldest pubs in Kraków, Miodowa 20 in Kazimierz. Punk, ska, psychobilly, rockabilly, cheap beer and communist-era decor.",
    },
    news: {
      title: "News & events | Pub Propaganda Kraków",
      description:
        "Parties, concerts, holidays and latest news from Pub Propaganda in Kraków's Kazimierz district.",
    },
    menu: {
      title: "Menu – beer, shots & drinks | Pub Propaganda Kraków",
      description:
        "Pub Propaganda menu: Czech draught beer (Holba, Litovel), craft, gluten-free and alcohol-free beer, cider, vodka and whisky at affordable prices.",
    },
    gallery: {
      title: "Photo gallery | Pub Propaganda Kraków",
      description:
        "Photos of Pub Propaganda in Kazimierz – communist-era memorabilia, the bar and the atmosphere of one of Kraków's oldest pubs.",
    },
    contact: {
      title: "Contact & opening hours | Pub Propaganda Kraków",
      description:
        "Pub Propaganda, Miodowa 20/3, 31-055 Kraków (Kazimierz). Opening hours, map, e-mail and contact form.",
    },
  },
};

// Uzupełnij każdą stronę o pełny URL i adresy alternatywne.
for (const lang of ["pl", "en"]) {
  for (const page of Object.keys(routes)) {
    seo[lang][page].path = routes[page][lang];
    seo[lang][page].url = SITE_URL + routes[page][lang];
    seo[lang][page].alternates = {
      pl: SITE_URL + routes[page].pl,
      en: SITE_URL + routes[page].en,
    };
  }
}

export default seo;
