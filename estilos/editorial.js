/* Loudcover, estilo "editorial": lámina de libro en tinta suelta y acuarela.
   Achurado, manchas de color que se salen de la línea y papel a la vista en los bordes.
   Se carga después de loudcover.js y se usa con data-estilo="editorial".
   Los colores escritos en mayúsculas no pasan por el lavado final. */
(function (L) {
  if (!L) { console.error('Loudcover: carga loudcover.js antes que los archivos de estilos/'); return; }
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo, mezcla = u.mezcla;
  var INK = '#5B463E', PAPEL = '#FBF6EA';
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function st(o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>'; }
  function som(c, k) { return mezcla(c, '#3a2a4a', k); }
  function agua(c, k) { return mezcla(c, '#fdf8ee', k); }
  // Aguada: clara donde había más agua, cargada donde se juntó el pigmento
  function cel(t, c) { var q = def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".38" cy=".3" r=".85">' + st(0, agua(c, .62)) + st(.36, agua(c, .28)) + st(.74, c) + st(1, som(c, .2)) + '</radialGradient>'; }); (t.aguadas = t.aguadas || {})[q] = 1; return q; }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  // Achurado a mano
  function achura(t, x, y, n, l, paso, giro) { var d = '', i; for (i = 0; i < n; i++) d += 'M' + r1(i * paso + entre(t, -1, 1)) + ' ' + r1(entre(t, -2, 2)) + 'l' + r1(-l * .5) + ' ' + r1(l * entre(t, .8, 1.15)); return g(x, y, lin(d, 1.9, INK), giro); }
  // Mancha de agua: borde irregular y suave
  function mancha(t, x, y, a, b, n) { var q = [], i, k, m, d; for (i = 0; i < n; i++) { k = i / n * 6.283; m = entre(t, .8, 1.14); q.push([x + Math.cos(k) * a * m, y + Math.sin(k) * b * m]); } d = 'M' + r((q[n - 1][0] + q[0][0]) / 2) + ' ' + r((q[n - 1][1] + q[0][1]) / 2); for (i = 0; i < n; i++) { m = q[(i + 1) % n]; d += 'Q' + r(q[i][0]) + ' ' + r(q[i][1]) + ' ' + r((q[i][0] + m[0]) / 2) + ' ' + r((q[i][1] + m[1]) / 2); } return d + 'Z'; }
  function lavado(d, c, a) { return p(d, c, SIN + ' opacity="' + a + '"') + lin(d, 3, som(c, .18)).replace('/>', ' opacity="' + r1(a * .6) + '"/>'); }
  function gotas(t, x, y, a, n, c, op) { var s = '', i, q; for (i = 0; i < n; i++) { q = entre(t, 2, 9); s += OV(x + entre(t, -a, a), y + entre(t, -a, a) * .6, q, q * entre(t, .8, 1.1), c, SIN + ' opacity="' + op + '"'); } return s; }
  function rulos(t, x, y, w, n) { var d = 'M' + r(x) + ' ' + r(y), i, a = w / n; for (i = 0; i < n; i++) d += 'q' + r1(a * .1) + ' ' + r1(-a * entre(t, .7, 1.1)) + ' ' + r1(a * .7) + ' ' + r1(-a * .5) + 'q' + r1(a * .5) + ' ' + r1(a * .3) + ' ' + r1(a * .3) + ' ' + r1(a * .5); return d; }

  function nube(t, x, y, w, noc) { var a = noc ? '#8f97b8' : '#a9bccb'; return p(mancha(t, x, y - w * .1, w * .8, w * .3, 9), noc ? '#c9cde0' : PAPEL, SIN + ' opacity=".94"') + p(mancha(t, x + w * .08, y + w * .05, w * .6, w * .12, 8), a, SIN + ' opacity=".55"') + '<g opacity=".8">' + lin(rulos(t, x - w * .62, y - w * .16, w * .95, 5) + 'M' + r(x - w * .5) + ' ' + r(y + w * .16) + 'q' + r(w * .5) + ' 12 ' + r(w * 1.05) + ' -4M' + r(x + w * .3) + ' ' + r(y - w * .16) + 'q' + r(w * .3) + ' -8 ' + r(w * .36) + ' ' + r(w * .16), 2.4, INK) + '</g>'; }
  function lava(m) { var q = u.rgb(m), l = q[0] * .3 + q[1] * .59 + q[2] * .11; return mezcla('#' + q.map(function (v) { return ('0' + Math.max(0, Math.min(255, Math.round(l + (v - l) * 1.02))).toString(16)).slice(-2); }).join(''), '#fbf4e6', l < 70 ? .1 : .2); }

  // Lámina de libro: el paisaje es una mancha de acuarela y el papel queda a la vista en los bordes
  function escena(t, c, noc, q) {
    var e = t.azar() < .5 ? 1 : -1, b = noc ? '#7f8fc0' : c[0], f = q.frente(800), i, o, m = mancha(t, 800, 440, 830, 480, 17);
    o = p('M0 0h1600v900H0Z', PAPEL, SIN); for (i = 0; i < 6; i++) o += lavado(mancha(t, i % 2 ? entre(t, 1380, 1560) : entre(t, 40, 220), entre(t, 90, 800), entre(t, 130, 260), entre(t, 90, 190), 10), i % 3 ? b : mezcla(b, '#f2a65a', .5), .22);
    return o + '<g clip-path="' + def(t, 'charco', function (n) { return '<clipPath id="' + n + '"><path d="' + m + '"/></clipPath>'; }) + '">' + q.fondo() + f.suelo() + '</g>' + gotas(t, 800 - e * 640, 240, 200, 12, b, .5) + gotas(t, 800 + e * 640, 560, 200, 12, '#d9694a', .4) + f.mata();
  }

  L.agrega('editorial', {
    escena: escena,
    tinta: INK, grosor: 3.4, cel: cel,
    linea: function (c, w, s) { return '<g stroke="' + INK + '" stroke-width="3">' + s + '</g>'; },
    tvCielo: function (t, c, noc, nubes) {
      var x = u.solX(t), y = entre(t, 225, 280), i, l, d = '', a, b = c[0], o = p('M0 0h1600v900H0Z', noc ? u.grad(t, [[0, mezcla(c[0], '#2f3a66', .5)], [.75, mezcla(c[1], '#a08fb4', .55)]]) : u.grad(t, [[0, agua(b, .3)], [.45, agua(c[1], .45)], [.8, '#fbf4e6']]), SIN);
      for (i = 0; i < 6; i++) o += lavado(mancha(t, entre(t, 0, W), entre(t, 20, 400), entre(t, 190, 400), entre(t, 60, 150), 11), i % 2 ? (noc ? '#6a6a9c' : PAPEL) : (noc ? '#232c54' : b), noc ? .3 : i % 2 ? .42 : .3);
      o += gotas(t, entre(t, 200, 1400), 170, 230, 16, noc ? '#e8e2d0' : b, .55); if (noc) o += u.estrellas(t, 40, 460);
      if (noc) o += p(mancha(t, x, y, 128, 122, 10), '#e9dfc0', SIN + ' opacity=".25"') + p(mancha(t, x, y, 84, 82, 12), '#FBF3DC', SIN) + p(mancha(t, x + 24, y + 18, 42, 46, 8), '#d6c8a4', SIN + ' opacity=".6"'); else o += p(mancha(t, x, y, 170, 150, 10), '#f7d98a', SIN + ' opacity=".45"') + lavado(mancha(t, x, y, 88, 84, 11), '#f2b33a', .92) + p(mancha(t, x + 22, y + 20, 46, 44, 8), '#e8863a', SIN + ' opacity=".5"');
      o += lin('M' + r(x - 80) + ' ' + r(y) + 'a80 78 0 1 1 158 12a82 80 0 0 1 -150 22', 2.6, INK); if (!noc) { for (i = 0; i < 15; i++) { a = i / 15 * 6.283 + entre(t, -.07, .07); l = entre(t, 118, 156); d += 'M' + r(x + Math.cos(a) * 104) + ' ' + r(y + Math.sin(a) * 102) + 'L' + r(x + Math.cos(a) * l) + ' ' + r(y + Math.sin(a) * l); } o += lin(d, 2.6, INK); }
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 210) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 200, 360), entre(t, 100, 160), noc)); return o;
    },
    tvNube: function (t, x, y, w) { return nube(t, x, y, w, false); },
    tvSuelo: function (t, y, c, k, o) {
      var q = [], x, d, i, h, m = '', s; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x) + entre(t, -3, 3)]); d = u.curva(q);
      s = p(d + 'V960H-160Z', u.grad(t, [[0, agua(c, .12)], [.16, agua(c, .4)], [.6, agua(c, .2)], [1, k === 3 ? agua(c, .55) : c]]), SIN); for (i = 0; i < (k === 3 ? 5 : 3); i++) { x = t.azar() * W; h = entre(t, 40, k === 3 ? 190 : 90); s += lavado(mancha(t, x, y(x) + h + 16, entre(t, 130, 300), entre(t, 13, 30), 9), i % 2 ? '#fdf6e6' : som(c, .14), .34); }
      for (i = 0; i < (k === 3 ? 16 : 8); i++) { x = t.azar() * W; h = entre(t, 12, k === 3 ? 190 : 60); m += 'M' + r(x) + ' ' + r(y(x) + h) + 'l-5 -12m9 12l1 -16m4 16l7 -11m3 12h' + r(entre(t, 10, 40)); }
      return s + lin(d, 3, INK).replace('/>', ' stroke-dasharray="210 9 90 14 320 7"/>') + '<g transform="translate(6 6)" opacity=".6">' + lin(d, 1.6, INK).replace('/>', ' stroke-dasharray="70 130 150 210"/>') + '</g>' + lin(m, 2, INK);
    },
    tvMonte: function (t, w, h, c, nev) {
      var a = r(w * entre(t, -.14, .14)), f = 'M' + -w + ' 60L' + r(-w * .56) + ' ' + r(-h * .36) + 'L' + r(-w * .38) + ' ' + r(-h * .46) + 'L' + a + ' ' + -h + 'L' + r(w * .3) + ' ' + r(-h * .56) + 'L' + r(w * .46) + ' ' + r(-h * .5) + 'L' + w + ' 60', i, m = '', x, y; for (i = 0; i < 13; i++) { x = a + (w * .62 - a) * i / 13 + 8; y = -h + h * .74 * i / 13 + 16; m += 'M' + r(x) + ' ' + r(y) + 'l' + r(-w * .05 - i) + ' ' + r(h * .12 + i * 2); }
      return p(f + 'Z', u.grad(t, [[0, agua(c, nev ? .9 : .1)], [nev ? .34 : .2, agua(c, nev ? .7 : .15)], [.5, c], [1, agua(c, .5)]]), SIN) + p('M' + a + ' ' + -h + 'L' + r(w * .3) + ' ' + r(-h * .56) + 'L' + r(w * .46) + ' ' + r(-h * .5) + 'L' + w + ' 60H' + r(w * .3) + 'L' + r(w * .14) + ' ' + r(-h * .4) + 'Z', som(c, .3), SIN + ' opacity=".4"') + lin(f, 2.6, INK) + lin(m, 1.8, INK) + (nev ? lin('M' + r(a - w * .2) + ' ' + r(-h * .66) + 'l' + r(w * .09) + ' ' + r(-h * .06) + 'l' + r(w * .07) + ' ' + r(h * .12) + 'l' + r(w * .08) + ' ' + r(-h * .1), 2.2, INK) : '');
    },
    tvArbol: function (t, c) {
      return P(t, 'M-13 6Q-6 -30 -9 -72L-30 -94L-25 -98L-4 -82L2 -104L8 -102L6 -80L26 -96L30 -91L10 -68Q6 -30 16 6Z', '#8a6248') + achura(t, 6, -58, 7, 8, 1, 84) + vivo(t, 'mece', lavado(mancha(t, -24, -114, 46, 36, 9), c, .9) + lavado(mancha(t, 28, -118, 44, 38, 9), mezcla(c, '#e8d05a', .28), .85) + lavado(mancha(t, 2, -148, 48, 38, 9), som(c, .08), .82) + p(mancha(t, 24, -104, 32, 18, 7), som(c, .4), SIN + ' opacity=".4"') + lin(rulos(t, -68, -108, 58, 4) + rulos(t, -36, -152, 76, 5) + rulos(t, 24, -112, 48, 3) + rulos(t, -30, -110, 40, 3), 2.2, INK));
    },
    tvPino: function (t, c, nev) { var i, d = 'M2 -182', w; for (i = 1; i < 10; i++) { w = i * 6.4; d += 'L' + r((i % 2 ? -w : w) + entre(t, -4, 4)) + ' ' + r(-182 + i * 17) + 'L' + r((i % 2 ? w : -w) * .3) + ' ' + r(-180 + i * 17); } return lin('M0 8V-30', 9, '#7a5a48') + vivo(t, 'mece', lavado('M0 -180Q16 -120 58 -22Q30 -10 0 -18Q-32 -10 -58 -24Q-18 -120 0 -180Z', nev ? agua(c, .3) : c, .88) + lin(d, 2.4, INK) + (nev ? lin('M-10 -140L-26 -108M-26 -96L-42 -62M8 -150L20 -120', 8, '#FFFFFF') : '')); },
    tvMata: function (t, w, c) { return lavado(mancha(t, 0, -w * .24, w, w * .42, 10), c, .92) + p(mancha(t, w * .3, -w * .08, w * .5, w * .2, 7), som(c, .4), SIN + ' opacity=".35"') + lin(rulos(t, -w * .9, -w * .2, w * .9, 4) + rulos(t, w * .1, -w * .3, w * .7, 3), 2.2, INK); },
    final: function (t, s) {
      // El color se corre un poco de la línea, como pintado a mano
      s = s.replace(/<(path|ellipse)([^>]*?) fill="(url\([^)]*\))"([^>]*)\/>/g, function (m, e, a, q, z) { if (!t.aguadas || !t.aguadas[q] || m.indexOf('transform') > 0 || m.indexOf('stroke="none"') > 0 || (e === 'ellipse' && +/rx="([\d.]+)/.exec(m)[1] < 13) || (e === 'path' && a.length < 60)) return m; return '<' + e + a + ' fill="' + q + '" stroke="none" transform="translate(-3 4)"/><' + e + a + ' fill="none"' + z + '/>'; });
      var R = /#(?:[0-9a-f]{6})(?=")/g, k, d = '', i; s = s.replace(R, lava); for (k in t.defs) t.defs[k][1] = t.defs[k][1].replace(R, lava);
      for (i = 0; i < 70; i++) d += 'M' + r(t.azar() * W) + ' ' + r(t.azar() * H) + 'h' + uno(t, [2, 3, 4]) + 'v2h-3Z'; return s + p(d, PAPEL, SIN + ' opacity=".5"');
    }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
