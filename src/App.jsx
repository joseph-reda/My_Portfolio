import { useMemo } from "react";
import { SheetIndex } from "./components/SheetIndex.jsx";
import { CoverSheet } from "./components/CoverSheet.jsx";
import { ProjectSheet } from "./components/ProjectSheet.jsx";
import { RegisterSheet } from "./components/RegisterSheet.jsx";
import { StackSheet } from "./components/StackSheet.jsx";
import { ContactSheet } from "./components/ContactSheet.jsx";
import { sheets } from "./data/projects.js";
import { useActiveSheet } from "./hooks/useActiveSheet.js";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
  const [dark, toggleTheme] = useTheme();
  const items = useMemo(
    () => [
      { id: "cover", label: "Cover" },
      ...sheets.map((s) => ({ id: s.slug, label: s.short })),
      { id: "register", label: "Earlier work" },
      { id: "stack", label: "Skills" },
      { id: "contact", label: "Contact" },
    ],
    [],
  );
  const ids = useMemo(() => items.map((i) => i.id), [items]);
  const active = useActiveSheet(ids);
  const total = items.length - 1;
  const registerNumber = sheets.length + 1;

  return (
    <>
      <a href="#sheets" className="skip-link">Skip to the sheets</a>
      <SheetIndex items={items} active={active} dark={dark} onToggleTheme={toggleTheme} />
      <main id="sheets" className="sheets">
        <CoverSheet total={total} />
        {sheets.map((project, i) => (
          <ProjectSheet key={project.slug} project={project} number={i + 1} total={total} />
        ))}
        <RegisterSheet number={registerNumber} total={total} />
        <StackSheet number={registerNumber + 1} total={total} />
        <ContactSheet number={registerNumber + 2} total={total} />
      </main>
    </>
  );
}
