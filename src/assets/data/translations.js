// Wszystkie napisy interfejsu w obu językach.
// (Menu pubu jest w products.jsx, a aktualności w NewsPlList.jsx i Texts.jsx).
const translations = {
  pl: {
    nav: {
      home: "Strona główna",
      news: "Aktualności",
      menu: "Menu",
      contact: "Kontakt",
      gallery: "Galeria",
    },
    home: { subtitle: "Jeden z najstarszych pubów na krakowskim Kazimierzu" },
    news: { title: "Aktualności" },
    menu: { title: "Menu" },
    gallery: {
      title: "Galeria",
      photoAlt: "Wnętrze Pubu Propaganda w Krakowie – zdjęcie",
      close: "Zamknij zdjęcie",
      previous: "Poprzednie zdjęcie",
      next: "Następne zdjęcie",
    },
    contact: {
      title: "Kontakt",
      booking: "🍻 nie prowadzimy rezerwacji miejsc 🍻",
      street: "ul. Miodowa 20/3",
      hoursTitle: "Godziny otwarcia:",
      hours: [
        "od poniedziałku do czwartku:",
        "od godz 17.00 do godz 02.00;",
        "w piątek i sobotę:",
        "od godz 18.00 do godz 04.00;",
        "niedziela:",
        "od godz 18.00 do godz 02.00.",
      ],
    },
    form: {
      title: "Napisz do nas",
      name: "Twoje imię",
      namePlaceholder: "wpisz imię",
      email: "Twój e-mail adres",
      emailPlaceholder: "wpisz swój e-mail adres",
      message: "Twoja wiadomość",
      messagePlaceholder: "wpisz swoją wiadomość",
      submit: "wyślij wiadomość",
      successTitle: "Poszło!",
      successText: "Twoja wiadomość została wysłana!",
    },
  },

  en: {
    nav: {
      home: "Homepage",
      news: "News",
      menu: "Menu",
      contact: "Contact",
      gallery: "Gallery",
    },
    home: { subtitle: "One of the oldest pubs in Krakow" },
    news: { title: "News" },
    menu: { title: "Menu" },
    gallery: {
      title: "Photo gallery",
      photoAlt: "Inside Pub Propaganda in Kraków – photo",
      close: "Close photo",
      previous: "Previous photo",
      next: "Next photo",
    },
    contact: {
      title: "Contact",
      booking: "🍻 We do not make reservations 🍻",
      street: "Miodowa str. 20/3",
      hoursTitle: "Opening hours:",
      hours: [
        "from Monday to Thursday:",
        "from 5 pm to 2 am;",
        "on Friday and Saturday:",
        "from 6 pm to 4 am;",
        "on Sunday:",
        "from 6 pm to 2 am.",
      ],
    },
    form: {
      title: "Write to us",
      name: "your name",
      namePlaceholder: "enter your name",
      email: "your email address",
      emailPlaceholder: "enter your email address",
      message: "your message",
      messagePlaceholder: "enter your message",
      submit: "send a message",
      successTitle: "Done!",
      successText: "Your message has been sent!",
    },
  },
};

export default translations;
