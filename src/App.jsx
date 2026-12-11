import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import EnterGate from "./components/EnterGate";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";

// Each page is its own chunk: it downloads the first time you visit it (Suspense shows a fallback meanwhile).
const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Reading = lazy(() => import("./components/Reading"));
const Contact = lazy(() => import("./components/Contact"));
const Credits = lazy(() => import("./components/Credits"));

export default function App() {
  const audioRef = useRef(null);
  const siteRef = useRef(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Start the song (a click is the "permission slip" browsers want) and open the site.
  const enter = useCallback(() => {
    audioRef.current?.play().catch(() => {});
    setOpen(true);
  }, []);

  // Some browsers allow autoplay. If so, the gate opens by itself.
  useEffect(() => {
    const attempt = audioRef.current?.play();
    if (attempt?.then) attempt.then(() => setOpen(true)).catch(() => {});
  }, []);

  // While the gate is up, keep the page behind it out of the tab order and away from screen readers.
  useEffect(() => {
    siteRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  return (
    <>
      <div className="flex min-h-[calc(100vh-6rem)] flex-col" ref={siteRef}>
        {/* The site mounts only after the gate opens, so the card shuffle plays where you can see it. */}
        {open && (
          <>
            <Navbar />
            {/* key = pathname replays the page-in animation on every route change */}
            <main key={pathname} className="mx-auto w-full max-w-5xl flex-1 animate-rise px-5 py-12">
              <Suspense fallback={<p className="text-center text-accent">Shuffling the deck…</p>}>
                <Routes>
                  <Route path="/" element={<Hero />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/reading" element={<Reading />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/credits" element={<Credits />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </>
        )}
      </div>

      {/* Outside <Routes>, so the music never restarts when you change pages. */}
      <MusicPlayer ref={audioRef} />
      <EnterGate open={open} onEnter={enter} />
    </>
  );
}
