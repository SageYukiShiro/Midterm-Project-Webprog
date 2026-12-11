import { forwardRef, useState } from "react";
const song = `${import.meta.env.BASE_URL}audio/aria-of-the-soul.mp3`;

// forwardRef hands the <audio> element to App, so the Enter gate can start the song.
// The player sits outside <Routes>, which is why the music never restarts between pages.
const MusicPlayer = forwardRef(function MusicPlayer(_props, audioRef) {
  // Starts folded on phones so it doesn't sit on top of the page. The song keeps playing either way.
  const [expanded, setExpanded] = useState(() => window.matchMedia("(min-width: 640px)").matches);

  return (
    <aside
      className="fixed right-3 bottom-3 z-20 flex max-w-[calc(100vw-1.5rem)] items-center gap-3 rounded-full border border-accent bg-ink/95 p-1.5 backdrop-blur sm:right-4 sm:bottom-4"
      aria-label="Background music"
    >
      <button
        type="button"
        className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-accent"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-label={expanded ? "Hide music player" : "Show music player"}
        title="Aria of the Soul, Persona 5 OST"
      >
        ♫
      </button>
      <span className={`font-mono text-xs leading-tight text-accent max-sm:hidden ${expanded ? "" : "hidden"}`}>
        Aria of the Soul <small className="block text-mist">Persona 5 OST · Atlus / SEGA</small>
      </span>
      <audio ref={audioRef} className={`h-9 min-w-0 sm:w-60 ${expanded ? "" : "hidden"}`} controls loop preload="auto" src={song}>
        Your browser doesn't support audio playback.
      </audio>
    </aside>
  );
});

export default MusicPlayer;
