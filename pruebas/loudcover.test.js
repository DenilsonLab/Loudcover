// Se corren con: npm test (Node 18 o más nuevo, sin instalar nada)
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync } = require('node:child_process');
const test = require('node:test'), assert = require('node:assert'), loudcover = require('../loudcover.js');
const avisos = []; console.warn = function (m) { avisos.push(m); };

test('sin cargar los extras, un estilo extra avisa y dibuja con tele', function () {
  loudcover({ figura: 'mar', estilo: 'chibi' });
  assert.equal(loudcover.ultima.estilo, 'tele'); assert.match(avisos.pop(), /Falta cargar estilos\/chibi\.js/);
});

test('todas las figuras en todos los estilos y paletas dan un SVG sano', function () {
  loudcover.extras.forEach(function (n) { require('../estilos/' + n + '.js'); });
  function revisa(o) {
    const s = loudcover(o), donde = JSON.stringify(o);
    assert.ok(s.startsWith('<svg xmlns=') && s.endsWith('</svg>'), donde); assert.doesNotMatch(s, /NaN|undefined|Infinity/, donde);
    const ids = new Set(Array.from(s.matchAll(/ id="([^"]+)"/g), function (m) { return m[1]; }));
    for (const m of s.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)) assert.ok(ids.has(m[1] || m[2]), donde + ' usa ' + m[0]);
    for (const e of s.match(/<[a-zA-Z][^>]*>/g)) { const a = Array.from(e.matchAll(/\s([\w:-]+)="/g), function (m) { return m[1]; }); assert.equal(new Set(a).size, a.length, donde + ' repite un atributo'); }
  }
  loudcover.paisajes.forEach(function (f) { loudcover.estilos.forEach(function (e, i) { for (let q = 0; q < 4; q++) revisa({ figura: f, estilo: e, paleta: q, semilla: 1 + q * 97 + i, animar: q % 2 === 0 }); }); });
  loudcover.abstractas.forEach(function (f) { loudcover.paletas.forEach(function (_, q) { revisa({ figura: f, paleta: q, semilla: q + 1, animar: q % 2 === 0 }); }); });
});

test('la misma semilla da el mismo dibujo, y puede ser un texto', function () {
  const o = { figura: 'campo', semilla: 'mi-primer-articulo' };
  assert.equal(loudcover(o), loudcover(o)); assert.notEqual(loudcover(o), loudcover({ figura: 'campo', semilla: 'otro-articulo' }));
  assert.equal(loudcover({ semilla: 7 }), loudcover({ semilla: '7' }));
});

test('valores raros no rompen el dibujo ni se cuelan en el SVG', function () {
  [{ paleta: -1 }, { paleta: 1.5 }, { paleta: 'x' }, { paleta: 1e20 }, { semilla: -3 }, { semilla: NaN }, { semilla: 0 }, { figura: 'toString' }, { figura: 'playa' }, { estilo: '"><script>' }, { semilla: '"><script>' }].forEach(function (o) {
    assert.doesNotMatch(loudcover(o), /NaN|undefined|<script/, JSON.stringify(o));
  });
  assert.ok(avisos.some(function (m) { return /No existe "playa"/.test(m); }));
});

test('los nombres de antes siguen funcionando', function () {
  assert.equal(loudcover({ figura: 'dinosaurios', semilla: 5 }), loudcover({ figura: 'volcan', semilla: 5 }));
  assert.equal(loudcover({ figura: 'caricatura', semilla: 5 }), loudcover({ figura: 'paisaje', semilla: 5 }));
});

test('en Node, pinta() no hace nada', function () { assert.equal(loudcover.pinta(), undefined); });

test('los nombres en inglés dan lo mismo que en español', function () {
  const N = loudcover.nombres;
  Object.keys(N.figura).forEach(function (k) { assert.equal(loudcover({ scene: k, seed: 9 }), loudcover({ figura: N.figura[k], semilla: 9 }), k); });
  Object.keys(N.estilo).filter(function (k) { return k !== 'random'; }).forEach(function (k) { assert.equal(loudcover({ scene: 'sea', style: k, seed: 9 }), loudcover({ figura: 'mar', estilo: N.estilo[k], semilla: 9 }), k); });
  assert.equal(loudcover({ scene: 'sea', palette: 'Night', seed: 9, animate: true }), loudcover({ figura: 'mar', paleta: 2, semilla: 9, animar: true }));
  // Cada figura y cada estilo tiene su nombre en inglés, o se escribe igual
  const iguales = ['comic', 'retro', 'chibi', 'editorial'];
  loudcover.figuras.forEach(function (f) { assert.ok(Object.values(N.figura).includes(f), f); }); loudcover.estilos.forEach(function (e) { assert.ok(iguales.includes(e) || Object.values(N.estilo).includes(e), e); });
});

test('con colores propios solo salen esos tonos, en todos los estilos', function () {
  function tono(c) { const q = [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }), M = Math.max(...q), m = Math.min(...q); if (M - m < 24) return null; const h = M === q[0] ? (q[1] - q[2]) / (M - m) : M === q[1] ? 2 + (q[2] - q[0]) / (M - m) : 4 + (q[0] - q[1]) / (M - m); return (h * 60 + 360) % 360; }
  loudcover.paisajes.forEach(function (f) { loudcover.estilos.forEach(function (e, i) {
    const s = loudcover({ scene: f, style: e, seed: i + 1, palette: i % 4, colors: '#6c47ff' });
    (s.match(/#[0-9a-f]{6}(?=["';)])/gi) || []).forEach(function (c) { const h = tono(c); assert.ok(h === null || (h > 225 && h < 290), f + ' ' + e + ' trae ' + c); });
  }); });
  ['#6c47ff', '6C47FF', 'rgb(108, 71, 255)', ['#6c47ff']].forEach(function (c) { assert.equal(loudcover({ scene: 'sea', seed: 2, palette: 0, colors: c }), loudcover({ scene: 'sea', seed: 2, palette: 0, colors: '#6c47ff' }), String(c)); });
  ['', 'azul', '"><script>', '#12', [], ['#fff', 'nada'], '#fff', '#000', '#ff0000,#ff0000'].forEach(function (c) { ['sea', 'tiles'].forEach(function (f) { assert.doesNotMatch(loudcover({ scene: f, seed: 2, colors: c }), /NaN|undefined|<script/, String(c)); }); });
  assert.equal(loudcover({ scene: 'sea', seed: 2 }), loudcover({ figura: 'mar', semilla: 2 }), 'los colores no se quedan pegados');
});

test('el espacio para el título agrega la bruma y dice qué color de texto usar', function () {
  ['left', 'right', 'center', 'top', 'bottom'].forEach(function (l) { loudcover.estilos.forEach(function (e) {
    const s = loudcover({ scene: 'castle', style: e, seed: 4, palette: 0, textSide: l }), id = s.match(/id="([^"]+-v)"/); assert.ok(id && s.includes('url(#' + id[1] + ')')); assert.match(loudcover.ultima.texto, /^#[0-9a-f]{6}$/);
  }); });
  assert.equal(loudcover({ scene: 'sea', seed: 4 }).includes('-v"'), false); assert.equal(loudcover.ultima.texto, undefined);
});

test('auto sigue la hora', function () {
  const R = global.Date; function a(h) { global.Date = class extends R { getHours() { return h; } }; try { loudcover({ scene: 'sea', palette: 'auto' }); return loudcover.ultima.paleta; } finally { global.Date = R; } }
  assert.deepEqual([3, 6, 7, 12, 17, 18, 19, 20, 23].map(a), [2, 1, 0, 0, 0, 1, 1, 2, 2]);
  loudcover({ scene: 'sea', palette: 'theme' }); assert.equal(loudcover.ultima.paleta, 0);
});

test('los archivos comprimidos dibujan lo mismo (si falla: npm install y npm run min)', function () {
  const min = require('../loudcover.min.js'); loudcover.extras.forEach(function (n) { require('../estilos/' + n + '.min.js'); });
  loudcover.figuras.forEach(function (f, i) { loudcover.estilos.forEach(function (e, j) { const o = { figura: f, estilo: e, paleta: (i + j) % 4, semilla: i * 20 + j + 1, animar: j % 2 > 0, colores: j % 3 ? undefined : '#e4002b,#ffb81c', ladoTexto: j % 4 ? undefined : 'left' }; assert.ok(min(o) === loudcover(o), JSON.stringify(o)); }); });
});

test('el comando guarda SVG y avisa los errores', function () {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'loudcover-')), bin = path.join(__dirname, '..', 'bin', 'loudcover.js');
  function corre() { return spawnSync(process.execPath, [bin].concat([].slice.call(arguments)), { cwd: d, encoding: 'utf8' }); }
  try {
    let r = corre('a/b.svg', '--scene', 'sea', '--style=gothic', '--seed', 'hola', '--text-side', 'left'); assert.equal(r.status, 0, r.stderr); assert.match(fs.readFileSync(path.join(d, 'a', 'b.svg'), 'utf8'), /^<svg [^>]*width="1200" height="630"/);
    [['c.svg', '--nada', '1'], ['c.gif'], ['c.svg', '--seed'], ['c.svg', '--width', 'x']].forEach(function (a) { r = corre.apply(null, a); assert.equal(r.status, 1, a.join(' ')); assert.ok(r.stderr); });
    assert.deepEqual(fs.readdirSync(d), ['a']);
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
});
