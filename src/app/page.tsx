import Image from "next/image";
import Link from "next/link";

import { CircleArchitecture, ErleChart } from "@/components/CircleVisuals";
import CodeExcerpt from "@/components/CodeExcerpt";
import External from "@/components/External";
import {
  CALLSCOPE_LIVE,
  CALLSCOPE_SRC,
  CERT_IMAGE,
  CERT_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAME,
  PR_REVIEWER_LIVE,
  PR_REVIEWER_SRC,
  RESUME_URL,
  WEBRTC_STARS,
  callscopeMetrics,
  circleMetrics,
  circleStack,
  contributions,
  focuses,
  heroStack,
  jobs,
  notes,
  ossSummary,
  outcomes,
  proud,
  reviewerMetrics,
  stackGroups,
} from "@/data/portfolio";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Full-stack software engineer · Real-time systems</p>
          <h1 className="hero-title">I build real-time products and the systems that keep them reliable.</h1>
          <p className="hero-body">
            I work across application development, backend infrastructure and real-time
            communication — taking products from implementation to production and solving the
            difficult problems in between.
          </p>
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            Nearly 3 years of experience · India / Remote · Open to opportunities
          </p>
          <ul className="chips chips--hero" aria-label="Primary stack">
            {heroStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a href="#work" className="button button--primary">
              Explore my work
              <span aria-hidden="true"> ↗</span>
            </a>
            <External href={RESUME_URL} className="button">
              Download resume
              <span aria-hidden="true"> ↗</span>
            </External>
          </div>
          <ul className="hero-links">
            <li>
              <External href={GITHUB_URL}>GitHub</External>
            </li>
            <li>
              <External href={LINKEDIN_URL}>LinkedIn</External>
            </li>
            <li>
              <a href="#contact">Get in touch</a>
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
            Selected engineering highlights
          </h2>
          <p className="section-dek">Four numbers a hiring manager can verify.</p>
        </header>
        <ul className="outcome-grid">
          {outcomes.map((item) => (
            <li key={item.label}>
              <strong>
                {item.value}
                {item.unit ? <span className="outcome-unit"> {item.unit}</span> : null}
              </strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--compact" aria-labelledby="focus-title">
        <header className="section-head">
          <h2 id="focus-title" className="section-title">
            Where I spend my time
          </h2>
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
          <p className="work-kicker">Building software that works beyond the happy path.</p>
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <p className="section-dek">
            A few things I&apos;ve built, broken, debugged and improved. Circle is the flagship.
          </p>
        </header>

        <article className="case">
          <p className="case-index">01 — Circle · Flagship</p>
          <div className="case-grid">
            <div className="case-copy">
              <h3 className="case-title">Making real-time communication work across devices.</h3>
              <p>
                Circle is a production communication product at Colligence Research: voice, video,
                meetings and screen sharing. I owned that real-time platform end to end, led the
                developers working with me on it, and took short initial requirements through real
                device testing from Android 16 down to 11, plus web, macOS and Windows. Deployment
                and CI on AWS were with DevOps.
              </p>
              <ul className="metric-row" aria-label="Circle metrics">
                {circleMetrics.map((item) => (
                  <li key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              <p>
                Older phones had weaker noise-cancellation hardware, so we switched those devices to
                WebRTC software AEC3. Measured Echo Return Loss Enhancement (ERLE) went from 0.2 dB
                to 9+ dB. The full story — ownership, architecture, the echo deep dive, and what I
                learned building it — is on the case-study page.
              </p>
              <ul className="chips">
                {circleStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <p className="case-links">
                <Link href="/work/circle">Read the engineering case study</Link>
                <Link href="/notes/owning-realtime">What I learned owning it</Link>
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
              <h3 className="case-title">Turning real-time communication events into insights.</h3>
              <p>
                Built an event-sourced RTC analytics dashboard using a{" "}
                <strong>synthetic dataset</strong> of 6,400 sessions and 26,000 lifecycle events
                across 90 days. Metrics are derived from raw events with SQL CTEs — not
                pre-computed — so a recruiter can clone, seed and inspect every number.
              </p>
              <p>
                Eight core KPIs answer two different questions: are users successfully using the
                communication product, and what is breaking when they try? Engagement on one side;
                connect success, abnormal ends, reconnects and ring→accept latency on the other.
              </p>
              <p className="synth-note">Synthetic dataset · 90 days · not production traffic</p>
              <ul className="metric-row" aria-label="CallScope metrics">
                {callscopeMetrics.map((item) => (
                  <li key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              <ul className="chips">
                <li>Next.js</li>
                <li>TypeScript</li>
                <li>SQLite</li>
                <li>Recharts</li>
                <li>Vercel</li>
              </ul>
              <p className="case-links">
                <External href={CALLSCOPE_LIVE}>Explore live demo</External>
                <External href={CALLSCOPE_SRC}>View source code</External>
                <Link href="/notes/rtc-analytics-pipeline">Read the pipeline note</Link>
              </p>
            </div>
            <div className="case-visuals">
              <External href={CALLSCOPE_LIVE} className="browser">
                <Image
                  src="/callscope.png"
                  alt="CallScope dashboard showing active users, sessions, time in sessions and per-day charts over synthetic telemetry"
                  width={1200}
                  height={750}
                  sizes="(min-width: 900px) 480px, 100vw"
                />
              </External>
            </div>
          </div>
        </article>

        <article className="case">
          <p className="case-index">03 — AI PR Reviewer</p>
          <div className="case-grid">
            <div className="case-copy">
              <h3 className="case-title">A second pair of eyes for every pull request.</h3>
              <p>
                Paste a Git diff or a public GitHub pull request URL. The tool returns a structured
                review — bugs, security, performance, maintainability — as typed JSON, not a blob of
                prose.
              </p>
              <p>The interesting part is not calling Gemini. It is making the output usable:</p>
              <ul className="case-points">
                <li>Deterministic diff parsing for files, line counts and new TODO/FIXME comments.</li>
                <li>One Zod schema compiled into Gemini&apos;s response schema and re-validated on return.</li>
                <li>Diff treated as untrusted data — prompt-injection comments get reviewed, not obeyed.</li>
                <li>Diffs over 80 KB are cut at file boundaries; skipped files are listed, never silently dropped.</li>
                <li>Typed errors and one automatic retry on transient 429/503.</li>
              </ul>
              <ul className="metric-row" aria-label="AI PR Reviewer metrics">
                {reviewerMetrics.map((item) => (
                  <li key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              <ul className="chips">
                <li>Next.js</li>
                <li>TypeScript</li>
                <li>Gemini API</li>
                <li>Zod</li>
                <li>Tailwind CSS</li>
                <li>Vercel</li>
              </ul>
              <p className="case-links">
                <External href={PR_REVIEWER_LIVE}>Try the live demo</External>
                <External href={PR_REVIEWER_SRC}>View source code</External>
              </p>
            </div>
            <div className="case-visuals">
              <External href={PR_REVIEWER_LIVE} className="browser">
                <Image
                  src="/pr-reviewer.png"
                  alt="AI PR Reviewer input screen with a pasted git diff and a review-pr action"
                  width={1200}
                  height={750}
                  sizes="(min-width: 900px) 480px, 100vw"
                />
              </External>
            </div>
          </div>
        </article>
      </section>

      <section id="open-source" className="section" aria-labelledby="oss-title">
        <header className="section-head">
          <h2 id="oss-title" className="section-title">
            Open source
          </h2>
          <p className="section-dek">
            Contributed fixes to a {WEBRTC_STARS}-star WebRTC library, working on the native audio
            and device layers beneath Flutter.
          </p>
        </header>
        <ul className="oss-summary">
          {ossSummary.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
        <ul className="oss-grid">
          {contributions.map((pr) => (
            <li key={pr.url}>
              <article className="oss-card">
                <p className="oss-meta">
                  <span className="merged-pill">Merged upstream</span>
                  {pr.repo} #{pr.number}
                </p>
                <h3>{pr.title}</h3>
                <p>{pr.note}</p>
                <p className="oss-shipped">
                  {pr.merged} · {pr.shipped}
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
                <External href={pr.url} className="oss-cta">
                  Inspect the merged code ↗
                </External>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="notes" className="section" aria-labelledby="notes-title">
        <header className="section-head">
          <h2 id="notes-title" className="section-title">
            Engineering notes
          </h2>
          <p className="section-dek">
            What I learned owning Circle&apos;s real-time stack — testing it on real devices, leading
            the people who built it with me, and going into WebRTC when the happy path was not enough.
          </p>
        </header>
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
                  <span> · {job.role}</span>
                </h3>
                <p>{job.text}</p>
                {job.href ? (
                  <p className="timeline-link">
                    <Link href={job.href}>{job.hrefLabel}</Link>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <div className="beyond">
          <div>
            <h3>About</h3>
            <p>
              Software engineer with a background in Electronics and Communication Engineering from
              ABES Engineering College, interested in real-time systems, backend architecture and
              building reliable products.
            </p>
            <ul className="proud">
              {proud.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <External href={CERT_URL} className="cert">
            <Image
              src={CERT_IMAGE}
              alt="Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate certificate for Yash Yadav — opens the PDF"
              width={1584}
              height={1224}
              sizes="(min-width: 900px) 420px, 100vw"
            />
          </External>
        </div>

        <div className="stack-block" aria-label="Technology">
          {stackGroups.map((group) => (
            <div key={group.label}>
              <p className="stack-label">{group.label}</p>
              <ul className="chips">
                {group.items.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <header className="section-head">
          <h2 id="contact-title" className="section-title">
            Have something interesting to build?
          </h2>
        </header>
        <p>
          If you&apos;re building a real-time product, working on a difficult technical problem, or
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
