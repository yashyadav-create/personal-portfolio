import type { Metadata } from "next";
import Link from "next/link";

import { notes } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Engineering notes",
  description:
    "What I learned owning Circle's real-time platform: device testing from Android 16 to 11, native WebRTC audio, and an event-sourced analytics pipeline.",
};

export default function NotesIndex() {
  return (
    <main id="main" tabIndex={-1} className="story">
      <p className="kicker">
        <Link href="/#notes">Home</Link>
        <span aria-hidden="true"> / </span>
        Engineering notes
      </p>
      <h1>Things I learned while building it.</h1>
      <p className="story-lead">
        I owned Circle&apos;s real-time communication platform. These notes are from that work —
        short requirements, a team I led, real devices from Android 16 down to 11, and the native
        WebRTC code I had to read when the happy path failed.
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
