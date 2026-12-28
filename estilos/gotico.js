/* Loudcover, estilo "gotico": cuento de otoño, como el decorado de una película cuadro a cuadro.
   Cerros enroscados, casas chuecas, faroles y hojas que caen.
   Se carga después de loudcover.js y se usa con data-estilo="gotico".
   Los colores escritos en mayúsculas no pasan por el apagado final. */
(function (L) {
  if (!L) { console.error('Loudcover: carga loudcover.js antes que los archivos de estilos/'); return; }
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, vivo = u.vivo, mezcla = u.mezcla;
  var INK = '#4B3442', LUZ = '#F6C75E';
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function st(o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>'; }
  function som(c, k) { return mezcla(c, '#120a24', k); }
  function cla(c, k) { return mezcla(c, '#f3e6cf', k); }
  // Luz de maqueta: entra por un lado y el resto cae en sombra
  function cel(t, c) { return def(t, 'c' + c, function (n) { return '<linearGradient id="' + n + '" x1=".12" y1="0" x2=".88" y2="1">' + st(0, cla(c, .4)) + st(.4, cla(c, .12)) + st(1, som(c, .24)) + '</linearGradient>'; }); }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function B(t, x, y, a, b, c, x2) { return OV(x, y, a, b, cel(t, c), x2); }
  function espiral(x, y, a, n, dir) { var d = 'M' + r(x) + ' ' + r(y), i, q; for (i = 1; i <= n; i++) { q = r1(a * i); d += 'a' + q + ' ' + q + ' 0 0 ' + (dir > 0 ? 1 : 0) + ' ' + r1((i % 2 ? 2 : -2) * q * dir) + ' 0'; } return d; }
  function sombra(w) { return OV(6, 4, w, 10, '#0B0716', SIN + ' opacity=".5"'); }

  function nube(t, x, y, w, c, a) { return g(x, y, p('M' + r(-w) + ' 14Q' + r(-w * .6) + ' ' + r(-w * .1) + ' ' + r(-w * .3) + ' ' + r(-w * .08) + 'Q' + r(-w * .2) + ' ' + r(-w * .3) + ' ' + r(w * .06) + ' ' + r(-w * .24) + 'Q' + r(w * .3) + ' ' + r(-w * .22) + ' ' + r(w * .34) + ' ' + r(-w * .06) + 'Q' + r(w * .7) + ' ' + r(-w * .08) + ' ' + r(w * 1.1) + ' 12Q0 30 ' + r(-w) + ' 14Z', c, SIN + ' opacity="' + a + '"') + '<g opacity=".5">' + lin(espiral(-w * .06, -w * .04, w * .045, 4, 1) + espiral(w * .42, 2, w * .03, 3, 1) + espiral(-w * .46, 3, w * .03, 3, 1), 4, cla(c, .4)) + '</g>'); }
  function techo(t, w, h, k, c) { return P(t, 'M' + r(-w * .64) + ' 4Q' + r(-w * .16) + ' ' + r(-h * .36) + ' ' + r(k) + ' ' + r(-h) + 'Q' + r(w * .3) + ' ' + r(-h * .4) + ' ' + r(w * .64) + ' 2Q0 ' + r(w * .13) + ' ' + r(-w * .64) + ' 4Z', c) + lin('M' + r(-w * .34) + ' ' + r(-h * .2) + 'q' + r(w * .1) + ' 8 ' + r(w * .2) + ' 0M' + r(w * .04) + ' ' + r(-h * .22) + 'q' + r(w * .1) + ' 8 ' + r(w * .2) + ' 0M' + r(-w * .1) + ' ' + r(-h * .42) + 'q' + r(w * .1) + ' 7 ' + r(w * .2) + ' 0', 3, som(c, .5)); }
  function ventana(x, y, a, b, luz) { return p('M' + r(x - a) + ' ' + r(y) + 'V' + r(y - b) + 'Q' + r(x - a) + ' ' + r(y - b - a * 1.5) + ' ' + r(x) + ' ' + r(y - b - a * 1.7) + 'Q' + r(x + a) + ' ' + r(y - b - a * 1.5) + ' ' + r(x + a) + ' ' + r(y - b) + 'V' + r(y) + 'Z', luz ? LUZ : '#2D2A44', ' stroke-width="3.4"') + lin('M' + r(x) + ' ' + r(y) + 'V' + r(y - b - a * 1.5) + 'M' + r(x - a) + ' ' + r(y - b * .6) + 'h' + r(a * 2), 2.6, INK); }
  function torre(t, w, h, c, tc, k) { return P(t, 'M' + r(-w * .54) + ' 10Q' + r(-w * .4) + ' ' + r(-h * .5) + ' ' + r(-w * .5 + k) + ' ' + -h + 'H' + r(w * .5 + k) + 'Q' + r(w * .4) + ' ' + r(-h * .5) + ' ' + r(w * .54) + ' 10Z', c) + g(k, -h, techo(t, w, w * entre(t, 1.2, 1.7), k + entre(t, -12, 12), tc)); }

  function apaga(m) { var q = u.rgb(m), l = q[0] * .3 + q[1] * .59 + q[2] * .11; return mezcla('#' + q.map(function (v) { return ('0' + Math.max(0, Math.min(255, Math.round(l + (v - l) * 1.04))).toString(16)).slice(-2); }).join(''), '#f0c890', .06); }
  function farol(t, x, y, l) { return g(x, y, vivo(t, 'mece', lin('M0 0V' + l, 3.4, INK) + g(0, l, OV(0, 34, 120, 120, def(t, 'farol', function (n) { return '<radialGradient id="' + n + '">' + st(0, '#FFD98A', .6) + st(1, '#FFC46A', 0) + '</radialGradient>'; }), SIN) + p('M-22 8L-16 64H16L22 8Z', '#FFE3A0', ' stroke-width="4"') + p('M-28 10L0 -18L28 10ZM-20 62H20V72H-20Z', '#9A5F4A', ' stroke-width="4"') + OV(0, 42, 6, 11, '#FFFFFF', SIN)))); }
  // Rama de otoño con sus hojas, que entra por una esquina
  function rama(t, e) {
    var h = '', i, l = [[120, 60], [180, 96], [236, 66], [292, 104], [350, 70], [404, 104], [452, 78], [70, 120], [40, 190], [90, 210], [30, 270]]; for (i = 0; i < l.length; i++) h += u.en(l[i][0], l[i][1], entre(t, .55, .95), P(t, 'M0 -34Q26 -18 18 8Q12 26 0 32Q-14 24 -18 6Q-24 -20 0 -34Z', uno(t, ['#d9803a', '#e0a040', '#b8553c', '#c9a24a']), ' stroke-width="3"') + lin('M0 -24V40', 2.4, INK), entre(t, -70, 70));
    return '<g transform="' + (e < 0 ? 'translate(1600 0) scale(-1 1)' : '') + '">' + vivo(t, 'nada', p('M-20 -20H120Q150 34 250 58Q360 82 480 66Q360 100 236 82Q150 66 96 60Q52 110 44 210Q36 300 -20 380Z', '#8a5f4a', ' stroke-width="4"')) + h + '</g>';
  }
  // Cuento de otoño: rama en una esquina, faroles y hojas que caen
  function escena(t, c, noc, q) {
    var f = q.frente(805), o = q.fondo() + f.suelo() + f.mata(), e = t.sol < 800 ? -1 : 1, i, h = ''; // la rama entra por el lado del sol
    if (q.figura === 'espacio' || q.figura === 'submarino') return o;
    for (i = 0; i < 15; i++) h += u.en(entre(t, 20, 1580), entre(t, 120, 760), entre(t, .3, .58), vivo(t, 'flota', P(t, 'M0 -34Q26 -18 18 8Q12 26 0 32Q-14 24 -18 6Q-24 -20 0 -34Z', uno(t, ['#d9803a', '#e0a040', '#b8553c']), SIN)), t.azar() * 360);
    return o + h + rama(t, -e) + farol(t, 800 - e * 450, 96, r(entre(t, 40, 90))) + farol(t, 800 - e * 640, 84, r(entre(t, 90, 150)));
  }

  L.agrega('gotico', {
    escena: escena,
    tinta: INK, grosor: 4.5, cel: cel,
    linea: function (c, w, s) { return '<g stroke="' + INK + '" stroke-width="' + Math.min(w, 4.5) + '">' + s + '</g>'; },
    tvCielo: function (t, c, noc, nubes) {
      var x = u.solX(t), y = entre(t, 270, 320), R = noc ? 128 : 104, i, l, b = noc ? '#4a4270' : '#8d8296', o = p('M0 0h1600v900H0Z', u.grad(t, noc ? [[0, '#4a5488'], [.45, '#7f7fae'], [.8, '#d8a9a0']] : [[0, mezcla(c[0], '#8fcbd6', .62)], [.5, mezcla(c[0], '#ffe4bc', .66)], [.82, mezcla(c[1], '#ffc98a', .6)]]), SIN);
      o += OV(x, y, R * 3.6, R * 3, def(t, 'halo', function (n) { return '<radialGradient id="' + n + '">' + st(0, noc ? '#cfc3e6' : '#ffe9bd', .75) + st(.36, noc ? '#a796cf' : '#f6d6a0', .34) + st(1, noc ? '#6a5a9a' : '#e0b888', 0) + '</radialGradient>'; }), SIN);
      if (noc) o += u.estrellas(t, 44, 460); for (i = 0; i < 3; i++) o += nube(t, entre(t, 100, 1500), entre(t, 110, 420), entre(t, 170, 260), b, .35);
      o += OV(x, y, R, R, noc ? '#EFE6C4' : '#F2DDAA', SIN) + '<g transform="translate(' + r(x) + ' ' + r(y) + ')">' + (noc ? [[-46, -36, 24], [38, 34, 32], [-30, 58, 15], [52, -50, 17], [-72, 22, 12]].map(function (a) { return OV(a[0], a[1], a[2], a[2] * .86, '#CFC29C', SIN + ' opacity=".7"'); }).join('') : '<g opacity=".4">' + lin(espiral(-10, 0, 14, 5, 1), 5, '#C99A5C') + '</g>') + '</g>';
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 210, 390), entre(t, 100, 160), noc ? '#6a5f92' : '#cbbcc0', .85)); return o;
    },
    tvNube: function (t, x, y, w) { return nube(t, x, y, w, '#b9adc4', .8); },
    tvSuelo: function (t, y, c, k, o) {
      var q = [], x, d, i, s, h, m = '', z = '', b = mezcla(c, '#d99a55', .16); for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); d = u.curva(q);
      s = p(d + 'V960H-160Z', u.grad(t, [[0, cla(b, .1)], [.2, som(b, .16)], [1, som(b, .3)]]), SIN) + lin(d, 5, INK) + '<g transform="translate(0 8)" opacity=".5">' + lin(d, 5, cla(b, .42)) + '</g>';
      for (i = 0; i < (k === 3 ? 13 : 6); i++) { x = t.azar() * W; h = entre(t, 28, k === 3 ? 190 : 60); m += 'M' + r(x) + ' ' + r(y(x) + h) + 'q' + r(entre(t, 30, 60)) + ' -14 ' + r(entre(t, 90, 170)) + ' -2'; }
      for (i = 0; i < (k === 3 ? 11 : 5); i++) { x = t.azar() * W; h = k === 3 ? entre(t, 16, 180) : 4; z += 'M' + r(x) + ' ' + r(y(x) + h) + 'q0 -12 -9 -17M' + r(x + 5) + ' ' + r(y(x) + h) + 'q1 -14 5 -23M' + r(x + 10) + ' ' + r(y(x) + h) + 'q3 -9 12 -12'; }
      return s + lin(m, 3, som(b, .5)) + lin(z, 3.6, k === 3 ? INK : som(b, .5));
    },
    tvMonte: function (t, w, h, c, nev) {
      var f = t.azar() < .5, X = function (v) { return r((f ? -v : v) * w); }, Y = function (v) { return r(-h * v); }, b = mezcla(c, '#d8b4a4', .35), lomo = 'M' + X(-1) + ' 60Q' + X(-.42) + ' ' + Y(.1) + ' ' + X(-.17) + ' ' + Y(.7) + 'Q' + X(-.04) + ' ' + Y(1.08) + ' ' + X(.16) + ' ' + Y(1.06) + 'Q' + X(.34) + ' ' + Y(1.02) + ' ' + X(.3) + ' ' + Y(.87) + 'Q' + X(.23) + ' ' + Y(.79) + ' ' + X(.16) + ' ' + Y(.86);
      return p(lomo + 'Q' + X(.15) + ' ' + Y(.93) + ' ' + X(.21) + ' ' + Y(.94) + 'Q' + X(.07) + ' ' + Y(.98) + ' ' + X(.12) + ' ' + Y(.66) + 'Q' + X(.42) + ' ' + Y(.12) + ' ' + X(1) + ' 60Z', u.grad(t, [[0, cla(b, .12)], [1, som(b, .3)]]), SIN) + '<g opacity=".55">' + lin('M' + X(-.3) + ' ' + Y(.3) + 'Q' + X(0) + ' ' + Y(.18) + ' ' + X(.2) + ' ' + Y(.36) + 'M' + X(-.44) + ' ' + Y(.1) + 'Q' + X(0) + ' ' + Y(-.02) + ' ' + X(.36) + ' ' + Y(.12) + 'M' + X(-.2) + ' ' + Y(.54) + 'Q' + X(-.02) + ' ' + Y(.44) + ' ' + X(.12) + ' ' + Y(.54), 4, som(b, .4)) + '</g>' + (nev ? lin('M' + X(-.17) + ' ' + Y(.68) + 'Q' + X(-.04) + ' ' + Y(1.05) + ' ' + X(.16) + ' ' + Y(1.03) + 'Q' + X(.32) + ' ' + Y(1) + ' ' + X(.28) + ' ' + Y(.88), 13, '#ece8f0') : '');
    },
    tvArbol: function (t, c) {
      var b = mezcla(c, '#d08a45', .5), i, h = '', f = t.azar() < .5 ? -1 : 1, z = [[-62, -128], [-30, -166], [6, -190], [40, -162], [66, -120], [-46, -98], [50, -92], [14, -146], [-14, -132]];
      for (i = 0; i < z.length; i++) h += B(t, z[i][0] + entre(t, -6, 6), z[i][1], entre(t, 13, 21), entre(t, 11, 17), b, ' stroke-width="3.4"');
      return '<g transform="scale(' + f + ' 1)">' + P(t, 'M-24 6Q-9 -4 -12 -34Q-20 -64 -4 -92L-34 -108L-31 -114L2 -106L4 -140L12 -140L12 -104L40 -124L44 -119L14 -88Q2 -62 10 -34Q10 -4 26 6Q0 0 -24 6Z', '#4a3a48') + lin(espiral(-58, -112, 5, 3, 1) + 'M-34 -110q-10 -4 -14 2' + espiral(48, -122, 5, 3, 1) + 'M-4 -30q6 -14 2 -30M-2 -10q8 -8 6 -16', 4, INK) + vivo(t, 'mece', h) + '</g>';
    },
    tvPino: function (t, c, nev) { var b = mezcla(c, '#7fa860', .4), k = entre(t, -16, 16); return p('M-7 6V-30H7V6Z', '#4a3a48') + vivo(t, 'mece', P(t, 'M' + r(k) + ' -204Q' + r(k * .5 + 12) + ' -160 34 -138Q24 -134 16 -138Q26 -108 48 -86Q36 -80 22 -86Q34 -52 62 -26Q46 -16 30 -24Q0 -8 -30 -24Q-46 -16 -62 -26Q-34 -52 -22 -86Q-36 -80 -48 -86Q-26 -108 -16 -138Q-24 -134 -34 -138Q' + r(k * .5 - 12) + ' -160 ' + r(k) + ' -204Z', b) + (nev ? lin('M-30 -140Q-14 -154 ' + r(k - 3) + ' -188M-44 -88Q-26 -104 -18 -122M-56 -28Q-34 -46 -26 -70', 8, '#ece8f0') : lin('M-10 -120q8 6 18 0M-14 -66q12 8 28 0M-6 -44q8 5 18 0', 3, som(b, .5)))); },
    tvMata: function (t, w, c) { var b = mezcla(c, '#c08a4a', .4); return P(t, 'M' + -w + ' 8Q' + r(-w * 1.06) + ' ' + r(-w * .4) + ' ' + r(-w * .54) + ' ' + r(-w * .42) + 'Q' + r(-w * .34) + ' ' + r(-w * .84) + ' ' + r(w * .1) + ' ' + r(-w * .66) + 'Q' + r(w * .5) + ' ' + r(-w * .74) + ' ' + r(w * .62) + ' ' + r(-w * .36) + 'Q' + r(w * 1.06) + ' ' + r(-w * .34) + ' ' + w + ' 8Z', b, ' stroke-width="4"') + lin(espiral(-w * .5, -w * .16, w * .06, 3, 1) + espiral(w * .05, -w * .38, w * .07, 3, 1) + espiral(w * .52, -w * .12, w * .06, 3, 1), 3, som(b, .55)); },
    tvCasa: function (t, noc) {
      var c = uno(t, ['#7a6f8c', '#8a7466', '#5f7280', '#7d6a55']), tc = uno(t, ['#453a5c', '#5e3340', '#33485a']), l = noc || t.azar() < .8, i, s = '', d = 'M-66 -118Q0 -110 68 -122M-62 -84Q0 -78 62 -86M-64 -40Q0 -34 64 -42';
      for (i = 0; i < 3; i++) s += vivo(t, 'flota', '<g opacity=".5">' + lin(espiral(70 + i * 16, -286 - i * 32, 4 + i * 1.6, 3, 1), 5, '#b9aec6') + '</g>');
      return sombra(110) + s + P(t, 'M44 -210L50 -262H76L72 -180Z', '#6b4a4a', ' stroke-width="4"') + g(74, 0, torre(t, 62, 118, c, tc, 8)) + ventana(78, -48, 11, 22, l) + P(t, 'M-72 10Q-58 -70 -78 -150H74Q58 -70 72 10Z', c) + lin(d, 2.6, som(c, .5)) + g(-2, -146, techo(t, 156, 158, 34, tc)) + B(t, 4, -182, 15, 16, l ? LUZ : '#2d2a44', ' stroke-width="4"') + lin('M4 -198v32M-11 -182h30', 3, INK) + ventana(-38, -86, 13, 26, l) + ventana(36, -88, 13, 26, l) + P(t, 'M-22 10V-34Q-20 -62 0 -64Q20 -62 20 -34V10Z', '#5a2f38', ' stroke-width="4"') + OV(11, -18, 3, 3, LUZ, SIN) + OV(-40, -26, 11, 12, l ? LUZ : '#2D2A44', ' stroke-width="3.4"');
    },
    tvEdificio: function (t, w, h, c, noc) {
      var b = mezcla(c, '#5a5270', .55), k = entre(t, -22, 22), tc = uno(t, ['#453a5c', '#5e3340', '#33485a', '#3f3a48']), n = Math.max(2, Math.floor(w / 46)), i, j, s = '', a = w / (n + .6), H2 = h * .84, m = Math.floor((H2 - 70) / 74);
      s = P(t, 'M' + r(-w * .5) + ' 10Q' + r(-w * .4) + ' ' + r(-H2 * .5) + ' ' + r(-w * .52 + k) + ' ' + r(-H2) + 'H' + r(w * .52 + k) + 'Q' + r(w * .4) + ' ' + r(-H2 * .5) + ' ' + r(w * .5) + ' 10Z', b) + g(k, -H2, techo(t, w * .94, w * entre(t, .55, 1.05), entre(t, -26, 26), tc));
      for (j = 0; j < m; j++) for (i = 0; i < n; i++) s += ventana((i - (n - 1) / 2) * a * .84 + k * (j * 74 + 90) / H2, -(j * 74 + 78), 10, 22, t.azar() < (noc ? .6 : .35));
      return s + P(t, 'M-16 10V-30Q-14 -50 0 -52Q14 -50 16 -30V10Z', '#5a2f38', ' stroke-width="4"') + lin('M' + r(-w * .46) + ' -64Q0 -56 ' + r(w * .46) + ' -66', 4, som(b, .5));
    },
    tvPalacio: function (t, noc) { var c = uno(t, ['#a596b8', '#c4a48c', '#8fa6b8']), tc = uno(t, ['#a8574f', '#6f5f94', '#4f7f8a']), s = ''; [[-118, 46, 170, -8], [112, 48, 196, 8], [-66, 50, 236, -6], [62, 52, 214, 8], [0, 66, 290, 4]].forEach(function (a) { s += g(a[0], 0, torre(t, a[1], a[2], c, tc, a[3]) + ventana(a[3] * .8, -a[2] + 58, 9, 20, noc || t.azar() < .5)); }); return sombra(180) + s + P(t, 'M-104 10V-92L-92 -92V-104H-70V-92H-50V-104H-28V-92H-10V-104H12V-92H30V-104H52V-92H72V-104H94V-92L104 -92V10Z', c) + lin('M-96 -66h34M-30 -74h28M44 -62h40M-86 -30h26M52 -28h34', 3, som(c, .5)) + P(t, 'M-26 10V-34Q-22 -66 0 -72Q22 -66 26 -34V10Z', '#3d2a38', ' stroke-width="4"') + ventana(-66, -34, 9, 18, true) + ventana(66, -34, 9, 18, true); },
    final: function (t, s) {
      var R = /#(?:[0-9a-f]{6})(?=")/g, k; s = s.replace(R, apaga); for (k in t.defs) t.defs[k][1] = t.defs[k][1].replace(R, apaga);
      return s + p('M0 0h1600v900H0Z', def(t, 'vineta', function (n) { return '<radialGradient id="' + n + '" cx=".5" cy=".5" r=".72">' + st(.6, '#7a4a30', 0) + st(1, '#7a4a30', .22) + '</radialGradient>'; }), SIN);
    }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
