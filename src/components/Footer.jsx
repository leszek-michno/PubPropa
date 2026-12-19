import {
  AiOutlineInstagram,
  AiOutlineFacebook,
  AiOutlineMail,
} from "react-icons/ai";
import MusicBG from "./MusicBG";

// Klasy Tailwind (dawny Footer.scss)
const col = "w-[33%] upto-650:w-full";
const link = "no-underline w-full mt-[0.4rem] text-propa-grey hover:text-propa-blue";
const small = "text-[0.8rem]";

const Footer = () => {
  return (
    <>
      <div className="no-underline bg-black w-full p-4 flex justify-around text-center text-[0.8rem] text-propa-grey upto-650:flex-col upto-650:gap-4">
        <div className={col}>
          <MusicBG />
          <a className={link} href={"mailto:contact@pubpropaganda.eu"}>
            <p className={small}> contact@pubpropaganda.eu</p>
          </a>
          <div className="flex text-[1rem] w-[33%]">
          <a
            className={link}
            href={"https://www.facebook.com/propapub"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Facebook page"
          >
            <AiOutlineFacebook />
          </a>
          <a
            className={link}
            href={"https://www.instagram.com/pub_propaganda/"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Instagram page"
          >
            <AiOutlineInstagram />
          </a>
          <a
          className={link}
          href={"mailto:contact@pubpropaganda.eu"}
          aria-label="Send message to us"
          >
          
            <AiOutlineMail />
          </a>
          </div>
          
        </div>
        <div className={col}>
          <p className={small}>Pub Propaganda</p>
          <p className={small}>ul.Miodowa 20/3</p>
          <p className={small}>31-055 Kraków</p>
        </div>
        <div className={col}> copyright@2024Lem-Son  </div>
      </div>
    </>
  );
};

export default Footer;
