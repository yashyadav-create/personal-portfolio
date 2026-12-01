import type { Metadata } from "next";
import Link from "next/link";

import CodeExcerpt from "@/components/CodeExcerpt";
import External from "@/components/External";
import { contributions } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Debugging a macOS audio crash inside flutter-webrtc",
  description:
    "How an AVAudioEngine sample-rate assertion during screen share with system audio was traced to the macOS audio device module, and why CoreAudio ADM fixed it.",
};

const pr = contributions[0];

export default function MacosNote() {
  return (
    <main id="main" tabIndex={-1} className="story">
      <p className="kicker">
        <Link href="/notes">Engineering notes</Link>
        <span aria-hidden="true"> / </span>
        02 · Native audio engineering
      </p>
      <h1>Debugging a macOS audio crash inside flutter-webrtc</h1>
      <p className="story-lead">
        Toggling the microphone during screen share with system audio crashed Circle on macOS. We
        only found it because we treated macOS as its own test surface, not as “the Flutter build
        but on a laptop.” The stack pointed into WebRTC&apos;s AVAudioEngine audio device module,
        not into application Dart.
      </p>

      <section>
        <h2>The assertion</h2>
        <p>
          The crash was not a Flutter exception. It was an AVAudioEngine invariant:
        </p>
        <pre>
          <code>{`AVAudioIONodeImpl::SetOutputFormat:
required condition is false:
format.sampleRate == hwFormat.sampleRate`}</code>
        </pre>
        <p>
          Reproduction: start screen share with system audio on macOS, then toggle the microphone.
          AVAudioEngine was being asked to keep two live sources — loopback of display audio and
          the mic — and it failed when their formats disagreed with the hardware device.
        </p>
      </section>

      <section>
        <h2>Why AVAudioEngine was the wrong ADM here</h2>
        <p>
          flutter-webrtc initialized <code>RTCPeerConnectionFactory</code> with{" "}
          <code>RTCAudioDeviceModuleTypeAudioEngine</code>. That path is convenient for simple
          capture/render. It is brittle once screen-share audio is mixed in: AVAudioEngine wants a
          single graph format, and screen-share loopback often arrives at a different sample rate
          than the built-in mic.
        </p>
        <p>
          CoreAudio&apos;s Audio Device Module (type <code>0</code>) is the older, lower-level
          path. It can keep multiple IO devices alive without forcing them through one AVAudioEngine
          graph. Native WebRTC already supports it; flutter-webrtc just was not selecting it on
          macOS.
        </p>
      </section>

      <section>
        <h2>The fix</h2>
        <p>
          Two changes, both in the Darwin plugin. First, construct the factory with CoreAudio ADM.
          Second, make <code>postEvent</code> tolerate a nil event sink — during rapid screen-share
          start/stop the Flutter event channel can already be gone, and posting into it is a second
          crash waiting to happen.
        </p>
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
        <h2>What shipped</h2>
        <p>
          Confirmed on macOS: screen share with audio, mic on and off, no crash, mic audio still
          present. The change merged as{" "}
          <External href={pr.url}>flutter-webrtc #{pr.number}</External> on 30 January 2026 and
          shipped in v1.3.1. Eight CI checks passed, including the macOS build.
        </p>
        <p>
          The lesson I keep: when a real-time client crashes, read the native assertion before
          touching Dart. The application was doing something reasonable; the audio device module
          underneath it was not. This is also why I spent time inside the flutter-webrtc repository
          instead of stopping at “the plugin crashed.” If I owned the product, I needed to own the
          native path.
        </p>
        <p>
          We missed this case on the first pass. Reality is you cannot write a 100% bulletproof
          matrix. A teammate toggling the mic while sharing a window is a normal meeting, and it
          still was not in our first checklist. Grinding macOS as its own platform is how it
          surfaced. I wrote more about that ownership in{" "}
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
