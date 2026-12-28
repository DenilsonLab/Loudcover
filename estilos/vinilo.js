/* Loudcover, estilo "vinilo": maqueta de vinilo y plastilina.
   Casi sin líneas: el volumen sale de degradados con luz principal, sombra cálida y luz de borde.
   Se carga después de loudcover.js y se usa con data-estilo="vinilo". */
(function (L) {
  if (!L) { console.error('Loudcover: carga loudcover.js antes que los archivos de estilos/'); return; }
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, vivo = u.vivo, mezcla = u.mezcla;
  var OSCURO = '#4b2238', ROPA = ['#ff6f59', '#ffc145', '#35b0ab', '#f0628a', '#5b7cfa', '#7bc86c', '#9a6ae0'];
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function som(c, k) { return mezcla(c, u.luz(c) > .8 ? '#a8587c' : '#4d1244', k); }
  function cla(c, k) { return mezcla(c, '#fff9f0', k); }
  function st(o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>'; }
  // Bola de vinilo: brillo suave arriba a la izquierda, sombra cálida y rebote de luz en el borde
  function cel(t, c) { return def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".46" cy=".44" r=".66" fx=".32" fy=".2">' + st(0, cla(c, .34)) + st(.4, cla(c, .1)) + st(.7, c) + st(1, som(c, .3)) + '</radialGradient>'; }); }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function bola(t, x, y, a, b, c) { return OV(x, y, a, b === undefined ? a : b, cel(t, c)); }
  // Tubo: tres trazos, de la sombra a la luz
  function tubo(d, w, c) { return lin(d, w, som(c, .34)) + '<g transform="translate(' + r1(-w * .07) + ' ' + r1(-w * .09) + ')">' + lin(d, r1(w * .7), c) + '</g><g transform="translate(' + r1(-w * .16) + ' ' + r1(-w * .2) + ')">' + lin(d, r1(w * .3), cla(c, .16)) + '</g>'; }
  // Reflejo de la luz de estudio, como una ventana curva
  function brillo(x, y, s, a) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="' + (a || .55) * .5 + '">' + lin('M-18 8Q-14 -8 6 -12M-11 12Q-8 0 9 -4M-3 14Q0 6 11 3', 2.6, '#fff4e2') + '</g>'; }

  // Las líneas que esperaban heredar la tinta reciben un color propio
  function conLinea(s, c) { return s.replace(/<path (d="[^"]*" fill="none")(?![^>]* stroke=")/g, '<path $1 stroke="' + c + '"'); }

  function nube(t, x, y, w, noc) { var c = noc ? '#8f8fd6' : '#ffffff'; return [[-.62, .02, .3], [.64, .04, .28], [-.3, -.16, .38], [.34, -.12, .36], [0, -.02, .42]].map(function (a) { return bola(t, x + a[0] * w, y + a[1] * w, a[2] * w, a[2] * w * .84, c); }).join(''); }
  function monte(t, w, h, c, nev) { return p('M' + r(-w) + ' 60Q' + r(-w * .52) + ' ' + r(-h * .2) + ' ' + r(-w * .2) + ' ' + r(-h * .84) + 'Q0 ' + r(-h * 1.14) + ' ' + r(w * .2) + ' ' + r(-h * .84) + 'Q' + r(w * .52) + ' ' + r(-h * .2) + ' ' + r(w) + ' 60Z', cel(t, c)) + (nev ? P(t, 'M' + r(-w * .29) + ' ' + r(-h * .67) + 'Q' + r(-w * .2) + ' ' + r(-h * .86) + ' ' + r(-w * .17) + ' ' + r(-h * .89) + 'Q0 ' + r(-h * 1.14) + ' ' + r(w * .17) + ' ' + r(-h * .89) + 'Q' + r(w * .2) + ' ' + r(-h * .86) + ' ' + r(w * .29) + ' ' + r(-h * .67) + 'Q' + r(w * .2) + ' ' + r(-h * .5) + ' ' + r(w * .1) + ' ' + r(-h * .64) + 'Q0 ' + r(-h * .48) + ' ' + r(-w * .1) + ' ' + r(-h * .64) + 'Q' + r(-w * .2) + ' ' + r(-h * .52) + ' ' + r(-w * .29) + ' ' + r(-h * .67) + 'Z', '#ffffff') : ''); }

  L.agrega('vinilo', {
    tinta: 'none', grosor: 1, cel: cel,
    linea: function (c, w, s) { return '<g stroke="none">' + conLinea(s, u.osc(c, .1)) + '</g>'; },
    viejo: function (t, s) { return conLinea(this(t, s), OSCURO); },
    tvCielo: function (t, c, noc, nubes) {
      var x = u.solX(t), y = entre(t, 230, 285), o = p('M0 0h1600v900H0Z', u.grad(t, [[0, noc ? mezcla(c[0], '#120a3a', .3) : c[0]], [.7, noc ? mezcla(c[1], '#c77ad0', .3) : cla(c[1], .45)]]), SIN), i, l, q;
      o += OV(x, y + 40, 640, 460, def(t, 'foco', function (n) { return '<radialGradient id="' + n + '">' + st(0, noc ? '#b9a6ff' : '#fff6d8', noc ? .4 : .85) + st(1, noc ? '#b9a6ff' : '#fff6d8', 0) + '</radialGradient>'; }));
      if (noc) for (i = 0; i < 26; i++) { q = uno(t, [4, 5, 7]); o += OV(t.azar() * W, entre(t, 40, 480), q, q, cel(t, '#ffe9a8')); }
      o += bola(t, x, y, 88, 88, noc ? '#ffe9b8' : '#ffc53d') + (noc ? [[-30, -20, 17], [26, 26, 21], [-22, 40, 10], [36, -28, 11]].map(function (a) { return OV(x + a[0], y + a[1], a[2], a[2] * .86, som('#ffe9b8', .22)); }).join('') : '') + '<g transform="translate(' + r(x) + ' ' + r(y) + ')">' + brillo(-34, -38, 2, .6) + '</g>';
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 220) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 220, 370), entre(t, 80, 130), noc)); return o;
    },
    tvNube: function (t, x, y, w) { return nube(t, x, y, w, false); },
    tvSuelo: function (t, y, c, k, o) {
      var q = [], x, d, i, s, h, b; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); d = u.curva(q); s = '<g transform="translate(0 -9)">' + lin(d, 26, 'rgba(50,14,60,.1)') + '</g>' + p(d + 'V960H-160Z', u.grad(t, [[0, cla(c, .3)], [.14, c], [1, som(c, .42)]]), SIN) + '<g transform="translate(0 9)">' + lin(d, 13, cla(c, .5)) + '</g><g transform="translate(0 24)" opacity=".45">' + lin(d, 18, cla(c, .3)) + '</g>';
      for (i = 0; i < 9; i++) { x = t.azar() * W; h = entre(t, 40, 180); b = entre(t, 6, 15); s += OV(x + 3, y(x) + h + b * .5, b * 1.4, b * .5, 'rgba(42,15,46,.18)') + bola(t, x, y(x) + h, b, b * .8, t.azar() < .3 ? uno(t, ROPA) : cla(c, .15)); } return s;
    },
    tvMonte: monte, tvMesa: function (t, w, h, c) { return p('M' + -w + ' 50Q' + r(-w * .8) + ' ' + r(-h * .4) + ' ' + r(-w * .74) + ' ' + r(-h * .84) + 'Q' + r(-w * .72) + ' ' + -h + ' ' + r(-w * .5) + ' ' + -h + 'H' + r(w * .5) + 'Q' + r(w * .72) + ' ' + -h + ' ' + r(w * .74) + ' ' + r(-h * .84) + 'Q' + r(w * .8) + ' ' + r(-h * .4) + ' ' + w + ' 50Z', cel(t, c)) + lin('M' + r(-w * .52) + ' ' + r(-h * .62) + 'H' + r(w * .5) + 'M' + r(-w * .6) + ' ' + r(-h * .34) + 'H' + r(w * .58), 9, som(c, .18)); },
    tvArbol: function (t, c) { return tubo('M0 4Q-3 -30 0 -76', 21, '#a5674a') + tubo('M-2 -44L-22 -72', 11, '#a5674a') + vivo(t, 'mece', bola(t, 34, -106, 36, 34, c) + bola(t, -36, -102, 38, 35, c) + bola(t, 2, -138, 44, 42, c) + bola(t, 0, -98, 34, 30, c) + brillo(-14, -156, 1, .4)); },
    tvPino: function (t, c, nev) { return tubo('M0 6V-24', 17, '#a5674a') + vivo(t, 'mece', ['M-54 -28Q-60 -14 0 -14T54 -28Q24 -62 0 -92Q-24 -62 -54 -28Z', 'M-43 -72Q-46 -60 0 -60T43 -72Q18 -104 0 -130Q-18 -104 -43 -72Z', 'M-31 -114Q-34 -104 0 -104T31 -114Q14 -146 0 -174Q-14 -146 -31 -114Z'].map(function (d, i) { return P(t, d, c) + (nev ? OV(-9 + i * 2, -56 - i * 40, 15 - i * 3, 8, cel(t, '#ffffff')) : ''); }).join('')); },
    tvMata: function (t, w, c) { return bola(t, -w * .5, -w * .16, w * .42, w * .36, c) + bola(t, w * .5, -w * .14, w * .4, w * .34, c) + bola(t, 0, -w * .3, w * .5, w * .46, c); },
    tvCactus: function (t, c) { return tubo('M0 -44H-32Q-40 -46 -40 -78', 20, c) + tubo('M0 -62H30Q42 -64 41 -92', 20, c) + P(t, 'M-24 8V-104Q-24 -132 0 -132T24 -104V8Q0 14 -24 8Z', c) + lin('M-9 -108v104M9 -108v104', 4, som(c, .2)) + (t.azar() < .6 ? [0, 1, 2, 3, 4].map(function (i) { return bola(t, Math.cos(i * 1.257) * 9, -136 + Math.sin(i * 1.257) * 7, 8, 7, '#ff7aa2'); }).join('') + bola(t, 0, -137, 5, 5, '#ffd45a') : ''); },
    tvPaleta: function (t) { var c = uno(t, ROPA); return tubo('M0 6V-66', 10, '#fff3dc') + vivo(t, 'mece', bola(t, 0, -104, 45, 45, c) + lin('M0 -104q0 -12 12 -12q18 0 18 18q0 24 -28 24q-32 0 -32 -32q0 -34 32 -36', 9, cla(c, .75)) + '<g transform="translate(0 -104)">' + brillo(-18, -20, 1.2, .55) + '</g>'); },
    final: function (t, s) { return conLinea(s, OSCURO); }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
