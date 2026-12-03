import { ThemeToggle } from "./ThemeToggle.jsx";
import { Download } from "./icons.jsx";
import { profile } from "../data/profile.js";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header({ dark, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href="#top" className="wordmark" aria-label={`${profile.name}, back to top`}>
          <span className="wordmark-mark" aria-hidden="true">JR</span>
          <span className="wordmark-name">{profile.name}</span>
        </a>
        <nav aria-label="Sections" className="header-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm">
            CV <Download />
          </a>
        </div>
      </div>
    </header>
  );
}
