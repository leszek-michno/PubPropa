import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import News from "./pages/News";
import ScrollToTop from "./components/ScrollToTop";
import { routes } from "./utils/seo";

const pages = { home: Home, news: News, contact: Contact, menu: Menu, gallery: Gallery };

// Stare adresy -> nowe (na serwerze obsługuje to też .htaccess, kodem 301).
const legacyRedirects = {
  "/Aktualności": routes.news.pl,
  "/Kontakt": routes.contact.pl,
  "/Galeria": routes.gallery.pl,
  "/Homepage": routes.home.en,
  "/News": routes.news.en,
  "/Contact": routes.contact.en,
  "/Menu_Eng": routes.menu.en,
  "/Gallery": routes.gallery.en,
  "/polish/contact": routes.contact.pl,
  "/english/contact_Eng": routes.contact.en,
};

function App() {
  return (
    <Router>
      <div className="flex h-screen flex-col justify-between">
        <NavBar />
        <ScrollToTop />
        <main>
          <Routes>
            {/* Każda podstrona ma dwa adresy – PL i EN (utils/seo.js) */}
            {Object.entries(pages).flatMap(([page, Page]) =>
              ["pl", "en"].map((lang) => (
                <Route
                  key={`${page}-${lang}`}
                  path={routes[page][lang]}
                  element={<Page key={lang} />}
                />
              ))
            )}
            {Object.entries(legacyRedirects).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
export default App;
