import { useEffect, useRef } from "react";
import { ThemeToggle } from "./ThemeToggle.jsx";
import { sheetNumber } from "../data/projects.js";

export function SheetIndex({ items, active, dark, onToggleTheme }) {
  const barRef = useRef(null);
  useEffect(() => {
    const bar = barRef.current;
    const link = bar?.querySelector('[aria-current="location"]');
    if (bar && link) bar.scrollTo({ left: link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [active]);
  return (
    <>
      <aside className="rail" aria-label="Sheet index">
        <a href="#cover" className="rail-name">
          <span>Joseph Reda Rizk</span>
          <span className="rail-role">Front-End Developer</span>
        </a>
        <nav>
          <ol className="rail-list">
            {items.map((item, i) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} className="rail-link">
                  <span className="num">{sheetNumber(i)}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <ThemeToggle dark={dark} onToggle={onToggleTheme} />
      </aside>

      <header className="topbar">
        <span className="topbar-name" aria-hidden="true">{items.find((item) => item.id === active)?.label}</span>
        <nav aria-label="Sheet index" className="topbar-nav" ref={barRef}>
          {items.map((item, i) => (
            <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined} aria-label={item.label} className="num">
              {sheetNumber(i)}
            </a>
          ))}
        </nav>
        <ThemeToggle dark={dark} onToggle={onToggleTheme} compact />
      </header>
    </>
  );
}
