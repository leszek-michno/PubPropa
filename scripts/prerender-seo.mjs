// Po `vite build` generuje osobny plik HTML dla każdej podstrony z poprawnym
// <title>, description, canonical, hreflang, Open Graph i danymi strukturalnymi.
// Dzięki temu Google, Facebook, Messenger itd. widzą właściwe meta tagi
// bez uruchamiania JavaScriptu.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import seo, { routes, OG_IMAGE, SITE_URL } from "../src/utils/seo.js";
import { pubSchema } from "../src/utils/schema.js";

const DIST = "dist";
const template = readFileSync(join(DIST, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const today = new Date().toISOString().slice(0, 10);

const breadcrumb = (lang, page, data) => {
  if (page === "home") return null;
  const home = seo[lang].home;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Pub Propaganda", item: home.url },
      { "@type": "ListItem", position: 2, name: data.title.split(" | ")[0].split(" – ")[0], item: data.url },
    ],
  };
};

const headFor = (lang, page) => {
  const d = seo[lang][page];
  const ld = [pubSchema, breadcrumb(lang, page, d)].filter(Boolean);
  return [
    `<title>${esc(d.title)}</title>`,
    `<meta name="description" content="${esc(d.description)}">`,
    `<link rel="canonical" href="${d.url}">`,
    `<link rel="alternate" hreflang="pl" href="${d.alternates.pl}">`,
    `<link rel="alternate" hreflang="en" href="${d.alternates.en}">`,
    `<link rel="alternate" hreflang="x-default" href="${d.alternates.pl}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Pub Propaganda">`,
    `<meta property="og:title" content="${esc(d.title)}">`,
    `<meta property="og:description" content="${esc(d.description)}">`,
    `<meta property="og:url" content="${d.url}">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Pub Propaganda Kraków">`,
    `<meta property="og:locale" content="${lang === "pl" ? "pl_PL" : "en_GB"}">`,
    `<meta property="og:locale:alternate" content="${lang === "pl" ? "en_GB" : "pl_PL"}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(d.title)}">`,
    `<meta name="twitter:description" content="${esc(d.description)}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
    ...ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`),
  ].join("\n    ");
};

const pages = [];
for (const lang of ["pl", "en"]) {
  for (const page of Object.keys(routes)) {
    const path = routes[page][lang];
    const html = template
      .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
      .replace(/<!--seo-head-->[\s\S]*?<!--\/seo-head-->/, headFor(lang, page));
    // "/" -> index.html, "/kontakt" -> kontakt.html, "/en/news" -> en/news.html
    const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
    mkdirSync(dirname(join(DIST, file)), { recursive: true });
    writeFileSync(join(DIST, file), html);
    pages.push({ page, lang, path });
  }
}

// Sitemap z hreflang, generowana z tej samej konfiguracji.
const urls = pages
  .map(({ page, path }) => {
    const alt = routes[page];
    return `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page === "news" ? "weekly" : "monthly"}</changefreq>
    <priority>${page === "home" ? "1.0" : "0.8"}</priority>
    <xhtml:link rel="alternate" hreflang="pl" href="${SITE_URL}${alt.pl}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${alt.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${alt.pl}"/>
  </url>`;
  })
  .join("\n");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
);

console.log(`SEO: wygenerowano ${pages.length} stron + sitemap.xml`);
