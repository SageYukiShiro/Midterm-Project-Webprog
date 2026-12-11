import { useState } from "react";
import { arcana } from "../data/arcana";
import { questions } from "../data/questions";
import { drawCard } from "../utils/reading";

// One question at a time. `answers` is the only real state: everything else is worked out from it.
export default function TarotQuiz({ onResult }) {
  const [answers, setAnswers] = useState([]);
  const step = answers.length;
  const done = step === questions.length;
  const card = done ? drawCard(questions, answers) : null;

  const choose = (index) => {
    const next = [...answers, index];
    setAnswers(next);
    if (next.length === questions.length) onResult(drawCard(questions, next));
  };

  const restart = () => {
    setAnswers([]);
    onResult(null);
  };

  if (done) {
    const { number, sign, name, line } = arcana[card];
    return (
      <div className="mx-auto max-w-xs animate-rise text-center" aria-live="polite">
        <div className="flex aspect-[10/17] flex-col items-center justify-between rounded-2xl border-2 border-accent bg-linear-to-br from-[#f7efff] to-[#ddc9f7] p-5 text-[#120826] shadow-xl">
          <span className="font-mono tracking-[4px]">{number}</span>
          <span className="grid size-32 place-items-center rounded-full border-2 border-dashed border-[#5b3a8a] text-7xl text-[#5b3a8a]" aria-hidden="true">
            {sign}
          </span>
          <span className="text-2xl font-bold">{name}</span>
        </div>
        <p className="mt-4">{line}</p>
        <button type="button" className="btn mt-3" onClick={restart}>↻ Read me again</button>
      </div>
    );
  }

  const { text, options } = questions[step];
  return (
    <div className="card mx-auto max-w-xl animate-rise" key={step}>
      <p className="eyebrow">Question {step + 1} of {questions.length}</p>
      <h2 className="my-3 text-2xl font-bold">{text}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            className="cursor-pointer rounded-xl border border-mist/30 px-4 py-3 text-left transition hover:border-accent hover:bg-accent/10"
            onClick={() => choose(index)}
          >
            {label}
          </button>
        ))}
      </div>
      {step > 0 && (
        <button type="button" className="mt-4 text-sm text-accent underline" onClick={() => setAnswers(answers.slice(0, -1))}>
          ← Back
        </button>
      )}
    </div>
  );
}
