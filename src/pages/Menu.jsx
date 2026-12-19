import { useState } from "react";
import { menuSections } from "../assets/data/products";
import MenuPosition from "../components/MenuPosition";
import Seo from "../components/Seo";
import useLang from "../utils/useLang";

// Przycisk otwierający kategorię menu
const sectionButton =
  "w-[800px] bg-propa-panel propa-border text-midi text-[grey] my-[2%] mx-auto p-[0.8rem] cursor-pointer upto-650:max-w-[330px] upto-650:mx-0 upto-650:my-[5%]";

const Menu = () => {
  const { lang, t } = useLang();
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  // Napis wspólny dla obu języków albo { pl, en }
  const translate = (text) => text?.[lang] ?? text;

  return (
    <>
      <Seo lang={lang} page="menu" />
      <header>
        <h1>{t.menu.title}</h1>
      </header>
      <div className="mb-8">
        {menuSections.map(({ id, title, items }) => (
          <div key={id}>
            <button className={sectionButton} onClick={() => toggleSection(id)}>
              <p>{translate(title)}</p>
            </button>
            <div>
              {openSections[id] &&
                items.map((item) => (
                  <MenuPosition
                    key={item.id}
                    name={translate(item.name)}
                    composition={translate(item.composition)}
                    price={item.price}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Menu;
