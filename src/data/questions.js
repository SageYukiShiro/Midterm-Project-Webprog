// Each option adds one point to a few cards (numbers match the index in arcana.js).
export const questions = [
  {
    id: "weekend",
    text: "A free weekend appears. You...",
    options: [
      { label: "Go somewhere with no plan", cards: [0, 10, 7] },
      { label: "Finally start that project", cards: [1, 3, 4] },
      { label: "Vanish with a book or a game", cards: [9, 2, 18] },
      { label: "Round up your friends", cards: [19, 6, 15] },
    ],
  },
  {
    id: "group",
    text: "In a group project, you are the one who...",
    options: [
      { label: "Makes the plan and the deadlines", cards: [4, 11, 7] },
      { label: "Keeps everyone from fighting", cards: [14, 8, 17] },
      { label: "Has the weird idea that works", cards: [1, 12, 0] },
      { label: "Quietly fixes it at 3 AM", cards: [9, 16, 20] },
    ],
  },
  {
    id: "broken",
    text: "Your code (or your life) just broke. First move?",
    options: [
      { label: "Read the documentation", cards: [5, 11, 2] },
      { label: "Burn it down and rebuild", cards: [16, 13, 20] },
      { label: "Sleep on it", cards: [18, 12, 14] },
      { label: "Brute-force it until it works", cards: [8, 7, 15] },
    ],
  },
  {
    id: "story",
    text: "Pick a story.",
    options: [
      { label: "A romance that ruins you", cards: [6, 3, 15] },
      { label: "A mystery with a quiet clue", cards: [2, 18, 11] },
      { label: "A reincarnation into another world", cards: [13, 10, 21] },
      { label: "A found family that saves the day", cards: [17, 19, 5] },
    ],
  },
  {
    id: "value",
    text: "What matters most right now?",
    options: [
      { label: "Freedom", cards: [0, 21, 12] },
      { label: "Peace", cards: [14, 17, 9] },
      { label: "Growth", cards: [20, 3, 8] },
      { label: "Doing things properly", cards: [5, 4, 21] },
    ],
  },
  {
    id: "sky",
    text: "Look up. What do you want to see?",
    options: [
      { label: "A blazing sun", cards: [19, 1, 16] },
      { label: "A full moon", cards: [18, 6, 13] },
      { label: "One very bright star", cards: [17, 20, 2] },
      { label: "Fireworks", cards: [10, 15, 21] },
    ],
  },
];
