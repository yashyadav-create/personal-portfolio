export const NAME = "Yash Yadav";
export const EMAIL = "tooyashyadav@gmail.com";
export const PHONE = "+91 84332 27036";
export const PHONE_HREF = "tel:+918433227036";
export const GITHUB_URL = "https://github.com/eccentricyash";
export const LINKEDIN_URL = "https://www.linkedin.com/in/yash-yadav-9510a8190";
export const RESUME_URL = "/Yash_Yadav_Resume.pdf";
export const CERT_URL = "/oracle-ai-foundations.pdf";
export const CERT_IMAGE = "/oracle-cert.jpg";

export const outcomes = [
  {
    value: "~3 years",
    label: "Building and shipping production software",
  },
  {
    value: "2 merged PRs",
    label: "Contributions to flutter-webrtc (4.4k★)",
  },
  {
    value: "0.2 → 9+ dB",
    label: "Echo Return Loss Enhancement in production",
  },
  {
    value: "70% less",
    label: "Manual regression testing effort at Crio.do",
  },
];

export const focuses = [
  {
    title: "Real-time systems",
    text: "Voice, video, screen sharing and the infrastructure behind them. I've worked with WebRTC, LiveKit, Flutter and backend systems to make communication reliable across devices.",
  },
  {
    title: "Backend engineering",
    text: "Designing APIs, managing application state, handling event delivery and building backend systems that can evolve as products grow.",
  },
  {
    title: "Developer tools & AI",
    text: "Building tools that make engineering workflows better — from analytics dashboards to AI-powered code review systems.",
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

export const contributions = [
  {
    repo: "flutter-webrtc/flutter-webrtc",
    number: 1990,
    title: "Preventing macOS crashes during screen sharing",
    prTitle: "fix(macos): use CoreAudio ADM to prevent screen share crash",
    url: "https://github.com/flutter-webrtc/flutter-webrtc/pull/1990",
    shipped: "Shipped in flutter-webrtc v1.3.1",
    note: "Fixed a macOS crash triggered when toggling the microphone during screen sharing with system audio by using CoreAudio's Audio Device Module.",
  },
  {
    repo: "flutter-webrtc/flutter-webrtc",
    number: 2104,
    title: "Giving developers control over hardware echo cancellation",
    prTitle: "Android: option to disable built-in hardware AEC/NS",
    url: "https://github.com/flutter-webrtc/flutter-webrtc/pull/2104",
    shipped: "Merged July 2026",
    note: "Added an Android option to disable built-in hardware AEC/NS, allowing WebRTC's software Audio Processing Module to handle echo cancellation instead. This helped resolve a production audio issue and improve ERLE from 0.2 to over 9 dB.",
  },
];

export const jobs = [
  {
    company: "Colligence Research",
    companyUrl: "https://colligence.in/",
    role: "Software Engineer",
    period: "February 2025 – July 2026",
    text: "Worked on Circle, a real-time communication product. My responsibilities spanned Flutter application development, WebRTC, Python backend engineering, production debugging and infrastructure collaboration.",
  },
  {
    company: "Crio.do",
    companyUrl: "https://www.crio.do/",
    role: "Project Engineer",
    period: "December 2023 – January 2025",
    text: "Worked on developer education and engineering quality. Designed full-stack learning sprints, built an end-to-end Cypress regression framework that reduced manual testing effort by 70%, and created an internal debugging guide covering more than 300 recurring incidents.",
  },
];

export const proud = [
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

export const compactStack = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "Flutter",
  "WebRTC",
  "LiveKit",
  "PostgreSQL",
  "AWS",
  "Gemini",
  "Cypress",
];
