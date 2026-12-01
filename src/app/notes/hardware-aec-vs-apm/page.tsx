import type { Metadata } from "next";
import Link from "next/link";

import { ErleChart } from "@/components/CircleVisuals";
import CodeExcerpt from "@/components/CodeExcerpt";
import External from "@/components/External";
import { contributions } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Hardware AEC vs software APM on Android",
  description:
    "Why Android's built-in AcousticEchoCanceler leaked far-end audio on some devices, how WebRTC AEC3 got a clean capture path, and how measured ERLE moved from 0.2 dB to over 9 dB.",
};

const pr = contributions[1];

export default function AecNote() {
  return (
    <main id="main" tabIndex={-1} className="story">
      <p className="kicker">
        <Link href="/notes">Engineering notes</Link>
        <span aria-hidden="true"> / </span>
        03 · Real-time audio debugging
      </p>
      <h1>Hardware AEC vs software APM: investigating echo on Android</h1>
      <p className="story-lead">
        Improved measured Echo Return Loss Enhancement (ERLE) from 0.2 dB to 9+ dB. We found the
        leak by testing real Android devices from version 16 down to 11 — older phones had weaker
        noise-cancellation hardware, and the platform AEC was not enough.
      </p>

      <ErleChart />

      <section>
        <h2>Two cancellers, one path</h2>
        <p>
          Android can attach a platform <code>AcousticEchoCanceler</code> and{" "}
          <code>NoiseSuppressor</code> to the capture stream. WebRTC can also run its software Audio
          Processing Module — AEC3 — on that stream. They are not complementary on every device.
          Hardware AEC sits first. If it claims the slot and does almost nothing, AEC3 never sees
          the echo it is good at removing.
        </p>
        <p>
          That is what we measured on a Realme earpiece in Circle production: hardware processing
          on, ERLE ≈ 0.2 dB. Callers heard themselves. The canceller was not “a bit weak.” It was
          effectively idle. Newer phones in the same matrix — we went from Android 16 down to 11 —
          often hid this, because their hardware AEC was good enough. Backwards compatibility was
          the constraint that forced the investigation. If we had only tested the latest device, we
          would have shipped echo for everyone still on an older model.
        </p>
      </section>

      <section>
        <h2>Why bypassVoiceProcessing was the wrong hammer</h2>
        <p>
          flutter-webrtc already had <code>bypassVoiceProcessing</code>. Turning it on also switches
          the input to raw <code>AudioSource.MIC</code> and forces stereo in and out. That is useful
          when you want an unprocessed capture path. It is overkill when the only goal is “let AEC3
          run on a normal voice call.”
        </p>
        <p>
          LiveKit&apos;s Android SDK exposes this as{" "}
          <code>javaAudioDeviceModuleCustomizer</code>. react-native-webrtc has an equivalent flag.
          flutter-webrtc did not. The production bug was also an API gap.
        </p>
      </section>

      <section>
        <h2>The configuration change</h2>
        <p>
          <code>androidUseHardwareAudioProcessing</code> defaults to <code>true</code>, matching
          previous behaviour. Set to <code>false</code>, <code>JavaAudioDeviceModule</code> is built
          with the two hardware-effect flags off. Capture source, channel count and the rest of the
          voice path stay the same.
        </p>
        <pre>
          <code>{`await WebRTC.initialize(options: {
  'androidUseHardwareAudioProcessing': false,
});`}</code>
        </pre>
        <CodeExcerpt
          caption={pr.excerptCaption}
          code={pr.excerpt}
          annotations={[
            { label: "Bug", text: pr.bug },
            { label: "Change", text: pr.change },
            { label: "Outcome", text: pr.outcome },
          ]}
        />
      </section>

      <section>
        <h2>ERLE, not “echo reduced by 9 dB”</h2>
        <p>
          Echo Return Loss Enhancement is how much the canceller improved the echo return loss. A
          jump from 0.2 dB to 9+ dB means the software path actually removed echo energy; it does
          not mean the room got 9 dB quieter in some informal sense. Using the measured quantity
          keeps the claim auditable.
        </p>
        <p>
          Merged as <External href={pr.url}>flutter-webrtc #{pr.number}</External> on 6 July 2026,
          listed in the 1.6.0 changelog. Eight CI checks passed, including Android. Existing apps
          that never set the flag keep the old path.
        </p>
        <p>
          I did not find this alone. I led the developers testing with me, and we kept asking for
          more device coverage until an older phone reproduced it reliably. You cannot make a
          foolproof audio stack; you can refuse to stop at the happy path. More on that ownership in{" "}
          <Link href="/notes/owning-realtime">Owning real-time communication</Link>.
        </p>
      </section>

      <p className="story-back">
        <Link href="/notes">← All notes</Link>
        {" · "}
        <Link href="/work/circle">Circle case study</Link>
      </p>
    </main>
  );
}
