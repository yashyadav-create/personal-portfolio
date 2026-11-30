import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { CircleArchitecture, ErleChart } from "@/components/CircleVisuals";
import {
  CERT_IMAGE,
  CERT_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAME,
  RESUME_URL,
  circleStack,
  compactStack,
  contributions,
  focuses,
  jobs,
  outcomes,
  proud,
} from "@/data/portfolio";

function External({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Software Engineer · Full-stack · Real-time Systems</p>
          <h1 className="hero-title">Building software that works beyond the happy path.</h1>
          <p className="hero-lead">
            I build products that work in the real world. Especially when things get complicated.
          </p>
          <p className="hero-body">
            From real-time communication systems and backend infrastructure to developer tools and
            AI-powered applications, I enjoy taking ideas from architecture to production — and
            solving the problems that show up along the way.
          </p>
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            Currently exploring full-time Software Engineering opportunities in India and remotely.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button button--primary">
              Explore my work
            </a>
            <a href="#contact" className="button">
              Get in touch
            </a>
          </div>
          <ul className="hero-links">
            <li>
              <External href={GITHUB_URL}>GitHub</External>
            </li>
            <li>
              <External href={LINKEDIN_URL}>LinkedIn</External>
            </li>
            <li>
              <External href={RESUME_URL}>Resume</External>
            </li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="hero-portrait">
            <Image
              src="/portrait.jpg"
              alt={`${NAME}, professional headshot`}
              width={840}
              height={840}
              priority
              sizes="(min-width: 900px) 320px, 96px"
            />
          </div>
        </div>
      </section>

      <section className="outcomes" aria-labelledby="outcomes-title">
        <header className="section-head">
          <h2 id="outcomes-title" className="section-title">
            Engineering, measured in outcomes.
          </h2>
          <p className="section-dek">Not just things I&apos;ve built, but problems I&apos;ve helped solve.</p>
        </header>
        <ul className="outcome-grid">
          {outcomes.map((item) => (
            <li key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="focus-title">
        <header className="section-head">
          <h2 id="focus-title" className="section-title">
            What I&apos;ve been working on
          </h2>
          <p className="section-dek">
            I enjoy working across the stack, but I&apos;m particularly drawn to systems where
            reliability, performance and user experience meet.
          </p>
        </header>
        <ul className="focus-grid">
          {focuses.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <header className="section-head">
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <p className="section-dek">A few things I&apos;ve built, broken, debugged and improved.</p>
        </header>

        <article className="case">
          <p className="case-index">01 — Circle</p>
          <div className="case-grid">
            <div className="case-copy">
              <h3 className="case-title">Making real-time communication work across devices.</h3>
              <p>
                At Colligence Research, I worked on a real-time communication platform supporting
                voice, video, meetings and screen sharing.
              </p>
              <p>My work spanned the application and backend layers:</p>
              <ul className="case-points">
                <li>Built cross-platform screen-sharing with adaptive video quality up to 1080p.</li>
                <li>Developed call-related backend functionality using Python, FastAPI and Supabase.</li>
                <li>Implemented dual-channel call notifications and multi-device synchronization.</li>
                <li>Investigated production issues using logs and Grafana.</li>
                <li>Worked on deployment and CI/CD with the DevOps team.</li>
              </ul>
              <p>
                One particularly interesting challenge was an echo issue that the built-in hardware
                audio processing couldn&apos;t resolve. I traced the problem, enabled software-based
                acoustic echo cancellation and improved measured Echo Return Loss Enhancement from
                0.2 dB to over 9 dB.
              </p>
              <p>The fix was subsequently contributed upstream to flutter-webrtc.</p>
              <ul className="chips">
                {circleStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <p className="case-links">
                <Link href="/work/circle">Read the engineering story</Link>
                <a href="#open-source">Open source contributions</a>
              </p>
            </div>
            <div className="case-visuals">
              <CircleArchitecture />
              <ErleChart />
            </div>
          </div>
        </article>

        <article className="case">
          <p className="case-index">02 — CallScope</p>
          <div className="case-grid">
            <div className="case-copy">
              <h3 className="case-title">Turning real-time communication events into actionable insights.</h3>
              <p>
                CallScope is an RTC analytics dashboard built to understand what&apos;s happening
                across voice calls, meetings and screen-sharing sessions.
              </p>
              <p>
                Rather than looking at individual calls, I wanted the bigger picture: connection
                success, time to accept, abnormal terminations and overall session health.
              </p>
              <p>
                The pipeline transforms more than 25,000 session lifecycle events into eight KPIs
                using SQL CTEs and pivot-based aggregation, with a Zod-validated ingest API and 17
                known-answer tests against hand-computed truth.
              </p>
              <ul className="chips">
                <li>Next.js</li>
                <li>TypeScript</li>
                <li>SQLite</li>
                <li>Recharts</li>
                <li>Vercel</li>
              </ul>
              <p className="case-links">
                <External href="https://github.com/eccentricyash/callscope">View source code</External>
              </p>
            </div>
            <div className="case-visuals">
              <div className="browser">
                <Image
                  src="/callscope.png"
                  alt="CallScope dashboard showing active users, sessions, time in sessions and per-day charts"
                  width={1200}
                  height={750}
                  sizes="(min-width: 900px) 480px, 100vw"
                />
              </div>
            </div>
          </div>
        </article>

        <article className="case">
          <p className="case-index">03 — AI PR Reviewer</p>
          <div className="case-grid">
            <div className="case-copy">
              <h3 className="case-title">A second pair of eyes for every pull request.</h3>
              <p>
                Code reviews are essential, but identifying bugs, security concerns and performance
                issues takes time.
              </p>
              <p>
                I built an AI-powered tool that accepts a Git diff or public GitHub pull request and
                returns a structured review covering potential bugs, security risks, performance
                issues and suggested fixes.
              </p>
              <p>
                The focus was on making AI output useful to developers rather than generating another
                generic block of text: one Zod schema compiled into an API-enforced response schema,
                prompt-injection defenses, and whole-file truncation at 80KB.
              </p>
              <ul className="chips">
                <li>Next.js</li>
                <li>TypeScript</li>
                <li>Gemini API</li>
                <li>Zod</li>
                <li>Tailwind CSS</li>
                <li>Vercel</li>
              </ul>
              <p className="case-links">
                <External href="https://github.com/eccentricyash/ai-pr-reviewer">View source code</External>
              </p>
            </div>
            <div className="case-visuals">
              <div className="browser">
                <Image
                  src="/pr-reviewer.png"
                  alt="AI PR Reviewer input screen with a pasted git diff"
                  width={1200}
                  height={750}
                  sizes="(min-width: 900px) 480px, 100vw"
                />
              </div>
            </div>
          </div>
        </article>
      </section>

      <section id="open-source" className="section" aria-labelledby="oss-title">
        <header className="section-head">
          <h2 id="oss-title" className="section-title">
            Open source
          </h2>
          <p className="section-dek">I don&apos;t just use open-source software. I contribute to it.</p>
        </header>
        <p className="oss-lead">
          Some of my most interesting engineering work has happened while investigating issues deep
          inside the WebRTC stack.
        </p>
        <ul className="oss-grid">
          {contributions.map((pr) => (
            <li key={pr.url}>
              <External href={pr.url} className="oss-card">
                <p className="oss-meta">
                  <span className="merged-pill">Merged</span>
                  {pr.repo} #{pr.number}
                </p>
                <h3>{pr.title}</h3>
                <p>{pr.note}</p>
                <p className="oss-shipped">{pr.shipped}</p>
                <span className="oss-cta">View pull request ↗</span>
              </External>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="section" aria-labelledby="about-title">
        <header className="section-head">
          <h2 id="about-title" className="section-title">
            Where I&apos;ve worked
          </h2>
        </header>
        <ol className="timeline">
          {jobs.map((job) => (
            <li key={job.company}>
              <p className="timeline-when">{job.period}</p>
              <div>
                <h3>
                  <External href={job.companyUrl}>{job.company}</External>
                  <span>
                    {" "}
                    · {job.role}
                  </span>
                </h3>
                <p>{job.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="beyond">
          <h3>Beyond the code</h3>
          <p>
            I&apos;m a Computer Science and technology enthusiast with a B.Tech. in Electronics and
            Communication Engineering from ABES Engineering College.
          </p>
          <p>A few things I&apos;m proud of outside my day-to-day engineering work:</p>
          <ul className="proud">
            {proud.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <p>
            I enjoy understanding how things work under the hood, contributing to open source and
            experimenting with new technologies.
          </p>
          <External href={CERT_URL} className="cert">
            <Image
              src={CERT_IMAGE}
              alt="Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate certificate for Yash Yadav"
              width={1584}
              height={1224}
              sizes="(min-width: 900px) 520px, 100vw"
            />
          </External>
        </div>

        <ul className="chips chips--stack" aria-label="Technologies">
          {compactStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <header className="section-head">
          <h2 id="contact-title" className="section-title">
            Have something interesting to build?
          </h2>
        </header>
        <p>
          I&apos;m always interested in conversations about engineering, products, distributed
          systems and opportunities to build meaningful software.
        </p>
        <p>
          If you&apos;re building something interesting, working on a difficult technical problem or
          looking for an engineer who enjoys owning problems end to end, let&apos;s talk.
        </p>
        <div className="contact-actions">
          <a className="button button--primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <External href={GITHUB_URL} className="button">
            GitHub
          </External>
          <External href={LINKEDIN_URL} className="button">
            LinkedIn
          </External>
          <External href={RESUME_URL} className="button">
            Download resume
          </External>
        </div>
        <p className="contact-sub">Based in India · Open to remote opportunities</p>
      </section>
    </main>
  );
}
