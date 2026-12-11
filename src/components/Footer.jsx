import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-mist/15 px-5 py-6 text-center font-mono text-xs text-mist">
      © 2026 {profile.legalName} ·{" "}
      <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a> ·{" "}
      <Link to="/credits">Credits &amp; resources</Link>
    </footer>
  );
}
