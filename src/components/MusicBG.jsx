import { useState, useEffect, useRef } from "react";
import mp3_3 from "../assets/music/Rat.mp3";
import mp3_2 from "../assets/music/Wine.mp3";
import mp3_1 from "../assets/music/Brixton.mp3";

// Klasy Tailwind (dawny MusicBG.scss)
const buttonClass =
  "w-24 p-[0.2rem] mb-2 bg-propa-maroon text-propa-grey text-[1rem] border-none rounded-[0.2rem]";

const songs = [mp3_1, mp3_2, mp3_3];

// Odtwarzacz tworzy element Audio dopiero po kliknięciu „Play Music”.
// Wcześniej `new Audio(...)` powstawał przy ładowaniu strony i przeglądarka
// od razu pobierała 5 MB mp3, co spowalniało stronę (LCP ~27 s na komórce).
const MusicBG = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audio = useRef(null);
  const trackIndex = useRef(0);

  useEffect(() => {
    return () => {
      if (audio.current) audio.current.pause();
    };
  }, []);

  const getAudio = () => {
    if (!audio.current) {
      const el = new Audio();
      el.preload = "none";
      el.src = songs[trackIndex.current];
      el.addEventListener("ended", () => {
        trackIndex.current = (trackIndex.current + 1) % songs.length;
        el.src = songs[trackIndex.current];
        el.play().catch(() => setIsPlaying(false));
      });
      audio.current = el;
    }
    return audio.current;
  };

  const handlePlay = () => {
    getAudio()
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handlePause = () => {
    if (audio.current) audio.current.pause();
    setIsPlaying(false);
  };

  return (
    <div className="w-[33%] upto-650:w-full">
      {!isPlaying ? (
        <button className={buttonClass} onClick={handlePlay}>Play Music</button>
      ) : (
        <button className={buttonClass} onClick={handlePause}>Stop</button>
      )}
    </div>
  );
};

export default MusicBG;
