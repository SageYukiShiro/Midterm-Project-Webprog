import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import TarotCard from "./TarotCard";
import withPageTitle from "../hoc/withPageTitle";
import { cards } from "../data/cards";
import { profile } from "../data/profile";

function Hero() {
  const [picked, setPicked] = useState(null);
  const [shuffleKey, setShuffleKey] = useState(0); // changing the key remounts the table and replays the shuffle

  const handlePick = useCallback((id) => setPicked(id), []);
  const handleReshuffle = () => {
    setPicked(null);
    setShuffleKey((key) => key + 1);
  };

  const active = cards.find((card) => card.id === picked);

  return (
    <>
      <div className="text-center">
        <p className="eyebrow">{profile.role}</p>
        <h1 className="my-2 text-4xl font-bold sm:text-5xl">
          I&apos;m {profile.legalName}. Pull a card, <em className="text-accent not-italic">any</em> card.
        </h1>
        <p className="lead mx-auto">{profile.tagline}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link className="btn btn-solid" to="/projects">See my work</Link>
          <Link className="btn" to="/reading">Get your reading</Link>
        </div>
      </div>

      <div className="spread-table" role="group" aria-label="Four tarot cards, face down" key={shuffleKey}>
        {/* Decoy cards make the pile look like a full deck, then drift away. */}
        {Array.from({ length: 6 }, (_, i) => (
          <span className="ghost" aria-hidden="true" key={i} />
        ))}
        {cards.map((card) => (
          <TarotCard key={card.id} card={card} picked={picked === card.id} onPick={handlePick} />
        ))}
      </div>

      <div className="mx-auto mt-9 min-h-48 max-w-3xl" aria-live="polite">
        {active ? (
          <article className="card animate-rise border-accent! sm:p-8" key={active.id}>
            <p className="eyebrow">{active.panel.eyebrow}</p>
            <h2 className="my-2 text-2xl font-bold">{active.panel.title}</h2>
            <p>{active.panel.text}</p>
            <div className="my-4 flex flex-wrap gap-2">
              {active.panel.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            <Link className="btn btn-solid" to={active.panel.to}>{active.panel.cta} →</Link>
          </article>
        ) : (
          <p className="text-center text-xs tracking-wider text-accent">☆ Choose a card to turn it over ☆</p>
        )}
      </div>

      <p className="mt-6 text-center font-mono text-sm">
        <button type="button" className="p-3 text-accent underline" onClick={handleReshuffle}>↻ Shuffle again</button>
      </p>
    </>
  );
}

export default withPageTitle(Hero, "The Spread");
