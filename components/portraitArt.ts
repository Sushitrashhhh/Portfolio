/**
 * Geometry for the hero portrait's doodles, in the tile's 1000 x 640 viewBox.
 * The photo sits at PHOTO; octopus arms start hidden behind the silhouette and
 * curl outward, so nothing is drawn over the person except the cat's perch.
 */

type Pt = [number, number];

export const PHOTO = { x: 286, y: 40, width: 398, height: 600 };

const r1 = (v: number) => Math.round(v * 10) / 10;

function bezier(a: Pt, b: Pt, c: Pt, d: Pt, n: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    out.push([
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
    ]);
  }
  return out;
}

/** Wind the end of a centreline into a shrinking spiral. */
function curl(pts: Pt[], sign: number, rad: number): Pt[] {
  const n = pts.length;
  const e = pts[n - 1];
  const a = Math.atan2(e[1] - pts[n - 2][1], e[0] - pts[n - 2][0]);
  const c: Pt = [e[0] - Math.sin(a) * sign * rad, e[1] + Math.cos(a) * sign * rad];
  const a0 = Math.atan2(e[1] - c[1], e[0] - c[0]);
  for (let i = 1; i <= 18; i++) {
    const u = i / 18;
    const t = a0 + sign * u * Math.PI * 1.55;
    const rr = rad * (1 - 0.55 * u);
    pts.push([c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr]);
  }
  return pts;
}

/** Closed outline through the points, smoothed with quadratic midpoints. */
function smoothClosed(p: Pt[]): string {
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const n = p.length;
  const s = mid(p[n - 1], p[0]);
  let d = `M${r1(s[0])} ${r1(s[1])}`;
  for (let i = 0; i < n; i++) {
    const q = mid(p[i], p[(i + 1) % n]);
    d += `Q${r1(p[i][0])} ${r1(p[i][1])} ${r1(q[0])} ${r1(q[1])}`;
  }
  return `${d}Z`;
}

type ArmSpec = { p: [Pt, Pt, Pt, Pt]; sign: number; rad: number; w0: number };

export type Arm = { d: string; suckers: [number, number, number][]; base: Pt };

function tentacle({ p, sign, rad, w0 }: ArmSpec): Arm {
  const c = curl(bezier(p[0], p[1], p[2], p[3], 44), sign, rad);
  const len = [0];
  for (let i = 1; i < c.length; i++) len.push(len[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  const total = len[len.length - 1];
  const w = len.map((s) => w0 * Math.pow(1 - s / total, 0.8) + 1.6);
  const nrm = c.map((_, i) => {
    const a = c[Math.max(0, i - 1)];
    const b = c[Math.min(c.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l] as Pt;
  });
  const left = c.map((q, i) => [q[0] + (nrm[i][0] * w[i]) / 2, q[1] + (nrm[i][1] * w[i]) / 2] as Pt);
  const right = c.map((q, i) => [q[0] - (nrm[i][0] * w[i]) / 2, q[1] - (nrm[i][1] * w[i]) / 2] as Pt);

  // Suckers run along the inner side of the curl.
  const side = -sign;
  const suckers: [number, number, number][] = [];
  let next = total * 0.12;
  for (let i = 0; i < c.length; i++) {
    if (len[i] < next || len[i] > total * 0.8) continue;
    suckers.push([r1(c[i][0] + nrm[i][0] * side * w[i] * 0.24), r1(c[i][1] + nrm[i][1] * side * w[i] * 0.24), r1(w[i] * 0.17)]);
    next = len[i] + Math.max(7, w[i] * 0.62);
  }
  return { d: smoothClosed([...left, ...right.reverse()]), suckers, base: p[0] };
}

// Each arm's first point sits inside the silhouette, so its root stays hidden behind the photo.
const SPECS: ArmSpec[] = [
  { p: [[440, 330], [360, 300], [330, 210], [262, 176]], sign: -1, rad: 22, w0: 34 },
  { p: [[450, 420], [350, 445], [270, 385], [196, 350]], sign: 1, rad: 20, w0: 34 },
  { p: [[440, 480], [380, 505], [340, 468], [300, 478]], sign: -1, rad: 13, w0: 26 },
  { p: [[420, 545], [330, 525], [290, 610], [205, 585]], sign: -1, rad: 18, w0: 32 },
  { p: [[560, 250], [600, 160], [675, 104], [738, 78]], sign: 1, rad: 20, w0: 32 },
  { p: [[570, 320], [690, 302], [740, 226], [818, 214]], sign: -1, rad: 22, w0: 34 },
  { p: [[545, 430], [660, 452], [738, 400], [808, 420]], sign: 1, rad: 20, w0: 34 },
  { p: [[525, 550], [640, 540], [700, 622], [790, 592]], sign: -1, rad: 18, w0: 32 },
];

export const ARMS: Arm[] = SPECS.map(tentacle);
