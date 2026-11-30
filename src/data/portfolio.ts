import type {
  Contribution,
  Experience,
  Highlight,
  Project,
  SocialLink,
  StackGroup,
  Stat,
} from "@/types/portfolio";

export const NAME = "Yash Yadav";
export const EMAIL = "tooyashyadav@gmail.com";
export const PHONE = "+91 84332 27036";
export const PHONE_HREF = "tel:+918433227036";
export const GITHUB_URL = "https://github.com/eccentricyash";
export const LINKEDIN_URL = "https://www.linkedin.com/in/yash-yadav-9510a8190";
export const RESUME_URL = "/Yash_Yadav_Resume.pdf";
export const CERT_URL = "/oracle-ai-foundations.pdf";

export const stats: Stat[] = [
  { value: "~3 yrs", label: "shipping production apps" },
  { value: "2", label: "merged PRs to flutter-webrtc (4.4k★)" },
  { value: "9+ dB", label: "echo reduction in production" },
  { value: "70%", label: "less manual regression testing" },
];

export const about: string[] = [
  "A lot of what I know comes from production calls: diagnosing a failing echo canceller, switching to software AEC, then sending the fix upstream so other teams do not hit it too.",
  "Full-stack engineer with about three years building production apps in Python (FastAPI), React, REST APIs, AWS and CI/CD. Strong in real-time systems, debugging, testing, monitoring and GenAI/LLM.",
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Resume", href: RESUME_URL },
];

export const projects: Project[] = [
  {
    title: "CallScope",
    description:
      "RTC analytics dashboard for voice calls, meets and screen shares. Eight KPIs — connect rate, ring-to-accept latency, abnormal-end rate — derived from 25K+ session-lifecycle events with SQL CTE pivots.",
    problem:
      "Call logs show volume. They do not show whether people connected, how long the ring took, or why a session died.",
    built:
      "Event-sourced SQLite store, Zod-validated ingest, and 17 known-answer tests that prove every metric against hand-computed truth. Surfaces reliability regressions by tracking abnormal endings and reconnect spikes.",
    image: "/callscope.png",
    repoLink: "https://github.com/eccentricyash/callscope",
    techStack: ["Next.js", "TypeScript", "SQLite", "Recharts", "Vercel"],
  },
  {
    title: "AI PR Reviewer",
    description:
      "Paste a git diff or a public GitHub PR URL. Get a structured review: score, bugs, security, performance, and suggested fixes.",
    problem:
      "LLM reviews fall apart when the model returns free-text JSON, or when a comment in the diff tries to jailbreak the prompt.",
    built:
      "Hybrid pipeline: deterministic diff parsing plus Gemini analysis. One Zod schema is compiled into an API-enforced response schema so output is always valid. Prompt-injection defenses, 80KB whole-file truncation, retries on transient failures.",
    image: "/pr-reviewer.png",
    repoLink: "https://github.com/eccentricyash/ai-pr-reviewer",
    techStack: ["Next.js", "TypeScript", "Gemini API", "Zod", "Tailwind", "Vercel"],
  },
];

export const contributions: Contribution[] = [
  {
    repo: "flutter-webrtc/flutter-webrtc",
    number: 1990,
    title: "fix(macos): use CoreAudio ADM to prevent screen share crash",
    url: "https://github.com/flutter-webrtc/flutter-webrtc/pull/1990",
    note: "Shipped in v1.3.1. Stops a macOS crash when toggling the mic during screen share with system audio.",
  },
  {
    repo: "flutter-webrtc/flutter-webrtc",
    number: 2104,
    title: "Android: option to disable built-in hardware AEC/NS",
    url: "https://github.com/flutter-webrtc/flutter-webrtc/pull/2104",
    note: "Lets the WebRTC software APM run instead of a leaky hardware echo canceller. Echo in production dropped from 0.2 dB to 9+ dB.",
  },
];

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Colligence Research",
    companyUrl: "https://colligence.in/",
    period: "Feb 2025 – Jul 2026",
    about:
      "Real-time communications platform: voice, video, meet and screen share on WebRTC, with a Python call backend.",
    points: [
      "Built screen sharing for Android, Windows and macOS with network-adaptive video quality, up to 1080p.",
      "Built and maintained the Python (FastAPI) call backend on Supabase: dual-channel call alerts so none are missed, plus multi-device sync.",
      "Eliminated call echo in production: diagnosed a failing built-in echo canceller, switched to a software one (echo reduction 0.2 → 9+ dB) and upstreamed the fix to flutter-webrtc (merged).",
      "Built REST APIs on Supabase (PostgreSQL); worked with DevOps to deploy on AWS with CI/CD.",
      "Monitored Meet and Screen Share via Grafana and logs, fixing errors; reviewed code for 2–3 teammates.",
      "Ran the backend as a single codebase for faster delivery, structured to split into microservices as usage grows.",
    ],
  },
  {
    role: "Project Engineer",
    company: "Crio.do",
    companyUrl: "https://www.crio.do/",
    period: "Dec 2023 – Jan 2025",
    about:
      "Project-based learning platform that trains developers through work-like full-stack sprints.",
    points: [
      "Designed and integrated two full-stack sprints into the fellowship curriculum, covering backend API development with Node.js and frontend implementation and validation with React.",
      "Cut manual regression testing by 70% by architecting an end-to-end Cypress framework for React apps across domains.",
      "Wrote a debugging guide the whole engineering team adopted, covering 300+ recurring user-reported incidents and cutting error-resolution time by about 7 hours per week.",
    ],
  },
];

export const highlights: Highlight[] = [
  {
    title: "B.Tech. Electronics and Communication",
    text: "ABES Engineering College, Ghaziabad. July 2019 – July 2023. Courses: data structures, algorithms, networking, databases, robotics.",
  },
  {
    title: "Oracle Cloud certified",
    text: "OCI 2025 AI Foundations Associate. Awarded 24 Oct 2025, valid until 24 Oct 2027.",
  },
  {
    title: "Quality Expert at Crio.do",
    text: "Awarded for project quality and coding standards.",
  },
  {
    title: "GDSC Technical Lead",
    text: "Led college-wide technical initiatives as Technical Lead of the Google Developer Student Club.",
  },
  {
    title: "TEDx for 150+ attendees",
    text: "Spearheaded a TEDx event and secured $2,000 in university and local sponsorships.",
  },
];

export const stack: StackGroup[] = [
  {
    label: "Languages",
    items: ["Python", "JavaScript (ES6+)", "TypeScript", "Java", "Dart", "C++", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Redux Toolkit", "Next.js", "Flutter", "Tailwind CSS", "GSAP"],
  },
  {
    label: "Backend / realtime",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Zod", "WebSockets", "WebRTC", "LiveKit"],
  },
  {
    label: "Cloud / DevOps",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD (GitHub Actions)", "Git", "Linux"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    label: "QA / monitoring",
    items: ["Cypress", "automated testing", "code review", "debugging", "Grafana", "logging"],
  },
  {
    label: "AI / LLM",
    items: ["Gemini API", "LLM integration", "structured outputs (JSON Schema)", "prompt design"],
  },
];
