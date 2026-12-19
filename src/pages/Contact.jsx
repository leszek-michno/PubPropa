import {
  AiOutlineInstagram,
  AiOutlineFacebook,
  AiOutlineMail,
} from "react-icons/ai";
import ContactForm from "../components/ContactForm";
import Seo from "../components/Seo";
import useLang from "../utils/useLang";

// Klasy Tailwind (dawny Contact.scss)
const box = "text-center";
const text = "text-[16px] text-propa-grey";
const heading = "text-big text-propa-orange font-[350]";
const link = "no-underline text-big px-4 text-propa-orange hover:text-propa-blue";

const Contact = () => {
  const { lang, t } = useLang();

  return (
    <>
      <Seo lang={lang} page="contact" />
      <div>
        <header>
          <h1>{t.contact.title}</h1>
        </header>
        <p className="text-center text-[1.1rem] text-propa-dirty-white font-[350] mb-6 bg-propa-panel propa-border w-full p-4 animate-propa-fast">{t.contact.booking}</p>
      </div>
      <section className="flex gap-[6%] w-full mb-4 upto-960:block">
        <div className="flex flex-col bg-propa-panel propa-border w-[500px] h-[640px] mb-[15px] p-5 upto-960:h-auto upto-960:p-[2%] upto-600:w-full">
          <div className={box}>
            <h2 className={heading}>Pub Propaganda</h2>
            <p className={text}>{t.contact.street}</p>
            <p className={text}>31-055 Kraków</p>
            <iframe
              className="w-full h-[200px] mx-0 my-[10px]"
              title="Propaganda"
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2561.789085723698!2d19.941604715608353!3d50.052782223819655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47165b6afe1cf8bf%3A0xc565cb891f25209f!2sPUB%20Propaganda!5e0!3m2!1spl!2spl!4v1662061083170!5m2!1spl!2spl"
            ></iframe>
          </div>
          <div className={box}>
            <a
              className={link}
              href={"https://www.facebook.com/propapub"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiOutlineFacebook />
            </a>
            <a
              className={link}
              href={"https://www.instagram.com/pub_propaganda/"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiOutlineInstagram />
            </a>
            <a className={link} href={"mailto:contact@pubpropaganda.eu"}>
              <AiOutlineMail />
            </a>
          </div>
          <div className={box}>
            <h2 className={heading}>{t.contact.hoursTitle}</h2>
            {t.contact.hours.map((line, index) => (
              <p key={index} className={text}>{line}</p>
            ))}
          </div>
        </div>
        <div>
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Contact;
