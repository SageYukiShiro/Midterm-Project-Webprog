import { useState } from "react";
import PageBadge from "./PageBadge";
import TarotQuiz from "./TarotQuiz";
import Guestbook from "./Guestbook";
import withPageTitle from "../hoc/withPageTitle";
import star from "../assets/card-star.svg";

function Reading() {
  const [card, setCard] = useState(null); // lifted here because the quiz sets it and the guestbook reads it

  return (
    <>
      <PageBadge art={star} alt="Tarot card art" eyebrow="Six questions · 22 cards" title="Your reading" />
      <TarotQuiz onResult={setCard} />
      <Guestbook card={card} />
    </>
  );
}

export default withPageTitle(Reading, "Your reading");
