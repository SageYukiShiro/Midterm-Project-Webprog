# Claude Jared Yriarte's developer portfolio

A tarot-themed single page application built with React, Vite and Tailwind CSS.

    npm install
    npm run dev       # develop
    npm run build     # production build in dist/

## Where things live
| Path | What |
| --- | --- |
| `src/components/` | Navbar, Hero, About, Skills, Projects, Reading, Contact, Footer and smaller pieces |
| `src/data/` | arrays of objects rendered with `.map()`: projects, skills, cards, arcana, quiz questions |
| `src/context/` | dark / light theme (saved in localStorage) |
| `src/styles/` | Tailwind entry file, plus one Sass file for the card shuffle animation |

| `public/live/` | playable copies of older projects |

Credits live next to each project in `src/data/projects.js`.

## Interactive features
Project filter and search (`useMemo`), project modal, mobile menu, controlled contact form with validation,
tarot reading, and a guestbook that fetches and saves with `async/await` and loading / error states.

## Deploy: GitHub Pages
Repository **Settings > Pages > Source: GitHub Actions**, then push to `main`.

## Turn on the shared guestbook (Firebase, free plan)
1. console.firebase.google.com: create a project, then **Firestore Database > Create database** (production mode).
2. **Rules** tab: paste `firestore.rules` and publish.
3. **Project settings > Your apps > Web**: copy `projectId` and `apiKey` into `src/data/guestbookConfig.js`.
4. Commit and push.

## Optional mirror on Vercel
Import this repository on vercel.com. The Vite preset needs no extra settings.
