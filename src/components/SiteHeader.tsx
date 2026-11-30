import Link from "next/link";

import ThemeToggle from "@/components/ThemeToggle";
import { NAME, RESUME_URL } from "@/data/portfolio";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#open-source", label: "Open Source" },
  { href: "/notes", label: "Notes" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            Y
          </span>
          <span className="brand-copy">
            <span className="brand-name">{NAME}</span>
            <span className="brand-avail">
              <span className="dot" aria-hidden="true" />
              Available for opportunities
            </span>
          </span>
        </Link>
        <nav aria-label="Sections" className="topnav">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="topbar-end">
          <ThemeToggle />
          <a href={RESUME_URL} className="button button--primary" target="_blank" rel="noopener noreferrer">
            Resume
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
