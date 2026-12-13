import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import CreditList from "./CreditList";

// React Portal: renders into #modal-root (see index.html), outside the app's DOM tree.
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const opener = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      // keep keyboard focus inside the dialog
      const stops = [...dialogRef.current.querySelectorAll("a, button, summary")];
      const edge = event.shiftKey ? stops[0] : stops.at(-1);
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? stops.at(-1) : stops[0]).focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;
  const { title, image, alt, details, role, tags, links = [], credits = [], localOnly, note } = project;

  return createPortal(
    <div className="fixed inset-0 z-40 grid animate-rise place-items-center bg-black/75 p-5" onClick={onClose}>
      <div
        ref={dialogRef}
        className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-accent bg-ink-2 p-6 text-paper"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <img className="mb-4 aspect-video w-full rounded-xl object-cover" src={image} alt={alt} />
        <h2 id="project-modal-title" className="mb-2 text-2xl font-bold">{title}</h2>
        <p>{details}</p>
        {role && (
          <p className="mt-3 text-mist">
            <span className="mr-2 font-mono text-xs uppercase text-accent-2">My role</span>
            {role}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        {credits.length > 0 && (
          <details className="mt-4">
            <summary className="cursor-pointer font-mono text-sm text-accent">Credits for this project</summary>
            <CreditList items={credits} />
          </details>
        )}
        {note && <p className="mt-4 font-mono text-xs text-mist">{note}</p>}
        {localOnly && links.length === 0 && (
          <p className="mt-4 font-mono text-xs text-mist">Local build: the code isn't public, so this entry is screenshots only.</p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map(({ label, url, demo }) => (
            <a
              className="btn"
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
              // demos can have their own sound, so the portfolio song steps back
              onClick={demo ? () => document.querySelector("audio")?.pause() : undefined}
            >
              {label}
            </a>
          ))}
          <button ref={closeRef} type="button" className="btn btn-solid" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root"),
  );
}
