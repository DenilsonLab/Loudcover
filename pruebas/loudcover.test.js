// Se corren con: npm test (Node 18 o más nuevo, sin instalar nada)
const test = require('node:test'), assert = require('node:assert'), loudcover = require('../loudcover.js');
const avisos = []; console.warn = function (m) { avisos.push(m); };

test('sin cargar los extras, un estilo extra avisa y dibuja con tele', function () {
  loudcover({ figura: 'mar', estilo: 'chibi' });
  assert.equal(loudcover.ultima.estilo, 'tele'); assert.match(avisos.pop(), /falta cargar estilos\/chibi\.js/);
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
  assert.ok(avisos.some(function (m) { return /no existe la figura "playa"/.test(m); }));
});

test('los nombres de antes siguen funcionando', function () {
  assert.equal(loudcover({ figura: 'dinosaurios', semilla: 5 }), loudcover({ figura: 'volcan', semilla: 5 }));
  assert.equal(loudcover({ figura: 'caricatura', semilla: 5 }), loudcover({ figura: 'paisaje', semilla: 5 }));
});

test('en Node, pinta() no hace nada', function () { assert.equal(loudcover.pinta(), undefined); });
