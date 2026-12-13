import { useMemo, useState } from "react";
import { certificates } from "../data/certificates";

const PREVIEW_COUNT = 6;

// "2026-08-28" -> "Aug 28, 2026". UTC keeps the day from shifting with the viewer's timezone.
function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function Certificates() {
  const [open, setOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);

  // Newest first. ISO dates sort correctly as plain strings; undated entries go to the end.
  const sorted = useMemo(
    () => [...certificates].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
    [],
  );
  const visible = showAll ? sorted : sorted.slice(0, PREVIEW_COUNT);

  return (
    <div className="card">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={open}
        aria-controls="certificate-list"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="card-title mb-0">
          Newest first <span className="font-mono text-sm text-mist">({certificates.length})</span>
        </span>
        <span aria-hidden="true" className={`text-accent transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open && (
        <div id="certificate-list" className="mt-4">
          <ul className="grid gap-3 sm:grid-cols-2">
            {visible.map(({ id, title, issuer, date }) => (
              <li className="rounded-xl border border-mist/25 px-4 py-3" key={id}>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-mist">
                  {[issuer, date && formatDate(date)].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
          {sorted.length > PREVIEW_COUNT && (
            <button type="button" className="btn mt-4" onClick={() => setShowAll((current) => !current)}>
              {showAll ? "Show fewer" : `Show all ${sorted.length}`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
