import type { Metadata } from "next";
import Link from "next/link";

import External from "@/components/External";
import { CALLSCOPE_LIVE, CALLSCOPE_SRC } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Designing an analytics pipeline for real-time communication",
  description:
    "How CallScope reconstructs RTC sessions from a synthetic event stream with SQL CTEs, splits KPIs into usage vs breakage, and proves the queries against a hand-built fixture.",
};

export default function PipelineNote() {
  return (
    <main id="main" tabIndex={-1} className="story">
      <p className="kicker">
        <Link href="/notes">Engineering notes</Link>
        <span aria-hidden="true"> / </span>
        04 · Backend and data engineering
      </p>
      <h1>Designing an analytics pipeline for real-time communication</h1>
      <p className="story-lead">
        After owning Circle, I wanted a dashboard that asked the same questions we asked in testing:
        are people actually using it, and what is breaking when they try? CallScope is that
        dashboard. The dataset is synthetic — 6,400 sessions, 26,000 events, 90 days — so every
        number is inspectable.
      </p>
      <p className="synth-note">Synthetic dataset · 90 days · not production traffic</p>

      <section>
        <h2>Store events, not metrics</h2>
        <p>
          The store is one append-only <code>events</code> table: session id, user, type, platform,
          timestamp, payload. Lifecycle looks like{" "}
          <code>initiated → ring_started → accepted → connected → reconnect* → ended</code>. Meets
          skip the ring path; they are joined, not rung.
        </p>
        <p>
          A SQL CTE pivots those events into one row per session. Every KPI is an aggregation over
          that relation. New metrics are new queries, not a schema migration or a backfill. That is
          the whole architecture:
        </p>
        <pre>
          <code>{`generator  →  events (SQLite)
                 ↓
         CTE: events → sessions
                 ↓
        GET /api/metrics  +  server-rendered tiles`}</code>
        </pre>
      </section>

      <section>
        <h2>Two questions, eight KPIs</h2>
        <p>
          Vanity session counts hide failure. The dashboard is split on purpose.
        </p>
        <p>
          <strong>Are people using it?</strong> Active users, connected minutes, sessions per day by
          type, median session length. Minutes catch the case where session count grows while each
          session gets shorter.
        </p>
        <p>
          <strong>What is breaking?</strong> Connect success rate, abnormal end rate, reconnects per
          100 sessions, median ring→accept. Ring outcomes split “no answer” from “missed
          (unreachable)” — one rang and was ignored, the other never rang. That second bucket is the
          silent-delivery bug.
        </p>
      </section>

      <section>
        <h2>How the output is validated</h2>
        <p>
          <code>npm test</code> runs two suites. Known-answer metric tests use a hand-built fixture
          of seven sessions whose connect rate, medians, outcome counts and histogram buckets can be
          computed on paper, then asserted against the real SQL, including time-window filtering.
          Ingest tests cover Zod acceptance and rejection on <code>POST /api/events</code>.
        </p>
        <p>
          I do not treat “17 tests” as the interesting number. The interesting number is that every
          dashboard tile has a fixture-backed expected value. The hosted demo is read-only: ingest
          returns 503 there by design so the seeded database cannot be corrupted.
        </p>
      </section>

      <section>
        <h2>What I would measure next</h2>
        <p>
          P95s next to medians — tail latency is where callers hang up. Reconnects per connected
          minute as a network-quality series. Anomaly flags when abnormal ends exceed a rolling
          baseline. None of those require a new table.
        </p>
        <p>
          I built this because owning Circle taught me that missed test cases become production
          mysteries unless you can see them in aggregate. A reconnect storm on an older Android
          build looks like “a flaky user” until you have a KPI for it. The dashboard is synthetic;
          the questions came from real devices. That loop — build, test, look again — is in{" "}
          <Link href="/notes/owning-realtime">Owning real-time communication</Link>.
        </p>
        <p className="case-links">
          <External href={CALLSCOPE_LIVE}>Explore the live dashboard</External>
          <External href={CALLSCOPE_SRC}>View source</External>
        </p>
      </section>

      <p className="story-back">
        <Link href="/notes">← All notes</Link>
        {" · "}
        <Link href="/#work">Selected work</Link>
      </p>
    </main>
  );
}
