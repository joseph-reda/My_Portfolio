import { forwardRef } from "react";
import { sheetNumber } from "../data/projects.js";

const COLS = ["A", "B", "C", "D", "E", "F"];
const ROWS = [1, 2, 3, 4];

function Zone({ items, axis }) {
  return (
    <div className={`zone zone-${axis}`} aria-hidden="true" style={{ "--n": items.length }}>
      {items.map((item) => (<span key={item}>{item}</span>))}
    </div>
  );
}

// One drawing sheet: outer frame, margin reference zones, and an inner drawing area.
export const Sheet = forwardRef(function Sheet({ id, children, className = "", label }, ref) {
  return (
    <section id={id} ref={ref} aria-label={label} className={`sheet ${className}`}>
      <Zone items={COLS} axis="top" />
      <Zone items={COLS} axis="bottom" />
      <Zone items={ROWS} axis="left" />
      <Zone items={ROWS} axis="right" />
      <div className="sheet-inner">{children}</div>
    </section>
  );
});

export function Field({ label, children, className = "" }) {
  return (
    <div className={`tb-cell ${className}`}>
      <span className="tb-label">{label}</span>
      <div className="tb-value">{children}</div>
    </div>
  );
}

// The title block that closes every sheet. `total` is the number of the last sheet.
export function TitleBlock({ title, scale, rev, status, number, total, children }) {
  return (
    <footer className="title-block">
      <Field label="Project" className="tb-project"><span className="tb-title">{title}</span></Field>
      <Field label="Scale" className="tb-scale">{scale}</Field>
      <Field label="Rev" className="tb-rev"><span className="num">{rev}</span></Field>
      <Field label="Status" className="tb-status">{status}</Field>
      <Field label="Sheet" className="tb-sheet"><span className="num">{sheetNumber(number)} / {sheetNumber(total)}</span></Field>
      <Field label="Drawn by" className="tb-by">Joseph Reda Rizk</Field>
      <div className="tb-cell tb-actions">{children}</div>
    </footer>
  );
}
