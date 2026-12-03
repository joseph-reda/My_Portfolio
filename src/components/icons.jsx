const base = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const ArrowUpRight = (p) => (
  <svg {...base} {...p}><path d="M5 11l6-6M6 5h5v5" /></svg>
);
export const Download = (p) => (
  <svg {...base} {...p}><path d="M8 2.5v7.5M4.75 6.75L8 10l3.25-3.25M3 13.25h10" /></svg>
);
export const Code = (p) => (
  <svg {...base} {...p}><path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5" /></svg>
);
export const Lock = (p) => (
  <svg {...base} width={12} height={12} {...p}><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" /><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7" /></svg>
);
export const Sun = (p) => (
  <svg {...base} {...p}><circle cx="8" cy="8" r="2.75" /><path d="M8 1.5v1.75M8 12.75v1.75M1.5 8h1.75M12.75 8h1.75M3.4 3.4l1.25 1.25M11.35 11.35l1.25 1.25M12.6 3.4l-1.25 1.25M4.65 11.35L3.4 12.6" /></svg>
);
export const Moon = (p) => (
  <svg {...base} {...p}><path d="M13 9.6A5.6 5.6 0 0 1 6.4 3 5.6 5.6 0 1 0 13 9.6z" /></svg>
);
