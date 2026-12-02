// Builds a revision-cloud outline: a rectangle whose every edge is a run of outward-bulging arcs.
// The rectangle is inset by `r` so the bulges stay inside the box that was measured.
export function cloudPath(width, height, r = 7) {
  const w = Math.max(width - r * 2, r * 2);
  const h = Math.max(height - r * 2, r * 2);
  const nx = Math.max(2, Math.round(w / (r * 2)));
  const ny = Math.max(2, Math.round(h / (r * 2)));
  const sx = w / nx;
  const sy = h / ny;
  const rx = sx * 0.62; // shallow bulge: a cloud, not a chain of bubbles
  const ry = sy * 0.62;
  let d = `M ${r} ${r}`;
  let x = r;
  let y = r;
  for (let i = 0; i < nx; i++) { x += sx; d += ` A ${rx} ${rx} 0 0 1 ${x} ${y}`; }
  for (let i = 0; i < ny; i++) { y += sy; d += ` A ${ry} ${ry} 0 0 1 ${x} ${y}`; }
  for (let i = 0; i < nx; i++) { x -= sx; d += ` A ${rx} ${rx} 0 0 1 ${x} ${y}`; }
  for (let i = 0; i < ny; i++) { y -= sy; d += ` A ${ry} ${ry} 0 0 1 ${x} ${y}`; }
  return d + " Z";
}
