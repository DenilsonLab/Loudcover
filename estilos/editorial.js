/* Loudcover, estilo "editorial": caricatura de revista con tinta suelta y acuarela.
   Cabezas grandes, narices enormes, cuerpos chicos, achurado y manchas de color que se salen de la línea.
   Los personajes son inventados. Se carga después de loudcover.js y se usa con data-estilo="editorial".
   Los colores escritos en mayúsculas no pasan por el lavado final. */
(function (L) {
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo, piso = u.piso, mezcla = u.mezcla;
  var INK = '#2B2320', PAPEL = '#FBF6EA', PIEL = ['#f6c9a4', '#eab088', '#c98a5e', '#b0744e', '#8e5a3e', '#f8d8c0'], PELO = ['#6b4a3a', '#3f3a44', '#d9a24a', '#c4623c', '#b9b4b0', '#8a5a78'], ROPA = ['#4f7a9a', '#c4524a', '#d99a3c', '#5f8a5c', '#7a5f94', '#4a5568', '#c9778a'];
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function st(o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>'; }
  function som(c, k) { return mezcla(c, '#3a2a4a', k); }
  function agua(c, k) { return mezcla(c, '#fdf8ee', k); }
  // Aguada: clara donde había más agua, cargada donde se juntó el pigmento
  function cel(t, c) { var q = def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".38" cy=".3" r=".85">' + st(0, agua(c, .62)) + st(.36, agua(c, .28)) + st(.74, c) + st(1, som(c, .2)) + '</radialGradient>'; }); (t.aguadas = t.aguadas || {})[q] = 1; return q; }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function B(t, x, y, a, b, c, x2) { return OV(x, y, a, b, cel(t, c), x2); }
  // Piel: tono limpio y cálido, igual de cuidado en claras y oscuras
  function cara(t, c) { var q = def(t, 'k' + c, function (n) { return '<radialGradient id="' + n + '" cx=".4" cy=".32" r=".8">' + st(0, agua(c, .42)) + st(.5, agua(c, .12)) + st(1, mezcla(c, '#a8503c', .2)) + '</radialGradient>'; }); (t.aguadas = t.aguadas || {})[q] = 1; return q; }
  function boceto(d) { return '<g transform="rotate(1.4) translate(2 -2)">' + lin(d, 1.6, INK) + '</g>'; }
  function T(t, d, c) { return P(t, d, c) + boceto(d); }
  function hilo(d, w, c) { return lin(d, w + 6, INK) + lin(d, w, c); }
  // Achurado a mano
  function achura(t, x, y, n, l, paso, giro) { var d = '', i; for (i = 0; i < n; i++) d += 'M' + r1(i * paso + entre(t, -1, 1)) + ' ' + r1(entre(t, -2, 2)) + 'l' + r1(-l * .5) + ' ' + r1(l * entre(t, .8, 1.15)); return g(x, y, lin(d, 1.9, INK), giro); }
  // Mancha de agua: borde irregular y suave
  function mancha(t, x, y, a, b, n) { var q = [], i, k, m, d; for (i = 0; i < n; i++) { k = i / n * 6.283; m = entre(t, .8, 1.14); q.push([x + Math.cos(k) * a * m, y + Math.sin(k) * b * m]); } d = 'M' + r((q[n - 1][0] + q[0][0]) / 2) + ' ' + r((q[n - 1][1] + q[0][1]) / 2); for (i = 0; i < n; i++) { m = q[(i + 1) % n]; d += 'Q' + r(q[i][0]) + ' ' + r(q[i][1]) + ' ' + r((q[i][0] + m[0]) / 2) + ' ' + r((q[i][1] + m[1]) / 2); } return d + 'Z'; }
  function lavado(d, c, a) { return p(d, c, SIN + ' opacity="' + a + '"') + lin(d, 3, som(c, .18)).replace('/>', ' opacity="' + r1(a * .6) + '"/>'); }
  function gotas(t, x, y, a, n, c, op) { var s = '', i, q; for (i = 0; i < n; i++) { q = entre(t, 2, 9); s += OV(x + entre(t, -a, a), y + entre(t, -a, a) * .6, q, q * entre(t, .8, 1.1), c, SIN + ' opacity="' + op + '"'); } return s; }
  function rulos(t, x, y, w, n) { var d = 'M' + r(x) + ' ' + r(y), i, a = w / n; for (i = 0; i < n; i++) d += 'q' + r1(a * .1) + ' ' + r1(-a * entre(t, .7, 1.1)) + ' ' + r1(a * .7) + ' ' + r1(-a * .5) + 'q' + r1(a * .5) + ' ' + r1(a * .3) + ' ' + r1(a * .3) + ' ' + r1(a * .5); return d; }
  function sombra(w) { return OV(8, 3, w * 1.1, 9, '#5a4a6e', SIN + ' opacity=".28"') + lin('M' + r(-w * .7) + ' 6h' + r(w * 1.7) + 'M' + r(-w * .3) + ' 11h' + r(w), 1.8, INK); }

  function ojos(t, x, y, sep, m, k, o) {
    var s = '', i, ex; for (i = -1; i < 2; i += 2) { ex = x + i * sep; s += k === 1 ? lin('M' + (ex - 10) + ' ' + (y + 1) + 'q10 -11 20 0', 3.6, INK) : OV(ex, y, 10.5, i > 0 ? 13 : 12, '#FFFFFF', ' stroke-width="3"') + OV(ex + m * 4, y + 1, 3.8, 4.6, INK, SIN) + (k === 2 ? p('M' + (ex - 11) + ' ' + y + 'q1 -14 11 -14t11 14Z', PAPEL, ' stroke-width="2.6"') : ''); }
    s = vivo(t, 'ojo', s); for (i = -1; i < 2; i += 2) { ex = x + i * sep; s += lin('M' + (ex - 9) + ' ' + (y + 17) + 'q9 6 18 -1', 1.9, INK) + (o === 0 ? '' : lin('M' + (ex - i * 12) + ' ' + (y - 19 - (k === 3 ? 0 : 3)) + 'q' + i * 10 + ' ' + (k === 3 ? -14 : -5) + ' ' + i * 25 + ' ' + (k === 3 ? -4 : 4), o || 5, INK)); } return s;
  }
  function rostro(t, x, y, s, piel, mira, o) {
    o = o || {}; var k = piso(t.azar() * 4), q = piso(t.azar() * 3), b = q === 0 ? lin('M-17 0Q2 14 20 -4M-21 -4q2 5 7 4M24 -9q0 6 -6 7', 3, INK) : q === 1 ? p('M-17 -2Q2 6 19 -5Q15 14 1 14T-17 -2Z', '#a83e44', ' stroke-width="3"') + p('M-12 0Q2 5 14 -2L12 4Q0 8 -9 5Z', '#FFFFFF', SIN) : lin('M-13 4Q2 -2 16 3M-17 0l5 6', 3, INK);
    return u.en(x, y, s, OV(-34, 22, 12, 8, '#e0685e', SIN + ' opacity=".35"') + OV(36, 22, 12, 8, '#e0685e', SIN + ' opacity=".35"') + ojos(t, 0, -2, o.sep || 19, mira + entre(t, -.4, .4), k, o.ceja) + (o.nariz === 0 ? '' : P(t, 'M-5 4Q-16 14 -6 21Q6 26 14 19Q18 10 6 4', mezcla(piel, '#d8604e', .3), ' stroke-width="3"')) + g(2, 34, b));
  }

  var NARIZ = ['M-7 -8Q-4 14 -15 28Q-22 52 6 53Q34 53 30 33Q24 21 10 13Q8 2 8 -8', 'M-5 -8Q-7 12 -11 27Q-9 36 6 34L50 24Q24 12 8 -8', 'M-7 -8Q-6 8 -19 16Q-36 34 -15 44Q0 52 15 44Q36 34 19 16Q8 8 7 -8', 'M-5 -10Q24 -6 37 22Q42 46 23 49Q14 40 -2 42Q-15 40 -10 27Q-5 10 -5 -10'];
  function brazo(t, pose, c, m) {
    var A = { arriba: ['M0 0Q26 6 30 -34', 31, -42, 6], cadera: ['M0 0Q40 12 18 36', 13, 38, -110], cuelga: ['M0 0Q18 20 14 44', 14, 51, 176], abre: ['M0 0Q22 18 48 2', 55, -1, 78], apunta: ['M0 0Q24 12 46 -14', 52, -18, 54] }[pose];
    return g(A[1], A[2], (pose === 'cadera' ? '' : hilo('M-5 -3l-5 -12M0 -4l0 -15M5 -3l5 -12M7 1l10 -4', 3.4, agua(m, .2))) + B(t, 0, 0, 8.5, 9, m, ' stroke-width="2.6"'), A[3]) + hilo(A[0], 11, agua(c, .22)) + lin(A[0], 3, som(c, .1)).replace('/>', ' opacity=".5" transform="translate(2 3)"/>');
  }
  function patas(t, pose, c, z, sep, alto) {
    var a = pose === 'corre' ? [-sep - 26, -20, 46] : pose === 'salta' ? [-sep - 16, -12, 24] : [-sep - 1, 0, 0], b = pose === 'corre' ? [sep + 28, -9, -12] : pose === 'salta' ? [sep + 18, -18, -16] : [sep + 2, 0, 0];
    return [a, b].map(function (q, i) { var h = i ? sep : -sep; return hilo('M' + h + ' ' + -alto + 'Q' + r((q[0] + h) / 2 + (i ? 6 : -6)) + ' ' + r(-alto * .5) + ' ' + q[0] + ' ' + (q[1] - 9), 10, agua(c, .22)) + g(q[0], q[1], P(t, 'M-9 -10L8 -11Q14 -4 28 -3Q36 1 31 6H-9Q-14 0 -9 -10Z', z, ' stroke-width="3"'), q[2]); }).join('');
  }
  function gorro(t, k, c) {
    if (k === 'nieve') return T(t, 'M-56 -34Q-58 -96 2 -98T60 -36Z', c) + P(t, 'M-62 -28Q0 -48 64 -30L62 -50Q0 -66 -60 -48Z', agua(c, .55)) + lin('M-44 -50v20M-26 -54v20M-6 -56v20M14 -56v20M34 -53v20M50 -50v20', 2, INK) + P(t, mancha(t, 2, -106, 15, 14, 7), agua(c, .55));
    return T(t, 'M-44 -40Q-50 -100 -24 -106Q-6 -108 2 -96Q12 -110 32 -108Q54 -100 44 -40Z', c) + lin('M-44 -52Q0 -38 45 -52', 8, INK) + T(t, 'M-106 -66Q-74 -42 0 -46Q76 -44 108 -70Q102 -26 0 -26Q-100 -24 -106 -66Z', c);
  }
  // Seis tipos: señor de bigote, señora de peinado alto, pintor, abuelo de mandíbula, jefa y melómano
  function peque(t, o) {
    var piel = uno(t, PIEL), k = piso(t.azar() * 6), pelo = uno(t, PELO), ropa = uno(t, ROPA), otra = uno(t, ['#5a5f78', '#8a6a52', '#c4524a', '#4a5568', '#d99a3c']), pose = o.pose || uno(t, ['parado', 'parado', 'parado', 'corre', 'salta']), br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta', 'cuelga']), mi = o.mira || 0, s = '', at = '', cb, f, n, b, iz, clara;
    if ((o.gorro || o.casco) && (k === 1 || k === 5)) k = 4; if (otra === ropa) otra = '#8a6a52'; if (k === 3) pelo = '#d6d0cc';
    f = ['M-50 10Q-58 -78 2 -80Q58 -76 54 4Q60 44 30 54Q0 64 -28 52Q-56 42 -50 10Z', 'M-42 -20Q-42 -66 2 -66Q46 -64 46 -20Q46 18 27 46Q12 66 -4 61Q-29 40 -42 -20Z', 'M-37 -26Q-38 -70 2 -70Q42 -68 40 -24Q42 20 22 54Q8 72 -8 60Q-34 30 -37 -26Z', 'M-38 -40Q-34 -72 2 -72Q38 -70 42 -38Q44 -8 68 20Q74 62 10 65Q-60 65 -62 24Q-44 -4 -38 -40Z', 'M-54 -20Q-54 -62 0 -64Q54 -62 56 -20Q58 32 44 48Q24 62 0 62Q-26 62 -44 48Q-58 28 -54 -20Z', 'M-41 -14Q-42 -54 0 -54Q42 -54 42 -12Q43 42 6 58Q-37 46 -41 -14Z'][k]; n = [0, 1, 1, 2, 3, 3][k]; if (t.azar() < .25) n = piso(t.azar() * 4); if (u.luz(piel) < .62 && (n === 0 || n === 2)) n = t.azar() < .5 ? 1 : 3;
    if (k === 4) at = T(t, 'M-70 42Q-80 -80 0 -83T72 40L46 46V-20H-44V48Z', pelo); if (k === 5) at = T(t, mancha(t, 0, -38, 92, 80, 11), pelo) + lin(rulos(t, -70, -50, 60, 4) + rulos(t, 20, -86, 50, 3) + rulos(t, 40, -20, 40, 3) + rulos(t, -40, -92, 50, 3), 2, INK);
    if (k === 1) at = T(t, 'M-46 14Q-68 -46 -46 -84Q-34 -146 8 -146Q54 -142 54 -86Q72 -46 50 14Z', pelo) + lin('M-34 -88Q8 -108 46 -88M-26 -116Q10 -130 40 -114M-44 -58Q-20 -74 0 -72', 2.2, INK);
    if (k === 0 || k === 3) at = B(t, -52, 0, 12, 17, piel) + B(t, 56, 0, 12, 17, piel);
    // Cuerpo chico
    s = g(0, -150, at) + patas(t, pose, k === 1 ? agua(piel, .1) : otra, uno(t, ['#4a3a3a', '#8a4a3a', '#3f4a5c']), 12, 40) + g(-30, -86, brazo(t, uno(t, ['cadera', 'cuelga', 'cuelga', 'abre']), ropa, piel), 0, 1);
    if (k === 1) s += T(t, 'M-16 -100Q-30 -80 -20 -68Q-46 -48 -46 -28Q0 -16 48 -28Q44 -48 22 -68Q30 -80 17 -100Z', ropa) + achura(t, 18, -58, 6, 24, 5) + [-18, -9, 0, 10, 19].map(function (x, i) { return OV(x, -92 + [0, 5, 7, 5, 0][i], 4.4, 4.4, '#FFFFFF', ' stroke-width="2"'); }).join('');
    else {
      s += T(t, k === 0 ? 'M-22 -100Q-48 -88 -52 -58Q-52 -34 -38 -30H40Q56 -36 54 -58Q50 -88 24 -100Z' : 'M-20 -100Q-38 -94 -38 -62L-36 -32H38L40 -62Q40 -94 22 -100Z', ropa) + achura(t, 20, -62, 5, 26, 5);
      s += k === 2 ? lin('M-34 -84Q0 -76 36 -84M-37 -70Q0 -62 39 -70M-37 -56Q0 -48 39 -56M-36 -43Q0 -36 38 -43', 5, INK) : k === 5 ? hilo('M-18 -98Q0 -90 20 -98', 9, agua(otra, .3)) + g(0, -62, P(t, mancha(t, 0, 0, 13, 11, 6), '#e0b040', ' stroke-width="2.6"')) : p('M-15 -101L1 -58L17 -101Z', '#FFFFFF', ' stroke-width="3"') + (k === 3 ? P(t, 'M1 -94L-16 -102V-84ZM1 -94L18 -102V-84Z', '#c4524a', ' stroke-width="2.8"') : P(t, 'M-4 -97H6L4 -88L9 -66L1 -56L-6 -66L-2 -88Z', uno(t, ['#c4524a', '#d99a3c', '#4f7a9a']), ' stroke-width="2.8"')) + lin('M-16 -101L-20 -80L1 -56L22 -80L18 -101M4 -48v2M4 -40v2', 3, INK);
    }
    if (o.abrigo) s += hilo('M-22 -98Q0 -84 24 -98M14 -90Q24 -70 18 -50', 12, '#d9695a') + lin('M-14 -98l4 12M0 -96l2 12M12 -98l2 12M14 -72l12 -2M14 -60l12 -2', 2, INK);
    // Cabeza
    clara = u.luz(piel) > .62; cb = p(f, cara(t, piel)) + boceto(f) + p(mancha(t, 30, 24, 18, 24, 7), mezcla(piel, '#b8503c', .35), SIN + ' opacity=".4"') + (clara ? p(mancha(t, -28, 26, 12, 10, 6), '#d9604e', SIN + ' opacity=".3"') : '') + achura(t, k === 3 ? 58 : 40, k === 3 ? 28 : 12, 6, 18, 4.4, 8);
    if (k === 0) cb += P(t, 'M-50 0Q-72 0 -66 -18Q-76 -30 -60 -38Q-50 -42 -47 -30ZM54 -2Q74 -2 70 -20Q80 -32 64 -40Q54 -44 52 -32Z', pelo) + lin('M-14 -79q-8 -16 6 -22M2 -80q0 -18 12 -20M16 -78q8 -14 20 -10', 2.6, INK) + lin('M-22 -56Q0 -64 26 -56M-16 -47Q2 -53 20 -47', 1.9, INK);
    if (k === 3) cb += P(t, 'M-40 -36Q-54 -20 -46 6L-36 0L-34 -34ZM42 -34Q56 -18 50 6L40 0L37 -32Z', pelo) + lin('M-34 44Q4 60 44 42M4 52v8', 2.2, INK);
    cb += ojos(t, 3, -18, k === 5 ? 16 : 19, mi + entre(t, -.4, .4), piso(t.azar() * 4), k === 3 ? 10 : k === 0 ? 7 : 4.5);
    b = g(4, 42, k === 3 || k === 4 || t.azar() < .5 ? lin('M-26 -2Q2 17 29 -7M-32 -6q5 0 6 6M35 -12q-6 1 -6 7M-9 14Q3 18 14 12', 3, INK) : k === 1 ? P(t, 'M-15 6Q-6 -3 0 2Q7 -4 19 3Q8 16 1 15Q-8 16 -15 6Z', '#c93a44', ' stroke-width="2.6"') + lin('M-12 7Q2 9 16 5', 2, INK) : lin('M-17 5Q4 16 24 0M-22 1q2 5 7 5M28 -4q0 6 -6 6', 3.2, INK));
    if (k === 0) b = g(4, 40, T(t, 'M0 0Q-18 -13 -40 2Q-53 12 -62 2Q-54 26 -30 21Q-10 18 1 8Q12 18 31 21Q55 26 64 1Q54 12 41 2Q18 -13 0 0Z', pelo) + lin('M-34 6q12 -4 24 2M12 8q12 -6 24 -2', 2, INK));
    if (k === 2) b += P(t, 'M-12 62Q2 54 17 60Q12 80 1 92Q-8 78 -12 62Z', pelo, ' stroke-width="3"') + lin('M-12 38q8 -7 15 -1q8 -6 18 0', 4.6, INK);
    iz = n === 1; cb += b + g(2, -14, p(NARIZ[n], cara(t, piel), ' stroke-width="3.6"') + (clara ? OV(iz ? 32 : 8, iz ? 25 : 38, 13, 8, '#d94f42', SIN + ' opacity=".3"') : '') + lin('M-6 44q5 -6 9 0', 2.2, INK));
    if ((k === 0 || k === 1 || k === 4) && t.azar() < .75) cb += k === 1 ? lin('M-32 -26l-10 -8M-34 -26Q-34 -4 -16 -5Q2 -6 1 -24ZM5 -24Q6 -4 24 -5Q42 -6 42 -26ZM40 -26l11 -8M1 -22h4', 4, '#8A2F3C') : lin('M-33 -17a17 17 0 1 0 34 0a17 17 0 1 0 -34 0M5 -17a17 17 0 1 0 34 0a17 17 0 1 0 -34 0M1 -18h4M39 -20l14 -4M-33 -20l-14 -4', 3, INK);
    if (o.gorro) cb += gorro(t, o.gorro, uno(t, ROPA)); else if (k === 2) cb += T(t, 'M-54 -50Q-62 -84 0 -92Q80 -92 74 -62Q62 -44 0 -45Q-42 -40 -54 -50Z', ropa === '#c4524a' ? '#4a5568' : '#c4524a') + lin('M8 -91l3 -12', 5, INK); else if (k === 3) cb += T(t, 'M-50 -42Q-52 -84 2 -87Q54 -84 53 -54L88 -44Q72 -30 40 -37Q-8 -49 -50 -42Z', '#8a6a52') + lin('M-30 -76l70 28M-44 -60l54 14M0 -86l46 26M34 -80l-60 32M10 -86l-54 28', 1.8, INK); else if (k === 4) cb += T(t, 'M-58 -10Q-64 -76 0 -78T62 -12Q42 -44 -4 -42Q-42 -38 -58 -10Z', pelo) + OV(-54, 28, 6, 6, '#E0B040', ' stroke-width="2.4"') + OV(57, 26, 6, 6, '#E0B040', ' stroke-width="2.4"');
    if (k === 1) cb += T(t, 'M-46 -10Q-48 -62 -6 -68Q10 -46 48 -30L50 -10Q56 -72 4 -76Q-58 -72 -46 -10Z', pelo); if (k === 5) cb += lin('M-46 -10Q-52 -76 0 -78T48 -10', 9, INK) + B(t, -46, -4, 11, 19, '#d99a3c') + B(t, 48, -4, 11, 19, '#d99a3c');
    if (o.casco) cb = '<g transform="translate(0 2) scale(.84)">' + cb + '</g>' + OV(2, -8, 84, 82, 'none', ' stroke-width="3.6"') + lin('M-60 -34Q-46 -68 -16 -76M-66 -18l1 -6', 5, '#FFFFFF') + hilo('M-36 66Q2 80 40 66', 9, '#d9d4cc');
    if (o.retrato) cb = '<g transform="translate(0 -14) scale(1.24)">' + achura(t, -40, 2, 8, 20, 4.6, 6) + cb + (k === 1 || k === 4 ? '' : achura(t, -40, 30, 6, 11, 4.4, 4)) + achura(t, 26, -44, 6, 11, 4.6, 0) + '</g>';
    s += g(0, -150, vivo(t, 'cabecea', cb)) + g(31, -86, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, ropa, piel)) : brazo(t, br, ropa, piel));
    return sombra(48) + g(0, pose === 'salta' ? -30 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }

  // Animales vestidos: perro, sapo, gato, gallina y cerdo
  function bicho(t, o) {
    var k = piso(t.azar() * 5), c = o.color || uno(t, [['#c99a62', '#a88a78', '#d8c4a0'], ['#7fa05a', '#5f9a84', '#a3a548'], ['#7a7a8c', '#d98a4a', '#5a5464'], ['#f0e4d0', '#c4623c', '#8a94a8'], ['#eda59a', '#d98a8a', '#c9948a']][k]), ropa = uno(t, ROPA), pose = o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta']), mi = o.mira || 0, s, cb, ej = piso(t.azar() * 4), y = -140;
    s = patas(t, pose, uno(t, ['#5a5f78', '#8a6a52', '#4a5568']), '#4a3a3a', 12, 38) + g(-30, -82, brazo(t, uno(t, ['cadera', 'cuelga']), ropa, c), 0, 1) + (k === 2 ? hilo('M30 -40Q76 -36 66 -84Q64 -104 80 -104', 8, agua(c, .2)) : '') + T(t, 'M-22 -96Q-46 -86 -48 -58Q-48 -34 -36 -30H38Q50 -36 50 -58Q48 -86 24 -96Z', ropa) + p('M-15 -97L1 -54L17 -97Z', '#FFFFFF', ' stroke-width="3"') + (t.azar() < .5 ? P(t, 'M1 -88L-17 -97V-78ZM1 -88L19 -97V-78Z', '#c4524a', ' stroke-width="2.8"') : P(t, 'M-4 -92H6L4 -84L9 -64L1 -54L-6 -64L-2 -84Z', '#d99a3c', ' stroke-width="2.8"')) + lin('M-16 -97L-20 -76L1 -52L22 -76L18 -97M5 -44v2', 3, INK) + achura(t, 24, -62, 5, 24, 5);
    if (k === 0) cb = T(t, 'M-46 -20Q-46 -66 0 -68T48 -20Q50 8 40 24Q48 46 10 50Q-30 52 -40 24Q-50 8 -46 -20Z', c) + T(t, 'M-38 -52Q-76 -58 -80 -12Q-82 34 -62 36Q-44 30 -44 -14ZM40 -52Q78 -58 84 -12Q86 34 66 36Q46 30 46 -14Z', som(c, .3)) + P(t, 'M-26 12Q-34 42 2 44T32 12Q20 0 3 2T-26 12Z', agua(c, .55), ' stroke-width="3"') + P(t, 'M-16 2Q2 -8 22 2Q20 18 3 20Q-14 18 -16 2Z', '#4a3a40', ' stroke-width="3"') + lin('M3 20v9M-16 26Q-6 38 3 29Q14 38 24 25', 3, INK) + ojos(t, 2, -26, 18, mi, ej, 5);
    else if (k === 1) { y = -128; cb = B(t, -32, -46, 22, 22, c) + B(t, 36, -46, 22, 22, c) + T(t, 'M-76 0Q-70 -44 2 -46Q74 -44 80 0Q78 44 2 46Q-76 44 -76 0Z', c) + P(t, mancha(t, 2, 28, 50, 16, 8), agua(c, .6), SIN) + lin('M-66 2Q2 34 70 0M-72 -5q2 8 8 9M76 -8q0 8 -8 10M-6 -12v4M10 -12v4', 3.4, INK) + ojos(t, 2, -46, 34, mi, ej, 0) + OV(-50, -18, 5, 4, som(c, .3), SIN) + OV(-42, -26, 3, 3, som(c, .3), SIN) + OV(56, -16, 5, 4, som(c, .3), SIN) + achura(t, 58, 10, 6, 18, 4); }
    else if (k === 2) cb = T(t, 'M-54 -6Q-64 -74 -58 -86Q-42 -78 -26 -52Q2 -60 30 -52Q46 -78 62 -86Q68 -74 58 -6Q54 44 2 46T-54 -6Z', c) + p('M-50 -42Q-54 -62 -51 -70Q-42 -62 -36 -50ZM54 -42Q58 -62 55 -70Q46 -62 40 -50Z', '#e09a94', SIN) + P(t, 'M-22 20Q-14 4 2 8Q18 4 27 20Q20 38 2 34Q-16 38 -22 20Z', agua(c, .6), ' stroke-width="2.6"') + P(t, 'M-7 8H12L3 18Z', '#d9605a', ' stroke-width="2.4"') + lin('M3 18v5M-8 27Q-2 30 3 23Q9 30 15 26M-28 18l-34 -6M-28 24l-34 5M32 18l34 -6M32 24l34 5M-8 -54v14M2 -56v16M12 -54v14', 2.2, INK) + ojos(t, 2, -14, 21, mi, ej, 4) + (t.azar() < .5 ? lin('M6 -14a17 18 0 1 0 34 0a17 18 0 1 0 -34 0M38 -4Q48 20 40 44', 3, '#B8862E') : '');
    else if (k === 3) cb = P(t, 'M-14 -56Q-30 -84 -12 -86Q-8 -104 6 -90Q18 -106 24 -86Q42 -84 26 -54Z', '#d9483e') + T(t, 'M-40 -6Q-42 -62 4 -62T46 -4Q50 40 4 42T-40 -6Z', c) + ojos(t, 0, -20, 18, mi, ej, 4) + P(t, 'M-8 30Q-16 56 -2 56Q8 54 6 32Z', '#d9483e', ' stroke-width="3"') + P(t, 'M-14 -4Q10 -14 28 2L62 14Q34 28 4 22Q-14 18 -14 -4Z', '#e8a83c', ' stroke-width="3.4"') + lin('M-10 12Q20 18 58 14M6 2l5 1', 2.4, INK) + achura(t, 34, 16, 5, 16, 4);
    else cb = T(t, 'M-48 -40Q-72 -76 -48 -78Q-28 -74 -18 -54ZM52 -40Q76 -76 52 -78Q32 -74 22 -54Z', som(c, .16)) + T(t, 'M-58 0Q-58 -58 2 -60T64 0Q62 48 2 50T-58 0Z', c) + ojos(t, 2, -20, 23, mi, ej, 4.5) + P(t, 'M-24 10Q-24 -8 4 -8T32 10Q32 28 4 28T-24 10Z', mezcla(c, '#d9605a', .3), ' stroke-width="3.2"') + OV(-6, 10, 4.5, 7, INK, SIN) + OV(14, 10, 4.5, 7, INK, SIN) + lin('M-22 34Q4 48 32 32M-28 30q2 6 7 6M38 27q0 6 -6 7', 3, INK) + achura(t, 46, 14, 5, 18, 4);
    if (o.gorro) cb += g(2, k === 1 ? -2 : 4, gorro(t, o.gorro, uno(t, ROPA))); if (o.retrato) cb = '<g transform="translate(0 -12) scale(1.22)">' + cb + achura(t, -48, 14, 6, 13, 4.4, 4) + '</g>';
    s += g(0, y, vivo(t, 'cabecea', cb)) + g(31, -82, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, ropa, c)) : brazo(t, br, ropa, c));
    return sombra(48) + g(0, pose === 'salta' ? -30 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }
  function conPatas(t, fig, w, y, c) { return sombra(w + 6) + vivo(t, 'respira', patas(t, 'parado', c, '#5a4a4a', r(w * .4), 42) + g(-w, y - 34, brazo(t, 'cuelga', c, '#fff4e4'), 0, 1) + g(0, -34, fig) + g(w, y - 34, vivo(t, 'saluda', brazo(t, uno(t, ['arriba', 'abre']), c, '#fff4e4')))); }

  function nube(t, x, y, w, noc) { var a = noc ? '#8f97b8' : '#a9bccb'; return p(mancha(t, x, y - w * .1, w * .8, w * .3, 9), noc ? '#c9cde0' : PAPEL, SIN + ' opacity=".94"') + p(mancha(t, x + w * .08, y + w * .05, w * .6, w * .12, 8), a, SIN + ' opacity=".55"') + '<g opacity=".8">' + lin(rulos(t, x - w * .62, y - w * .16, w * .95, 5) + 'M' + r(x - w * .5) + ' ' + r(y + w * .16) + 'q' + r(w * .5) + ' 12 ' + r(w * 1.05) + ' -4M' + r(x + w * .3) + ' ' + r(y - w * .16) + 'q' + r(w * .3) + ' -8 ' + r(w * .36) + ' ' + r(w * .16), 2.4, INK) + '</g>'; }
  function lava(m) { var q = u.rgb(m), l = q[0] * .3 + q[1] * .59 + q[2] * .11; return mezcla('#' + q.map(function (v) { return ('0' + Math.max(0, Math.min(255, Math.round(l + (v - l) * .84))).toString(16)).slice(-2); }).join(''), '#fbf4e6', l < 70 ? .1 : .2); }

  // Retrato de revista: papel a la vista, el paisaje apenas manchado detrás y las cabezas como protagonistas
  function salpica(t, x, y, a, n) { var s = '', i, q, k; for (i = 0; i < n; i++) { k = t.azar() * 6.283; q = t.azar() * t.azar() * a; s += OV(x + Math.cos(k) * q, y + Math.sin(k) * q * .7, i % 4 ? entre(t, 1.5, 5) : entre(t, 5, 11), i % 4 ? entre(t, 1.5, 5) : entre(t, 5, 10), INK, SIN); } return s; }
  function cruzado(t, x, y, n, l, giro) { return '<g opacity=".8">' + achura(t, x, y, n, l, 11, giro) + achura(t, x + 20, y - 10, piso(n * .8), l * .9, 11, giro + 62) + '</g>'; }
  function escena(t, c, noc, q) {
    var e = t.azar() < .5 ? 1 : -1, X = function (v) { return 800 + e * v; }, k = piso(t.azar() * 3), b = noc ? '#56639a' : c[0], i, o, m = mancha(t, 800, 410, 690, 385, 15), f = q.fondo(), G = function (o2) { o2.retrato = 1; return q.con(o2); }, fino = function (s) { return '<g stroke-width="2.3">' + s.replace(/stroke-width="([\d.]+)"/g, function (a, w) { return 'stroke-width="' + r1(+w * (+w > 9 ? .92 : .66)) + '"'; }) + '</g>'; };
    o = p('M0 0h1600v900H0Z', PAPEL, SIN); for (i = 0; i < 5; i++) o += lavado(mancha(t, entre(t, 120, 1480), entre(t, 90, 640), entre(t, 170, 330), entre(t, 90, 190), 10), i % 2 ? mezcla(b, '#f2a65a', .5) : b, .26);
    o += '<g clip-path="' + def(t, 'charco', function (n) { return '<clipPath id="' + n + '"><path d="' + m + '"/></clipPath>'; }) + '" opacity=".82">' + f + '</g>' + lin(m, 5, som(b, .1)).replace('/>', ' opacity=".4"/>') + cruzado(t, X(-640), 660, 26, 92, 6) + cruzado(t, X(280), 160, 24, 84, -8) + gotas(t, X(-420), 200, 260, 14, b, .6) + gotas(t, X(560), 640, 240, 14, '#d9694a', .5) + salpica(t, X(540), 250, 230, 26) + salpica(t, X(-560), 720, 200, 18);
    o += p(mancha(t, 800, 880, 820, 90, 12), agua(c[5], .15), SIN + ' opacity=".75"');
    if (k === 0) o += u.en(X(350), 985, 2.75, fino(bicho(t, G({ pose: 'parado', brazo: 'cadera', mira: 1 }))), 0, e > 0) + u.en(X(-130), 1085, 4.1, fino(peque(t, G({ pose: 'parado', brazo: uno(t, ['cadera', 'abre', 'apunta']), mira: .7 }))), 0, e < 0);
    else if (k === 1) o += u.en(X(-255), 1040, 3.5, fino(peque(t, G({ pose: 'parado', brazo: 'cadera', mira: 1 }))), e * -4, e < 0) + u.en(X(270), 1050, 3.5, fino(peque(t, G({ pose: 'parado', brazo: uno(t, ['apunta', 'arriba']), mira: 1 }))), e * 4, e > 0);
    else o += u.en(X(-480), 960, 2.5, fino(peque(t, G({ pose: 'parado', brazo: 'arriba', mira: 1 }))), 0, e < 0) + u.en(X(470), 965, 2.6, fino(peque(t, G({ pose: 'parado', brazo: 'cadera', mira: 1 }))), 0, e > 0) + u.en(X(0), 1080, 3.9, fino(bicho(t, G({ pose: 'parado', brazo: uno(t, ['cadera', 'arriba']), mira: .3 }))), 0, e < 0);
    // Firma garabateada
    return o + g(1395, 850, lin('M0 0q10 -34 18 -8t16 -6q8 -20 14 0t18 -4q4 -30 14 -30q8 12 -6 34q20 -22 30 -8t28 -10M-6 14q70 -10 130 -4', 3, INK));
  }

  L.agrega('editorial', {
    escena: escena,
    tinta: INK, grosor: 3.4, cel: cel, rostro: rostro, peque: peque, bicho: bicho, conPatas: conPatas, sombraPiso: sombra,
    linea: function (c, w, s) { return '<g stroke="' + INK + '" stroke-width="3">' + s + '</g>'; },
    tvCielo: function (t, c, noc, nubes) {
      var x = t.sol = entre(t, 380, 1220), y = entre(t, 225, 280), i, l, d = '', a, b = c[0], o = p('M0 0h1600v900H0Z', noc ? u.grad(t, [[0, mezcla(c[0], '#2f3a66', .5)], [.75, mezcla(c[1], '#a08fb4', .55)]]) : u.grad(t, [[0, agua(b, .3)], [.45, agua(c[1], .45)], [.8, '#fbf4e6']]), SIN);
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
    tvMarco: function (t, c, tipo) { return this(t, u.grad(t, [[0, agua(c, .2)], [1, som(c, .3)]]), tipo); },
    final: function (t, s) {
      // El color se corre un poco de la línea, como pintado a mano
      s = s.replace(/<(path|ellipse)([^>]*?) fill="(url\([^)]*\))"([^>]*)\/>/g, function (m, e, a, q, z) { if (!t.aguadas || !t.aguadas[q] || m.indexOf('transform') > 0 || m.indexOf('stroke="none"') > 0 || (e === 'ellipse' && +/rx="([\d.]+)/.exec(m)[1] < 13) || (e === 'path' && a.length < 60)) return m; return '<' + e + a + ' fill="' + q + '" stroke="none" transform="translate(-3 4)"/><' + e + a + ' fill="none"' + z + '/>'; });
      var R = /#(?:[0-9a-f]{6})(?=")/g, k, d = '', i; s = s.replace(R, lava); for (k in t.defs) t.defs[k][1] = t.defs[k][1].replace(R, lava);
      for (i = 0; i < 70; i++) d += 'M' + r(t.azar() * W) + ' ' + r(t.azar() * H) + 'h' + uno(t, [2, 3, 4]) + 'v2h-3Z'; return s + p(d, PAPEL, SIN + ' opacity=".5"');
    }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
