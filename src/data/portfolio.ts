import type {
  Contribution,
  Focus,
  Job,
  Note,
  Outcome,
  ProudItem,
  StackGroup,
} from "@/types/portfolio";

export const NAME = "Yash Yadav";
export const EMAIL = "tooyashyadav@gmail.com";
export const PHONE = "+91 84332 27036";
export const PHONE_HREF = "tel:+918433227036";
export const GITHUB_URL = "https://github.com/yashyadav-create";
export const LINKEDIN_URL = "https://www.linkedin.com/in/yash-yadav-9510a8190";
export const RESUME_URL = "/Yash_Yadav_Resume.pdf";
export const CERT_URL = "/oracle-ai-foundations.pdf";
export const CERT_IMAGE = "/oracle-cert.jpg";

export const CALLSCOPE_LIVE = "https://callscope-eight.vercel.app";
export const CALLSCOPE_SRC = "https://github.com/eccentricyash/callscope";
export const PR_REVIEWER_LIVE = "https://ai-pr-reviewer-vert.vercel.app";
export const PR_REVIEWER_SRC = "https://github.com/eccentricyash/ai-pr-reviewer";

export const WEBRTC_STARS = "4.5K";

export const outcomes: Outcome[] = [
  {
    value: "3",
    unit: "platforms",
    label: "Cross-platform screen sharing — Android, Windows, macOS",
  },
  {
    value: "2",
    unit: "merged PRs",
    label: "Contributions to flutter-webrtc",
  },
  {
    value: "0.2 → 9+",
    unit: "dB ERLE",
    label: "Production echo cancellation improvement",
  },
  {
    value: "70%",
    unit: "less testing",
    label: "Manual regression effort at Crio.do",
  },
];

export const heroStack = ["Flutter", "WebRTC", "Python", "TypeScript", "FastAPI"];

export const focuses: Focus[] = [
  {
    title: "Real-time systems",
    text: "Voice, video, screen sharing, and the native audio path underneath.",
  },
  {
    title: "Backend engineering",
    text: "APIs, event delivery, and session state that have to stay in sync across devices.",
  },
  {
    title: "Developer tools & AI",
    text: "Analytics pipelines and structured AI reviews that engineers can actually use.",
  },
];

export const circleStack = [
  "Flutter",
  "Python",
  "FastAPI",
  "WebRTC",
  "LiveKit",
  "Supabase",
  "PostgreSQL",
  "AWS",
];

export const circleMetrics = [
  { value: "3", label: "Client platforms" },
  { value: "11–16", label: "Android versions on real devices" },
  { value: "1080p", label: "Adaptive screen share" },
  { value: "0.2 → 9+ dB", label: "Measured ERLE" },
];

export const callscopeMetrics = [
  { value: "6.4K", label: "Synthetic sessions" },
  { value: "26K", label: "Generated events" },
  { value: "90", label: "Days represented" },
  { value: "8", label: "Core dashboard KPIs" },
];

export const reviewerMetrics = [
  { value: "80 KB", label: "Whole-file truncation limit" },
  { value: "Zod", label: "Schema-enforced Gemini JSON" },
  { value: "2 layers", label: "Deterministic parse + AI review" },
];

export const contributions: Contribution[] = [
  {
    repo: "flutter-webrtc/flutter-webrtc",
    number: 1990,
    title: "Preventing macOS crashes during screen sharing",
    prTitle: "fix(macos): use CoreAudio ADM to prevent screen share crash",
    url: "https://github.com/flutter-webrtc/flutter-webrtc/pull/1990",
    merged: "Merged 30 January 2026",
    shipped: "Shipped in flutter-webrtc v1.3.1",
    note: "Root-caused an AVAudioEngine sample-rate assertion when toggling the microphone during screen sharing with system audio. Switched macOS to CoreAudio ADM and added a defensive event-sink null check.",
    bug: "AVAudioIONodeImpl::SetOutputFormat crashed because format.sampleRate != hwFormat.sampleRate once screen-share audio and the microphone were both live.",
    change: "Initialize the peer connection factory with CoreAudio ADM (type 0) instead of RTCAudioDeviceModuleTypeAudioEngine, and skip postEvent when the sink is nil.",
    outcome: "Mic toggle during screen share with system audio no longer crashes. Eight CI checks passed; merged by the flutter-webrtc maintainer.",
    excerptCaption: "common/darwin/Classes/FlutterWebRTCPlugin.m",
    excerpt: `void postEvent(FlutterEventSink _Nullable sink, id _Nullable event) {
    if (sink == nil) {
        NSLog(@"postEvent: sink is nil, skipping event dispatch");
        return;
    }
    // ...
}

// Use CoreAudio ADM (value 0) instead of AVAudioEngine.
_peerConnectionFactory =
    [[RTCPeerConnectionFactory alloc] initWithAudioDeviceModuleType:0
                                              bypassVoiceProcessing:bypassVoiceProcessing
                                                     encoderFactory:simulcastFactory
                                                     decoderFactory:decoderFactory
                                              audioProcessingModule:_audioManager.audioProcessingModule];`,
  },
  {
    repo: "flutter-webrtc/flutter-webrtc",
    number: 2104,
    title: "Giving developers control over hardware echo cancellation",
    prTitle: "Android: option to disable built-in hardware AEC/NS",
    url: "https://github.com/flutter-webrtc/flutter-webrtc/pull/2104",
    merged: "Merged 6 July 2026",
    shipped: "Shipped in flutter-webrtc v1.6.0",
    note: "Added androidUseHardwareAudioProcessing so developers can disable Android hardware AEC/NS while keeping a normal capture path, letting WebRTC software APM handle echo. Tested on a Realme device.",
    bug: "On some Android devices the platform AcousticEchoCanceler occupies the path, reports that it is working, and barely moves ERLE — AEC3 never gets a clean shot at the signal.",
    change: "New init option, default true. When false, JavaAudioDeviceModule turns hardware AEC/NS off without switching to raw AudioSource.MIC or forcing stereo.",
    outcome: "On the failing Realme earpiece, measured ERLE went from 0.2 dB to over 9 dB. Existing apps stay unchanged unless they opt in.",
    excerptCaption: "android/.../MethodCallHandlerImpl.java",
    excerpt: `boolean androidUseHardwareAudioProcessing = true;
if (options.get("androidUseHardwareAudioProcessing") != null) {
  androidUseHardwareAudioProcessing =
      (boolean) options.get("androidUseHardwareAudioProcessing");
}

boolean useHardwareAudioProcessing =
    androidUseHardwareAudioProcessing
        && Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q;

audioDeviceModuleBuilder
    .setUseHardwareAcousticEchoCanceler(useHardwareAudioProcessing);`,
  },
];

export const ossSummary = [
  { value: "2", label: "Merged PRs in flutter-webrtc" },
  { value: "8", label: "CI checks passed on each PR" },
  { value: "2", label: "Platform-specific native fixes" },
  { value: WEBRTC_STARS, label: "Stars on the upstream library" },
];

export const jobs: Job[] = [
  {
    company: "Colligence Research",
    companyUrl: "https://colligence.in/",
    role: "Software Engineer",
    period: "February 2025 – July 2026",
    text: "Owned Circle's real-time communication platform end to end — clients, backend, and production audio. Led the developers working with me on it, and took short initial requirements through device testing across Android 11–16, web, macOS and Windows.",
    href: "/work/circle",
    hrefLabel: "Read the Circle case study",
  },
  {
    company: "Crio.do",
    companyUrl: "https://www.crio.do/",
    role: "Project Engineer",
    period: "December 2023 – January 2025",
    text: "Designed two full-stack learning sprints, cut manual regression testing by 70% with Cypress, and wrote a debugging guide covering 300+ recurring incidents (~7 hours/week estimated team time saved).",
  },
];

export const notes: Note[] = [
  {
    slug: "owning-realtime",
    index: "01",
    title: "Owning real-time communication — and learning it the hard way",
    difficulty: "Product ownership",
    dek: "Short requirements, real devices from Android 16 down to 11, and leading the people who helped me grind every platform.",
  },
  {
    slug: "macos-audio-crash",
    index: "02",
    title: "Debugging a macOS audio crash inside flutter-webrtc",
    difficulty: "Native audio engineering",
    dek: "A test case we missed until macOS, then a sample-rate crash that only showed up once I opened the native WebRTC stack.",
  },
  {
    slug: "hardware-aec-vs-apm",
    index: "03",
    title: "Hardware AEC vs software APM: investigating echo on Android",
    difficulty: "Real-time audio debugging",
    dek: "Older phones had weaker noise-cancellation hardware. We found it by testing Android 16 down to 11, then switched those devices to WebRTC AEC3.",
  },
  {
    slug: "rtc-analytics-pipeline",
    index: "04",
    title: "Designing an analytics pipeline for real-time communication",
    difficulty: "Backend and data engineering",
    dek: "After owning Circle, I wanted a dashboard that asked the same questions we asked in testing: are people using it, and what is breaking?",
  },
];

export const proud: ProudItem[] = [
  {
    title: "Oracle Cloud Certified",
    text: "OCI 2025 AI Foundations Associate.",
  },
  {
    title: "Quality Expert at Crio.do",
    text: "Recognized for project quality and coding standards.",
  },
  {
    title: "GDSC Technical Lead",
    text: "Led technical initiatives through Google's Developer Student Club.",
  },
  {
    title: "TEDx Organizer",
    text: "Helped organize an event for 150+ attendees and secured $2,000 in sponsorships.",
  },
];

export const stackGroups: StackGroup[] = [
  { label: "Languages", items: ["Python", "TypeScript", "Dart", "SQL"] },
  { label: "Real-time", items: ["Flutter", "WebRTC", "LiveKit"] },
  { label: "Backend", items: ["FastAPI", "PostgreSQL", "Supabase"] },
  { label: "Product", items: ["Next.js", "React", "Zod"] },
  { label: "Ops & quality", items: ["AWS", "Grafana", "Cypress"] },
];
