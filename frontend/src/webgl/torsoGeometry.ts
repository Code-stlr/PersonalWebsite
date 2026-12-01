import * as THREE from 'three';

function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function sdEllipsoid(px: number, py: number, pz: number, rx: number, ry: number, rz: number): number {
  const k0 = Math.hypot(px / rx, py / ry, pz / rz);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const k1 = Math.hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz));
  return (k0 * (k0 - 1)) / k1;
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  r: number,
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const denom = bax * bax + bay * bay + baz * baz;
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / denom));
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
}

/**
 * Smooth signed-distance field for a sculptural classical-modern bust/torso
 * with sculpted head planes, clavicles, shoulders, and arms extending toward
 * the separately articulated 5-finger upturned palm.
 */
function torsoSdf(x: number, y: number, z: number): number {
  // Subtle 3/4 head turn toward the viewer/right
  const hy = y - 1.04;
  const ang = 0.24;
  const hx = x * Math.cos(ang) - z * Math.sin(ang);
  const hz = x * Math.sin(ang) + z * Math.cos(ang);

  const cranium = sdEllipsoid(hx, hy - 0.04, hz - 0.01, 0.215, 0.27, 0.245);
  const jaw = sdEllipsoid(hx, hy + 0.135, hz - 0.07, 0.142, 0.155, 0.175);
  const brow = sdCapsule(hx, hy, hz, -0.095, 0.04, 0.205, 0.095, 0.04, 0.205, 0.032);
  const nose = sdCapsule(hx, hy, hz, 0, 0.045, 0.225, 0, -0.065, 0.275, 0.026);
  const chin = sdEllipsoid(hx, hy + 0.225, hz - 0.155, 0.052, 0.042, 0.055);

  let d = smin(cranium, jaw, 0.1);
  d = smin(d, brow, 0.03);
  d = smin(d, nose, 0.025);
  d = smin(d, chin, 0.03);

  // Neck + trapezius
  const neck = sdCapsule(x, y, z, 0, 0.88, -0.02, 0, 0.43, 0.0, 0.125);
  const traps = sdCapsule(x, y, z, -0.34, 0.33, -0.03, 0.34, 0.33, -0.03, 0.13);
  d = smin(d, smin(neck, traps, 0.12), 0.08);

  // Clavicle ridge + sculpted chest, deltoids, ribcage & architectural waist
  const clavicleL = sdCapsule(x, y, z, -0.03, 0.365, 0.16, -0.44, 0.31, 0.03, 0.042);
  const clavicleR = sdCapsule(x, y, z, 0.03, 0.365, 0.16, 0.44, 0.31, 0.03, 0.042);
  const chest = sdEllipsoid(x, y - 0.15, z - 0.03, 0.47, 0.39, 0.24);
  const shoulderL = sdEllipsoid(x + 0.49, y - 0.24, z + 0.01, 0.165, 0.155, 0.155);
  const shoulderR = sdEllipsoid(x - 0.49, y - 0.24, z + 0.01, 0.165, 0.155, 0.155);
  const waist = sdEllipsoid(x, y + 0.52, z - 0.01, 0.385, 0.64, 0.22);

  let torso = smin(chest, waist, 0.26);
  torso = smin(torso, shoulderL, 0.14);
  torso = smin(torso, shoulderR, 0.14);
  torso = smin(torso, clavicleL, 0.05);
  torso = smin(torso, clavicleR, 0.05);
  d = smin(d, torso, 0.12);

  // Left arm descending cleanly
  const leftUpper = sdCapsule(x, y, z, -0.52, 0.22, -0.01, -0.66, -0.34, -0.03, 0.108);
  const leftLower = sdCapsule(x, y, z, -0.66, -0.34, -0.03, -0.69, -0.90, 0.06, 0.086);
  d = smin(d, smin(leftUpper, leftLower, 0.08), 0.11);

  // Right arm extending forward smoothly to wrist cuff (0.86, -0.09, 0.66)
  const rightUpper = sdCapsule(x, y, z, 0.52, 0.22, -0.01, 0.70, -0.22, 0.14, 0.108);
  const rightForearm = sdCapsule(x, y, z, 0.70, -0.22, 0.14, 0.86, -0.09, 0.66, 0.076);
  d = smin(d, smin(rightUpper, rightForearm, 0.08), 0.1);

  // Clean architectural bust cut at waist (softened in shader alpha)
  const cutPlane = -0.92 - y;
  return Math.max(d, cutPlane);
}

function torsoNormal(x: number, y: number, z: number): [number, number, number] {
  const e = 0.005;
  const nx = torsoSdf(x + e, y, z) - torsoSdf(x - e, y, z);
  const ny = torsoSdf(x, y + e, z) - torsoSdf(x, y - e, z);
  const nz = torsoSdf(x, y, z + e) - torsoSdf(x, y, z - e);
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

interface PointSample {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  rim: number;
  size: number;
}

/**
 * Sample a tapered 3D tube/phalanx segment between A and B so fingers and wrist
 * never collapse into an SDF blob and retain unmistakable negative-space gaps.
 */
function sampleTaperedSegment(
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  ra: number,
  rb: number,
  t: number,
  theta: number,
  scaleY = 1,
): PointSample {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const tz = dz / len;

  // Orthonormal frame around segment axis
  const upX = Math.abs(ty) < 0.9 ? 0 : 1;
  const upY = Math.abs(ty) < 0.9 ? 1 : 0;
  const upZ = 0;

  let ux = upY * tz - upZ * ty;
  let uy = upZ * tx - upX * tz;
  let uz = upX * ty - upY * tx;
  const uLen = Math.hypot(ux, uy, uz) || 1;
  ux /= uLen;
  uy /= uLen;
  uz /= uLen;

  const vx = ty * uz - tz * uy;
  const vy = tz * ux - tx * uz;
  const vz = tx * uy - ty * ux;

  const r = ra + (rb - ra) * t;
  const c = Math.cos(theta);
  const s = Math.sin(theta) * scaleY;

  const nx = ux * c + vx * s;
  const ny = uy * c + vy * s;
  const nz = uz * c + vz * s;
  const nLen = Math.hypot(nx, ny, nz) || 1;

  const px = ax + dx * t + ux * (c * r) + vx * (s * r);
  const py = ay + dy * t + uy * (c * r) + vy * (s * r);
  const pz = az + dz * t + uz * (c * r) + vz * (s * r);

  const rim = Math.max(0, 1 - Math.abs(nz / nLen));
  return {
    x: px,
    y: py,
    z: pz,
    nx: nx / nLen,
    ny: ny / nLen,
    nz: nz / nLen,
    rim,
    size: 0.72,
  };
}

/**
 * Dedicated anatomical sampler for the upturned right wrist, cupped palm,
 * 4 distinct 3-segment fingers, and opposable 2-segment thumb.
 */
function sampleArticulatedHand(count: number, rng: () => number): PointSample[] {
  const out: PointSample[] = [];

  interface JointChain {
    joints: readonly [number, number, number, number][]; // x, y, z, radius
    weight: number;
  }

  // Natural upturned open hand beneath coin center (0.945, 0.34, 0.90)
  const chains: JointChain[] = [
    // Index finger (3 phalanges)
    {
      weight: 0.16,
      joints: [
        [0.842, -0.048, 0.955, 0.0185],
        [0.834, -0.012, 1.045, 0.0165],
        [0.828, 0.036, 1.112, 0.014],
        [0.824, 0.088, 1.158, 0.0115],
      ],
    },
    // Middle finger (longest, 3 phalanges)
    {
      weight: 0.18,
      joints: [
        [0.914, -0.052, 0.968, 0.0195],
        [0.913, -0.014, 1.068, 0.017],
        [0.912, 0.038, 1.142, 0.0145],
        [0.912, 0.095, 1.192, 0.012],
      ],
    },
    // Ring finger (3 phalanges)
    {
      weight: 0.16,
      joints: [
        [0.986, -0.048, 0.958, 0.018],
        [0.992, -0.012, 1.050, 0.0155],
        [0.998, 0.034, 1.118, 0.0135],
        [1.004, 0.084, 1.162, 0.011],
      ],
    },
    // Pinky finger (outer splay, 3 phalanges)
    {
      weight: 0.13,
      joints: [
        [1.052, -0.042, 0.932, 0.0155],
        [1.068, -0.012, 1.005, 0.0135],
        [1.080, 0.026, 1.058, 0.0115],
        [1.090, 0.068, 1.096, 0.0095],
      ],
    },
    // Opposable thumb (thenar -> MCP -> IP -> tip)
    {
      weight: 0.14,
      joints: [
        [0.838, -0.062, 0.775, 0.026],
        [0.775, -0.032, 0.848, 0.021],
        [0.734, 0.012, 0.918, 0.017],
        [0.716, 0.062, 0.978, 0.0135],
      ],
    },
  ];

  const wristBudget = Math.floor(count * 0.075);
  const palmBudget = Math.floor(count * 0.21);

  // 1. Sculpted wrist cuff joining forearm (0.86, -0.09, 0.66) -> palm base (0.90, -0.072, 0.74)
  for (let i = 0; i < wristBudget; i++) {
    const t = rng();
    const theta = rng() * Math.PI * 2;
    const p = sampleTaperedSegment(0.855, -0.092, 0.655, 0.915, -0.072, 0.745, 0.064, 0.078, t, theta, 0.62);
    p.size = 0.64 + rng() * 0.22;
    out.push(p);
  }

  // 2. Arched, slightly cupped palm with knuckle ridge & thenar eminence
  const pitch = 0.20;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  for (let i = 0; i < palmBudget; i++) {
    const u = rng() * Math.PI * 2;
    // Bias toward palm silhouette rim for crisp outer contour
    const radBias = rng() < 0.42 ? 0.84 + rng() * 0.16 : Math.sqrt(rng());
    const lx = Math.cos(u) * radBias;
    const lz = Math.sin(u) * radBias;

    // Slight trapezoidal palm width (wider near knuckles z > 0, narrower near wrist)
    const widthScale = 0.118 * (1 + lz * 0.18);
    const lenScale = 0.122;
    const sx = lx * widthScale;
    const sz = lz * lenScale;

    const topOrBottom = rng() > 0.46 ? 1 : -1;
    const thickness = Math.sqrt(Math.max(0.02, 1 - radBias * radBias * 0.88)) * 0.032;
    // Cup hollow on upper palm, fuller roundness on back of hand
    const cupHollow = topOrBottom > 0 ? -0.014 * Math.max(0, 1 - radBias * 1.1) : 0;
    const sy = topOrBottom * thickness + cupHollow;

    // Rotate palm slightly upward toward viewer
    const ry = sy * cp - sz * sp;
    const rz = sy * sp + sz * cp;

    const px = 0.942 + sx;
    const py = -0.060 + ry;
    const pz = 0.848 + rz;

    const rim = Math.max(0, radBias * 0.85);
    out.push({
      x: px,
      y: py,
      z: pz,
      nx: lx,
      ny: topOrBottom,
      nz: lz,
      rim,
      size: 0.68 + rng() * 0.28,
    });
  }

  // 3. Articulated 4 fingers + thumb (remaining budget)
  const remaining = Math.max(0, count - out.length);
  const totalW = chains.reduce((acc, c) => acc + c.weight, 0);
  let assigned = 0;

  chains.forEach((chain, cIdx) => {
    const segCount = chain.joints.length - 1;
    const chainCount =
      cIdx === chains.length - 1
        ? remaining - assigned
        : Math.round((chain.weight / totalW) * remaining);
    assigned += chainCount;

    for (let i = 0; i < chainCount; i++) {
      const segIdx = Math.min(segCount - 1, Math.floor(rng() * segCount));
      const a = chain.joints[segIdx];
      const b = chain.joints[segIdx + 1];
      const t = rng();
      const theta = rng() * Math.PI * 2;
      const p = sampleTaperedSegment(a[0], a[1], a[2], b[0], b[1], b[2], a[3], b[3], t, theta, 0.9);
      p.size = 0.56 + rng() * 0.24;
      // Extra rim weight on finger edges for crisp individual finger silhouette
      p.rim = Math.max(p.rim, 0.45);
      out.push(p);
    }
  });

  return out;
}

interface CoinSample {
  x: number;
  y: number;
  z: number;
  relief: number;
}

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const denom = bax * bax + bay * bay || 1e-6;
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay) / denom));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

function pointInPolygon(px: number, py: number, poly: readonly [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi || 1e-6) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToPolygonEdge(px: number, py: number, poly: readonly [number, number][]): number {
  let minD = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    minD = Math.min(minD, distToSegment(px, py, poly[j][0], poly[j][1], poly[i][0], poly[i][1]));
  }
  return minD;
}

/**
 * Deterministic 2D SDF for crisp parametric BTC, ETH, and SOL emblems (normalized radius = 1).
 * Returns negative inside the raised emblem stroke, positive outside.
 */
function coinEmblemSdf(symbol: 'BTC' | 'ETH' | 'SOL', x: number, y: number): { d: number; edge: number } {
  if (symbol === 'BTC') {
    // Classic -12 deg tilt
    const a = 0.21;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const rx = x * ca - y * sa;
    const ry = x * sa + y * ca;

    const hw = 0.056; // half stroke width
    // Main left vertical spine + top/bottom double bars
    const spine = distToSegment(rx, ry, -0.17, -0.34, -0.17, 0.34) - hw;
    const topBarL = distToSegment(rx, ry, -0.09, 0.32, -0.09, 0.50) - hw * 0.78;
    const topBarR = distToSegment(rx, ry, 0.09, 0.32, 0.09, 0.50) - hw * 0.78;
    const botBarL = distToSegment(rx, ry, -0.09, -0.50, -0.09, -0.32) - hw * 0.78;
    const botBarR = distToSegment(rx, ry, 0.09, -0.50, 0.09, -0.32) - hw * 0.78;

    // Upper & lower bowls (distinct hollow D-shaped counters!)
    const topHoriz = distToSegment(rx, ry, -0.24, 0.33, 0.05, 0.33) - hw;
    const midHoriz = distToSegment(rx, ry, -0.17, 0.02, 0.06, 0.02) - hw;
    const botHoriz = distToSegment(rx, ry, -0.24, -0.33, 0.07, -0.33) - hw;

    // Semicircular right arcs for upper & lower bowls
    const upperArcDist =
      rx >= 0.03
        ? Math.abs(Math.hypot(rx - 0.04, ry - 0.175) - 0.155) - hw
        : Math.hypot(rx - 0.04, Math.abs(ry - 0.175) - 0.155) - hw;
    const lowerArcDist =
      rx >= 0.05
        ? Math.abs(Math.hypot(rx - 0.06, ry + 0.155) - 0.175) - hw
        : Math.hypot(rx - 0.06, Math.abs(ry + 0.155) - 0.175) - hw;

    const d = Math.min(
      spine,
      topBarL,
      topBarR,
      botBarL,
      botBarR,
      topHoriz,
      midHoriz,
      botHoriz,
      upperArcDist,
      lowerArcDist,
    );
    return { d, edge: Math.abs(d) };
  }

  if (symbol === 'ETH') {
    // Crisp faceted/outlined Ethereum octahedron with unmistakable horizontal gap
    const upperPoly: readonly [number, number][] = [
      [0.0, 0.62],
      [0.37, 0.03],
      [0.0, -0.17],
      [-0.37, 0.03],
    ];
    const lowerPoly: readonly [number, number][] = [
      [0.0, -0.26],
      [0.36, -0.07],
      [0.0, -0.62],
      [-0.36, -0.07],
    ];

    const uEdge = distToPolygonEdge(x, y, upperPoly);
    const lEdge = distToPolygonEdge(x, y, lowerPoly);
    const uRidge = distToSegment(x, y, 0, 0.62, 0, -0.17);
    const hRidge = distToSegment(x, y, -0.37, 0.03, 0, -0.17);
    const hRidgeR = distToSegment(x, y, 0.37, 0.03, 0, -0.17);
    const lRidge = distToSegment(x, y, 0, -0.26, 0, -0.62);

    const strokeD = Math.min(uEdge, lEdge, uRidge, hRidge, hRidgeR, lRidge) - 0.042;
    const inUpper = pointInPolygon(x, y, upperPoly);
    const inLower = pointInPolygon(x, y, lowerPoly);

    // Outline + right-side facet fill (classic Ethereum dual-tone diamond look)
    const inRightFacet = (inUpper || inLower) && x > 0.015;
    const d = strokeD <= 0 ? strokeD : inRightFacet ? -0.012 : Math.min(uEdge, lEdge);
    return { d, edge: Math.min(uEdge, lEdge, uRidge, lRidge) };
  }

  // SOL: Three crisp parallel slanted parallelogram bars with generous dark gaps
  const skew = 0.22;
  const halfLen = 0.37;
  const halfH = 0.076;

  const bar1: readonly [number, number][] = [
    [-halfLen + skew * 0.55, 0.34 + halfH],
    [halfLen + skew * 0.55, 0.34 + halfH],
    [halfLen - skew * 0.55, 0.34 - halfH],
    [-halfLen - skew * 0.55, 0.34 - halfH],
  ];
  const bar2: readonly [number, number][] = [
    [-halfLen - skew * 0.55, 0.0 + halfH],
    [halfLen - skew * 0.55, 0.0 + halfH],
    [halfLen + skew * 0.55, 0.0 - halfH],
    [-halfLen + skew * 0.55, 0.0 - halfH],
  ];
  const bar3: readonly [number, number][] = [
    [-halfLen + skew * 0.55, -0.34 + halfH],
    [halfLen + skew * 0.55, -0.34 + halfH],
    [halfLen - skew * 0.55, -0.34 - halfH],
    [-halfLen - skew * 0.55, -0.34 - halfH],
  ];

  const bars = [bar1, bar2, bar3];
  let inside = false;
  let edgeD = Infinity;
  for (const poly of bars) {
    if (pointInPolygon(x, y, poly)) inside = true;
    edgeD = Math.min(edgeD, distToPolygonEdge(x, y, poly));
  }
  return { d: inside ? -Math.max(0.01, edgeD) : edgeD, edge: edgeD };
}

/**
 * Sample a genuine 3D milled-edge sculptural coin with crisp raised bevel relief
 * for BTC, ETH, and SOL in the exact same particle aesthetic as the torso.
 */
function sampleCoinEmblem(symbol: 'BTC' | 'ETH' | 'SOL', count: number, seed: number): CoinSample[] {
  const rng = mulberry32(seed);
  const samples: CoinSample[] = [];
  const radius = 0.268;

  const edgeBudget = Math.floor(count * 0.14); // 3D cylindrical milled rim
  const rimBudget = Math.floor(count * 0.26); // Front & back raised bevel ring
  const fieldBudget = Math.floor(count * 0.06); // Very sparse recessed face (keeps gaps dark)
  const emblemBudget = count - edgeBudget - rimBudget - fieldBudget; // Crisp raised emblem

  // 1. Cylindrical milled coin edge (gives 3D thickness during rotation)
  for (let i = 0; i < edgeBudget; i++) {
    const a = (i / edgeBudget) * Math.PI * 2 + (rng() - 0.5) * 0.04;
    const z = (rng() * 2 - 1) * 0.022;
    const knurl = 1 + 0.012 * Math.sin(a * 64);
    samples.push({
      x: Math.cos(a) * radius * knurl,
      y: Math.sin(a) * radius * knurl,
      z,
      relief: 0.76,
    });
  }

  // 2. Front & back raised outer bevel ring (two crisp concentric bevel bands)
  for (let i = 0; i < rimBudget; i++) {
    const a = rng() * Math.PI * 2;
    const band = i % 3 === 0 ? 0.865 + rng() * 0.035 : 0.935 + rng() * 0.055;
    const rr = band * radius;
    const side = i % 2 === 0 ? 1 : -1;
    samples.push({
      x: Math.cos(a) * rr,
      y: Math.sin(a) * rr,
      z: side * (0.025 + rng() * 0.005),
      relief: 0.92,
    });
  }

  // 3. Sparse recessed disc field (strictly outside emblem bounds so symbol stays crisp)
  let fieldPlaced = 0;
  let fGuard = 0;
  while (fieldPlaced < fieldBudget && fGuard < fieldBudget * 16) {
    fGuard++;
    const a = rng() * Math.PI * 2;
    const rNorm = Math.sqrt(rng()) * 0.82;
    const ux = Math.cos(a) * rNorm;
    const uy = Math.sin(a) * rNorm;
    const { d } = coinEmblemSdf(symbol, ux, uy);
    if (d < 0.04) continue; // Keep clear negative-space halo around emblem
    const side = rng() > 0.5 ? 1 : -1;
    samples.push({
      x: ux * radius,
      y: uy * radius,
      z: side * 0.009,
      relief: 0.12,
    });
    fieldPlaced++;
  }

  // 4. High-precision raised emblem (front & mirrored-clean back face)
  let emblemPlaced = 0;
  let eGuard = 0;
  while (emblemPlaced < emblemBudget && eGuard < emblemBudget * 50) {
    eGuard++;
    const ux = (rng() * 2 - 1) * 0.76;
    const uy = (rng() * 2 - 1) * 0.76;
    if (ux * ux + uy * uy > 0.62) continue;

    const { d, edge } = coinEmblemSdf(symbol, ux, uy);
    if (d > 0.0) continue;

    // Concentrate 65% of emblem particles near crisp edges for razor-sharp outline
    if (edge > 0.032 && rng() < 0.45) continue;

    const side = emblemPlaced % 2 === 0 ? 1 : -1;
    samples.push({
      x: ux * radius,
      y: uy * radius,
      z: side * (0.030 + rng() * 0.004),
      relief: 1.0,
    });
    emblemPlaced++;
  }

  // Top-up fallback if guard hit early
  while (samples.length < count) {
    const a = rng() * Math.PI * 2;
    samples.push({
      x: Math.cos(a) * radius * 0.92,
      y: Math.sin(a) * radius * 0.92,
      z: (rng() > 0.5 ? 1 : -1) * 0.024,
      relief: 0.85,
    });
  }

  return samples;
}

export interface SculptureBuffers {
  geometry: THREE.BufferGeometry;
  totalCount: number;
}

export function buildSculptureGeometry(isMobile: boolean): SculptureBuffers {
  const torsoCount = isMobile ? 6200 : 10800;
  const handCount = isMobile ? 1600 : 2600;
  const dustCount = isMobile ? 650 : 1100;
  const coinCount = isMobile ? 1900 : 3000;
  const totalCount = torsoCount + handCount + dustCount + coinCount;

  const posBase = new Float32Array(totalCount * 3);
  const posBtc = new Float32Array(totalCount * 3);
  const posEth = new Float32Array(totalCount * 3);
  const posSol = new Float32Array(totalCount * 3);
  const scatterVec = new Float32Array(totalCount * 3);
  // aMeta: [role (0=torso, 0.25=hand, 1=dust, 2=coin), edge/relief, seed, size]
  const meta = new Float32Array(totalCount * 4);

  const rng = mulberry32(20261130);

  // 1. Sample torso + head + arms surface via SDF projection
  let placed = 0;
  let guard = 0;
  while (placed < torsoCount && guard < torsoCount * 40) {
    guard++;
    let x = (rng() * 2 - 1) * 1.05;
    let y = -0.98 + rng() * 2.38;
    let z = -0.45 + rng() * 1.25;

    const d0 = torsoSdf(x, y, z);
    if (Math.abs(d0) > 0.22) continue;

    for (let s = 0; s < 3; s++) {
      const d = torsoSdf(x, y, z);
      const [nx, ny, nz] = torsoNormal(x, y, z);
      x -= nx * d;
      y -= ny * d;
      z -= nz * d;
    }

    if (Math.abs(torsoSdf(x, y, z)) > 0.02) continue;

    const [nx, , nz] = torsoNormal(x, y, z);
    const rim = Math.max(0, 1 - Math.abs(nz));

    // Slightly favor silhouette contours & upper chest/face clarity
    if (rim < 0.25 && y < 0.4 && rng() < 0.22) continue;

    const idx = placed * 3;
    posBase[idx] = x;
    posBase[idx + 1] = y;
    posBase[idx + 2] = z;

    scatterVec[idx] = nx * (0.45 + rng() * 0.8) + (rng() - 0.5) * 0.5;
    scatterVec[idx + 1] = (rng() - 0.35) * 0.9;
    scatterVec[idx + 2] = nz * 0.45 + (rng() - 0.5) * 0.5;

    const mIdx = placed * 4;
    meta[mIdx] = 0.0; // torso
    meta[mIdx + 1] = rim;
    meta[mIdx + 2] = rng();
    meta[mIdx + 3] = 0.78 + rng() * 0.45;
    placed++;
  }

  // 2. Dedicated high-density articulated wrist, cupped palm, 4 fingers & thumb
  const handSamples = sampleArticulatedHand(handCount, rng);
  for (let i = 0; i < handSamples.length; i++) {
    const h = handSamples[i];
    const gIdx = torsoCount + i;
    const idx = gIdx * 3;
    posBase[idx] = h.x;
    posBase[idx + 1] = h.y;
    posBase[idx + 2] = h.z;

    scatterVec[idx] = h.nx * 0.35 + (rng() - 0.5) * 0.4;
    scatterVec[idx + 1] = 0.2 + rng() * 0.5;
    scatterVec[idx + 2] = h.nz * 0.35 + (rng() - 0.5) * 0.4;

    const mIdx = gIdx * 4;
    meta[mIdx] = 0.25; // hand
    meta[mIdx + 1] = h.rim;
    meta[mIdx + 2] = rng();
    meta[mIdx + 3] = h.size;
  }

  // 3. Atmospheric silhouette dust flaking off the right/back shoulder & torso edge
  for (let i = 0; i < dustCount; i++) {
    const src = Math.floor(rng() * Math.max(1, placed));
    const sIdx = src * 3;
    const gIdx = torsoCount + handCount + i;
    const pIdx = gIdx * 3;
    const drift = 0.06 + Math.pow(rng(), 1.5) * 0.62;
    posBase[pIdx] = posBase[sIdx] + 0.14 * drift + (rng() - 0.2) * drift * 0.75;
    posBase[pIdx + 1] = posBase[sIdx + 1] + (rng() - 0.45) * drift * 0.85;
    posBase[pIdx + 2] = posBase[sIdx + 2] + (rng() - 0.5) * drift * 0.55;

    scatterVec[pIdx] = 0.6 + rng() * 1.1;
    scatterVec[pIdx + 1] = (rng() - 0.4) * 1.1;
    scatterVec[pIdx + 2] = (rng() - 0.5) * 0.8;

    const mIdx = gIdx * 4;
    meta[mIdx] = 1.0; // dust
    meta[mIdx + 1] = 0.65 + rng() * 0.35;
    meta[mIdx + 2] = rng();
    meta[mIdx + 3] = 0.48 + rng() * 0.52;
  }

  // 4. Sculptural 3D coin particles hovering directly above the upturned palm
  const btc = sampleCoinEmblem('BTC', coinCount, 101);
  const eth = sampleCoinEmblem('ETH', coinCount, 202);
  const sol = sampleCoinEmblem('SOL', coinCount, 303);

  for (let i = 0; i < coinCount; i++) {
    const gIdx = torsoCount + handCount + dustCount + i;
    const pIdx = gIdx * 3;
    const b = btc[i];
    const e = eth[i];
    const s = sol[i];

    posBase[pIdx] = 0.945;
    posBase[pIdx + 1] = 0.36;
    posBase[pIdx + 2] = 0.91;

    posBtc[pIdx] = b.x;
    posBtc[pIdx + 1] = b.y;
    posBtc[pIdx + 2] = b.z;

    posEth[pIdx] = e.x;
    posEth[pIdx + 1] = e.y;
    posEth[pIdx + 2] = e.z;

    posSol[pIdx] = s.x;
    posSol[pIdx + 1] = s.y;
    posSol[pIdx + 2] = s.z;

    const ang = rng() * Math.PI * 2;
    scatterVec[pIdx] = Math.cos(ang) * (0.18 + rng() * 0.24);
    scatterVec[pIdx + 1] = 0.14 + rng() * 0.32;
    scatterVec[pIdx + 2] = Math.sin(ang) * (0.18 + rng() * 0.24);

    const mIdx = gIdx * 4;
    meta[mIdx] = 2.0; // coin
    meta[mIdx + 1] = 0.5; // per-coin relief computed dynamically in shader from |localCoin.z|
    meta[mIdx + 2] = rng();
    meta[mIdx + 3] = 0.72; // crisp uniform coin grain size
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(posBase, 3));
  geometry.setAttribute('aPosBtc', new THREE.BufferAttribute(posBtc, 3));
  geometry.setAttribute('aPosEth', new THREE.BufferAttribute(posEth, 3));
  geometry.setAttribute('aPosSol', new THREE.BufferAttribute(posSol, 3));
  geometry.setAttribute('aScatter', new THREE.BufferAttribute(scatterVec, 3));
  geometry.setAttribute('aMeta', new THREE.BufferAttribute(meta, 4));

  return { geometry, totalCount };
}
