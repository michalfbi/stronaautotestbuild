/** Wspólne dane i pomocniki SEO (dane strukturalne schema.org dla Google). */

export const SITE_URL = "https://autotest-ap.com";
export const BUSINESS_ID = `${SITE_URL}/#firma`;

/** Miasta, do których najczęściej dojeżdżamy z Kielc — używane w treści i w danych dla Google. */
export const SERVICE_CITIES = [
  "Kielce",
  "Końskie",
  "Skarżysko-Kamienna",
  "Starachowice",
  "Ostrowiec Świętokrzyski",
  "Jędrzejów",
  "Busko-Zdrój",
  "Radom",
];

/** Dane firmy (wizytówka w wynikach wyszukiwania). */
export const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": BUSINESS_ID,
  name: "Autotest",
  alternateName: "Autotest — sprawdzenie auta przed zakupem",
  description:
    "Sprawdzenie auta przed zakupem, pomoc w zakupie samochodu, wyszukanie auta na zlecenie i raport VIN. Baza w Kielcach, dojazd w całym świętokrzyskim i w całej Polsce.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/favicon.png`,
  telephone: "+48690976790",
  email: "dual1518@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kozów 26A",
    addressLocality: "Kozów",
    addressRegion: "świętokrzyskie",
    addressCountry: "PL",
  },
  geo: { "@type": "GeoCoordinates", latitude: 51.0569, longitude: 20.3467 },
  areaServed: [
    ...SERVICE_CITIES.map((name) => ({ "@type": "City", name })),
    { "@type": "AdministrativeArea", name: "województwo świętokrzyskie" },
    { "@type": "Country", name: "Polska" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  priceRange: "od 99 zł",
  knowsLanguage: "pl",
};

type Crumb = { name: string; path: string };

/** Ścieżka nawigacyjna (breadcrumbs) dla Google. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const all = [{ name: "Start", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

/** Opis usługi dla Google. */
export function serviceJsonLd(opts: {
  name: string;
  serviceType: string;
  path: string;
  description: string;
  price?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: [
      { "@type": "City", name: "Kielce" },
      { "@type": "AdministrativeArea", name: "województwo świętokrzyskie" },
      { "@type": "Country", name: "Polska" },
    ],
    ...(opts.price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "PLN",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: opts.price,
              priceCurrency: "PLN",
            },
          },
        }
      : {}),
  };
}

/** Pytania i odpowiedzi dla Google. */
export function faqJsonLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Skrypt JSON-LD do sekcji head trasy. */
export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

/** Komplet meta tagów strony: title, description, Open Graph i adres kanoniczny. */
export function pageHead(opts: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.ogTitle ?? opts.title },
      {
        property: "og:description",
        content: opts.ogDescription ?? opts.description,
      },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
