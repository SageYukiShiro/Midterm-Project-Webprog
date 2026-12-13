import ramSketch from "../assets/ram-sketch.webp";
import skysurfers from "../assets/skysurfers.webp";
import kaiju from "../assets/weltraum-kaiju.webp";
import sala from "../assets/sala.webp";
import dreamer from "../assets/dreamer.webp";
import techHaven from "../assets/tech-haven.webp";
import royalReload from "../assets/royal-reload.webp";
import longWeekend from "../assets/long-weekend.webp";
import portfolioV1 from "../assets/portfolio-v1.webp";
import amorte from "../assets/amorte.webp";

// category drives the filter chips on the Projects page.
export const categories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "game", label: "Game" },
  { id: "hardware", label: "Hardware" },
  { id: "writing", label: "Writing" },
];

const live = (path) => `${import.meta.env.BASE_URL}live/${path}`;

export const projects = [
  {
    id: "amorte",
    localOnly: true,
    credits: [
      { what: "Project management, development, writing, voice direction and game design", by: "Claude Jared Yriarte" },
      { what: "Everything else on the project", by: "Claude Jared Yriarte, almost every other role too" },
      { what: "Title card font", by: "Dancing Script, SIL Open Font License", url: "https://fonts.google.com/specimen/Dancing+Script" },
    ],
    category: "game",
    featured: true,
    status: "In development",
    title: "[Amorte:Continuity]",
    blurb: "A dating sim where a filmmaker is mistaken for a killer, and has to keep acting.",
    details:
      "A filmmaker determined to make the most realistic serial killer film ever asks the internet how to commit murder and never get caught. A stranger warns them to watch what they post, then invites them into a private group chat. The group turns out to be real killers who mistake the filmmaker for one of their own, so the filmmaker stays and fakes it to finish the film, knowing one slip means death. Five branching endings are planned. This is my gamedev track project; the story arc is in progress.",
    role: "Project manager, developer, writer, voice director and game designer, plus almost everything else",
    image: amorte,
    alt: "Title card reading Amorte Continuity",
    tags: ["Dating sim", "Branching story", "Thriller"],
  },
  {
    id: "tech-haven",
    links: [
      { label: "Open live demo", url: live("tech-haven/index.html"), demo: true },
      { label: "View code", url: "https://github.com/SageYukiShiro/tech-haven-react" },
    ],
    credits: [
      { what: "Wireframe and build", by: "Claude Jared Yriarte (USERDES design)" },
      { what: "Product photos and banners", by: "Their respective brands and publishers" },
      { what: "Icons", by: "Lucide (ISC License)", url: "https://lucide.dev" },
      { what: "Fonts", by: "Inter and Silkscreen (SIL Open Font License)", url: "https://fontsource.org" },
    ],
    category: "web",
    title: "Tech Haven",
    blurb: "My USERDES wireframe rebuilt as a React storefront with search, filters and a cart.",
    details:
      "Tech Haven is a tech store for both newbies and enthusiasts. I took my USERDES wireframe and rebuilt it in React and Tailwind CSS: live search, category tabs, a slide-in cart, wishlist hearts and a validated newsletter form. A class project, not a real store.",
    image: techHaven,
    alt: "Screenshot of the Tech Haven storefront",
    tags: ["USERDES", "React", "Tailwind CSS"],
  },
  {
    id: "royal-reload",
    links: [
      { label: "Read the content warning", url: live("royal-reload/content-warning.html"), demo: true },
      { label: "Open the blog", url: live("royal-reload/index.html"), demo: true },
    ],
    credits: [
      { what: "Fan fiction, original character Weiss and page build", by: "Claude Jared Yriarte" },
      { what: "Persona series and characters", by: "ATLUS / SEGA" },
      { what: "Carmilla", by: "Sheridan Le Fanu, 1872 (public domain)" },
      { what: "Official-style sheets (Mishima, Shiho)", by: "Appear to be Persona 5 character sheets, ATLUS / SEGA" },
      { what: "Rei art", by: "Original artist not yet identified; collected as reference" },
      { what: "Persona art (Aphrodite, Eris, Carmilla, Circe, Telemachus)", by: "Original artist not yet identified; collected as reference" },
      { what: "Weiss, Val and Aqua outfit art", by: "Original artist not yet identified; collected as reference" },
      { what: "Weapon and mask reference images", by: "Original artist not yet identified; collected as reference" },
      { what: "Fonts", by: "Pixelify Sans and VT323 (SIL Open Font License)", url: "https://fonts.google.com" },
      { what: "Typing tick sound", by: "Source not recorded" },
    ],
    category: "writing",
    title: "Persona 5 Royal Reload",
    blurb: "A fan fiction turned into a Discord-style blog for a CSS Grid activity.",
    details:
      "My Persona 5 fan fiction, presented as a Discord-style blog with character rosters, an arc calendar and drafts. Built for a CSS Grid class activity. Unofficial fan work: Persona 5 belongs to Atlus / SEGA.",
    image: royalReload,
    alt: "Screenshot of the Persona 5 Royal Reload blog",
    tags: ["HTML", "CSS Grid", "Fan fiction"],
  },
  {
    id: "long-weekend",
    links: [{ label: "Open the book", url: live("long-weekend/index.html"), demo: true }],
    credits: [
      { what: "Writing and page", by: "Claude Jared Yriarte" },
      { what: "Cover image", by: "Found on Pinterest; original artist not yet identified", url: "https://i.pinimg.com/1200x/88/72/7b/88727b266e3c0abff2308016a03d3ac8.jpg" },
      { what: "GIF: Goose Goose Duck night", by: "via Tenor", url: "https://tenor.com/embed/26569338" },
      { what: "GIF: me at 5 AM", by: "via GIPHY", url: "https://giphy.com/embed/Jmr0RsaeH3b6dllBl8" },
      { what: "GIF: Clorinde", by: "via GIPHY", url: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTJueWFlbGM0azJzaGxhdGUzdG1vYXR2anF5YXJodnhlZXEzZWMxayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/nTOSPzQ6vuPyPVJ8rV/giphy.gif" },
      { what: "GIF: me making guesses", by: "via Tenor", url: "https://tenor.com/embed/16073132920372209955" },
      { what: "GIF: Monday mood", by: "via Tenor", url: "https://tenor.com/embed/22746564" },
      { what: "Background song inside the book", by: "Title and artist still to be added" },
      { what: "Games mentioned", by: "Genshin Impact (HoYoverse), Overwatch (Blizzard), Goose Goose Duck (Gaggle Studios)" },
      { what: "Fonts", by: "Caveat and Dancing Script (SIL Open Font License)", url: "https://fonts.google.com" },
    ],
    category: "web",
    title: "My Long Weekend: A Book",
    blurb: "A reflection assignment turned into a book you can flip through.",
    details:
      "Instead of a plain reflection paper, I made an interactive web book: turn the pages through a long weekend of games, streams and story quests.",
    image: longWeekend,
    alt: "Screenshot of the interactive book cover",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "portfolio-v1",
    links: [{ label: "Open version 1", url: live("portfolio-v1/index.html"), demo: true }],
    credits: [
      { what: "Design and code", by: "Claude Jared Yriarte" },
      { what: "Music", by: "Aria of the Soul, Persona 5 OST (Shoji Meguro, ATLUS / SEGA)" },
    ],
    category: "web",
    title: "Tarot Portfolio v1",
    blurb: "The hand-coded HTML and CSS original of this site.",
    details: "Where the tarot spread started: plain HTML and CSS, before I ported it to React.",
    image: portfolioV1,
    alt: "Screenshot of the first tarot portfolio",
    tags: ["HTML", "CSS"],
  },
  {
    id: "ram-sketch",
    links: [{ label: "View code", url: "https://github.com/SageYukiShiro/Rams-Sketch" }],
    credits: [
      { what: "Screenshot", by: "My own capture of the project" },
    ],
    category: "web",
    title: "Ram/Sketch Place",
    blurb: "A game like r/place where you place a pixel to make and draw things.",
    details:
      "A game like r/place where you place a pixel to make and draw things. Everyone shares one canvas, so the picture builds up in real time.",
    image: ramSketch,
    alt: "Screenshot of Ram/Sketch Place",
    tags: ["JavaScript", "Real-time", "Web app"],
  },
  {
    id: "skysurfers",
    note: "I left this group and handed the project over to my teammates, so the code is theirs now and isn't linked here.",
    credits: [
      { what: "Screenshot", by: "My own capture of the project" },
      { what: "Project", by: "PBL team project; my part was AI integration and QA, then handed over to my groupmates when I left the group" },
      { what: "Photos shown in the screenshot", by: "Their original owners" },
    ],
    category: "web",
    title: "SkySurfers Travel & Tours",
    blurb: "A travel agency website, still in development. My main role: AI integration and QA.",
    details:
      "A website for a travel agency that is still in development. My main role was the AI integration and also the QA. I later left the group and handed everything over to my groupmates.",
    role: "AI integration and QA",
    image: skysurfers,
    alt: "Screenshot of SkySurfers Travel and Tours",
    tags: ["PBL project", "AI chat", "Admin tools"],
  },
  {
    id: "weltraum-kaiju",
    localOnly: true,
    credits: [
      { what: "Game and server setup", by: "Claude Jared Yriarte" },
      { what: "Mockup image", by: "My own project material" },
    ],
    category: "game",
    title: "Weltraum Kaiju",
    blurb: "A pixel game where a spaceship survives a horde of monsters. Finals for cloud computing.",
    details:
      "A pixel-based game where you play as a spaceship doing its best to survive a horde of monsters. This was the finals for cloud computing, and I was the one who made the game and also connected the servers.",
    role: "Made the game and connected the servers",
    image: kaiju,
    alt: "Mockup of Weltraum Kaiju",
    tags: ["Cloud", "Software", "Game"],
  },
  {
    id: "sala",
    localOnly: true,
    credits: [
      { what: "Screenshot", by: "My own capture of the project" },
      { what: "Project", by: "PEMBEDS group project" },
    ],
    category: "hardware",
    title: "Smart Assistive Locking AI (SALA)",
    blurb: "An Arduino smart lock you control from a website, with AI that spots who's at the door.",
    details:
      "A project in PEMBEDS where we made an Arduino-based smart lock that can be controlled by a website. It also has AI tracking that can detect whether a person is authorized or not, and a notification system that tells the owner who is at the door.",
    image: sala,
    alt: "Screenshot of a smart lock project",
    tags: ["PEMBEDS", "Arduino", "Embedded Systems", "Security"],
  },
  {
    id: "dreamer",
    localOnly: true,
    credits: [
      { what: "Story and worldbuilding", by: "Claude Jared Yriarte" },
      { what: "Map image", by: "Source or tool not yet recorded" },
    ],
    category: "writing",
    title: "Dreamer in Another World",
    blurb:
      "A story I'm writing and worldbuilding: a computer engineering student turned IT student wakes up in another world as a princess.",
    details:
      "A story I'm currently writing and worldbuilding, about a computer engineering student turned IT student with a hobby of making films and writing stories. He suddenly dies and wakes up in another world as the princess of one of its poorest nations, bringing along his memories and knowledge from his old world.",
    image: dreamer,
    alt: "Artwork from Dreamer in Another World",
    tags: ["Writing", "Worldbuilding", "Long game"],
  },
];
