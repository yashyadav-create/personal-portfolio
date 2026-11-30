export function CircleArchitecture() {
  return (
    <figure className="arch">
      <figcaption>Circle, at a glance</figcaption>
      <svg viewBox="0 0 720 268" role="img" aria-label="Circle architecture: Flutter clients, FastAPI backend, Supabase, WebRTC media, Grafana">
        <rect className="arch-box" x="20" y="28" width="156" height="70" rx="12" />
        <text className="arch-title" x="98" y="58" textAnchor="middle">
          Flutter apps
        </text>
        <text className="arch-sub" x="98" y="78" textAnchor="middle">
          Android · Windows · macOS
        </text>

        <rect className="arch-box" x="20" y="122" width="156" height="70" rx="12" />
        <text className="arch-title" x="98" y="152" textAnchor="middle">
          Screen share
        </text>
        <text className="arch-sub" x="98" y="172" textAnchor="middle">
          Adaptive, up to 1080p
        </text>

        <rect className="arch-box arch-box--ink" x="248" y="50" width="188" height="118" rx="12" />
        <text className="arch-title arch-title--on" x="342" y="98" textAnchor="middle">
          FastAPI backend
        </text>
        <text className="arch-sub arch-sub--on" x="342" y="120" textAnchor="middle">
          Alerts · multi-device sync
        </text>

        <rect className="arch-box" x="508" y="28" width="192" height="70" rx="12" />
        <text className="arch-title" x="604" y="58" textAnchor="middle">
          Supabase
        </text>
        <text className="arch-sub" x="604" y="78" textAnchor="middle">
          PostgreSQL
        </text>

        <rect className="arch-box" x="508" y="122" width="192" height="70" rx="12" />
        <text className="arch-title" x="604" y="152" textAnchor="middle">
          WebRTC / LiveKit
        </text>
        <text className="arch-sub" x="604" y="172" textAnchor="middle">
          Media path
        </text>

        <rect className="arch-box" x="248" y="198" width="188" height="52" rx="12" />
        <text className="arch-title" x="342" y="230" textAnchor="middle">
          Grafana + logs
        </text>

        <path className="arch-line" d="M176 63 H248" />
        <path className="arch-line" d="M176 157 H248" />
        <path className="arch-line" d="M436 75 H508" />
        <path className="arch-line" d="M436 157 H508" />
        <path className="arch-line" d="M342 168 V198" />
      </svg>
    </figure>
  );
}

export function ErleChart() {
  return (
    <figure className="erle">
      <figcaption>Echo Return Loss Enhancement, production</figcaption>
      <div className="erle-bars" role="img" aria-label="ERLE improved from 0.2 dB with hardware AEC to over 9 dB with software APM">
        <div className="erle-col">
          <div className="erle-bar erle-bar--before" style={{ height: "8%" }} />
          <p>
            <strong>0.2 dB</strong>
            <span>Hardware AEC</span>
          </p>
        </div>
        <div className="erle-col">
          <div className="erle-bar erle-bar--after" style={{ height: "100%" }} />
          <p>
            <strong>9+ dB</strong>
            <span>Software APM</span>
          </p>
        </div>
      </div>
      <p className="erle-note">Higher ERLE means more of the echo is removed. The hardware canceller barely moved the needle; the software path did.</p>
    </figure>
  );
}
