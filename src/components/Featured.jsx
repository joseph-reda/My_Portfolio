import { useRef, useState } from "react";
import { BrowserFrame } from "./BrowserFrame.jsx";
import { ArrowUpRight, Code } from "./icons.jsx";
import { featured } from "../data/projects.js";

// ContechDC leads the page: the frame shows the selected role, and the primary
// action signs straight into the public demo as that role.
export function Featured() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const role = featured.roles[active];

  const onKeyDown = (event) => {
    const last = featured.roles.length - 1;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = next < 0 ? last : next > last ? 0 : next;
    setActive(index);
    tabs.current[index]?.focus();
  };

  return (
    <section id="contechdc" className="featured wrap" aria-labelledby="contechdc-title">
      <div className="featured-head">
          <h2 id="contechdc-title" className="project-title project-title-lg">{featured.title}</h2>
          <p className="lede">{featured.summary}</p>
      </div>
      <div className="featured-stage">
        <div className="role-tabs" role="tablist" aria-label="ContechDC screens by role" onKeyDown={onKeyDown}>
          {featured.roles.map((entry, index) => (
            <button
              key={entry.key}
              ref={(node) => { tabs.current[index] = node; }}
              type="button"
              role="tab"
              id={`role-tab-${entry.key}`}
              aria-selected={index === active}
              aria-controls="role-panel"
              tabIndex={index === active ? 0 : -1}
              className="role-tab"
              aria-label={entry.label}
              onClick={() => setActive(index)}
            >
              <span className="tab-long">{entry.label}</span>
              <span className="tab-short">{entry.short}</span>
            </button>
          ))}
        </div>
        <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${role.key}`}>
          <BrowserFrame url={`contechdc${role.path.replace("/contechdc", "")}`} className="frame-lead">
            {featured.roles.map((entry, index) => (
              <img
                key={entry.key}
                src={entry.src}
                alt={index === active ? entry.alt : ""}
                aria-hidden={index !== active}
                className={`role-shot${index === active ? " is-active" : ""}`}
                width="1440"
                height="900"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
              />
            ))}
          </BrowserFrame>
          <p className="role-note">
            <strong>{role.label}.</strong> {role.note}
          </p>
        </div>
      </div>

      <div className="featured-rest">
        <div className="demo-box">
          <h3 className="demo-title">Try the live demo</h3>
          <a
            href={`${featured.demo}?as=${role.key}`}
            target="_blank"
            rel="noopener"
            className="btn btn-primary btn-block"
          >
            Sign in as {role.label.toLowerCase()} <ArrowUpRight />
          </a>
          <p className="demo-meta">
            Account <span className="mono">{role.username}</span>, password <span className="mono">{featured.password}</span>. Every record is invented sample data and resets on its own.
          </p>
          <p className="role-links">
            <span>Or sign in as</span>
            {featured.roles.filter((entry) => entry.key !== role.key).map((entry) => (
              <a key={entry.key} href={`${featured.demo}?as=${entry.key}`} target="_blank" rel="noopener" className="text-link">
                {entry.label} <ArrowUpRight />
              </a>
            ))}
          </p>
          <a href={featured.repo} target="_blank" rel="noopener noreferrer" className="text-link">
            Source on GitHub <Code />
          </a>
        </div>
        <h3 className="minor-heading">What I built</h3>
        <ul className="built-list">
          {featured.built.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="stack-line">{featured.stack.join(" · ")}</p>
      </div>
    </section>
  );
}
