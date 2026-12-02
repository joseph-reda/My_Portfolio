import { useRef, useState } from "react";
import { Sheet, TitleBlock } from "./Sheet.jsx";
import { RevisionCloud, Triangle } from "./RevisionCloud.jsx";
import { ArrowUpRight } from "./icons.jsx";
import { useDrawOnView } from "../hooks/useActiveSheet.js";

export function ProjectSheet({ project, number, total }) {
  const ref = useRef(null);
  const dialogRef = useRef(null);
  useDrawOnView(ref);
  const [viewIndex, setViewIndex] = useState(0);
  const [hover, setHover] = useState(null);
  const view = project.views[viewIndex];
  const marks = view.marks;
  const tabId = (i) => `${project.slug}-tab-${i}`;

  const selectView = (i) => {
    setViewIndex(i);
    setHover(null);
    requestAnimationFrame(() => document.getElementById(tabId(i))?.focus());
  };
  const onTabKey = (event) => {
    const count = project.views.length;
    if (event.key === "ArrowRight") { event.preventDefault(); selectView((viewIndex + 1) % count); }
    if (event.key === "ArrowLeft") { event.preventDefault(); selectView((viewIndex - 1 + count) % count); }
    if (event.key === "Home") { event.preventDefault(); selectView(0); }
    if (event.key === "End") { event.preventDefault(); selectView(count - 1); }
  };

  return (
    <Sheet id={project.slug} ref={ref} label={project.title} className="sheet-project">
      <div className="project-body">
        <div className="project-view">
          <div
            className="view-frame"
            role={project.views.length > 1 ? "tabpanel" : undefined}
            id={`${project.slug}-panel`}
            aria-labelledby={project.views.length > 1 ? tabId(viewIndex) : undefined}
            style={{ aspectRatio: view.ratio || "16 / 10" }}
          >
            <img src={view.src} alt={view.alt} loading="lazy" decoding="async" className="view-img" />
            {marks.map((mark, i) => (
              <RevisionCloud key={`${view.id}-${i}`} box={mark.box} n={i + 1} active={hover === i} dimmed={hover !== null && hover !== i} />
            ))}
          </div>
          <div className="view-caption">
            {project.views.length > 1 ? (
              <div role="tablist" aria-label={`Views of ${project.title}`} className="view-tabs" onKeyDown={onTabKey}>
                {project.views.map((v, i) => (
                  <button
                    key={v.id}
                    id={tabId(i)}
                    role="tab"
                    type="button"
                    tabIndex={i === viewIndex ? 0 : -1}
                    aria-selected={i === viewIndex}
                    aria-controls={`${project.slug}-panel`}
                    onClick={() => selectView(i)}
                    className="view-tab"
                  >
                    {v.id}
                  </button>
                ))}
              </div>
            ) : (
              <span className="view-id">View {view.id}</span>
            )}
            <span className="view-label">{view.label}</span>
            <button type="button" className="view-enlarge" onClick={() => dialogRef.current?.showModal()}>
              Enlarge
            </button>
          </div>
        </div>

        <div className="project-notes">
          <h2 className="project-name">{project.title}</h2>
          <p className="project-summary">{project.summary}</p>
          {marks.length > 0 && (
            <ol className="notes" aria-label="Notes on this view">
              {marks.map((mark, i) => (
                <li key={`${view.id}-${i}`}>
                  <button
                    type="button"
                    className="note-btn"
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                  >
                    <Triangle n={i + 1} />
                    <span>{mark.note}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {project.caption && <p className="project-caption">{project.caption}</p>}
        </div>
      </div>

      <dialog ref={dialogRef} className="lightbox" aria-label={`${project.title}, view ${view.id}, full size`} onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close(); }}>
        <form method="dialog" className="lightbox-bar">
          <span>{project.title} · View {view.id} · {view.label}</span>
          <button className="btn" autoFocus>Close</button>
        </form>
        <div className="lightbox-scroll">
          <img src={view.src} alt={view.alt} />
        </div>
      </dialog>

      <TitleBlock
        title={project.title}
        scale={project.stack.join(" · ")}
        rev={project.rev}
        status={project.status}
        number={number}
        total={total}
      >
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open live <ArrowUpRight />
          </a>
        )}
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn">
          Source <ArrowUpRight />
        </a>
        {(project.extraLinks || []).map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn">
            {link.label} <ArrowUpRight />
          </a>
        ))}
      </TitleBlock>
    </Sheet>
  );
}
