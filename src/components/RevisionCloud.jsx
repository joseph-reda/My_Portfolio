import { useLayoutEffect, useRef, useState } from "react";
import { cloudPath } from "../lib/cloud.js";

// A redline revision cloud over part of a view, tagged with a numbered revision triangle.
export function RevisionCloud({ box, n, active, dimmed }) {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [left, top, width, height] = box;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const r = Math.max(4, Math.min(7, size.h / 4));
  return (
    <div
      ref={ref}
      className="cloud"
      data-active={active || undefined}
      data-dimmed={dimmed || undefined}
      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
    >
      {size.w > 0 && (
        <svg width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
          <path d={cloudPath(size.w, size.h, r)} pathLength="1" />
        </svg>
      )}
      <Triangle n={n} className="cloud-tag" />
    </div>
  );
}

export function Triangle({ n, className = "" }) {
  return (
    <span className={`tri ${className}`} aria-hidden="true">
      <svg viewBox="0 0 20 18"><path d="M10 1.2L19 16.8H1z" /></svg>
      <b>{n}</b>
    </span>
  );
}
