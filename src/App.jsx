import { Header } from "./components/Header.jsx";
import { Lead } from "./components/Lead.jsx";
import { Featured } from "./components/Featured.jsx";
import { CaseRow } from "./components/CaseRow.jsx";
import { About } from "./components/About.jsx";
import { Contact } from "./components/Contact.jsx";
import { Download } from "./components/icons.jsx";
import { useTheme } from "./hooks/useTheme.js";
import { profile } from "./data/profile.js";
import { projects } from "./data/projects.js";

export default function App() {
  const [dark, toggleTheme] = useTheme();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header dark={dark} onToggleTheme={toggleTheme} />
      <main id="main">
        <section id="top" className="intro wrap" aria-labelledby="intro-name">
          <div className="intro-name-block">
            <h1 id="intro-name" className="display">{profile.name}</h1>
            <p className="intro-role">
              {profile.role} <span aria-hidden="true">·</span> {profile.place}
              <span className="status"><span className="status-dot" aria-hidden="true" />{profile.availability}</span>
            </p>
          </div>
          <div className="intro-side">
            <p className="intro-line">{profile.line}</p>
            <div className="intro-actions">
              <a href="#contact" className="btn btn-primary">Contact me</a>
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
                Download CV <Download />
              </a>
            </div>
          </div>
        </section>

        <div id="work">
        <Lead />
        <Featured />

        <section id="more-work" className="section wrap" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title">More work</h2>
          <div className="cases">
            {projects.map((project) => (
              <CaseRow key={project.slug} project={project} />
            ))}
          </div>
        </section>
        </div>

        <About />
        <Contact />
      </main>
      <footer className="site-footer wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          Built with React, Vite and Tailwind CSS.{" "}
          <a href="https://github.com/joseph-reda/My_Portfolio" target="_blank" rel="noopener noreferrer">Source</a>
        </span>
      </footer>
    </>
  );
}
