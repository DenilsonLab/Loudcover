/* Loudcover, estilo "noventa": fondos de dibujos animados de los 90 y comienzos de los 2000.
   Tinta gruesa y dispareja, formas angulosas, cámara apenas chueca y pincelada de gouache.
   Se carga después de loudcover.js y se usa con data-estilo="noventa". */
(function (L) {
  if (!L) { console.error('Loudcover: carga loudcover.js antes que los archivos de estilos/'); return; }
  var u = L.util, p = u.p, lin = u.lin, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, mezcla = u.mezcla, osc = u.osc, cla = u.cla, vivo = u.vivo;
  var INK = '#3d2730';
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  // Forma con tinta más gorda abajo a la derecha, como hecha a pincel

  // Pincelada seca: orillas disparejas y puntas deshilachadas
  function brocha(t, x, y, w, h, a) {
    var n = 5, i, d = 'M' + r(x) + ' ' + r(y); for (i = 1; i <= n; i++) d += 'L' + r(x + w * i / n) + ' ' + r(y + a * w * i / n + (t.azar() - .5) * h * .22);
    for (i = 1; i < 5; i++) d += 'L' + r(x + w + (i % 2 ? entre(t, 14, 60) : -entre(t, 4, 26))) + ' ' + r(y + a * w + h * i / 5);
    for (i = n - 1; i >= 0; i--) d += 'L' + r(x + w * i / n) + ' ' + r(y + h + a * w * i / n + (t.azar() - .5) * h * .22); for (i = 4; i > 0; i--) d += 'L' + r(x + (i % 2 ? -entre(t, 14, 60) : entre(t, 4, 26))) + ' ' + r(y + h * i / 5); return d + 'Z';
  }
  function cerdas(t, n, y0, y1, c, op) { var d = '', i, x, y, w; for (i = 0; i < n; i++) { x = t.azar() * W; y = entre(t, y0, y1); w = entre(t, 60, 260); d += 'M' + r(x) + ' ' + r(y) + 'l' + r(w) + ' ' + r(-w * .06) + (i % 3 ? '' : 'm' + r(-w * .8) + ' 7l' + r(w * .7) + ' ' + r(-w * .05)); } return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.5" opacity="' + op + '"/>'; }
  function lavado(t, l) { // fondo por franjas de color, con pinceladas que las mezclan
    var o = '', i, j, y, c, d, n = 7; for (i = 0; i < n; i++) { y = i * 100; c = i / (n - 1); j = 0; while (j < l.length - 2 && c > l[j + 1][0]) j++; c = mezcla(l[j][1], l[j + 1][1], Math.max(0, Math.min(1, (c - l[j][0]) / (l[j + 1][0] - l[j][0])))); o += p('M0 ' + y + 'H' + W + 'V' + H + 'H0Z', c, SIN); d = ''; for (j = 0; j < 5; j++) d += brocha(t, j * 350 + entre(t, -160, 60), y + entre(t, -50, 10), entre(t, 180, 380), entre(t, 26, 60), -.05); o += p(d, c, SIN); }
    d = ''; for (i = 0; i < 9; i++) d += brocha(t, entre(t, -100, 1400), entre(t, 0, 560), entre(t, 160, 420), entre(t, 14, 40), -.05); return o + p(d, '#ffffff', SIN + ' opacity=".09"') + cerdas(t, 34, 0, 620, '#ffffff', .22) + cerdas(t, 26, 0, 620, '#1b1040', .12);
  }
  var pila = [];
  function redondo(t, R, k) { var d = '', i, a, q; for (i = 0; i < 13; i++) { a = i / 13 * 6.283; q = R * entre(t, 1 - k, 1 + k); d += (i ? 'L' : 'M') + r(Math.cos(a) * q) + ' ' + r(Math.sin(a) * q); } return d + 'Z'; }

  // Cámara apenas chueca
  function escena(t, c, noc, q) {
    var f = q.frente(805), g1 = r(entre(t, 1.6, 3.2) * (t.azar() < .5 ? 1 : -1)); // cámara apenas chueca
    return '<g transform="translate(800 450) rotate(' + g1 + ') scale(1.1) translate(-800 -462)">' + q.fondo() + '</g>' + f.suelo() + f.mata();
  }

  L.agrega('noventa', {
    escena: escena,
    tinta: INK, grosor: 5.5,
    cel: function (t, c) { var k = 'c' + c; if (!t.defs[k]) { var n = t.pre + t.nd++, m = 'offset=".7" stop-color="'; t.defs[k] = [n, '<linearGradient id="' + n + '" x1="0" y1=".1" x2="1" y2=".42"><stop ' + m + c + '"/><stop ' + m + osc(c, .24) + '"/></linearGradient>']; } return 'url(#' + t.defs[k][0] + ')'; },
    grad: function (t, l) { pila = l; return this(t, l); },
    tela: function (t) { return lavado(t, pila); },
    linea: function (c, w, s) { return '<g stroke="' + osc(c, .3) + '" stroke-width="' + r1(w * .7) + '">' + s + '</g>'; },
    tvCielo: function (t, c, noc, nubes) {
      var x = u.solX(t), y = entre(t, 225, 285), a = noc ? [osc(c[0], .4), c[0], mezcla(c[1], '#d9a0c0', .25)] : [mezcla(c[0], u.rgb(c[0])[0] > u.rgb(c[0])[2] ? '#c2367a' : '#1f8fb8', .5), c[0], cla(c[1], .4)], o = lavado(t, [[0, a[0]], [.45, a[1]], [1, a[2]]]), i, l, d = '';
      if (noc) o += u.estrellas(t, 46, 480) + u.chispas(t, 7);
      if (noc) o += g(x, y, p(redondo(t, 112, .05), '#ffffff', SIN + ' opacity=".12"') + p('M-18 -78Q70 -70 74 6Q66 80 -22 80Q34 44 32 0T-18 -78Z', '#fff0b8', SIN) + p('M44 -40l12 4l-4 12l-12 -2ZM48 14l14 -4l0 14l-10 4Z', '#e3c67c', SIN), -14);
      else { for (i = 0; i < 12; i++) d += 'M' + r(Math.cos(i * .5236 - .07) * 100) + ' ' + r(Math.sin(i * .5236 - .07) * 100) + 'L' + r(Math.cos(i * .5236) * (i % 2 ? 142 : 168)) + ' ' + r(Math.sin(i * .5236) * (i % 2 ? 142 : 168)) + 'L' + r(Math.cos(i * .5236 + .09) * 100) + ' ' + r(Math.sin(i * .5236 + .09) * 100) + 'Z'; o += g(x, y, vivo(t, 'mece', p(d, '#ffe27a', SIN)) + p(redondo(t, 84, .05), '#ffb72e', SIN) + g(-6, -7, p(redondo(t, 72, .06), '#ffd84a', SIN)) + p(brocha(t, -44, -30, 60, 14, -.1), '#ffffff', SIN + ' opacity=".45"')); }
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 200) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 200, 370), entre(t, .8, 1.35), noc ? mezcla(c[1], '#aab4ee', .45) : '#fffaf0', noc ? mezcla(c[1], '#5a5fb0', .4) : mezcla(c[0], '#ffffff', .35)));
      return o;
    },
    tvNube: function (t, x, y, w, c, som) { return nube(t, x, y, w / 110, c, som); },
    tvSuelo: function (t, y, c, k, o) {
      var s = this(t, y, c, k, o), a = '', b = '', i, x, h; for (i = 0; i < 13; i++) { x = t.azar() * W; h = entre(t, 24, 230); if (i % 2) a += brocha(t, x - 100, y(x) + h, entre(t, 120, 300), entre(t, 9, 24), 0); else b += brocha(t, x - 100, y(x) + h, entre(t, 120, 300), entre(t, 9, 24), 0); }
      return s + p(a, cla(c, .3), SIN + ' opacity=".4"') + p(b, osc(c, .32), SIN + ' opacity=".34"') + cerdas(t, 12, 700, 890, '#ffffff', .16);
    },
    tvMonte: function (t, w, h, c, nev) {
      var a = r(w * entre(t, -.2, .2)), q = r(w * .28), o = p('M' + -w + ' 60L' + r(-w * .45) + ' ' + r(-h * .52) + 'L' + r(-w * .3) + ' ' + r(-h * .46) + 'L' + a + ' ' + -h + 'L' + r(a + w * .3) + ' ' + r(-h * .58) + 'L' + r(a + w * .42) + ' ' + r(-h * .6) + 'L' + w + ' 60Z', c, SIN) + p('M' + a + ' ' + -h + 'L' + r(a + w * .3) + ' ' + r(-h * .58) + 'L' + r(a + w * .42) + ' ' + r(-h * .6) + 'L' + w + ' 60H' + r(w * .1) + 'L' + r(a + w * .14) + ' ' + r(-h * .4) + 'L' + r(a - w * .04) + ' ' + r(-h * .5) + 'Z', osc(c, .26), SIN);
      if (nev) o += p('M' + a + ' ' + -h + 'L' + r(a - q * .8) + ' ' + r(-h * .68) + 'L' + r(a - q * .3) + ' ' + r(-h * .74) + 'L' + r(a - q * .05) + ' ' + r(-h * .62) + 'L' + r(a + q * .3) + ' ' + r(-h * .74) + 'L' + r(a + q * .75) + ' ' + r(-h * .7) + 'Z', '#fffaf0', SIN);
      return o + p(brocha(t, -w * .5, -h * .3, w * .5, 12, -.3) + brocha(t, -w * .7, -h * .1, w * .5, 10, -.2), cla(c, .4), SIN + ' opacity=".5"');
    },
    tvArbol: function (t, c) {
      var d = uno(t, ['M-8 -62L-64 -78L-70 -118L-30 -168L22 -182L66 -140L70 -92L30 -64Z', 'M-50 -58L0 -196L54 -62Z', 'M-60 -70L-44 -160L48 -170L64 -76Z']), T = '#7a4a34';
      return '<g stroke="' + osc(c, .6) + '" stroke-width="4">' + p('M-16 8L-7 -40L-30 -72L-22 -78L-4 -56L-2 -90H9L10 -52L28 -74L35 -68L14 -36L20 8Z', T, SIN) + vivo(t, 'mece', g(4, 5, p(d, osc(c, .4), SIN)) + p(d, u.cel(t, c), SIN) + p(brocha(t, -34, -128, 44, 9, -.2) + brocha(t, -26, -106, 50, 8, -.2) + brocha(t, -10, -146, 26, 7, -.2), cla(c, .45), SIN) + lin('M12 -112l10 10l12 -9M-20 -88l9 9l11 -8', 4)) + '</g>';
    }
  });
  function nube(t, x, y, s, c, som) { var d = 'M-96 14L-88 -12L-60 -16L-52 -44L-16 -58L10 -40L34 -52L60 -34L62 -14L94 -10L104 14Z'; return u.en(x, y, s, g(6, 8, p(d, som, SIN)) + p(d, c, SIN) + lin('M-44 -22q8 -18 26 -12q12 8 2 18q-12 6 -14 -6M30 -22q14 -10 22 4', 4.5, som)); }
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
