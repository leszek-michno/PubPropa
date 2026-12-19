import { NavLink } from "react-router-dom";
import logoLink from "../assets/images/pro4-sm.webp";
import Seo from "../components/Seo";
import { routes } from "../utils/seo";
import useLang from "../utils/useLang";

const tileClass =
  "text-center bg-propa-panel propa-border w-48 h-56 cursor-pointer hover:animate-head upto-960:w-[40%] upto-960:h-auto upto-960:hover:border-none";
const labelClass =
  "text-big text-propa-grey py-2 upto-960:text-midi upto-960:font-[300] upto-960:text-propa-orange";
const imgClass = "mt-0 w-[60%] mb-[6%] h-auto";

// Kafelki: podstrona i filtr koloru logo
const tiles = [
  { page: "news", filter: "grayscale" },
  { page: "menu", filter: "" },
  { page: "contact", filter: "invert-[90%]" },
  { page: "gallery", filter: "sepia-[90%]" },
];

const Home = () => {
  const { lang, t } = useLang();

  return (
    <div>
      <Seo lang={lang} page="home" />
      <header>
        <h1>PUB PROPAGANDA</h1>
        <h2 className="animate-propa">{t.home.subtitle}</h2>
      </header>
      <div className="flex flex-wrap content-between items-center gap-8 mx-0 my-20 upto-960:w-full upto-960:gap-x-0 upto-960:gap-y-8 upto-960:mx-0 upto-960:my-6">
        {tiles.map(({ page, filter }) => (
          <div key={page} className={tileClass}>
            <NavLink className="no-underline" to={routes[page][lang]}>
              <p className={labelClass}>{t.nav[page]}</p>
              <img
                src={logoLink}
                alt=""
                width="240"
                height="256"
                className={`${imgClass} ${filter}`}
                loading="lazy"
              />
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
