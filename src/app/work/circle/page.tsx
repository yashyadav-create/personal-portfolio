import type { Metadata } from "next";
import Link from "next/link";

import { CircleArchitecture, ErleChart } from "@/components/CircleVisuals";
import CodeExcerpt from "@/components/CodeExcerpt";
import External from "@/components/External";
import { contributions } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Circle — engineering case study",
  description:
    "How Circle's real-time stack was built, why hardware AEC failed in production, and how enabling WebRTC software APM improved measured ERLE from 0.2 dB to over 9 dB.",
};

const echo = contributions[1];
const macos = contributions[0];

export default function CircleCaseStudy() {
  return (
    <main id="main" tabIndex={-1} className="story story--wide">
      <p className="kicker">
        <Link href="/#work">Selected work</Link>
        <span aria-hidden="true"> / </span>
        01 — Circle
      </p>
      <h1>Circle — engineering case study</h1>
      <p className="story-lead">
        A production real-time communication product. I owned screen sharing, the call backend, and
        the audio investigation that became two merged flutter-webrtc pull requests.
      </p>
      <p className="story-meta">
        Colligence Research · Software Engineer · February 2025 – July 2026 · Flutter, FastAPI,
        WebRTC, LiveKit, Supabase, AWS
      </p>

      <nav className="story-toc" aria-label="Case study sections">
        <a href="#context">01 Product context</a>
        <a href="#architecture">02 Architecture</a>
        <a href="#challenges">03 Challenges</a>
        <a href="#echo">04 Echo deep dive</a>
        <a href="#outcome">05 Outcome</a>
      </nav>

      <section id="context">
        <h2>01. Product context</h2>
        <p>
          Circle is a real-time communication product at Colligence Research. People use it to make
          voice and video calls, join meetings, and share their screens. The clients run on Android,
          Windows and macOS. Media travels over WebRTC / LiveKit. Signaling, session state and
          notifications live in a Python FastAPI backend on Supabase (PostgreSQL).
        </p>
        <p>
          I was not a spectator on that stack. On a small product team I personally built
          cross-platform screen sharing with adaptive quality up to 1080p, the FastAPI call backend
          (dual-channel alerts so none are missed, plus multi-device sync), and the production audio
          debugging that led to the echo fix. I investigated Meet and screen-share failures from
          Grafana and logs, and reviewed code for two to three teammates. AWS deploy and CI/CD were
          done with DevOps — I collaborated on that work; I did not own the pipeline alone.
        </p>
      </section>

      <section id="architecture">
        <h2>02. System architecture</h2>
        <p>
          A public-safe overview, not an internal screenshot: Flutter clients talk to FastAPI for
          session lifecycle and notifications. Persistent state sits in PostgreSQL via Supabase.
          Media stays on the WebRTC path. Grafana and application logs are how we saw what users
          actually experienced.
        </p>
        <CircleArchitecture />
        <p>
          That split matters. Most of the reliability work is not in the video encoder. It is in
          whether a ring arrives, whether a second device stays in sync, and whether the audio
          device module on a particular phone is doing what it claims.
        </p>
      </section>

      <section id="challenges">
        <h2>03. Engineering challenges</h2>

        <h3>Cross-platform screen sharing</h3>
        <p>
          Screen sharing had to work on Android, Windows and macOS, with quality that adapted to the
          network up to 1080p. Each platform has a different capture surface, permission model and
          system-audio story. The macOS path in particular exposed a crash in flutter-webrtc when
          system audio and the microphone were both live — that investigation became{" "}
          <Link href="/notes/macos-audio-crash">the CoreAudio ADM fix</Link>.
        </p>

        <h3>Call delivery and multi-device sync</h3>
        <p>
          Missing a ring is worse than a slightly delayed one. I built dual-channel call
          notifications so a failed push path had a fallback, and kept session state synchronized
          across a user&apos;s devices. The backend stayed a single FastAPI codebase, structured so
          it could split later if usage demanded it — not microservices for their own sake.
        </p>

        <h3>Hardware AEC versus software APM</h3>
        <p>
          Some Android devices leaked far-end audio into the microphone even with the platform echo
          canceller enabled. That is the deep dive below. Measured Echo Return Loss Enhancement
          (ERLE) is the number that made the investigation honest: the hardware path sat at 0.2 dB.
        </p>
      </section>

      <section id="echo">
        <h2>04. Deep dive: echo cancellation</h2>
        <ErleChart />

        <h3>The original failure</h3>
        <p>
          Callers heard themselves. A Realme earpiece was the clearest reproduction. Hardware{" "}
          <code>AcousticEchoCanceler</code> and <code>NoiseSuppressor</code> were on. Measured ERLE
          was about 0.2 dB — essentially no cancellation. Blaming the room or the gain would have
          been the easy story. The logs did not support it.
        </p>

        <h3>How it was isolated</h3>
        <p>
          WebRTC already ships a software Audio Processing Module (APM / AEC3) that can cancel this
          class of echo. It never got a clean signal: the platform hardware effects sat on the
          capture path first, occupied the slot, and reported success. flutter-webrtc&apos;s only
          escape hatch was <code>bypassVoiceProcessing</code>, which also switched capture to raw{" "}
          <code>AudioSource.MIC</code> and forced stereo in and out. That is a full raw-capture
          path. We needed software APM on an otherwise-normal voice call.
        </p>

        <h3>Why the alternative</h3>
        <p>
          Native LiveKit Android and react-native-webrtc already expose a flag that turns hardware
          AEC/NS off without rewriting the capture source. I brought the same control to
          flutter-webrtc as <code>androidUseHardwareAudioProcessing</code>, defaulting to{" "}
          <code>true</code> so existing apps do not change behaviour.
        </p>
        <pre>
          <code>{`await WebRTC.initialize(options: {
  'androidUseHardwareAudioProcessing': false,
});`}</code>
        </pre>

        <h3>How it was validated</h3>
        <p>
          On the Realme device, with the flag off, AEC3 converged and the echo cleared. Measured
          ERLE went from 0.2 dB to over 9 dB. With the flag unset or <code>true</code>, behaviour
          was unchanged. That is the comparison that belongs in a portfolio: a measured improvement
          on a reproduced production failure, not a claim that “echo went down by 9 dB.”
        </p>
        <p>
          The full native-audio write-up is in{" "}
          <Link href="/notes/hardware-aec-vs-apm">Hardware AEC vs software APM</Link>.
        </p>
      </section>

      <section id="outcome">
        <h2>05. Outcome and contributions</h2>
        <p>
          The Android option shipped as{" "}
          <External href={echo.url}>flutter-webrtc #{echo.number}</External>, merged 6 July 2026,
          and is listed in the 1.6.0 changelog. The related macOS crash — toggling the microphone
          during screen share with system audio — had already gone in as{" "}
          <External href={macos.url}>#{macos.number}</External> on 30 January 2026 and shipped in
          v1.3.1. Each PR ran eight GitHub Actions checks (iOS, Android, web, macOS, Windows, Linux,
          embedded Linux, Dart format).
        </p>
        <CodeExcerpt
          caption={echo.excerptCaption}
          code={echo.excerpt}
          annotations={[
            { label: "Bug", text: echo.bug },
            { label: "Change", text: echo.change },
            { label: "Outcome", text: echo.outcome },
          ]}
        />
        <p>
          What I want an engineering manager to take away: I can follow a production audio failure
          from a user-visible symptom, through platform APIs, into a native WebRTC change, measure
          the result, and contribute it upstream so the next product does not rediscover it.
        </p>
      </section>

      <p className="story-back">
        <Link href="/#work">← Back to selected work</Link>
      </p>
    </main>
  );
}
