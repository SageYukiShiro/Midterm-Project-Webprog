import { firebaseConfig } from "../data/guestbookConfig";

// Talks to Cloud Firestore through its REST API, so no extra library is needed.
export const isShared = Boolean(firebaseConfig.projectId && firebaseConfig.apiKey);

const LOCAL_KEY = "arcana-comments";
const base = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/readings`;

function readLocal() {
  try {
    const saved = JSON.parse(localStorage.getItem(LOCAL_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export async function loadComments(signal) {
  if (!isShared) return readLocal();

  const res = await fetch(`${base}?key=${firebaseConfig.apiKey}&pageSize=30&orderBy=createdAt%20desc`, { signal });
  if (!res.ok) throw new Error(`Could not load comments (${res.status})`);
  const data = await res.json();

  return (data.documents ?? []).map(({ name, fields }) => ({
    id: name,
    card: Number(fields.card?.integerValue ?? 0),
    name: fields.name?.stringValue ?? "",
    message: fields.message?.stringValue ?? "",
  }));
}

export async function saveComment({ card, name, message }) {
  if (!isShared) {
    const entry = { id: String(Date.now()), card, name, message };
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify([entry, ...readLocal()].slice(0, 30)));
    } catch {
      /* private window: the comment still shows until the page closes */
    }
    return entry;
  }

  const res = await fetch(`${base}?key=${firebaseConfig.apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fields: {
        card: { integerValue: String(card) },
        name: { stringValue: name },
        message: { stringValue: message },
        createdAt: { timestampValue: new Date().toISOString() },
      },
    }),
  });
  if (!res.ok) throw new Error(`Could not save your comment (${res.status})`);
  const doc = await res.json();
  return { id: doc.name, card, name, message };
}
