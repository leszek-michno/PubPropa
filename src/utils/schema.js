export const pubSchema = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",

  "@id": "https://pubpropaganda.eu/#pub",

  name: "Pub Propaganda",

  url: "https://pubpropaganda.eu/",

  image: [
    "https://pubpropaganda.eu/og-image.jpg",
    "https://pubpropaganda.eu/logo.jpg"
  ],

  logo: "https://pubpropaganda.eu/logo.jpg",

  description:
    "One of the oldest continuously operating pubs in Kraków, located in the historic Kazimierz district. Alternative music (punk, ska, psychobilly, rockabilly), affordable beer and a unique atmosphere.",

  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Miodowa 20/3",
    addressLocality: "Kraków",
    postalCode: "31-055",
    addressCountry: "PL"
  },

  geo: {
    "@type": "GeoCoordinates",
    latitude: 50.0517,
    longitude: 19.9454,
  },

  email: "contact@pubpropaganda.eu",

  priceRange: "$",

  acceptsReservations: false,

  hasMap: "https://www.google.com/maps/search/?api=1&query=PUB+Propaganda+Miodowa+20+Krak%C3%B3w",

  currenciesAccepted: "PLN",

  sameAs: [
    "https://www.facebook.com/propapub",
    "https://www.instagram.com/pub_propaganda/"
  ],

  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      opens: "17:00",
      closes: "02:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Friday",
        "Saturday"
      ],
      opens: "18:00",
      closes: "04:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Sunday"
      ],
      opens: "18:00",
      closes: "02:00"
    }
  ]
};