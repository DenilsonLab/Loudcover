/* Motor de "Paisajes de ruido".
   Se carga como Web Worker (hace el cálculo) y también en Node para pruebas.
   Unidades: kilómetros. x = izquierda/derecha, y = altura, z = profundidad.
   El agua siempre queda en y = 0: el parámetro "nivel" baja o sube el terreno. */
'use strict';
const Engine = (() => {
const TAU = Math.PI * 2, SIZE = 12, HALF = 6, FAR = 12;
const { sqrt, abs, min, max, exp, sin, cos, floor, pow, imul } = Math;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const sat = x => x < 0 ? 0 : x > 1 ? 1 : x;
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = sat((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ───────── Ruido ───────── */
function rng(seed) { // ruido blanco secuencial
  let a = seed >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = imul(a ^ a >>> 15, 1 | a); t = t + imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hash2(ix, iy, s) { // ruido blanco por coordenada, 0..1
  let h = imul(ix, 374761393) + imul(iy, 668265263) + imul(s, 1274126177) | 0;
  h = imul(h ^ h >>> 13, 1274126177); h = imul(h ^ h >>> 16, 2246822519);
  return ((h ^ h >>> 15) >>> 0) / 4294967296;
}
let ND = 0, NG = 0; // derivadas del último noised()
function makeNoise(seed) {
  const r = rng(seed * 7919 + 13), P = new Uint8Array(512), GX = new Float32Array(256), GY = new Float32Array(256);
  for (let i = 0; i < 256; i++) { P[i] = i; const a = r() * TAU; GX[i] = cos(a); GY[i] = sin(a); }
  for (let i = 255; i > 0; i--) { const j = floor(r() * (i + 1)), t = P[i]; P[i] = P[j]; P[j] = t; }
  for (let i = 0; i < 256; i++) P[i + 256] = P[i];
  // Ruido de gradiente de Perlin, aprox. -1..1
  function noise(x, y) {
    const fx = floor(x), fy = floor(y), X = fx & 255, Y = fy & 255; x -= fx; y -= fy;
    const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10);
    const A = P[X] + Y, B = P[X + 1] + Y, a = P[A], b = P[B], c = P[A + 1], d = P[B + 1];
    const n0 = GX[a] * x + GY[a] * y, n1 = GX[b] * (x - 1) + GY[b] * y;
    const n2 = GX[c] * x + GY[c] * (y - 1), n3 = GX[d] * (x - 1) + GY[d] * (y - 1);
    const p = n0 + u * (n1 - n0), q = n2 + u * (n3 - n2);
    return (p + v * (q - p)) * 1.5;
  }
  // Igual, pero deja las derivadas en ND, NG
  function noised(x, y) {
    const fx = floor(x), fy = floor(y), X = fx & 255, Y = fy & 255; x -= fx; y -= fy;
    const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10);
    const du = 30 * x * x * (x * (x - 2) + 1), dv = 30 * y * y * (y * (y - 2) + 1);
    const A = P[X] + Y, B = P[X + 1] + Y, a = P[A], b = P[B], c = P[A + 1], d = P[B + 1];
    const n0 = GX[a] * x + GY[a] * y, n1 = GX[b] * (x - 1) + GY[b] * y;
    const n2 = GX[c] * x + GY[c] * (y - 1), n3 = GX[d] * (x - 1) + GY[d] * (y - 1);
    const k = n0 - n1 - n2 + n3;
    ND = 1.5 * (GX[a] + u * (GX[b] - GX[a]) + v * (GX[c] - GX[a]) + u * v * (GX[a] - GX[b] - GX[c] + GX[d]) + du * (n1 - n0 + v * k));
    NG = 1.5 * (GY[a] + u * (GY[b] - GY[a]) + v * (GY[c] - GY[a]) + u * v * (GY[a] - GY[b] - GY[c] + GY[d]) + dv * (n2 - n0 + u * k));
    return (n0 + u * (n1 - n0) + v * (n2 - n0) + u * v * k) * 1.5;
  }
  // fBm: suma de octavas
  function fbm(x, y, oct, lac = 2.03, gain = .5) {
    let s = 0, a = 1, t = 0;
    for (let i = 0; i < oct; i++) {
      s += a * noise(x, y); t += a; a *= gain;
      const nx = (x * .8 - y * .6) * lac + 17.3; y = (x * .6 + y * .8) * lac + 9.1; x = nx;
    }
    return s / t;
  }
  // Multifractal de crestas: 1-|ruido| produce filos en vez de lomas. 0..1
  function ridged(x, y, oct, lac, gain) {
    let s = 0, a = 1, t = 0, w = 1;
    for (let i = 0; i < oct; i++) {
      let n = 1 - abs(noise(x, y)); n *= n * w; w = sat(n * 1.9);
      s += n * a; t += a; a *= gain;
      const nx = (x * .8 - y * .6) * lac + 5.7; y = (x * .6 + y * .8) * lac + 31.1; x = nx;
    }
    return s / t;
  }
  // Celular de Worley: distancia al punto más cercano. 0..~1
  function worley(x, y) {
    const X = floor(x), Y = floor(y); let d = 9, id = 0;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const cx = X + i + hash2(X + i, Y + j, seed), cy = Y + j + hash2(X + i, Y + j, seed + 1);
      const e = (cx - x) * (cx - x) + (cy - y) * (cy - y); if (e < d) { d = e; id = hash2(X + i, Y + j, seed + 2); }
    }
    ND = id; return sqrt(d);
  }
  return { noise, noised, fbm, ridged, worley };
}

/* ───────── Relieve ───────── */
function terrainFns(p) {
  const N = makeNoise(p.semilla), N2 = makeNoise(p.semilla + 101);
  const off = hash2(p.semilla, 3, 9) * 60;
  const raw = (x, z) => { // devuelve las crestas ya deformadas, 0..1
    const wx = N2.fbm(x * .32 + off, z * .32, 4), wz = N2.fbm(x * .32 + 40, z * .32 + off, 4);
    const qx = x + wx * p.deformacion * 1.6, qz = z + wz * p.deformacion * 1.6;
    return N.ridged(qx / p.escala + off, qz / p.escala + 7, p.octavas, p.lacunaridad, p.persistencia);
  };
  const height = (x, z) => {
    const r = raw(x, z);
    const xc = N2.noise(z * .22 + off, 3.3) * 1.3;
    const side = smooth(p.valle * .3, p.valle * .3 + 2.8, abs(x - xc));
    const far = smooth(3.2, 8.2, z + side * 1.3);
    const m = max(far * (.30 + .70 * side), side * .30);
    const lomas = N2.fbm(x * .55 + off, z * .55 + 50, 6, 2.05, .48);
    const lx = (x - xc * .5) / (1.0 + p.valle * .75), lz = (z - 2.7) / 2.1;
    const lake = exp(-(lx * lx + lz * lz)) * .2;
    const shore = smooth(.70, .31, z + lomas * .28) * .057;
    return .035 + lomas * .13 * p.lomas - lake * (1 - smooth(.65, .24, z)) + shore + p.montanas * pow(r, 1.35) * 1.45 * m * (.55 + .45 * far) - p.nivel / 1000;
  };
  return { raw, height, N, N2 };
}
// Erosión hidráulica por gotas
function erode(H, N, drops, seed) {
  if (!drops) return;
  const r = rng(seed + 555), K = 2.4, R = 3, bx = [], bw = []; let bt = 0;
  for (let i = 0; i < N * N; i++) H[i] /= K;
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const d = sqrt(i * i + j * j); if (d < R) { bx.push(j * N + i); bw.push(1 - d / R); bt += 1 - d / R; } }
  const nb = bx.length; for (let i = 0; i < nb; i++) bw[i] /= bt;
  for (let k = 0; k < drops; k++) {
    let x = R + 1 + r() * (N - 2 * R - 3), y = R + 1 + r() * (N - 2 * R - 3), dx = 0, dy = 0, sp = 1, wa = 1, sed = 0;
    if (H[(y | 0) * N + (x | 0)] < .02) continue;
    for (let s = 0; s < 46; s++) {
      const X = x | 0, Y = y | 0, i = Y * N + X, u = x - X, v = y - Y;
      const a = H[i], b = H[i + 1], c = H[i + N], d = H[i + N + 1];
      const gx = (b - a) * (1 - v) + (d - c) * v, gy = (c - a) * (1 - u) + (d - b) * u;
      const h = a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
      const gl = sqrt(gx * gx + gy * gy) || 1e-9;
      dx = dx * .08 - gx / gl * .92; dy = dy * .08 - gy / gl * .92;
      const l = sqrt(dx * dx + dy * dy) || 1; dx /= l; dy /= l; x += dx; y += dy;
      if (x < R + 1 || y < R + 1 || x > N - R - 2 || y > N - R - 2) break;
      const X2 = x | 0, Y2 = y | 0, i2 = Y2 * N + X2, u2 = x - X2, v2 = y - Y2;
      const h2 = H[i2] * (1 - u2) * (1 - v2) + H[i2 + 1] * u2 * (1 - v2) + H[i2 + N] * (1 - u2) * v2 + H[i2 + N + 1] * u2 * v2;
      const dh = h2 - h, cap = max(-dh, .00012) * sp * wa * 4;
      if (sed > cap || dh > 0) {
        const q = dh > 0 ? min(dh, sed) : (sed - cap) * .3; sed -= q;
        H[i] += q * (1 - u) * (1 - v); H[i + 1] += q * u * (1 - v); H[i + N] += q * (1 - u) * v; H[i + N + 1] += q * u * v;
      } else {
        const q = min((cap - sed) * .3, -dh); sed += q;
        for (let n = 0; n < nb; n++) H[i + bx[n]] -= q * bw[n];
      }
      sp = sqrt(max(0, sp * sp - dh * 4)); wa *= .985;
      if (h2 < 0) break;
    }
  }
  for (let i = 0; i < N * N; i++) H[i] *= K;
}
function blur(src, N, r) { // media móvil separable, dos pasadas
  let A = Float32Array.from(src), B = new Float32Array(N * N);
  for (let pass = 0; pass < 4; pass++) {
    for (let y = 0; y < N; y++) {
      let s = 0; for (let k = -r; k <= r; k++) s += A[y * N + clamp(k, 0, N - 1)];
      for (let x = 0; x < N; x++) { B[x * N + y] = s / (2 * r + 1); s += A[y * N + min(N - 1, x + r + 1)] - A[y * N + max(0, x - r)]; }
    }
    const t = A; A = B; B = t;
  }
  return A;
}
function buildTerrain(p, N) {
  const T = terrainFns(p), H = new Float32Array(N * N), c = SIZE / (N - 1);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = T.height(i * c - HALF, j * c);
  erode(H, N, floor(p.erosion * 1000 * (N * N) / (1024 * 1024)), p.semilla);
  const GXm = new Float32Array(N * N), GZm = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = max(0, i - 1), b = min(N - 1, i + 1), d = max(0, j - 1), e = min(N - 1, j + 1);
    GXm[j * N + i] = (H[j * N + b] - H[j * N + a]) / ((b - a) * c); GZm[j * N + i] = (H[e * N + i] - H[d * N + i]) / ((e - d) * c);
  }
  const s = N / 1024, b1 = blur(H, N, max(1, round(5 * s))), b2 = blur(H, N, max(2, round(22 * s))), AO = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) AO[i] = clamp(1 - max(0, b1[i] - H[i]) * 9 - max(0, b2[i] - H[i]) * 2.4, .22, 1) * (1 + clamp((H[i] - b1[i]) * 3, 0, .15));
  return { N, H, GX: GXm, GZ: GZm, AO };
}
const round = Math.round;

/* ───────── Luz ───────── */
function sunOf(p) {
  const el = 55 * sin(Math.PI * (p.hora - 6) / 13) * Math.PI / 180, az = p.direccion * Math.PI / 180;
  return { el, az, x: sin(az) * cos(el), y: sin(el), z: cos(az) * cos(el) };
}
const BR = [.0058, .0135, .0331], BO = [.0012, .0028, .0001];
function buildSky(p) { // dispersión simple de Rayleigh y Mie, integrada por dirección
  const S = sunOf(p), Rp = 6360, Ra = 6420, NA = 24, NE = 40, BM = .006 + .02 * p.bruma, L = new Float32Array(NA * NE * 6);
  const sph = (ox, oy, oz, dx, dy, dz, R) => { const b = ox * dx + oy * dy + oz * dz, c = ox * ox + oy * oy + oz * oz - R * R, d = b * b - c; return d < 0 ? null : [-b - sqrt(d), -b + sqrt(d)]; };
  const trans = (px, py, pz, d) => {
    const g = sph(px, py, pz, d.x, d.y, d.z, Rp - 2); if (g && g[0] > 0) return null;
    const te = sph(px, py, pz, d.x, d.y, d.z, Ra)[1], st = te / 10; let r = 0, m = 0;
    for (let i = 0; i < 10; i++) { const t = (i + .5) * st, x = px + d.x * t, y = py + d.y * t, z = pz + d.z * t, h = max(0, sqrt(x * x + y * y + z * z) - Rp); r += exp(-h / 8) * st; m += exp(-h / 1.2) * st; }
    return [r, m];
  };
  for (let a = 0; a < NA; a++) for (let e = 0; e < NE; e++) {
    const az = a / (NA - 1) * Math.PI, el = pow(e / (NE - 1), 2) * Math.PI / 2 + .004;
    const d = { x: sin(az) * cos(el), y: sin(el), z: cos(az) * cos(el) }, s = { x: 0, y: S.y, z: cos(S.el) };
    const te = sph(0, Rp + .3, 0, d.x, d.y, d.z, Ra)[1]; let r = 0, m = 0, k = (a * NE + e) * 6, prev = 0;
    for (let i = 0; i < 18; i++) {
      const t1 = pow((i + 1) / 18, 2) * te, st = t1 - prev, t = prev + st * .5; prev = t1;
      const x = d.x * t, y = Rp + .3 + d.y * t, z = d.z * t, h = max(0, sqrt(x * x + y * y + z * z) - Rp), dr = exp(-h / 8) * st, dm = exp(-h / 1.2) * st;
      r += dr; m += dm; const q = trans(x, y, z, s);
      for (let c = 0; c < 3; c++) {
        const v = q ? exp(-(BR[c] + BO[c]) * (r + q[0]) - BM * 1.1 * (m + q[1])) : 0;
        const ms = .055 * exp(-BR[c] * r * .5 - BM * m * .5) * smooth(-.12, .15, S.y); // rebote múltiple aproximado
        L[k + c] += (v + ms) * dr * BR[c]; L[k + 3 + c] += (v + ms * .3) * dm * BM;
      }
    }
  }
  const q = trans(0, Rp + 1.2, 0, S) , dir = [0, 0, 0];
  if (q) for (let c = 0; c < 3; c++) dir[c] = 20 * exp(-(BR[c] + BO[c]) * q[0] - BM * 1.1 * q[1]) * smooth(-.03, .03, S.y);
  const night = smooth(.02, -.16, S.y), nz = [.011, .019, .042];
  // Luna: opuesta al sol, sólo ilumina de noche
  const mz = S.az + 2.1, mel = .62, moon = { x: sin(mz) * cos(mel), y: sin(mel), z: cos(mz) * cos(mel) };
  const useMoon = S.y < -.06, D = useMoon ? moon : { x: S.x, y: max(S.y, .012), z: S.z };
  const sunC = useMoon ? [.10 * night, .135 * night, .2 * night] : dir;
  const out = [0, 0, 0];
  function sky(dx, dy, dz) { // dirección normalizada -> out
    const el = Math.asin(clamp(dy, .004, 1)); let da = abs(Math.atan2(dx, dz) - S.az) % TAU; if (da > Math.PI) da = TAU - da;
    const fa = da / Math.PI * (NA - 1), fe = sqrt((el - .004) / (Math.PI / 2)) * (NE - 1);
    const a = min(NA - 2, fa | 0), e = min(NE - 2, fe | 0), u = fa - a, v = fe - e, k = (a * NE + e) * 6;
    const w0 = (1 - u) * (1 - v), w1 = (1 - u) * v, w2 = u * (1 - v), w3 = u * v, k2 = k + NE * 6;
    const mu = dx * S.x + dy * S.y + dz * S.z, g = .78, pr = .0597 * (1 + mu * mu);
    const pm = .1194 * (1 - g * g) * (1 + mu * mu) / ((2 + g * g) * pow(1 + g * g - 2 * g * mu, 1.5));
    for (let c = 0; c < 3; c++) {
      const R = L[k + c] * w0 + L[k + 6 + c] * w1 + L[k2 + c] * w2 + L[k2 + 6 + c] * w3, M = L[k + 3 + c] * w0 + L[k + 9 + c] * w1 + L[k2 + 3 + c] * w2 + L[k2 + 9 + c] * w3;
      out[c] = 20 * (R * pr + M * pm) + nz[c] * night * (1.25 - .75 * dy);
    }
    return out;
  }
  const amb = [0, 0, 0]; let w = 0;
  for (let a = 0; a < 16; a++) for (let e = 1; e < 7; e++) { const el = e / 7 * 1.5, A = a / 16 * TAU, k = cos(el) * sin(el); const o = sky(sin(A) * cos(el), sin(el), cos(A) * cos(el)); w += k; for (let c = 0; c < 3; c++) amb[c] += o[c] * k; }
  for (let c = 0; c < 3; c++) amb[c] *= Math.PI / w;
  const Y = c => c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
  const E = Y(amb) + Y(sunC) * .45; // irradiancia media, fija la exposición
  const expo = 3.2 / pow(E + .02, .83) * pow(2, p.exposicion) * mix(1, .44, night) * (1 - .5 * max(0, S.z) * smooth(.45, .08, S.y) * smooth(-.12, .0, S.y));
  return { S, D, sunC, amb, sky, night, useMoon, moon, expo };
}
function buildShadow(T, D, M) { // sombra suave: se marcha hacia el sol desde cada celda
  const out = new Float32Array(M * M), { N, H } = T, c = SIZE / (M - 1), k = (N - 1) / SIZE, hl = sqrt(D.x * D.x + D.z * D.z) || 1e-4, tan = D.y / hl, ux = D.x / hl, uz = D.z / hl;
  let top = 0; for (let i = 0; i < N * N; i++) if (H[i] > top) top = H[i];
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const x0 = i * c, z0 = j * c, h0 = max(0, H[round(z0 * k) * N + round(x0 * k)]) + .006; let res = 1, d = .03;
    for (let s = 0; s < 90; s++) {
      const x = x0 + ux * d, z = z0 + uz * d, y = h0 + tan * d; if (y > top || x < 0 || z < 0 || x > SIZE || z > SIZE) break;
      const q = (y - H[(z * k | 0) * N + (x * k | 0)]) / (d * .035 + .006); if (q < res) { res = q; if (q < -1) break; }
      d += .014 + d * .035;
    }
    out[j * M + i] = smooth(-1, 1, res);
  }
  return { M, S: out };
}

/* ───────── Textura 3D de nubes (Perlin × Worley) ───────── */
let TEX = null; const TN = 64;
function cloudTex() {
  if (TEX) return TEX;
  const n3 = TN, out = new Float32Array(n3 * n3 * n3), h3 = (x, y, z, s) => hash2(x + z * 57, y + z * 131, s);
  const G = []; for (let i = 0; i < 64; i++) { const u = hash2(i, 1, 5) * 2 - 1, a = hash2(i, 2, 5) * TAU, r = sqrt(1 - u * u); G.push([r * cos(a), r * sin(a), u]); }
  const per = (x, y, z, P) => {
    const X = floor(x), Y = floor(y), Z = floor(z), f = x - X, g = y - Y, h = z - Z, q = t => t * t * t * (t * (t * 6 - 15) + 10), u = q(f), v = q(g), w = q(h);
    const d = (i, j, k) => { const G0 = G[h3((X + i) % P, (Y + j) % P, (Z + k) % P, P) * 64 | 0]; return G0[0] * (f - i) + G0[1] * (g - j) + G0[2] * (h - k); };
    return mix(mix(mix(d(0, 0, 0), d(1, 0, 0), u), mix(d(0, 1, 0), d(1, 1, 0), u), v), mix(mix(d(0, 0, 1), d(1, 0, 1), u), mix(d(0, 1, 1), d(1, 1, 1), u), v), w);
  };
  const wor = P => { const pt = new Float32Array(P * P * P * 3); for (let k = 0; k < P; k++) for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) for (let c = 0; c < 3; c++) pt[((k * P + j) * P + i) * 3 + c] = h3(i, j, k, 70 + c + P);
    return (x, y, z) => { const X = floor(x), Y = floor(y), Z = floor(z); let m = 9;
      for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = ((((Z + k + P) % P) * P + (Y + j + P) % P) * P + (X + i + P) % P) * 3, a = X + i + pt[q] - x, b = Y + j + pt[q + 1] - y, c = Z + k + pt[q + 2] - z, d = a * a + b * b + c * c; if (d < m) m = d; }
      return 1 - sqrt(m); }; };
  const w1 = wor(4), w2 = wor(8), w3 = wor(16);
  for (let k = 0, q = 0; k < n3; k++) for (let j = 0; j < n3; j++) for (let i = 0; i < n3; i++, q++) {
    const x = i / n3, y = j / n3, z = k / n3;
    const pf = .5 + per(x * 4, y * 4, z * 4, 4) * .62 + per(x * 8, y * 8, z * 8, 8) * .31 + per(x * 16, y * 16, z * 16, 16) * .15;
    const wf = w1(x * 4, y * 4, z * 4) * .6 + w2(x * 8, y * 8, z * 8) * .27 + w3(x * 16, y * 16, z * 16) * .13;
    out[q] = sat(pf * .45 + wf * .72 - .12);
  }
  return TEX = out;
}
function tex3(x, y, z) {
  x = (x - floor(x)) * TN; y = (y - floor(y)) * TN; z = (z - floor(z)) * TN;
  const X = x | 0, Y = y | 0, Z = z | 0, u = x - X, v = y - Y, w = z - Z, m = TN - 1, X0 = X & m, X1 = X + 1 & m, a = ((Z & m) * TN + (Y & m)) * TN, b = ((Z & m) * TN + (Y + 1 & m)) * TN, c = ((Z + 1 & m) * TN + (Y & m)) * TN, d = ((Z + 1 & m) * TN + (Y + 1 & m)) * TN, T = TEX;
  const p = T[a + X0] + u * (T[a + X1] - T[a + X0]), q = T[b + X0] + u * (T[b + X1] - T[b + X0]), r = T[c + X0] + u * (T[c + X1] - T[c + X0]), s = T[d + X0] + u * (T[d + X1] - T[d + X0]);
  const e = p + v * (q - p); return e + w * (r + v * (s - r) - e);
}

/* ───────── Plantas: cada silueta se construye con ruido blanco ───────── */
let SPR = null;
function sprites() { // canales: sombra, normal x, alfa, máscara de pétalo (premultiplicados)
  if (SPR) return SPR;
  const make = (w, h, draw) => {
    const A = new Float32Array(w * h * 4);
    const dab = (x, y, r, sh, nx, al, k = 0) => {
      const x0 = max(0, floor(x - r)), x1 = min(w - 1, Math.ceil(x + r)), y0 = max(0, floor(y - r)), y1 = min(h - 1, Math.ceil(y + r));
      for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
        const d = sqrt((i - x) * (i - x) + (j - y) * (j - y)), a = al * sat((r - d) + .5); if (a <= 0) continue;
        const q = (j * w + i) * 4, b = 1 - a; A[q] = A[q] * b + sh * a; A[q + 1] = A[q + 1] * b + nx * a; A[q + 2] = A[q + 2] * b + a; A[q + 3] = A[q + 3] * b + k * a;
      }
    };
    draw(dab, w, h); const mips = [{ w, h, A }]; let m = mips[0];
    while (m.w > 3) { const W = m.w >> 1, Hh = m.h >> 1, B = new Float32Array(W * Hh * 4); for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) for (let c = 0; c < 4; c++) { const q = (j * 2 * m.w + i * 2) * 4 + c; B[(j * W + i) * 4 + c] = (m.A[q] + m.A[q + 4] + m.A[q + m.w * 4] + m.A[q + m.w * 4 + 4]) / 4; } m = { w: W, h: Hh, A: B }; mips.push(m); }
    return mips;
  };
  const con = [], lat = [], gra = [], flo = [];
  for (let v = 0; v < 6; v++) con.push(make(192, 384, (dab, w, h) => {
    const r = rng(v * 31 + 7), slim = .62 + r() * .3, sparse = .75 + r() * .5;
    for (let y = h - 1; y > 12; y -= 1) dab(w / 2, y, .8 + (y / h) * 3.2, .16, 0, 1);
    const rows = 46, br = [];
    for (let i = 0; i < rows; i++) {
      const f = pow(i / rows, .92), y = 6 + f * (h * .9), R = (4 + pow(f, .82) * w * .46) * slim * (.72 + r() * .42), n = 7 + floor(f * 9);
      br.length = 0; for (let b = 0; b < n; b++) br.push(r() * TAU); br.sort((a, b) => sin(a) - sin(b));
      for (const a of br) {
        if (r() > sparse) continue;
        const front = sin(a) * .5 + .5, L = R * (.7 + r() * .4), steps = max(3, floor(L / 2.6)), dr = .16 + r() * .24;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps, x = w / 2 + cos(a) * L * t, yy = y + L * dr * t * t * 1.5 + front * L * .16 * t - 1, rad = (1.5 + f * 4.6) * (1 - t * .62);
          for (let q = 0; q < 2; q++) dab(x + (r() - .5) * 6 * f, yy + rad * .5 + r() * rad * .9, rad * .55, (.16 + .22 * front) * (.6 + .5 * t), cos(a) * t, .8);
          dab(x + (r() - .5) * 5 * f, yy - r() * rad * .35, rad * .42, (.40 + .42 * front) * (.55 + .6 * t) * (.8 + r() * .4), cos(a) * t, .85);
        }
      }
    }
  }));
  for (let v = 0; v < 5; v++) lat.push(make(256, 320, (dab, w, h) => {
    const r = rng(v * 71 + 19), cl = [];
    for (let y = h - 1; y > h * .4; y--) dab(w / 2 + sin(y * .03 + v) * 4, y, 2 + (y / h) * 4.4, .2, 0, 1);
    for (let i = 0; i < 74; i++) { const a = r() * TAU, q = sqrt(r()), e = r() * 2 - 1, wd = (.27 + .1 * r()) * (e < 0 ? 1 - e * e * .55 : 1); cl.push([w / 2 + cos(a) * q * w * wd, h * .43 + e * h * .36 * sqrt(1 - q * q * .7), 9 + r() * r() * 22, sin(a) * q + (r() - .5) * .3]); }
    cl.sort((a, b) => a[3] - b[3]);
    for (const [cx, cy, R, d] of cl) for (let i = 0; i < 40 + R * 3.4; i++) {
      const a = r() * TAU, q = pow(r(), .42) * (.75 + r() * .55), nx = cos(a) * q, ny = sin(a) * q, sh = (.43 - ny * .26 - (cy / h - .42) * .45) * (.74 + .3 * d) * (.6 + r() * .75);
      dab(cx + nx * R * 1.15, cy + ny * R * .8, .9 + r() * 1.7, max(.08, sh), clamp(nx * .7 + (cx - w / 2) / w, -1, 1), .9);
    }
  }));
  for (let v = 0; v < 6; v++) gra.push(make(96, 96, (dab, w, h) => {
    const r = rng(v * 13 + 3);
    for (let i = 0; i < 44; i++) { const x0 = w / 2 + (r() - .5) * w * .5, l = h * (.35 + r() * .6), b = (r() - .5) * w * .75, s = .55 + r() * .45; for (let t = 0; t < 1; t += .016) dab(x0 + b * t * t, h - 1 - l * t * (1 - .18 * t), 1.25 * (1 - t) + .35, (.18 + .82 * t) * s, b / w, .95); }
  }));
  for (let v = 0; v < 6; v++) flo.push(make(64, 128, (dab, w, h) => { // espigas tipo lupino
    const r = rng(v * 17 + 5), ns = 1 + v % 3;
    for (let i = 0; i < 10; i++) { const b = (r() - .5) * 50, l = h * (.2 + r() * .22); for (let t = 0; t < 1; t += .02) dab(w / 2 + b * t, h - 1 - l * t, 1.6 * (1 - t) + .5, .25 + .5 * t, b / 50, .95); }
    for (let s = 0; s < ns; s++) { const x0 = w / 2 + (s - (ns - 1) / 2) * 17 + (r() - .5) * 6, tp = h * (.06 + r() * .22), ln = (r() - .5) * 8;
      for (let y = h - 1; y > tp; y -= .8) dab(x0 + ln * (1 - y / h), y, .9, .4, 0, .95);
      for (let y = tp; y < tp + h * .42; y += 1.5) { const f = (y - tp) / (h * .42), R = 1.5 + f * 5.2; for (let q = 0; q < 4; q++) { const n = r() * 2 - 1; dab(x0 + ln * (1 - y / h) + n * R, y + r() * 2, 1 + f * 1.1, .5 + .5 * r(), n, .95, 1); } } }
  }));
  return SPR = { con, lat, gra, flo };
}

/* ───────── Cámara y render por franjas ───────── */
const ZONES = ['cielo', 'nubes', 'nieve', 'roca', 'bosque', 'pradera', 'orilla', 'agua'];
const ZC = [[143, 196, 232], [240, 243, 246], [214, 226, 240], [120, 102, 94], [29, 92, 58], [142, 184, 74], [226, 200, 142], [38, 104, 168]];
function camera(p, T, W, H) {
  const k = (T.N - 1) / SIZE, g = T.H[clamp(round(p.camZ * k), 0, T.N - 1) * T.N + clamp(round((p.camX + HALF) * k), 0, T.N - 1)];
  return { x: p.camX, z: p.camZ, y: max(g, 0) + p.camAltura / 1000, f: W * p.lente / 36, hz: H * p.horizonte / 100 };
}
function renderStrip(o) {
  const { p, T, Sh, W, H, ss, x0, x1 } = o, cam = camera(p, T, W, H), SKY = buildSky(p), { D, sunC, amb, sky, expo, night, S } = SKY;
  const N1 = makeNoise(p.semilla + 7), N3 = makeNoise(p.semilla + 303), N4 = makeNoise(p.semilla + 404), tw = (T.N - 1) / SIZE, TNn = T.N, HM = T.H;
  cloudTex(); const SP = sprites();
  const mg = 14, ox = (x0 - mg) * ss, w = (x1 - x0 + 2 * mg) * ss, h = H * ss, f = cam.f * ss, hz = cam.hz * ss, cxp = W * ss / 2, px = 1 / f;
  const hs = new Float32Array(1);
  function hAt(x, z) { let a = (x + HALF) * tw, b = z * tw; const m = TNn - 1.001; a = a < 0 ? 0 : a > m ? m : a; b = b < 0 ? 0 : b > m ? m : b; const i = a | 0, j = b | 0, u = a - i, v = b - j, q = j * TNn + i, s = HM[q] + u * (HM[q + 1] - HM[q]), t = HM[q + TNn] + u * (HM[q + TNn + 1] - HM[q + TNn]); return s + v * (t - s); }
  function mapAt(M, n, x, z) { const k = (n - 1) / SIZE, m = n - 1.001, a = clamp((x + HALF) * k, 0, m), b = clamp(z * k, 0, m), i = a | 0, j = b | 0, u = a - i, v = b - j, q = j * n + i, s = M[q] + u * (M[q + 1] - M[q]), t = M[q + n] + u * (M[q + n + 1] - M[q + n]); return s + v * (t - s); }
  function hSm(x, z) { // B-spline cúbica: sin facetas cerca de la cámara
    const a = clamp((x + HALF) * tw, 1, TNn - 3), b = clamp(z * tw, 1, TNn - 3), i = a | 0, j = b | 0, u = a - i, v = b - j;
    const w0 = (1 - u) ** 3 / 6, w3 = u * u * u / 6, w1 = (4 - 6 * u * u + 3 * u * u * u) / 6, w2 = 1 - w0 - w1 - w3;
    const y0 = (1 - v) ** 3 / 6, y3 = v * v * v / 6, y1 = (4 - 6 * v * v + 3 * v * v * v) / 6, y2 = 1 - y0 - y1 - y3;
    let q = (j - 1) * TNn + i - 1; const r = q => HM[q] * w0 + HM[q + 1] * w1 + HM[q + 2] * w2 + HM[q + 3] * w3;
    return r(q) * y0 + r(q + TNn) * y1 + r(q + 2 * TNn) * y2 + r(q + 3 * TNn) * y3;
  }
  const NEAR = 1.6;
  function hFull(x, z, t) {
    if (t > NEAR) return hAt(x, z);
    const k = smooth(NEAR, NEAR * .6, t), a = k > .999 ? 0 : hAt(x, z);
    const b = hSm(x, z) + N1.noise(x * 21, z * 21) * .0022 + N1.noise(x * 70, z * 70) * .0007 + (t < .3 ? N1.noise(x * 260, z * 260) * .00016 : 0);
    return a + (b - a) * k;
  }
  // La cámara pudo quedar sobre un detalle fino: se corrige con la altura suavizada
  cam.y = max(cam.y, max(0, hFull(cam.x, cam.z, 0)) + p.camAltura / 1000);
  /* 1 · distancia al terreno: cada píxel de la columna continúa desde el anterior */
  const dep = new Float32Array(w * h).fill(1e9), kind = new Uint8Array(w * h); // 0 cielo 1 terreno 2 agua
  const tEnd = min(FAR, SIZE - cam.z);
  for (let i = 0; i < w; i++) {
    const u = (i + ox + .5 - cxp) * px; let t = .002, row = h - 1;
    let v = (hz - row - .5) * px, last = t;
    while (t < tEnd) {
      const g = hFull(cam.x + u * t, cam.z + t, t), s = g > 0 ? g : 0;
      let y = cam.y + t * v;
      while (y < s && row >= 0) {
        let td = t; if (v < 0) { const wt = -cam.y / v; if (wt <= t && wt >= last - 1e-6 && g <= .0004) td = wt; }
        dep[row * w + i] = td; kind[row * w + i] = g > 0 ? 1 : 2; row--; v += px; y = cam.y + t * v;
      }
      if (row < 0) break; last = t; t += .00025 + t * .0021;
    }
    if (kind[min(h - 1, row + 1) * w + i] === 2) while (row >= 0 && v < -.0004) { const t2 = -cam.y / v; if (t2 > 60) break; dep[row * w + i] = t2; kind[row * w + i] = 2; row--; v += px; } // lago hasta el horizonte
  }
  /* 2 · nubes volumétricas a media resolución */
  const cw = Math.ceil((x1 - x0 + 2 * mg) / 2) + 1, vMax = max(cam.hz, H - cam.hz) / cam.f + .02, ch = Math.ceil(vMax * cam.f / 2) + 2, CB = new Float32Array(cw * ch * 4);
  const cov = p.nubes, yb = 2.1, th = .55 + 1.25 * p.nubesAlto, cs = .16 / p.nubesEscala, seedOff = hash2(p.semilla, 8, 1);
  const dens = (x, y, z) => {
    const hh = (y - yb) / th; if (hh <= 0 || hh >= 1) return 0;
    const wv = .5 + N4.noise(x * .055 / p.nubesEscala + 9, z * .055 / p.nubesEscala) * .55 + N4.noise(x * .14, z * .14 + 4) * .2;
    const c = cov * 1.12 - .22 + (wv - .5) * .62, pr = smooth(0, .12, hh) * (1 - smooth(.35 + .5 * wv, 1, hh)), b = tex3(x * cs + seedOff, y * cs * 1.25, z * cs);
    let d = b * (.55 + .45 * pr) - (1 - c) * .82 + (pr - 1) * .25; if (d <= 0) return 0;
    const e = 1 - min(1, d * 1.9); if (e > 0) d -= ((1 - tex3(x * cs * 3.7, y * cs * 4.2, z * cs * 3.7 + .3)) * .22 + (.8 - tex3(x * cs * 11, y * cs * 12, z * cs * 11)) * .10) * e; return d > 0 ? min(1, d * 4.4) : 0;
  };
  if (cov > .02) for (let j = 0; j < ch; j++) {
    const v = (j + .5) * 2 / cam.f; if (v < .012) continue;
    for (let i = 0; i < cw; i++) {
      const u = ((i * 2 + 1) + x0 - mg - W / 2) / cam.f, L = sqrt(1 + u * u + v * v), ta = max(0, (yb - cam.y) / v), tb = min((yb + th - cam.y) / v, ta + 26); if (ta > 95) continue;
      const n = 34, st = (tb - ta) / n, jt = (52.9829189 * ((.06711056 * (i + x0 / 2) + .00583715 * j) % 1)) % 1;
      const mu = (u * D.x + v * D.y + D.z) / L, hg = (g, m) => (1 - g * g) / pow(1 + g * g - 2 * g * m, 1.5) * .0796, ph = (hg(.72, mu) * .55 + hg(-.18, mu) * .6 + .035) * 3.1;
      let tr = 1, r = 0, g = 0, b = 0, tm = 0, tq = 0;
      for (let s = 0; s < n && tr > .02; s++) {
        const t = ta + (s + jt) * st, x = cam.x + u * t, y = cam.y + v * t, z = cam.z + t, d = dens(x, y, z); if (d <= 0) continue;
        let od = 0; for (let q = 1, e = .07; q < 6; q++, e *= 1.75) od += dens(x + D.x * e, y + max(D.y, .1) * e, z + D.z * e) * e;
        const hh = (y - yb) / th, be = (exp(-od * 11) + .32 * exp(-od * 2.6)) * (1 - .55 * exp(-d * 9)), at = exp(-d * st * L * 7), a = tr * (1 - at), am = .30 + .55 * hh;
        r += a * (sunC[0] * be * ph + amb[0] * am * .42); g += a * (sunC[1] * be * ph + amb[1] * am * .42); b += a * (sunC[2] * be * ph + amb[2] * am * .42); tr *= at; tm += t * a; tq += a;
      }
      if (tq <= 0) continue; const o2 = sky(u / L, v / L, 1 / L), fz = 1 - exp(-pow(tm / tq / 46, 1.4)), q = (j * cw + i) * 4, A = 1 - tr;
      CB[q] = mix(r, o2[0] * A, fz); CB[q + 1] = mix(g, o2[1] * A, fz); CB[q + 2] = mix(b, o2[2] * A, fz); CB[q + 3] = A * smooth(.012, .035, v);
      if (CB[q + 3] < A) { const k = CB[q + 3] / A; CB[q] *= k; CB[q + 1] *= k; CB[q + 2] *= k; }
    }
  }
  if (cov > .02) { // suaviza el tramado del muestreo
    const S0 = Float32Array.from(CB), K = [1, 2, 1];
    for (let j = 1; j < ch - 1; j++) for (let i = 1; i < cw - 1; i++) for (let c = 0; c < 4; c++) { let a = 0; for (let m = 0; m < 3; m++) for (let n = 0; n < 3; n++) a += S0[((j + m - 1) * cw + i + n - 1) * 4 + c] * K[m] * K[n]; CB[(j * cw + i) * 4 + c] = a / 16; }
  }
  const C4 = [0, 0, 0, 0];
  function cloudAt(ip, v) { // ip: píxel interno
    const a = clamp(ip / ss / 2 - .5, 0, cw - 1.01), b = clamp(v * cam.f / 2 - .5, 0, ch - 1.01), i = a | 0, j = b | 0, s = a - i, t = b - j, q = (j * cw + i) * 4;
    for (let c = 0; c < 4; c++) C4[c] = (CB[q + c] * (1 - s) + CB[q + 4 + c] * s) * (1 - t) + (CB[q + cw * 4 + c] * (1 - s) + CB[q + cw * 4 + 4 + c] * s) * t;
    return C4;
  }
  /* cielo + sol + cordillera lejana + nubes */
  const SR = [0, 0, 0, 0]; // rgb, zona
  const cw2 = N3, farH = u => { let y = 0; const a = .02 + .075 * p.montanas; y = (cw2.ridged(u * 2.3 + 11, 3.7, 6, 2.1, .5) * .9 - .12) * a; return y; };
  const farH2 = u => (cw2.ridged(u * 3.6 + 41, 13.7, 6, 2.1, .5) * .9 - .05) * (.012 + .05 * p.montanas);
  const bx = [.55, .85, 1.35], bk = .012 + .11 * p.bruma * p.bruma;
  function skyAt(ip, u, v, stars) {
    const L = sqrt(1 + u * u + v * v), dx = u / L, dy = v / L, dz = 1 / L; let o2 = sky(dx, max(dy, .004), dz), r = o2[0], g = o2[1], b = o2[2]; SR[3] = 0;
    const hr = r, hg = g, hb = b;
    if (stars && night > .2) { // estrellas: ruido blanco
      const X = (ip + ox) / ss, Y = v * cam.f, q = 5, cx = floor(X / q), cy = floor(Y / q), r1 = hash2(cx, cy, p.semilla + 77), mw = sat(N3.fbm(u * 2 + v * 1.6 + 3, (v - u * .7) * 5, 5) * 1.6 + .5) * exp(-pow((v * 1.1 - u * .75 - .12) / .16, 2));
      if (r1 < .035 + mw * .16) { const ex = X - (cx + .2 + .6 * hash2(cx, cy, 5)) * q, ey = Y - (cy + .2 + .6 * hash2(cx, cy, 6)) * q, m = pow(hash2(cx, cy, 7), 9) * 1.6 + .035, s = exp(-(ex * ex + ey * ey) * 3.2) * m * night * smooth(.0, .15, v); const tn = hash2(cx, cy, 8); r += s * (.8 + .4 * tn); g += s * .95; b += s * (1.25 - .4 * tn); }
      r += mw * .022 * night; g += mw * .021 * night; b += mw * .029 * night;
    }
    const mu = dx * (SKY.useMoon ? D.x : S.x) + dy * (SKY.useMoon ? D.y : S.y) + dz * (SKY.useMoon ? D.z : S.z);
    if (mu > .99) { const a = Math.acos(min(1, mu)), R = SKY.useMoon ? .0085 : .0075; const d = smooth(R * 1.12, R * .9, a), k = SKY.useMoon ? 7 : 22; r += sunC[0] * d * k; g += sunC[1] * d * k; b += sunC[2] * d * k; }
    const c = cloudAt(ip, v), ia = 1 - c[3]; r = r * ia + c[0]; g = g * ia + c[1]; b = b * ia + c[2]; if (c[3] > .3) SR[3] = 1; SR.d = c[3];
    // cordilleras más allá del mapa
    for (let l = 0; l < 2; l++) { const y = l ? farH2(u) : farH(u), D0 = l ? 17 : 27; if (v < y) {
      const e = .007, sl = ((l ? farH2(u + e) : farH(u + e)) - y) / e, low = smooth(0, .045, y - v), lit = sat(.42 - clamp(sl, -.8, .8) * D.x * .45 * (1 - low) - D.z * .2 + cw2.fbm(u * 26 + v * 14, v * 34, 4) * .7) , sn = smooth(p.nieve / 1000 / D0, p.nieve / 1000 / D0 + .012, v + cw2.fbm(u * 40, v * 60, 3) * .014), dif = [mix(.17, .07, low), mix(.165, .10, low), mix(.16, .05, low)], bh = 1 + 1.6 * low;
      const ex = c => exp(-bk * bx[c] * D0 * bh), al = c => mix(dif[c], .8, sn) / Math.PI * (sunC[c] * lit + amb[c] * .8);
      let t = ex(0), t1 = ex(1), t2 = ex(2); r = al(0) * t + hr * (1 - t); g = al(1) * t1 + hg * (1 - t1); b = al(2) * t2 + hb * (1 - t2); SR[3] = sn > .5 ? 2 : 3; } }
    SR[0] = r; SR[1] = g; SR[2] = b; return SR;
  }
  /* 3 · niebla y perspectiva aérea */
  const FG = [0, 0, 0], mistA = p.neblina * p.neblina * 9;
  function fog(r, g, b, u, v, t, x, z) {
    const L = sqrt(1 + u * u + v * v), o2 = sky(u / L, .035, 1 / L), d = t * L; FG[0] = r; FG[1] = g; FG[2] = b;
    for (let c = 0; c < 3; c++) { const e = exp(-bk * bx[c] * d); FG[c] = FG[c] * e + o2[c] * (1 - e); }
    if (mistA > .001) { const B = 1 / .055, q = v * t * B, y0 = max(0, cam.y); let od = mistA * exp(-y0 * B) * t * (abs(q) < 1e-4 ? 1 : (1 - exp(-q)) / q); od *= max(0, .75 + N3.fbm(x * .9, z * 1.4, 3) * 1.3) * smooth(.1, 1.8, t); const e = exp(-od); for (let c = 0; c < 3; c++) FG[c] = FG[c] * e + (o2[c] * .7 + (amb[c] + sunC[c] * .25) * .13) * (1 - e); }
    return FG;
  }
  /* 4 · color del suelo según su franja de ruido */
  const snow = p.nieve / 1000, tl = max(.38, min(snow - .1, .95)), aut = p.otono;
  const forestAt = (x, z, y, sl) => {
    if (y < .004 || p.bosque < .01) return 0; const n = N3.fbm(x * 1.1, z * 1.1, 4) + N3.noise(x * 6, z * 6) * .22;
    return smooth(-.08, .1, n + p.bosque * 1.35 - .72) * (1 - smooth(tl - .16, tl + .04, y + n * .16)) * (1 - smooth(1.0, 1.5, sl)) * smooth(.003, .009, y);
  };
  const cloudSh = (x, z) => 1 - .62 * smooth(.0, .3, N4.fbm(x * .42 + 3, z * .42, 3) + (cov - .62) * .9) * smooth(.1, .3, cov);
  const G = [0, 0, 0, 0];
  const mshadow = (x, z) => mapAt(Sh.S, Sh.M, x, z);
  function ground(x, z, y, t, rough) { // radiancia en G, zona en G[3]
    let gx = mapAt(T.GX, TNn, x, z), gz = mapAt(T.GZ, TNn, x, z); const sl = sqrt(gx * gx + gz * gz), foot = t * px * 2.2;
    let bxg = 0, bz = 0, n0 = 0, wl = .16, k = 0;
    if (!rough) for (; k < 7 && wl > foot; k++, wl *= .42) { const n = N1.noised(x / wl + k * 9, (z + y * .6) / wl); if (k < 3) n0 += n * (.55 - k * .13); bxg += ND; bz += NG; }
    const rk = .17 * smooth(.35, 1, sl) + .045; gx += bxg * rk; gz += bz * rk;
    const v1 = N3.fbm(x * 3.1, z * 3.1, 3), fo = forestAt(x, z, y, sl) * smooth(.12, .5, t);
    // roca
    const st = N3.noise(y * 26 + v1 * 2.4 + x * .5, 4.4) * .5 + n0 * .8, q = sat(.5 + st * .5); let r = mix(.105, .235, q), g = mix(.098, .215, q), b = mix(.095, .195, q), zone = 3;
    // pradera
    const slg = 1 - smooth(.62, 1.05, sl + n0 * .3 + smooth(tl - .1, tl + .5, y) * .55), dry = sat(.35 + v1 * .9 + aut * .45 + y * .3), gv = .8 + n0 * .4;
    const gr = mix(.060, .20, dry) * gv, gg = mix(.105, .155, dry) * gv, gb = mix(.022, .045, dry) * gv; if (slg > .5) zone = 5; r = mix(r, gr, slg); g = mix(g, gg, slg); b = mix(b, gb, slg);
    // suelo de bosque
    if (fo > 0) { r = mix(r, .022 + .05 * aut, fo * .85); g = mix(g, .034 + .01 * aut, fo * .85); b = mix(b, .014, fo * .85); if (fo > .5) zone = 4; }
    // orilla de piedras: Worley de cerca, su promedio de lejos
    const sh = 1 - smooth(.0022, .0055, y + v1 * .002 + n0 * .001); if (sh > 0) { let s = .22, wt = smooth(-.0002, .0009, y); if (t < .22) { const d = N1.worley(x * 1500 / p.piedras, z * 1500 / p.piedras), id = ND, d2 = N1.worley(x * 4600 / p.piedras, z * 4600 / p.piedras), k2 = smooth(.22, .1, t); s = mix(s, (.11 + id * .25) * (1 - smooth(.35, .75, d) * .72) * (1.15 - d2 * .35), k2); bxg = 0; } s *= mix(.45, 1, wt); r = mix(r, s * 1.06, sh); g = mix(g, s, sh); b = mix(b, s * .9, sh); if (sh > .5) zone = 6; }
    // nieve
    const sn = smooth(-.05, .07, y - snow + v1 * .16 + n0 * .07 - gz * .03) * (1 - smooth(1.15 + .5 * smooth(snow, snow + .9, y), 1.75 + .7 * smooth(snow, snow + .9, y), sl + n0 * .45)); if (sn > 0) { r = mix(r, .80, sn); g = mix(g, .83, sn); b = mix(b, .87, sn); gx = mix(gx, gx - bxg * rk * .75, sn); gz = mix(gz, gz - bz * rk * .75, sn); if (sn > .5) zone = 2; }
    const L = 1 / sqrt(1 + gx * gx + gz * gz), nl = max(0, (-gx * D.x + D.y - gz * D.z) * L), sw = nl * mshadow(x, z) * cloudSh(x, z), ao = mapAt(T.AO, TNn, x, z) * (.62 + .38 * L), bo = max(0, -gx * D.x - gz * D.z) * L * .06;
    G[0] = r * .3183 * (sunC[0] * (sw + bo) + amb[0] * ao); G[1] = g * .3183 * (sunC[1] * (sw + bo) + amb[1] * ao); G[2] = b * .3183 * (sunC[2] * (sw + bo * .9) + amb[2] * ao); G[3] = zone; return G;
  }
  const lum = new Float32Array(w * h * 3), zid = new Uint8Array(w * h), val = new Uint8Array(w * h), topH = p.montanas * 1.15 + .1;
  /* 5 · plantas */
  const TL = [0, 0, 0]; let count = 0;
  function splat(mips, sx, sy, hp, buf, bw, bh, dp, t, col, pet, snowT, sunK, back, u, v, x, z, ids, flip, zone) {
    let m = 0; while (m < mips.length - 1 && mips[m].h > hp * 1.5) m++; const M = mips[m], sc = M.h / hp, wp = hp * M.w / M.h, X0 = max(0, floor(sx - wp / 2)), X1 = min(bw - 1, Math.ceil(sx + wp / 2)), Y0 = max(0, floor(sy - hp)), Y1 = min(bh - 1, floor(sy)); if (X0 > X1 || Y0 > Y1) return;
    fog(0, 0, 0, u, v, t, x, z); const f0 = FG[0], f1 = FG[1], f2 = FG[2]; fog(1, 1, 1, u, v, t, x, z); const e0 = FG[0] - f0, e1 = FG[1] - f1, e2 = FG[2] - f2, A = M.A, mw = M.w, small = hp < 5, gain = small ? 1.25 : 1;
    for (let j = Y0; j <= Y1; j++) { const ty = (j + .5 - (sy - hp)) * sc - .5; if (ty < -.5 || ty > M.h - .5) continue; const J = clamp(floor(ty), 0, M.h - 2), fy = sat(ty - J), y01 = 1 - (ty / M.h);
      for (let i = X0; i <= X1; i++) {
        const q = j * bw + i; if (dp[q] < t - .0025 - t * .004) continue; let tx = (i + .5 - (sx - wp / 2)) * sc - .5; if (flip) tx = mw - 1 - tx; if (tx < -.5 || tx > mw - .5) continue; const I = clamp(floor(tx), 0, mw - 2), fx = sat(tx - I), k = (J * mw + I) * 4, k2 = k + mw * 4, a00 = (1 - fx) * (1 - fy), a10 = fx * (1 - fy), a01 = (1 - fx) * fy, a11 = fx * fy;
        let a = A[k + 2] * a00 + A[k + 6] * a10 + A[k2 + 2] * a01 + A[k2 + 6] * a11; if (a < .012) continue;
        const s = (A[k] * a00 + A[k + 4] * a10 + A[k2] * a01 + A[k2 + 4] * a11) / a, nx = (flip ? -1 : 1) * (A[k + 1] * a00 + A[k + 5] * a10 + A[k2 + 1] * a01 + A[k2 + 5] * a11) / a, pk = (A[k + 3] * a00 + A[k + 7] * a10 + A[k2 + 3] * a01 + A[k2 + 7] * a11) / a; a = min(1, a * gain);
        const nd = max(0, nx * .75 * D.x + .42 * D.y - sqrt(max(0, 1 - nx * nx)) * .72 * D.z + .16), lt = sunK * (nd * 1.25 + back * s * .55), am = .55 + .45 * y01, sn = snowT * smooth(.3, .62, s);
        const c0 = mix(mix(col[0], pet[0], pk), .8, sn), c1 = mix(mix(col[1], pet[1], pk), .82, sn), c2 = mix(mix(col[2], pet[2], pk), .86, sn), ks = s * 1.9 * .3183, ia = 1 - a, Q = q * 3;
        buf[Q] = buf[Q] * ia + a * (c0 * ks * (sunC[0] * lt + amb[0] * am) * e0 + f0); buf[Q + 1] = buf[Q + 1] * ia + a * (c1 * ks * (sunC[1] * lt + amb[1] * am) * e1 + f1); buf[Q + 2] = buf[Q + 2] * ia + a * (c2 * ks * (sunC[2] * lt + amb[2] * am) * e2 + f2);
        if (ids && a > .5) { zid[q] = zone; val[q] = clamp(s * 210, 0, 255); }
      } }
  }
  const backL = max(0, D.z) * 1.1, NOP = [0, 0, 0];
  function trees(buf, bw, bh, dp, F, HZ, CX, OX, ids, mirror) {
    const bnd = [[tEnd, 3.2, .021, 1.25], [3.2, .9, .0145, 1.08], [.9, .03, .0105, 1]];
    for (const [zf, zn, sp, big] of bnd) for (let jz = floor((cam.z + zf) / sp); jz > (cam.z + zn) / sp; jz--) {
      const z0 = jz * sp, t0 = z0 - cam.z, ua = (OX - 60 * ss - CX) / F, ub = (OX + bw + 60 * ss - CX) / F, extra = .03, i0 = floor((cam.x + ua * t0 - extra) / sp), i1 = Math.ceil((cam.x + ub * t0 + extra) / sp);
      for (let ix = i0; ix <= i1; ix++) {
        const s = floor(sp * 1e5), r1 = hash2(ix, jz, s), r2 = hash2(ix, jz, s + 1), x = (ix + r1) * sp, z = z0 + r2 * sp * .5, t = z - cam.z; if (t < .028 || x < -HALF || x > HALF || z > SIZE) continue;
        const y = t < NEAR ? hFull(x, z, t) : hAt(x, z); if (y < .0035 || y > tl + .1) continue;
        const sl = sqrt(mapAt(T.GX, TNn, x, z) ** 2 + mapAt(T.GZ, TNn, x, z) ** 2), fo = forestAt(x, z, y, sl), r3 = hash2(ix, jz, s + 2); if (r3 > fo * .93 + (fo > 0 ? .0 : 0)) continue; if (t < .11 && abs(x - cam.x) < .024 + t * .18) continue;
        const r4 = hash2(ix, jz, s + 3), r5 = hash2(ix, jz, s + 4), grp = N3.noise(x * 2.3 + 70, z * 2.3) * .6 + r4 * .55 + .2, isL = grp < p.latifolias * 1.25, hgt = (isL ? .0105 + r5 * .007 : .0125 + r5 * .0125) * big * mix(1, .5, smooth(tl - .35, tl, y));
        const u = (x - cam.x) / t, cy = mirror ? -cam.y : cam.y, yb0 = HZ - (y - .0006 - cy) / t * F, sx = u * F + CX - OX, hp = hgt / t * F; if (hp < .7) continue; const wp = hp * .5; if (sx + wp < 0 || sx - wp > bw || yb0 < 0) continue;
        const hv = hash2(ix, jz, s + 5), dk = .72 + .5 * r5; let col;
        if (isL) { const k = sat(aut * 1.5 - hv * .5 - .1), c = hv < .45 ? [.40, .085, .014] : hv < .8 ? [.44, .20, .018] : [.36, .27, .03]; col = [mix(.058 + .03 * hv, c[0], k) * dk, mix(.105, c[1], k) * dk, mix(.02, c[2], k) * dk]; } else col = [(.026 + .012 * hv) * dk, .052 * dk, (.020 + .008 * r4) * dk];
        const set = isL ? SP.lat : SP.con, sun = mshadow(x, z) * cloudSh(x, z); if (sx >= mg * ss && sx < bw - mg * ss) count++;
        splat(set[floor(hv * set.length * .999)], sx, yb0, hp, buf, bw, bh, dp, t, col, NOP, smooth(snow - .32, snow - .05, y) * .85, sun, backL, u, (y - cam.y) / t, x, z, ids, r4 > .5, 4);
      } }
  }
  function meadow() {
    const pals = [[.20, .10, .52], [.46, .13, .42], [.58, .50, .60], [.15, .15, .55]];
    const rings = [[.34, .13, .0021, .00062], [.13, .05, .00085, .00055], [.05, .004, .00036, .0005]];
    for (const [zf, zn, sp, hg] of rings) for (let jz = floor((cam.z + zf) / sp); jz > (cam.z + zn) / sp; jz--) {
      const z0 = jz * sp, t0 = z0 - cam.z, i0 = floor((cam.x + (ox - cxp - 20) * px * t0) / sp) - 1, i1 = Math.ceil((cam.x + (ox + w - cxp + 20) * px * t0) / sp) + 1, s = floor(sp * 1e6);
      if (i1 - i0 > 4000) continue;
      for (let ix = i0; ix <= i1; ix++) {
        const x = (ix + hash2(ix, jz, s)) * sp, z = z0 + hash2(ix, jz, s + 1) * sp * .9, t = z - cam.z; if (t < .004) continue;
        const y0 = cam.y - .1; const y = hFull(x, z, t); if (y < .0028 || y < y0 - .4) continue;
        const edge = smooth(.0028, .0062, y + N3.noise(x * 30, z * 30) * .0012), r3 = hash2(ix, jz, s + 2); if (r3 > edge || hash2(ix, jz, s + 7) < smooth(snow - .03, snow + .02, y) * .93) continue; const sl = sqrt(mapAt(T.GX, TNn, x, z) ** 2 + mapAt(T.GZ, TNn, x, z) ** 2); if (sl > .85) continue;
        const r4 = hash2(ix, jz, s + 3), r5 = hash2(ix, jz, s + 4), u = (x - cam.x) / t, fl = p.flores > .01 && r5 < p.flores * .55 * smooth(-.05, .3, N3.noise(x * 17, z * 26 + 7) + N3.noise(x * 60, z * 80) * .35 + p.flores * .7 - .42), hgt = fl ? hg * (1.0 + r4 * .8) : hg * (.6 + r4 * .8), hp = hgt / t * f; if (hp < .8) continue;
        const sx = u * f + cxp - ox, sy = hz - (y - .00004 - cam.y) / t * f; if (sx + hp < 0 || sx - hp > w || sy - hp > h || sy < 0) continue;
        const dry = sat(.3 + N3.noise(x * 9, z * 9) * .5 + aut * .55 + (r4 - .5) * .5), col = [mix(.062, .25, dry), mix(.125, .185, dry), mix(.022, .055, dry)], pt = pals[floor(sat(N3.noise(x * 22 + 5, z * 22) * .8 + .35 + (r4 - .5) * .5) * 3.99)];
        const set = fl ? SP.flo : SP.gra; splat(set[floor(r5 * 977) % set.length], sx, sy, hp, lum, w, h, dep, t, col, pt, smooth(snow - .02, snow + .1, y) * .9, mshadow(x, z) * cloudSh(x, z), backL * 1.2, u, (y - cam.y) / t, x, z, true, r4 > .5, 5);
      } }
  }
  /* 6 · reflejo: la misma escena vista por una cámara espejo bajo el agua */
  const rw = x1 - x0 + 2 * mg, rh = Math.ceil(H - cam.hz) + 2, RB = new Float32Array(rw * rh * 3), rd = new Float32Array(rw * rh).fill(1e9), pf = 1 / cam.f; let any = false;
  for (let i = 0; i < kind.length; i += 3) if (kind[i] === 2) { any = true; break; }
  if (any) {
    for (let i = 0; i < rw; i++) {
      const u = (i + x0 - mg + .5 - W / 2) * pf; let hit = 0, prevT0 = tEnd;
      for (let j = 0; j < rh; j++) { // j crece hacia abajo en la foto = más elevación en el reflejo
        const v = (j + .5) * pf, t0 = cam.y / v; let t = t0, found = false;
        if (t0 < tEnd) {
          const lim = min(prevT0, tEnd); while (t < lim) { if (hAt(cam.x + u * t, cam.z + t) > -cam.y + v * t + .0003) { found = true; break; } t += .002 + t * .008; }
          if (!found) { t = max(hit, t); while (t < tEnd) { if (hAt(cam.x + u * t, cam.z + t) > -cam.y + v * t) { found = true; break; } t += .0015 + t * .0035; } }
          prevT0 = t0; hit = t;
        }
        const Q = (j * rw + i) * 3; if (found) { const x = cam.x + u * t, z = cam.z + t, y = max(.001, -cam.y + v * t); ground(x, z, y, max(t, .3), false); fog(G[0], G[1], G[2], u, (y - cam.y) / t, t, x, z); RB[Q] = FG[0]; RB[Q + 1] = FG[1]; RB[Q + 2] = FG[2]; rd[j * rw + i] = t; }
        else { skyAt(i * ss, u, v, false); RB[Q] = min(SR[0], 40); RB[Q + 1] = min(SR[1], 40); RB[Q + 2] = min(SR[2], 40); }
      }
    }
    // árboles reflejados: se pintan en un búfer invertido (elevación hacia arriba) y se devuelve
    const inv = (a, c) => { const b = new Float32Array(a.length); for (let j = 0; j < rh; j++) b.set(a.subarray((rh - 1 - j) * rw * c, (rh - j) * rw * c), j * rw * c); return b; };
    const A = inv(RB, 3), B = inv(rd, 1); trees(A, rw, rh, B, cam.f, rh, W / 2, x0 - mg, false, true); RB.set(inv(A, 3)); count = 0;
  }
  const RF = [0, 0, 0];
  function refl(ip, v) { const a = clamp(ip, 0, rw - 1.01), b = clamp(v * cam.f - .5, 0, rh - 1.01), i = a | 0, j = b | 0, s = a - i, t = b - j, q = (j * rw + i) * 3, q2 = q + rw * 3; for (let c = 0; c < 3; c++) RF[c] = (RB[q + c] * (1 - s) + RB[q + 3 + c] * s) * (1 - t) + (RB[q2 + c] * (1 - s) + RB[q2 + 3 + c] * s) * t; return RF; }
  /* 7 · color de cada píxel */
  const ab = [.42, .075, .05];
  for (let j = 0; j < h; j++) {
    const v = (hz - j - .5) * px;
    for (let i = 0; i < w; i++) {
      const q = j * w + i, u = (i + ox + .5 - cxp) * px, Q = q * 3, k = kind[q], t = dep[q];
      if (k === 0) { skyAt(i, u, v, true); lum[Q] = SR[0]; lum[Q + 1] = SR[1]; lum[Q + 2] = SR[2]; zid[q] = SR[3]; val[q] = SR[3] > 1 ? 70 : clamp((SR.d || 0) * 215 + 14, 0, 255); continue; }
      const x = cam.x + u * t, z = cam.z + t;
      if (k === 1) { const y = max(.00005, t < NEAR ? hFull(x, z, t) : hAt(x, z)); ground(x, z, y, t, false); fog(G[0], G[1], G[2], u, v, t, x, z); zid[q] = G[3]; val[q] = clamp(28 + 227 * pow(y / topH, .7), 0, 255); }
      else {
        const far = t > tEnd, dpt = far ? 80 : max(0, -hFull(x, z, t)) * 1000, fl = t * px / max(-v, .002) * 1.2, ft = t * px * 1.2;
        const patch = sat(.55 + N4.fbm(x * .9, z * 3.2, 3) * 1.5), amp = p.oleaje * (.16 + patch) * smooth(0, .8, dpt + .25); let nx = 0, nz = 0, un = 0, wl = .034;
        for (let c = 0; c < 7; c++, wl *= .46) { const a = amp * .036; const fd = smooth(wl * 1.1, wl * .25, fl); if (fd < 1) un += (1 - fd) * a; if (fd > 0 && ft < wl) { N1.noised(x / wl * .62 + c * 7, z / wl * 1.3 + c * 3); nx += ND * a * fd * .6; nz += NG * a * fd; } }
        const L = sqrt(1 + u * u + v * v), cs0 = -v / L; let ct = clamp(cs0 + nz * .9 + un * .25, .01, 1), F = .02 + .98 * pow(1 - ct, 5); F *= 1 - min(.35, un * 1.6);
        const vr = max(.0015, -v - 2 * nz * .55), sp = min(.05, un * .55), ip = i / ss - .5 + nx * 1.4 * cam.f * .35; let r = 0, g = 0, b = 0; const n = sp * cam.f > .7 ? 5 : 1; for (let s = 0; s < n; s++) { refl(ip, n > 1 ? max(.0015, vr + sp * (s / 2 - .55)) : vr); r += RF[0]; g += RF[1]; b += RF[2]; } r /= n; g /= n; b /= n;
        // cuerpo de agua: fondo atenuado + dispersión turquesa
        const sh = mshadow(x, z) * cloudSh(x, z), pth = dpt * (1 + 1 / max(.35, cs0 + .3)); let bed = .20; if (t < .22 && dpt < 6) { const d = N1.worley(x * 1500 / p.piedras + nx * 2, z * 1500 / p.piedras + nz * 2); bed = .09 + ND * .2 * (1 - smooth(.35, .8, d) * .7); }
        const sc = [.010, .052, .064]; const Bc = [];
        for (let c = 0; c < 3; c++) { const a = exp(-ab[c] * pth), li = (sunC[c] * D.y * sh * .8 + amb[c]) * .3183; Bc[c] = li * (bed * a * [1, .97, .85][c] + sc[c] * (1 - exp(-pth * .16))); }
        r = r * F + Bc[0] * (1 - F); g = g * F + Bc[1] * (1 - F); b = b * F + Bc[2] * (1 - F);
        // brillo del sol sobre las olas
        const hx = D.x - u / L, hy = D.y - v / L, hz2 = D.z - 1 / L, hl = 1 / sqrt(hx * hx + hy * hy + hz2 * hz2), ax = hx * hl / (hy * hl) + nx, az = hz2 / hy + nz, va = pow(.012 + amp * .05 + un * .5, 2), gl = exp(-(ax * ax + az * az) / va / 2) / (va * 40) * F * sh * (SKY.useMoon ? .5 : 1); r += min(30, sunC[0] * gl); g += min(30, sunC[1] * gl); b += min(30, sunC[2] * gl);
        fog(r, g, b, u, v, min(t, 30), x, z); zid[q] = 7; val[q] = clamp(60 + (nz + nx) * 900 * (p.oleaje > .01 ? 1 : 0) + patch * 34, 0, 255);
      }
      lum[Q] = FG[0]; lum[Q + 1] = FG[1]; lum[Q + 2] = FG[2];
    }
  }
  trees(lum, w, h, dep, f, hz, cxp, ox, true, false); meadow();
  /* 8 · revelado: promedio, curva tonal, viñeta y grano */
  const ow = x1 - x0, img = new Uint8ClampedArray(ow * H * 4), zi = new Uint8Array(ow * H), va = new Uint8Array(ow * H), aces = x => sat((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14)), votes = new Uint8Array(8);
  for (let j = 0; j < H; j++) for (let i = 0; i < ow; i++) {
    let r = 0, g = 0, b = 0, vv = 0; votes.fill(0); const vx = (i + x0) / W * 2 - 1, vy = j / H * 2 - 1, vg = 1 - .20 * pow((vx * vx + vy * vy) * .5, 1.4), ex = expo * vg * .6;
    for (let a = 0; a < ss; a++) for (let c = 0; c < ss; c++) { const q = (j * ss + a) * w + (i + mg) * ss + c, Q = q * 3; r += aces(lum[Q] * ex); g += aces(lum[Q + 1] * ex); b += aces(lum[Q + 2] * ex); votes[zid[q]]++; vv += val[q]; }
    const s2 = 1 / (ss * ss); r *= s2; g *= s2; b *= s2; const l = r * .3 + g * .59 + b * .11, st = 1.12; r = sat(l + (r - l) * st); g = sat(l + (g - l) * st); b = sat(l + (b - l) * st);
    const gn = (hash2(i + x0, j, p.semilla) + hash2(i + x0, j, p.semilla + 1) - 1) * p.grano * 14, o4 = (j * ow + i) * 4; img[o4] = pow(r, .4545) * 255 + gn; img[o4 + 1] = pow(g, .4545) * 255 + gn; img[o4 + 2] = pow(b, .4545) * 255 + gn; img[o4 + 3] = 255;
    let bz = 0; for (let c = 1; c < 8; c++) if (votes[c] > votes[bz]) bz = c; zi[j * ow + i] = bz; va[j * ow + i] = vv * s2;
  }
  return { x0, x1, img, zi, va, count };
}

/* ───────── Mapa cenital y muestras de cada ruido ───────── */
function topMap(p, T, Sh, M) {
  const relief = new Uint8ClampedArray(M * M * 4), zone = new Uint8ClampedArray(M * M * 4), N3 = makeNoise(p.semilla + 303), snow = p.nieve / 1000, tl = max(.38, min(snow - .1, .95)), k = (T.N - 1) / (M - 1), topH = p.montanas * 1.15 + .1;
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const J = M - 1 - j, q = round(J * k) * T.N + round(i * k), y = T.H[q], gx = T.GX[q], gz = T.GZ[q], sl = sqrt(gx * gx + gz * gz), o = (j * M + i) * 4, x = i / (M - 1) * SIZE - HALF, z = J / (M - 1) * SIZE;
    const g = y > 0 ? 40 + 215 * pow(sat(y / topH), .7) : max(0, 34 + y * 160); relief[o] = relief[o + 1] = relief[o + 2] = g; relief[o + 3] = 255;
    let c = 3; if (y <= 0) c = 7; else if (y < .004) c = 6; else { const n = N3.fbm(x * 1.1, z * 1.1, 4) + N3.noise(x * 6, z * 6) * .22; if (y > snow - N3.fbm(x * 3.1, z * 3.1, 3) * .16 && sl < 1.15) c = 2; else if (p.bosque > .01 && n + p.bosque * 1.35 - .72 > .01 && y + n * .16 < tl - .06 && sl < 1.25) c = 4; else if (sl + smooth(tl - .1, tl + .5, y) * .55 < .84) c = 5; }
    const l = y <= 0 ? 1 + max(-.45, y * 3) : clamp(.95 + (-gx * .6 + gz * .5) * .45, .45, 1.35); for (let a = 0; a < 3; a++) zone[o + a] = ZC[c][a] * l; zone[o + 3] = 255;
  }
  return { M, relief, zone };
}
function tiles(p, S) { // una muestra cruda de cada ruido, en gris
  const T = terrainFns(p), N3 = makeNoise(p.semilla + 303), N4 = makeNoise(p.semilla + 404), N1 = makeNoise(p.semilla + 7), N2 = T.N2; cloudTex();
  const fn = {
    crestas: (x, y) => pow(T.N.ridged(x * 12 / p.escala, y * 12 / p.escala + 7, p.octavas, p.lacunaridad, p.persistencia), 1.2) * 1.35,
    fbm: (x, y) => .5 + N2.fbm(x * 6, y * 6, 6, 2.05, .48) * .95,
    deformacion: (x, y) => T.raw(x * 9 - 4.5, y * 9) * 1.15,
    mascara: (x, y) => smooth(-.1, .1, N3.fbm(x * 7, y * 7, 4) + N3.noise(x * 34, y * 34) * .22 + p.bosque * 1.35 - .72),
    nubes: (x, y) => { const v = tex3(x * 1.2 / p.nubesEscala + .1, y * 1.2 / p.nubesEscala, .37); return (v - .25) * 1.7; },
    worley: (x, y) => { const d = N1.worley(x * 11 / p.piedras, y * 11 / p.piedras); return (.35 + ND * .65) * (1 - smooth(.3, .8, d) * .8); },
    olas: (x, y) => { let s = 0, a = 1; for (let i = 0, w = 6; i < 5; i++, w *= 2.1, a *= .62) s += a * N1.noise(x * w * .62, y * w * 2.4 + i * 7); return .5 + s * (.1 + p.oleaje * .55); },
    blanco: (x, y) => hash2(floor(x * 90), floor(y * 90), p.semilla),
  }, out = {};
  for (const n in fn) { const a = new Uint8ClampedArray(S * S * 4); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const o = (j * S + i) * 4; a[o] = a[o + 1] = a[o + 2] = sat(fn[n](i / S, j / S)) * 255; a[o + 3] = 255; } out[n] = a; }
  return { S, out };
}
return { buildTerrain, buildSky, buildShadow, renderStrip, topMap, tiles, camera, sunOf, ZONES, ZC, SIZE };
})();

if (typeof module !== 'undefined') module.exports = Engine;
else if (typeof WorkerGlobalScope !== 'undefined') {
  let cur = null;
  onmessage = ({ data: m }) => {
    try {
      if (m.op === 'terreno') { const T = Engine.buildTerrain(m.p, m.N); postMessage({ op: m.op, job: m.job, T }); }
      else if (m.op === 'sombra') { const Sh = Engine.buildShadow(m.T, Engine.buildSky(m.p).D, m.M); postMessage({ op: m.op, job: m.job, Sh, map: Engine.topMap(m.p, m.T, Sh, 256) }); }
      else if (m.op === 'escena') cur = m;
      else if (m.op === 'franja') { const r = Engine.renderStrip({ ...cur, x0: m.x0, x1: m.x1 }); postMessage({ op: m.op, job: m.job, ...r }, [r.img.buffer, r.zi.buffer, r.va.buffer]); }
      else if (m.op === 'muestras') postMessage({ op: m.op, job: m.job, ...Engine.tiles(m.p, 180) });
    } catch (e) { postMessage({ op: 'error', job: m.job, msg: String(e && e.stack || e) }); }
  };
}
