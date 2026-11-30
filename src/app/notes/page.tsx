import type { Metadata } from "next";
import Link from "next/link";

import { notes } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Engineering notes",
  description:
    "Technical notes on native WebRTC audio, Android echo cancellation, and an event-sourced RTC analytics pipeline.",
};

export default function NotesIndex() {
  return (
    <main id="main" tabIndex={-1} className="story">
      <p className="kicker">
        <Link href="/#notes">Home</Link>
        <span aria-hidden="true"> / </span>
        Engineering notes
      </p>
      <h1>Things I learned in production.</h1>
      <p className="story-lead">
        Three write-ups from problems I actually hit: a macOS audio crash, an Android echo path, and
        an analytics pipeline for session lifecycle events.
      </p>
      <ul className="note-list">
        {notes.map((note) => (
          <li key={note.slug}>
            <Link href={`/notes/${note.slug}`} className="note-card">
              <p className="note-meta">
                {note.index} · {note.difficulty}
              </p>
              <h3>{note.title}</h3>
              <p>{note.dek}</p>
              <span className="oss-cta">Read the note →</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
