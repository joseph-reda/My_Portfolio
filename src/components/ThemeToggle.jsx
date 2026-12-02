import { Moon, Sun } from "./icons.jsx";

export function ThemeToggle({ dark, onToggle, compact = false }) {
  return (
    <button type="button" onClick={onToggle} className="theme-toggle" aria-pressed={dark} aria-label="Dark theme">
      {dark ? <Moon /> : <Sun />}
      {!compact && <span>{dark ? "Dark" : "Light"}</span>}
    </button>
  );
}
