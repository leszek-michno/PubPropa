import { useEffect } from "react";
import seo from "../utils/seo";

// Aktualizuje <head> przy nawigacji wewnątrz aplikacji.
// Pierwsze wejście na każdą podstronę dostaje gotowe meta tagi w statycznym HTML
// (generuje je scripts/prerender-seo.mjs podczas `npm run build`).
const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setLink = (selector, attrs) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
};

const Seo = ({ lang = "pl", page = "home" }) => {
  useEffect(() => {
    const data = seo[lang][page];
    document.documentElement.lang = lang;
    document.title = data.title;
    setMeta("name", "description", data.description);
    setMeta("property", "og:title", data.title);
    setMeta("property", "og:description", data.description);
    setMeta("property", "og:url", data.url);
    setMeta("property", "og:locale", lang === "pl" ? "pl_PL" : "en_GB");
    setMeta("name", "twitter:title", data.title);
    setMeta("name", "twitter:description", data.description);
    setLink('link[rel="canonical"]', { rel: "canonical", href: data.url });
    setLink('link[rel="alternate"][hreflang="pl"]', { rel: "alternate", hreflang: "pl", href: data.alternates.pl });
    setLink('link[rel="alternate"][hreflang="en"]', { rel: "alternate", hreflang: "en", href: data.alternates.en });
    setLink('link[rel="alternate"][hreflang="x-default"]', { rel: "alternate", hreflang: "x-default", href: data.alternates.pl });
  }, [lang, page]);

  return null;
};

export default Seo;
