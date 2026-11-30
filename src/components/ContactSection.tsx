import { CERT_URL, EMAIL, PHONE, PHONE_HREF, RESUME_URL } from "@/data/portfolio";

export default function ContactSection() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <header className="section-head">
        <h2 id="contact-title" className="section-title">
          Tell me what you&apos;re shipping.
        </h2>
      </header>
      <div className="section-body">
        <p className="contact-sub">Engineers, founders and recruiters all welcome.</p>

        <div className="contact-actions">
          <a className="button button--primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a className="button" href={PHONE_HREF}>
            {PHONE}
          </a>
        </div>
        <p className="contact-files">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <span aria-hidden="true"> · </span>
          <a href={CERT_URL} target="_blank" rel="noopener noreferrer">
            Oracle AI Foundations certificate
          </a>
        </p>
      </div>
    </section>
  );
}
