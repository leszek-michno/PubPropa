import { useLocation } from "react-router-dom";
import translations from "../assets/data/translations";

// Język wynika z adresu: /en i /en/... to angielski, reszta to polski.
const useLang = () => {
  const { pathname } = useLocation();
  const lang = /^\/en(\/|$)/i.test(pathname) ? "en" : "pl";
  return { lang, t: translations[lang] };
};

export default useLang;
