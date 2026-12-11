import { useEffect, useRef } from "react";
import back from "../assets/card-back.svg";

// Browsers refuse to play sound until the visitor clicks, so the first screen is a card to click.
export default function EnterGate({ open, onEnter }) {
  const cardRef = useRef(null);

  // Put keyboard focus on the card so Enter works straight away.
  useEffect(() => {
    cardRef.current?.focus();
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-ink p-6 text-center transition-all duration-700 ${open ? "invisible opacity-0" : ""}`}
      aria-hidden={open}
    >
      <p className="eyebrow">A reading in four cards</p>
      <button
        ref={cardRef}
        type="button"
        className="aspect-[10/17] w-40 animate-float cursor-pointer rounded-2xl border-2 border-accent bg-cover bg-center shadow-[0_0_60px] shadow-accent/40 sm:w-48"
        style={{ backgroundImage: `url("${back}")` }}
        onClick={onEnter}
        tabIndex={open ? -1 : 0}
        aria-label="Enter the site (this starts the music)"
      />
      <p className="text-2xl font-bold sm:text-4xl">Touch the deck to begin</p>
      <p className="font-mono text-sm text-mist">♫ This site has music. It starts when you enter.</p>
    </div>
  );
}
