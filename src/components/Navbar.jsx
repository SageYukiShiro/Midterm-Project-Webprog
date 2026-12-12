import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";

const links = [
  { to: "/", label: "The Spread", end: true },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/reading", label: "Reading" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const next = theme === "dusk" ? "dawn" : "dusk";
  const round = "grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-accent text-accent";

  return (
    <header className="sticky top-0 z-10 border-b border-accent/25 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-3">
        <Link className="min-w-0 flex-1 text-base font-bold no-underline sm:flex-none sm:text-xl md:flex-none" to="/" onClick={() => setMenuOpen(false)}>
          {profile.legalName}<span className="text-accent-2">.</span>
        </Link>

        <div className="flex gap-2 md:order-3">
          <button type="button" className={round} onClick={toggle} aria-label={`Switch to ${next} theme`}>
            {theme === "dusk" ? "☀" : "☾"}
          </button>
          <button
            type="button"
            className={`${round} md:hidden`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            aria-label="Menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        <nav id="main-menu" aria-label="Main" className={`${menuOpen ? "block" : "hidden"} w-full md:ml-auto md:block md:w-auto`}>
          <ul className="flex flex-col py-2 md:flex-row md:gap-5 md:py-0">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 font-mono text-sm md:py-1 ${isActive ? "text-accent underline" : "text-paper no-underline hover:text-accent"}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
