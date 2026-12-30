import { BrowserFrame } from "./BrowserFrame.jsx";
import { ArrowUpRight, Code } from "./icons.jsx";

export function CaseRow({ project }) {
  const titleId = `${project.slug}-title`;
  return (
    <article id={project.slug} className="case" aria-labelledby={titleId}>
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="case-shot"
        aria-label={`Open ${project.title}, live site`}
      >
        <BrowserFrame url={project.url}>
          <img src={project.src} alt={project.alt} width="1440" height="900" loading="lazy" decoding="async" />
        </BrowserFrame>
      </a>
      <div className="case-copy">
        <div className="case-head">
          <h3 id={titleId} className="project-title">{project.title}</h3>
          <span className="case-year">{project.year}</span>
        </div>
        <p className="case-summary">{project.summary}</p>
        <ul className="built-list">
          {project.built.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="stack-line">{project.stack.join(" · ")}</p>
        <div className="link-row">
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm">
            Live site <ArrowUpRight />
          </a>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">
              Source <Code />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
