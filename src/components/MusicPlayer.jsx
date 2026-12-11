import { forwardRef } from "react";
import song from "../assets/aria-of-the-soul.mp3";

// forwardRef hands the <audio> element to App, so the Enter gate can start the song.
// The player sits outside <Routes>, which is why the music never restarts between pages.
const MusicPlayer = forwardRef(function MusicPlayer(_props, audioRef) {
  return (
    <aside className="fixed inset-x-3 bottom-3 z-20 flex items-center gap-3 rounded-2xl border border-accent bg-ink/95 px-4 py-2 backdrop-blur sm:inset-x-auto sm:right-4 sm:bottom-4 sm:rounded-full" aria-label="Background music">
      <span className="font-mono text-xs leading-tight text-accent">
        ♫ Aria of the Soul <small className="block text-mist">Persona 5 OST</small>
      </span>
      <audio ref={audioRef} className="h-9 min-w-0 flex-1 sm:w-60 sm:flex-none" controls loop preload="auto" src={song}>
        Your browser doesn't support audio playback.
      </audio>
    </aside>
  );
});

export default MusicPlayer;
