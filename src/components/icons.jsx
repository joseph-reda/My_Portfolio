const base = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "square", "aria-hidden": true };

export const ArrowUpRight = (p) => (
  <svg {...base} {...p}><path d="M4.5 11.5l7-7M5.5 4.5h6v6" /></svg>
);
export const Download = (p) => (
  <svg {...base} {...p}><path d="M8 2v8M4.5 7l3.5 3.5L11.5 7M3 13.5h10" /></svg>
);
export const Sun = (p) => (
  <svg {...base} {...p}><circle cx="8" cy="8" r="2.8" /><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4" /></svg>
);
export const Moon = (p) => (
  <svg {...base} {...p}><path d="M13 9.6A5.6 5.6 0 0 1 6.4 3 5.6 5.6 0 1 0 13 9.6z" /></svg>
);
