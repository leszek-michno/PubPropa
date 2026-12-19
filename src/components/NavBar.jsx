import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HamburgetMenuClose, HamburgetMenuOpen } from "../assets/Icons";
import FlagaGB from "../assets/images/flaga_GB.svg";
import FlagaPl from "../assets/images/flaga_Polski.svg";
import { routes } from "../utils/seo";
import useLang from "../utils/useLang";

const pages = ["home", "news", "menu", "contact", "gallery"];

// Klasy Tailwind (dawny NavBar.scss). Breakpoint 850px = menu mobilne.
const navMenuBase =
  "flex list-none text-center mr-8 upto-850:flex-col upto-850:w-full upto-850:h-screen upto-850:absolute upto-850:top-[70px] upto-850:transition-all upto-850:duration-500 upto-850:ease-[ease]";
const navMenuOpen = "upto-850:left-0 upto-850:z-1 upto-850:bg-[rgb(9,7,7)]";
const navMenuClosed = "upto-850:-left-[105%]";
const navLinkClass =
  "text-[gray] no-underline px-4 py-2 hover:text-propa-orange upto-850:p-6 upto-850:w-full upto-850:table";
const iconClass = "inline-block w-8 h-8 text-propa-orange text-[1.5rem]";

const NavBar = () => {
  const { lang, t } = useLang();
  const [isOpen, setIsOpen] = useState(false); // menu mobilne
  const closeMenu = () => setIsOpen(false);

  // Flaga prowadzi do strony głównej w drugim języku
  const flag =
    lang === "pl"
      ? { lang: "en", src: FlagaGB, alt: "English version" }
      : { lang: "pl", src: FlagaPl, alt: "Wersja polska" };

  return (
    <>
      <nav className="max-w-[1280px] bg-black h-[4.8rem] flex w-full justify-center items-center fixed top-0 z-100 text-midi">
        <div className="flex justify-center items-center w-full h-20 relative">
          <NavLink to={routes.home[flag.lang]} hrefLang={flag.lang} onClick={closeMenu} className="cursor-pointer no-underline grow">
            <img className="w-16 mt-0 pl-8" src={flag.src} alt={flag.alt} />
          </NavLink>

          <ul className={`${navMenuBase} ${isOpen ? navMenuOpen : navMenuClosed}`}>
            {pages.map((page) => (
              <li key={page} className="leading-10 mr-4">
                <NavLink onClick={closeMenu} to={routes[page][lang]} end className={navLinkClass}>
                  {t.nav[page]}
                </NavLink>
              </li>
            ))}
          </ul>
          <div
            className="hidden text-propa-orange upto-850:block upto-850:absolute upto-850:top-1/2 upto-850:right-0 upto-850:-translate-x-full upto-850:-translate-y-1/2 upto-850:w-8 upto-850:h-8 upto-850:cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <span className={iconClass}>
                <HamburgetMenuClose />{" "}
              </span>
            ) : (
              <span className={iconClass}>
                <HamburgetMenuOpen />
              </span>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
