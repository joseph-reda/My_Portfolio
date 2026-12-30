import { BrowserFrame } from "./BrowserFrame.jsx";
import { ArrowUpRight, Code } from "./icons.jsx";
import { lead } from "../data/projects.js";

// The first project on the page, and the only frame that carries the lift.
export function Lead() {
  return (
    <section id={lead.slug} className="featured wrap" aria-labelledby="lead-title">
      <div className="featured-head">
        <h2 id="lead-title" className="project-title project-title-lg">{lead.title}</h2>
        <p className="lede">{lead.summary}</p>
      </div>
      <div className="featured-stage">
        <a
          href={lead.live}
          target="_blank"
          rel="noopener noreferrer"
          className="case-shot"
          aria-label={`Open ${lead.title}, live site`}
        >
          <BrowserFrame url={lead.url} className="frame-lead">
            <img src={lead.src} alt={lead.alt} width="1440" height="900" fetchPriority="high" />
          </BrowserFrame>
        </a>
      </div>
      <div className="featured-rest">
        <div className="link-row lead-links">
          <a href={lead.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Visit the shop <ArrowUpRight />
          </a>
          <a href={lead.repo} target="_blank" rel="noopener noreferrer" className="text-link">
            Source <Code />
          </a>
        </div>
        <h3 className="minor-heading">What I built</h3>
        <ul className="built-list">
          {lead.built.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="stack-line">{lead.stack.join(" · ")}</p>
      </div>
    </section>
  );
}
