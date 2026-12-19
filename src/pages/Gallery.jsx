
import { useEffect, useState } from "react";
import { ArrayGallery } from "../assets/data/ArrayGallery";
import Seo from "../components/Seo";
import useLang from "../utils/useLang";

// Klasy Tailwind (dawny Gallery.scss)
// Do 900px: 3 kolumny; do 600px (telefon): 1 kolumna, bez powiększania i bez modalu.
const navButton =
  "absolute w-24 mb-2 rounded-[0.2rem] border-0 bg-transparent text-white leading-none cursor-pointer transition-[opacity,transform] duration-200 ease-[ease] hover:opacity-100";
const arrowClass = `${navButton} top-1/2 z-2 -translate-y-1/2 p-[15px] text-[60px] font-[200] opacity-65 upto-900:text-[50px] upto-900:p-[10px]`;

const Gallery = () => {
  const { lang, t } = useLang();
  const [currentIndex, setCurrentIndex] = useState(null);

  // Otwieramy modal tylko na ekranach większych niż 600px
  const openImage = (index) => {
    if (window.innerWidth <= 600) return;

    setCurrentIndex(index);
  };

  const closeImage = () => {
    setCurrentIndex(null);
  };

  const nextImage = (event) => {
    event?.stopPropagation();

    setCurrentIndex((prevIndex) =>
      prevIndex === ArrayGallery.length - 1
        ? 0
        : prevIndex + 1
    );
  };

  const previousImage = (event) => {
    event?.stopPropagation();

    setCurrentIndex((prevIndex) =>
      prevIndex === 0
        ? ArrayGallery.length - 1
        : prevIndex - 1
    );
  };

  // Obsługa klawiatury i blokada przewijania
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeImage();
      }

      if (event.key === "ArrowRight") {
        setCurrentIndex((prevIndex) =>
          prevIndex === ArrayGallery.length - 1
            ? 0
            : prevIndex + 1
        );
      }

      if (event.key === "ArrowLeft") {
        setCurrentIndex((prevIndex) =>
          prevIndex === 0
            ? ArrayGallery.length - 1
            : prevIndex - 1
        );
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex]);

  return (
    <div>
      <Seo lang={lang} page="gallery" />
      <header>
        <h1>{t.gallery.title}</h1>
      </header>

      {/* GALERIA */}

      <div className="w-full grid grid-cols-3 gap-[18px] p-5 upto-900:gap-[10px] upto-900:p-[15px] upto-600:grid-cols-1 upto-600:gap-4 upto-600:p-[10px]">

        {ArrayGallery.map((photo, index) => (

          <div
            className="w-full overflow-hidden propa-border cursor-pointer upto-600:cursor-default upto-600:rounded-[4px]"
            key={photo.id}
            onClick={() => openImage(index)}
          >

            <img
              src={photo.image}
              alt={`${t.gallery.photoAlt} ${index + 1}`}
              className="block w-full aspect-[4/3] object-cover transition-transform duration-300 ease-[ease] hover:scale-125 upto-600:transition-none upto-600:hover:scale-100"
              loading="lazy"
            />

          </div>

        ))}

      </div>

      {/* MODAL / LIGHTBOX */}

      {currentIndex !== null && (

        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.88)] animate-gallery-fade upto-600:hidden"
          onClick={closeImage}
        >

          {/* Zamknięcie */}

          <button
            type="button"
            className={`${navButton} top-5 right-[30px] z-2 px-[10px] py-[5px] text-[42px] font-[300] opacity-80`}
            aria-label={t.gallery.close}
            onClick={closeImage}
          >
            ×
          </button>

          {/* Poprzednie zdjęcie */}

          <button
            type="button"
            className={`${arrowClass} left-[25px] upto-900:left-[10px]`}
            aria-label={t.gallery.previous}
            onClick={previousImage}
          >
            ‹
          </button>

          {/* Powiększone zdjęcie */}

          <img
            src={ArrayGallery[currentIndex].image}
            alt={`${t.gallery.photoAlt} ${currentIndex + 1}`}
            className="block max-w-[85vw] max-h-[85vh] w-auto h-auto object-contain rounded-[4px] animate-gallery-image upto-900:max-w-[82vw] upto-900:max-h-[80vh]"
            onClick={(event) => event.stopPropagation()}
          />

          {/* Następne zdjęcie */}

          <button
            type="button"
            className={`${arrowClass} right-[25px] upto-900:right-[10px]`}
            aria-label={t.gallery.next}
            onClick={nextImage}
          >
            ›
          </button>

        </div>

      )}

    </div>
  );
};

export default Gallery;
