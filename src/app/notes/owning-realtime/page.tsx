import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Owning real-time communication — and learning it the hard way",
  description:
    "What I learned owning Circle's real-time stack: short initial requirements, leading the people who built it with me, and testing on real devices from Android 16 down to 11.",
};

export default function OwningRealtimeNote() {
  return (
    <main id="main" tabIndex={-1} className="story">
      <p className="kicker">
        <Link href="/notes">Engineering notes</Link>
        <span aria-hidden="true"> / </span>
        01 · Product ownership
      </p>
      <h1>Owning real-time communication — and learning it the hard way</h1>
      <p className="story-lead">
        I owned the real-time communication part of Circle. Voice, video, meetings, screen sharing,
        the backend that kept sessions in sync, and the messy audio path underneath. That ownership
        came with a lot of responsibility — and it is where I learned the most.
      </p>

      <section>
        <h2>The requirements were short. The product was not.</h2>
        <p>
          The initial product brief was concise. It told us what people should be able to do. It did
          not tell us which Android versions still had to work, what “good enough” audio meant on a
          five-year-old phone, or which test cases would fail the first time a teammate joined from
          Windows. I had to make my way through that: pick which platforms to improve first, get my
          hands dirty in the WebRTC repository so I understood the components, and turn a short
          requirement into something we could actually ship.
        </p>
        <p>
          That is the part of ownership that does not show up on a resume bullet. Somebody has to
          decide what “done” means when the spec is a paragraph.
        </p>
      </section>

      <section>
        <h2>I was the lead. I still needed the room.</h2>
        <p>
          I led the developers working with me on this. I reviewed their work, guided them through
          the call and screen-share paths, and sat with them on testing. I also asked for as much
          feedback as I could get. When you own a platform, you cannot be the only person who has
          tried it. The bugs that survived my own checklist were usually the ones a teammate hit on
          a device I did not have in my hands that day.
        </p>
        <p>
          Collaboration here was not a ceremony. It was how we found the gaps. I would take a build,
          they would take a build, we would call each other, share a screen, hang up, do it again on
          another OS. That loop taught me more than any design doc.
        </p>
      </section>

      <section>
        <h2>Backwards compatibility was the thing that mattered most</h2>
        <p>
          We tested on real Android devices ranging from Android 16 down to Android 11. Not because
          the matrix looked impressive — because people actually used those phones. Backwards
          compatibility was the constraint. A call that only worked on the newest Pixel was not a
          call we could ship.
        </p>
        <p>
          Reality is you cannot make a 100% foolproof application. Some issues will always show up
          once hardware, OS, and network disagree with each other. The job was to find the test
          cases we had missed, then decide which ones were product-breaking. Older-model phones
          often had weaker noise-cancellation hardware. On those devices the platform AEC barely
          moved. We had to switch them onto WebRTC&apos;s software AEC3. That investigation is its
          own note; the lesson here is that we only found it because we kept older phones in the
          matrix.
        </p>
      </section>

      <section>
        <h2>One platform at a time</h2>
        <p>
          Learn by building and testing is the most important thing I took from this work. I gave it
          time. I ground through the matrix one platform at a time — web, Android, macOS, Windows —
          instead of assuming a Flutter client meant “write once, done.” Each OS had its own capture
          surface, permission prompt, and audio device module. The macOS crash only existed on
          macOS. The echo leak only existed on some Android hardware. If we had tested one happy
          path on one phone, both would have shipped.
        </p>
        <p>
          The WebRTC repository stopped being a black box because I needed it not to be. Once you
          own the product, “the plugin did it” is not an acceptable root cause. You open the native
          code, you learn the components, and you change the path if that is what the device
          requires.
        </p>
      </section>

      <section>
        <h2>What I keep from it</h2>
        <p>
          I got to learn a lot by doing this — not from a course, from owning the surface and
          staying with it when it was uncomfortable. Short requirements, real devices, a small team
          I was responsible for, and a library I had to read instead of wrap. That is the story I
          want this notes section to tell.
        </p>
        <p className="case-links">
          <Link href="/work/circle">Read the Circle case study</Link>
          <Link href="/notes/hardware-aec-vs-apm">The Android echo investigation</Link>
          <Link href="/notes/macos-audio-crash">The macOS crash</Link>
        </p>
      </section>

      <p className="story-back">
        <Link href="/notes">← All notes</Link>
      </p>
    </main>
  );
}
