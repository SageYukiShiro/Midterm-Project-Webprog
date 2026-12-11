import { useRef, useState } from "react";
import Field from "./Field";
import { profile } from "../data/profile";

const reasons = [
  { value: "hello", label: "Just saying hi" },
  { value: "internship", label: "Internship / OJT" },
  { value: "collab", label: "Collab or project" },
  { value: "book", label: "A book rec" },
];

const roles = [
  { value: "classmate", label: "Classmate" },
  { value: "recruiter", label: "Recruiter" },
  { value: "creative", label: "Fellow creative" },
];

const initialForm = { name: "", email: "", reason: "hello", role: "classmate", bookRec: false, message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const nameRef = useRef(null);

  // One handler for every field type: text, select, radio, checkbox, textarea.
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  // There's no server behind this site, so Send opens the visitor's email app, pre-filled.
  const handleSubmit = (event) => {
    event.preventDefault();
    // Controlled-form validation: check every required field before sending.
    const problem = !form.name.trim()
      ? "Please add your name."
      : !/^\S+@\S+\.\S+$/.test(form.email)
        ? "That email address looks off."
        : form.message.trim().length < 5
          ? "Your message needs at least 5 characters."
          : "";
    setError(problem);
    if (problem) return;
    const reason = reasons.find((r) => r.value === form.reason)?.label ?? "Hello";
    const role = roles.find((r) => r.value === form.role)?.label ?? "";
    const subject = `[Portfolio] ${reason}: ${form.name}`;
    const body = `${form.message}\n\n— ${form.name} (${role})\n${form.email}${form.bookRec ? "\nP.S. I have a book rec for you." : ""}`;

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setSent(false);
    setError("");
    nameRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto grid max-w-lg gap-3.5">
      <Field
        ref={nameRef}
        label="Your name"
        id="name"
        name="name"
        type="text"
        placeholder="Who's writing?"
        value={form.name}
        onChange={handleChange}
        required
      />
      <Field
        label="Your email"
        id="email"
        name="email"
        type="email"
        placeholder="you@email.com"
        value={form.email}
        onChange={handleChange}
        required
      />

      <div>
        <label className="field-label" htmlFor="reason">What's this about?</label>
        <select className="field" id="reason" name="reason" value={form.reason} onChange={handleChange}>
          {reasons.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="field-label">I'm writing as a</legend>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {roles.map((r) => (
            <label className="flex items-center gap-2" key={r.value}>
              <input type="radio" className="size-4 accent-accent" name="role" value={r.value} checked={form.role === r.value} onChange={handleChange} />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="field-label" htmlFor="message">Message</label>
        <textarea
          className="field"
          id="message"
          name="message"
          rows="5"
          placeholder="Say something good."
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" className="size-4 accent-accent" name="bookRec" checked={form.bookRec} onChange={handleChange} />I come bearing a book rec
      </label>

      <div className="flex flex-wrap gap-3">
        <button className="btn btn-solid" type="submit">
          Send it
        </button>
        <button className="btn" type="button" onClick={handleReset}>
          Clear
        </button>
      </div>

      <p className="font-mono text-xs text-accent-2" role="status">
        {error && <span className="mb-1 block font-bold">⚠ {error}</span>}
        {sent
          ? "Opening your email app. If nothing happened, write to me at the address on the card above."
          : "No server behind this: Send opens your email app with everything filled in."}
      </p>
    </form>
  );
}
