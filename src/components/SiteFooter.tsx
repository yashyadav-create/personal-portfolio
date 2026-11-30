import LocalTime from "@/components/LocalTime";
import { GITHUB_URL, NAME } from "@/data/portfolio";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <p className="footer-note">© {new Date().getFullYear()} {NAME}</p>
      <p className="footer-meta">
        <LocalTime />
        <span aria-hidden="true"> · </span>
        Open to remote opportunities
        <span aria-hidden="true"> · </span>
        <a href="/notes">Engineering notes</a>
        <span aria-hidden="true"> · </span>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>
    </footer>
  );
}
