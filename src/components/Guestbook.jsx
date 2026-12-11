import { useEffect, useState } from "react";
import { arcana } from "../data/arcana";
import { isShared, loadComments, saveComment } from "../utils/guestbook";

// "The Magician has left a comment" — one wall, signed by tarot cards.
export default function Guestbook({ card }) {
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [form, setForm] = useState({ name: "", message: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch once when the section appears; abort if the visitor leaves first.
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        setComments(await loadComments(controller.signal));
        setStatus("ready");
      } catch (err) {
        if (err.name !== "AbortError") setStatus("error");
      }
    }
    load();
    return () => controller.abort();
  }, []);

  const handleChange = ({ target }) => setForm((prev) => ({ ...prev, [target.name]: target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const message = form.message.trim();
    if (!message) {
      setError("Write something first.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const entry = await saveComment({ card, name: form.name.trim(), message });
      setComments((prev) => [entry, ...prev]);
      setForm({ name: "", message: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mt-14">
      <h2 className="heading">Messages from the deck</h2>

      {card === null ? (
        <p className="lead">Finish your reading above to leave a comment as your card.</p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="card grid gap-3">
          <p className="font-bold">Comment as {arcana[card].name}</p>
          <label className="field-label">
            Name (optional, public)
            <input className="field" name="name" maxLength={40} value={form.name} onChange={handleChange} />
          </label>
          <label className="field-label">
            Comment ({200 - form.message.length} left, public)
            <textarea className="field" name="message" rows={3} maxLength={200} value={form.message} onChange={handleChange} />
          </label>
          {error && <p role="alert" className="font-mono text-sm text-accent-2">⚠ {error}</p>}
          <button className="btn btn-solid justify-self-start" type="submit" disabled={saving}>
            {saving ? "Sending…" : "Leave it on the table"}
          </button>
        </form>
      )}

      {!isShared && <p className="mt-4 font-mono text-xs text-mist">Preview mode: comments are saved in this browser only.</p>}
      {status === "loading" && <p className="mt-6 text-center text-mist">Shuffling the messages…</p>}
      {status === "error" && <p className="mt-6 text-center text-accent-2" role="alert">The deck is quiet right now. Try again later.</p>}
      {status === "ready" && comments.length === 0 && <p className="mt-6 text-center text-mist">No messages yet. Be the first card on the table.</p>}

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {comments.map((item) => (
          <li className="card wrap-anywhere" key={item.id}>
            <p className="card-title">{arcana[item.card]?.name ?? "A card"} has left a comment</p>
            <p>{item.message}</p>
            {item.name && <p className="mt-2 text-sm text-mist">— {item.name}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
