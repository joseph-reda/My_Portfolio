import { Moon, Sun } from "./icons.jsx";

export function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="icon-btn"
      aria-pressed={dark}
      aria-label="Dark theme"
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {dark ? <Moon /> : <Sun />}
    </button>
  );
}
