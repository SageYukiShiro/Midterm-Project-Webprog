// Rubric #6 (resource documentation) and #12 (AI use): everything credited on the Credits page.
// To add an AI chat link, paste it into `url` below.

export const music = {
  title: "Aria of the Soul",
  by: "Persona 5 Original Soundtrack (Shoji Meguro, Atlus / SEGA)",
  note: "Used as background music for a non-commercial school project. I do not own it; all rights belong to the original owners.",
};

export const libraries = [
  { name: "React 18", use: "UI components, hooks, portals, Suspense", url: "https://react.dev" },
  { name: "React Router 6", use: "Page routing (HashRouter, so it works on any static host)", url: "https://reactrouter.com" },
  { name: "Vite", use: "Dev server and build", url: "https://vite.dev" },
  { name: "Tailwind CSS 4", use: "Layout and styling utilities", url: "https://tailwindcss.com" },
  { name: "Cloud Firestore", use: "Stores the tarot guestbook comments", url: "https://firebase.google.com/docs/firestore" },
  { name: "Sass", use: "Tarot spread styling (variables, maps, mixins)", url: "https://sass-lang.com" },
];

export const imageCredits = [
  "Profile photo: mine. Project screenshots: my own captures.",
  "Tarot card art on this site: made for this portfolio.",
  "Artwork and product images visible inside project screenshots belong to their original owners.",
  "Everything else on the site is original to this project. Anything not mine is credited on this page.",
];

export const aiAssists = [
  {
    tool: "Claude (Anthropic)",
    used: "Wrote or helped write most of the React code in this version, with my direction and my own project content. I read, tested and edited it.",
    parts: [
      "Moving the old CSS to Tailwind and splitting the pages into components",
      "Tarot reading: TarotQuiz.jsx, reading.js, the 22-card data and the quiz questions",
      "Guestbook.jsx, guestbook.js and firestore.rules (the database side)",
      "Project modal with credits, the Credits page, and the GitHub Pages deploy workflow",
    ],
    url: "", // paste the share link of the Claude chat here
  },
  {
    tool: "Google Gemini",
    used: "First React concept checklist and starter template that this project was planned from.",
    parts: [],
    url: "", // paste the share link of the Gemini chat here
  },
];

export const techniques = [
  "Tarot reading with a database-backed guestbook (loading and error states)",
  "Persistent theme (dusk / dawn) saved in localStorage",
  "Music that keeps playing between pages because the player lives outside the routes",
  "Route-level code splitting with lazy + Suspense",
  "Keyboard-accessible tarot cards, focus-trapped modal, reduced-motion support",
];
