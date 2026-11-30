import type { Metadata } from "next";
import Link from "next/link";

import { CircleArchitecture, ErleChart } from "@/components/CircleVisuals";

export const metadata: Metadata = {
  title: "Circle — the echo story",
  description:
    "How a production echo issue on Circle led from a failing hardware AEC to a software APM path and a merged flutter-webrtc contribution. ERLE improved from 0.2 dB to over 9 dB.",
};

export default function CircleStory() {
  return (
    <main className="story">
      <p className="kicker">
        <Link href="/#work">Selected work</Link>
        <span aria-hidden="true"> / </span>
        01 — Circle
      </p>
      <h1>The echo that hardware cancellation could not kill.</h1>
      <p className="story-lead">
        A production audio bug, a leaky Android AcousticEchoCanceler, and a 0.2 → 9+ dB ERLE
        improvement that landed upstream in flutter-webrtc.
      </p>

      <CircleArchitecture />

      <section>
        <h2>Symptom</h2>
        <p>
          On Circle, some Android devices — a Realme earpiece in particular — leaked far-end audio
          back into the microphone. Callers heard themselves. The built-in hardware echo canceller
          was on. Measured Echo Return Loss Enhancement sat at about 0.2 dB: essentially no
          cancellation.
        </p>
      </section>

      <section>
        <h2>Investigation</h2>
        <p>
          The first instinct is to blame the room, the speakerphone, or the app&apos;s gain. Logs
          and device checks pointed somewhere else: WebRTC&apos;s software Audio Processing Module
          (APM / AEC3) never got a clean shot at the signal, because the platform hardware AEC and
          noise suppressor were already in the path.
        </p>
        <p>
          flutter-webrtc had an escape hatch, <code>bypassVoiceProcessing</code>, but that also
          switched capture to raw <code>AudioSource.MIC</code> and forced stereo in and out. That
          is a full raw-capture path. We needed the software APM on an otherwise-normal voice call.
        </p>
      </section>

      <section>
        <h2>Root cause</h2>
        <p>
          On quite a few Android devices the hardware <code>AcousticEchoCanceler</code> is
          unreliable. It occupies the audio path, reports that it is working, and barely moves ERLE.
          AEC3 would have cancelled the echo — if the hardware effect had not been sitting in front
          of it.
        </p>
      </section>

      <section>
        <h2>Fix</h2>
        <p>
          I added an init option, <code>androidUseHardwareAudioProcessing</code>, defaulting to{" "}
          <code>true</code> so existing apps do not change. When set to <code>false</code>, the{" "}
          <code>JavaAudioDeviceModule</code> is built with the platform AEC and noise suppressor
          off. Capture source, channel count and the rest of the voice path stay the same. WebRTC
          software APM handles echo and noise.
        </p>
        <pre>
          <code>{`await WebRTC.initialize(options: {
  'androidUseHardwareAudioProcessing': false,
});`}</code>
        </pre>
        <p>
          Native LiveKit Android and react-native-webrtc already exposed this control. This brought
          it to flutter-webrtc.
        </p>
      </section>

      <ErleChart />

      <section>
        <h2>Outcome</h2>
        <p>
          On the Realme device, AEC3 converged. ERLE went from 0.2 dB to over 9 dB. With the flag
          unset, behaviour was unchanged — so other apps were not surprised.
        </p>
        <p>
          The change shipped as{" "}
          <a href="https://github.com/flutter-webrtc/flutter-webrtc/pull/2104">
            flutter-webrtc #2104
          </a>
          . A related macOS crash when toggling the mic during screen share with system audio had
          already gone in as{" "}
          <a href="https://github.com/flutter-webrtc/flutter-webrtc/pull/1990">#1990</a>, using
          CoreAudio&apos;s Audio Device Module, and shipped in v1.3.1.
        </p>
      </section>

      <p className="story-back">
        <Link href="/#work">← Back to selected work</Link>
      </p>
    </main>
  );
}
