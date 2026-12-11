import { arcana } from "../data/arcana.js";

// answers = the option index chosen for each question. Highest score wins;
// ties are settled by the answers themselves, so the same answers always give the same card.
export function drawCard(questions, answers) {
  const scores = Array(arcana.length).fill(0);
  answers.forEach((choice, q) => questions[q].options[choice].cards.forEach((card) => (scores[card] += 1)));

  const best = Math.max(...scores);
  const tied = scores.flatMap((score, card) => (score === best ? [card] : []));
  const seed = answers.reduce((sum, choice) => sum * 4 + choice, 0);
  return tied[seed % tied.length];
}
