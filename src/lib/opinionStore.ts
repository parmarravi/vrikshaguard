// Public-opinion storage.
// PROTOTYPE: votes and comments are kept in this browser only (localStorage).
// To go live, replace these three functions with calls to an API route backed by a
// database (e.g. Vercel Postgres / Supabase) plus phone-OTP verification so one person = one vote.

export interface StoredOpinion {
  choice?: string;
  comments: { text: string; at: string }[];
}

const KEY = (topic: string) => `vg:opinion:${topic}`;

export function readOpinion(topic: string): StoredOpinion {
  try {
    const raw = localStorage.getItem(KEY(topic));
    return raw ? (JSON.parse(raw) as StoredOpinion) : { comments: [] };
  } catch {
    return { comments: [] };
  }
}

export function writeOpinion(topic: string, value: StoredOpinion) {
  try {
    localStorage.setItem(KEY(topic), JSON.stringify(value));
  } catch {
    /* storage unavailable: ignore in prototype */
  }
}
