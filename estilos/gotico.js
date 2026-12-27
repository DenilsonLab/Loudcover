/* Loudcover, estilo "gotico": muñecos de una película cuadro a cuadro.
   Figuras altas y flacas, ojos enormes, medias a rayas, costuras, cerros enroscados y casas chuecas bajo una luz apagada.
   Se carga después de loudcover.js y se usa con data-estilo="gotico".
   Los colores escritos en mayúsculas no pasan por el apagado final. */
(function (L) {
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo, piso = u.piso, mezcla = u.mezcla;
  var INK = '#17111F', HUESO = '#F3EAD3', LUZ = '#F6C75E', PIEL = ['#efe4da', '#dcc7b4', '#bd9a83', '#8f6b5c', '#d3cfe0', '#e8d2c4'], PELO = ['#2c2438', '#5a3340', '#3a3f5c', '#7a4a3a', '#c9bfb2', '#8f3f3a'], ROPA = ['#6b3f6e', '#8f3440', '#37596b', '#4d4a78', '#5b6b4a', '#9a6a34', '#34303f'];
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function st(o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>'; }
  function som(c, k) { return mezcla(c, '#120a24', k); }
  function cla(c, k) { return mezcla(c, '#f3e6cf', k); }
  // Luz de maqueta: entra por un lado y el resto cae en sombra
  function cel(t, c) { return def(t, 'c' + c, function (n) { return '<linearGradient id="' + n + '" x1=".12" y1="0" x2=".88" y2="1">' + st(0, cla(c, .34)) + st(.3, c) + st(.68, som(c, .3)) + st(1, som(c, .56)) + '</linearGradient>'; }); }
  // La piel recibe la luz de la luna: menos sombra que la ropa
  function cara(t, c) { return def(t, 'k' + c, function (n) { return '<radialGradient id="' + n + '" cx=".42" cy=".34" r=".78">' + st(0, mezcla(c, '#fff6ea', .5).toUpperCase()) + st(.55, mezcla(c, '#f0e0d8', .2).toUpperCase()) + st(1, som(c, .24).toUpperCase()) + '</radialGradient>'; }); }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function B(t, x, y, a, b, c, x2) { return OV(x, y, a, b, cel(t, c), x2); }
  function raya(d, w, c, a) { return lin(d, w, c).replace('/>', ' stroke-linecap="butt" stroke-dasharray="' + (a || '7 7') + '"/>'); }
  function hilo(d, w, c) { return lin(d, w + 7, INK) + lin(d, w, c); }
  function costura(x, y, n, giro, c) { var d = 'M0 0h' + n * 9, i; for (i = 0; i < n; i++) d += 'M' + (i * 9 + 4) + ' -5v10'; return g(x, y, lin(d, 2.6, c || INK), giro); }
  function espiral(x, y, a, n, dir) { var d = 'M' + r(x) + ' ' + r(y), i, q; for (i = 1; i <= n; i++) { q = r1(a * i); d += 'a' + q + ' ' + q + ' 0 0 ' + (dir > 0 ? 1 : 0) + ' ' + r1((i % 2 ? 2 : -2) * q * dir) + ' 0'; } return d; }
  function lana(t, a, b, n, f) { var d = '', i, k, q; for (i = 0; i < n; i++) { k = i / n * 6.283; q = (i + .5) / n * 6.283; d += (i ? 'L' : 'M') + r(Math.cos(k) * a) + ' ' + r(Math.sin(k) * b) + 'L' + r(Math.cos(q) * a * (f + t.azar() * .1)) + ' ' + r(Math.sin(q) * b * (f + t.azar() * .1)); } return d + 'Z'; }
  function sombra(w) { return OV(6, 4, w, 10, '#0B0716', SIN + ' opacity=".5"'); }

  function rostro(t, x, y, s, piel, mira, o) {
    o = o || {}; var k = piso(t.azar() * 5), q = piso(t.azar() * 4), sep = o.sep || 24, gente = o.ceja !== undefined && !o.sep, m = mira * 3 + entre(t, -2, 2), e = '', i, ex, a, b, osc = u.luz(piel) < .3;
    for (i = -1; i < 2; i += 2) {
      ex = i * sep; a = i < 0 ? 19 : k === 0 ? 16 : 20; e += OV(ex, 3, a + 6, a + 8, gente ? som(piel, .3).toUpperCase() : som(piel, osc ? .5 : .34), SIN);
      if (o.boton && i > 0) { e += B(t, ex, 1, 15, 15, '#3b3550') + OV(ex - 4, -3, 2.4, 2.4, HUESO, SIN) + OV(ex + 4, -3, 2.4, 2.4, HUESO, SIN) + OV(ex - 4, 5, 2.4, 2.4, HUESO, SIN) + OV(ex + 4, 5, 2.4, 2.4, HUESO, SIN); continue; }
      e += OV(ex, 0, a, a + 1.5, HUESO, ' stroke-width="4"') + OV(ex + m, 1, 5, 6, INK, SIN) + OV(ex + m - 2, -2, 1.7, 1.7, '#FFFFFF', SIN);
      if (k === 1 || k === 2) e += p('M' + (ex - a) + ' ' + (k === 2 ? -4 : -3) + 'A' + a + ' ' + (a + 1.5) + ' 0 0 1 ' + (ex + a) + ' ' + (k === 2 ? -4 : -3) + 'Z', gente ? som(piel, .14).toUpperCase() : som(piel, .22), ' stroke-width="4"');
      if (o.pesta) e += lin('M' + r(ex + i * a * .7) + ' ' + r(-a * .78) + 'l' + i * 8 + ' -8M' + r(ex + i * a * .95) + ' ' + r(-a * .4) + 'l' + i * 10 + ' -5', 3.4, INK);
    }
    e = vivo(t, 'ojo', e); if (o.ceja) for (i = -1; i < 2; i += 2) e += lin('M' + (i * sep - i * 11) + ' ' + (-30 - (k === 3 ? 6 : 0)) + 'q' + i * 11 + ' ' + (k === 3 ? -6 : -2) + ' ' + i * 23 + ' 6', 4.5, INK);
    if (o.pico) return u.en(x, y, s, e + p('M-13 14Q0 6 13 14Q16 34 ' + (8 + mira * 6) + ' 62Q-12 40 -13 14Z', cel(t, '#c98a3a')) + lin('M-9 24Q2 30 10 25', 3, INK));
    if (gente && q === 2) q = 3; b = q === 0 ? lin('M-19 -2Q0 13 19 -4M-22 -5l5 5M22 -8l-5 6', 3.6, INK) : q === 1 ? OV(0, 3, 5, 7, '#3A1026', ' stroke-width="3"') : q === 2 ? p('M-18 -3Q0 5 18 -3Q14 14 0 14T-18 -3Z', HUESO, ' stroke-width="3.4"') + lin('M-9 0v11M0 2v12M9 0v11M-14 6Q0 11 14 6', 2.2, INK) : lin('M-12 4Q4 7 15 -5M17 -8l-4 6', 3.6, INK);
    return u.en(x, y, s, OV(-sep - 6, 25, 9, 6, '#a8485c', SIN + ' opacity=".4"') + OV(sep + 6, 25, 9, 6, '#a8485c', SIN + ' opacity=".4"') + e + lin('M' + r(m) + ' 17l3 6h-5', 3, INK) + g(0, 34, b));
  }

  function mano(x, y, giro, c) { return g(x, y, hilo('M0 0l-7 -14M0 0l0 -17M0 0l7 -14M0 0l10 -5', 3, c) + OV(0, 0, 6, 6, c, ' stroke-width="3"') + OV(0, -2, 4, 5, c, SIN), giro); }
  function brazo(t, pose, c, m, ray) {
    var A = { arriba: ['M0 0Q28 4 34 -40', 35, -46, 8], cadera: ['M0 0Q40 18 14 42', 10, 45, -120], cuelga: ['M0 0Q18 26 15 58', 15, 64, 176], abre: ['M0 0Q22 20 52 6', 58, 3, 74], apunta: ['M0 0Q24 16 52 -12', 57, -16, 56] }[pose];
    return mano(A[1], A[2], A[3], m) + hilo(A[0], 9, c) + (ray ? raya(A[0], 9, ray, '6 6') : '');
  }
  function patas(t, pose, c, ray, z, sep, alto) {
    var a = pose === 'corre' ? [-sep - 28, -22, 48] : pose === 'salta' ? [-sep - 18, -14, 26] : [-sep - 1, 0, 0], b = pose === 'corre' ? [sep + 32, -10, -14] : pose === 'salta' ? [sep + 20, -20, -16] : [sep + 1, 0, 0];
    return [a, b].map(function (q, i) { var h = i ? sep : -sep, d = 'M' + h + ' ' + -alto + 'Q' + r((q[0] + h) / 2 + (i ? 8 : -8)) + ' ' + r(-alto * .5) + ' ' + q[0] + ' ' + (q[1] - 12); return hilo(d, 8, c) + (ray ? raya(d, 8, ray) : '') + g(q[0], q[1], P(t, 'M-9 -15L7 -16Q8 -5 26 -5Q38 -5 35 6H-9Q-13 -2 -9 -15Z', z, ' stroke-width="4"'), q[2]); }).join('');
  }
  var CAB = 'M-55 -14Q-56 -60 0 -60T55 -14Q53 20 18 45Q0 56 -18 45Q-53 20 -55 -14Z', FLECO = 'M-58 0Q-64 -68 0 -70Q64 -68 58 0Q44 -18 32 -44Q12 -36 0 -54Q-12 -36 -32 -44Q-44 -18 -58 0Z';
  function moño(t, x, y, s, c) { return u.en(x, y, s, P(t, 'M0 0Q-22 -20 -28 -10Q-30 12 -24 14Q-14 12 0 0Q22 -20 28 -10Q30 12 24 14Q14 12 0 0Z', c, ' stroke-width="4"') + OV(0, 0, 6, 7, c, ' stroke-width="3.4"')); }
  function trenza(t, x, c, l) { var s = '', i; for (i = 0; i < 5; i++) s += B(t, x + (i % 2 ? 3 : -3), 14 + i * 19, 12 - i * .9, 12, c, ' stroke-width="4"'); return s + P(t, 'M' + (x - 8) + ' 106L' + x + ' 132L' + (x + 9) + ' 106Z', c, ' stroke-width="4"') + moño(t, x, 105, .62, l); }
  function gorro(t, k, c) {
    if (k === 'nieve') return P(t, 'M-60 -14Q-66 -78 -10 -88Q50 -104 88 -34Q84 -22 76 -30Q58 -58 44 -52Q60 -34 60 -14Z', c) + lin('M-56 -40Q0 -62 58 -38M-42 -66Q8 -80 52 -56', 7, cla(c, .5)) + P(t, 'M-64 -22Q0 -42 64 -22V-4Q0 -24 -64 -4Z', cla(c, .6)) + p('M0 0', INK) + g(84, -26, P(t, lana(t, 11, 11, 9, 1.5), cla(c, .6), ' stroke-width="3.4"'));
    if (k === 'sombrero') return P(t, 'M-42 -38Q-48 -98 -24 -104Q-6 -106 2 -94Q12 -108 30 -106Q52 -98 42 -38Z', c) + lin('M-42 -52Q0 -38 42 -52', 10, '#A8433F') + P(t, 'M-104 -62Q-74 -40 0 -44Q74 -42 104 -66Q100 -24 0 -24Q-98 -22 -104 -62Z', c);
    return g(6, -56, P(t, 'M-30 4L-36 -66Q0 -76 36 -66L30 4Z', c) + lin('M-31 -10Q0 -2 31 -10', 11, '#A8433F') + P(t, 'M-54 2Q0 -12 54 2Q50 14 0 12T-54 2Z', c), 8);
  }
  function peque(t, o) {
    var piel = uno(t, PIEL), pelo = uno(t, PELO), ropa = uno(t, ROPA), otra = uno(t, ['#c9b68a', '#8f3440', '#37596b', '#d8cfc0', '#4d4a78']), pose = o.pose || uno(t, ['parado', 'parado', 'parado', 'corre', 'salta']), k = piso(t.azar() * 6), falda = k === 0 || k === 2 || k === 4 || t.azar() < .15, br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta', 'cuelga']), ray = t.azar() < .7 ? HUESO : 0, s, cb, at = '', fr = FLECO, m = o.abrigo ? '#4d4a78' : piel, dis = piso(t.azar() * 3), i;
    if (otra === ropa) otra = '#c9b68a'; if (o.gorro && (k === 1 || k === 3)) k = 5;
    if (k === 0) at = P(t, 'M-58 -20Q-64 -72 0 -72T58 -20L66 78L52 68L44 84L32 66H-32L-44 84L-52 68L-66 78Z', pelo);
    else if (k === 1) fr = 'M-57 2Q-68 -30 -60 -52L-82 -60L-55 -72L-64 -100L-34 -85L-28 -116L-5 -90L16 -118L25 -86L55 -100L50 -73L80 -66L60 -48Q66 -26 57 2Q50 -22 41 -40L23 -28L14 -44L-6 -28L-15 -44L-35 -28L-42 -40Q-50 -20 -57 2Z';
    else if (k === 3) fr = 'M-58 0Q-72 -70 -32 -86Q-22 -134 24 -144Q56 -146 53 -124Q48 -110 35 -120Q20 -114 35 -90Q68 -72 58 0Q46 -30 20 -44Q-8 -26 -36 -36Q-50 -22 -58 0Z';
    else if (k === 4) { at = P(t, 'M-62 -10Q-66 -72 0 -72T62 -10L65 36Q42 48 38 20H-38Q-42 48 -65 36Z', pelo); fr = 'M-59 0Q-64 -70 0 -70T59 0L51 -20L40 -11L28 -22L14 -12L0 -23L-14 -12L-28 -22L-40 -11L-51 -20Z'; }
    else if (k === 5) fr = 'M-57 4Q-68 -60 -20 -72Q30 -86 54 -52Q66 -32 57 4Q52 -14 46 -30Q10 -26 -18 -54Q-20 -30 -46 -24Q-54 -12 -57 4Z';
    s = g(0, -174, at) + patas(t, pose, falda ? HUESO : som(otra, .4), falda || t.azar() < .4 ? uno(t, ['#2B2338', '#7D2C3C', '#33506B']) : 0, uno(t, ['#2c2438', '#5a2f38']), 9, 62) + g(-12, -121, brazo(t, uno(t, ['cadera', 'cuelga', 'cuelga', 'abre']), ropa, m, dis === 2 && ray), 0, 1);
    if (falda) s += P(t, 'M-13 -130Q0 -135 13 -130Q20 -96 45 -58Q48 -48 41 -47L28 -53L14 -44L0 -52L-14 -44L-28 -53L-41 -47Q-48 -48 -45 -58Q-20 -96 -13 -130Z', ropa) + lin('M-14 -88l-13 34M0 -88v34M14 -88l13 34', 3, INK) + lin('M-18 -92Q0 -86 18 -92', 8, otra) + (dis ? '' : costura(-26, -66, 5, 6, HUESO));
    else { s += P(t, 'M-18 -129Q0 -136 18 -129Q25 -94 31 -50L12 -58L0 -49L-12 -58L-31 -50Q-25 -94 -18 -129Z', ropa); if (dis === 1) for (i = -2; i < 3; i++) s += lin('M' + i * 5 + ' -124L' + i * 10 + ' -60', 2, HUESO).replace('/>', ' opacity=".55"/>'); s += lin('M0 -128V-54', 3, INK) + OV(6, -106, 3, 3, LUZ, ' stroke-width="2"') + OV(7, -90, 3, 3, LUZ, ' stroke-width="2"') + OV(8, -74, 3, 3, LUZ, ' stroke-width="2"') + P(t, 'M14 -84l15 -2l3 15l-16 2Z', otra, ' stroke-width="3"') + costura(14, -84, 2, -8, HUESO); }
    s += hilo('M0 -130V-138', 9, piel) + (o.abrigo ? hilo('M-15 -130Q0 -120 15 -130', 11, otra) + raya('M-15 -130Q0 -120 15 -130', 11, HUESO) + hilo('M9 -124Q22 -100 14 -78', 10, otra) + raya('M9 -124Q22 -100 14 -78', 10, HUESO) : falda ? P(t, 'M0 -128Q-22 -138 -24 -126Q-20 -112 0 -122Q20 -112 24 -126Q22 -138 0 -128Z', '#efe6d2', ' stroke-width="3.6"') : moño(t, 0, -126, .62, uno(t, ['#a8433f', '#c98a3a', '#37596b'])));
    cb = (k === 2 ? trenza(t, -52, pelo, otra) + trenza(t, 52, pelo, otra) : '') + p(CAB, cara(t, piel)) + rostro(t, 0, 0, 1, piel, o.mira || 0, { ceja: k !== 4, pesta: falda }) + P(t, fr, pelo) + lin('M-40 -44Q-28 -58 -12 -60M40 -40Q34 -54 20 -60', 3, cla(pelo, .35)) + (o.gorro ? gorro(t, o.gorro, uno(t, ROPA)) : k !== 1 && k !== 3 && t.azar() < .3 ? gorro(t, 'copa', '#34303f') : k === 0 || k === 4 ? moño(t, 34, -58, .7, otra) : '');
    if (o.casco) cb = '<g transform="translate(0 2) scale(.86)">' + cb + '</g>' + OV(0, -8, 80, 80, 'none', ' stroke-width="5"') + lin('M-56 -34Q-44 -66 -14 -74', 7, 'rgba(255,255,255,.6)') + hilo('M-34 64Q0 76 34 64', 9, '#c98a3a');
    s += g(0, -174, vivo(t, 'cabecea', cb)) + g(12, -121, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, ropa, m, dis === 2 && ray)) : brazo(t, br, ropa, m, dis === 2 && ray));
    return sombra(46) + g(0, pose === 'salta' ? -30 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }

  // Muñecos: gato, conejo de trapo, monstruo peludo, cuervo y polilla
  function bicho(t, o) {
    var c = o.color || uno(t, ['#5b4a78', '#3f6670', '#8a4450', '#6b7450', '#a0703c', '#4a4860']), k = piso(t.azar() * 5), pose = o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta']), quieto = uno(t, ['cadera', 'cuelga']), s = '', cb, x = 13, y = -112, m = c, mi = o.mira || 0;
    if (k === 0) { // gato
      s = hilo('M10 -58Q62 -40 58 -92Q54 -128 76 -128Q90 -122 80 -112', 9, c) + raya('M10 -58Q62 -40 58 -92Q54 -128 76 -128Q90 -122 80 -112', 9, som(c, .5), '9 9') + patas(t, pose, c, 0, som(c, .3), 9, 52) + g(-x, y, brazo(t, quieto, c, c), 0, 1) + P(t, 'M-14 -122Q0 -128 14 -122Q32 -76 22 -46Q0 -34 -22 -46Q-32 -76 -14 -122Z', c) + OV(0, -74, 12, 22, cla(c, .5), SIN);
      cb = P(t, 'M-58 -6Q-72 -76 -66 -84Q-46 -76 -26 -46Q0 -54 26 -46Q46 -76 66 -84Q72 -76 58 -6Q50 40 0 42T-58 -6Z', c) + p('M-54 -34Q-60 -62 -57 -68Q-46 -60 -36 -44ZM54 -34Q60 -62 57 -68Q46 -60 36 -44Z', '#b5687a', SIN) + rostro(t, 0, -4, 1, c, mi, { pesta: 1 }) + lin('M-44 20l-26 -4M-44 27l-24 5M44 20l26 -4M44 27l24 5M-8 -46v12M0 -48v14M8 -46v12', 2.6, INK); y = -114; cb = g(0, -158, vivo(t, 'cabecea', cb)); s += moño(t, 0, -118, .75, '#a8433f');
    } else if (k === 1) { // conejo de trapo
      c = o.color || uno(t, ['#cdbfae', '#a99bb5', '#b98f8a']); m = c; s = patas(t, pose, c, 0, som(c, .2), 11, 50) + g(-x - 2, y, brazo(t, quieto, c, c), 0, 1) + P(t, 'M-16 -122Q0 -128 16 -122Q38 -76 28 -46Q0 -32 -28 -46Q-38 -76 -16 -122Z', c) + P(t, 'M-20 -84L2 -90L6 -62L-16 -56Z', uno(t, ['#8a4450', '#3f6670', '#a0703c']), ' stroke-width="3"') + costura(-18, -84, 2, -14, HUESO) + costura(-14, -58, 2, -14, HUESO) + costura(14, -108, 5, 84);
      cb = P(t, 'M-40 -36Q-62 -120 -40 -136Q-18 -138 -12 -46Z', c) + p('M-32 -48Q-46 -110 -36 -122Q-24 -118 -21 -50Z', '#b5687a', SIN) + P(t, 'M12 -46Q22 -124 50 -124Q92 -112 88 -72Q74 -66 66 -84Q50 -92 42 -36Z', c) + lin('M54 -122Q56 -100 66 -86', 3, INK) + P(t, 'M-56 -2Q-58 -54 0 -54T56 -2Q54 44 0 44T-56 -2Z', c) + rostro(t, 0, -4, 1, c, mi, { boton: 1 }) + costura(-6, -50, 3, 78); cb = g(0, -158, vivo(t, 'cabecea', cb));
    } else if (k === 2) { // monstruo peludo
      x = 48; y = -108; s = patas(t, pose, som(c, .2), 0, som(c, .5), 24, 40) + g(-x, y, brazo(t, quieto, c, c), 0, 1); cb = P(t, 'M-34 -198Q-78 -196 -76 -232Q-66 -252 -50 -238Q-60 -218 -18 -214ZM34 -198Q78 -196 76 -232Q66 -252 50 -238Q60 -218 18 -214Z', '#d8cba8') + g(0, -118, P(t, lana(t, 56, 92, 26, 1.13), c)) + lin('M-34 -86l6 12l6 -12M-8 -76l6 12l6 -12M18 -88l6 12l6 -12M-22 -58l6 12l6 -12M10 -56l6 12l6 -12M-30 -112l5 9l5 -9M26 -114l5 9l5 -9', 3, som(c, .55)) + rostro(t, 0, -166, 1.05, c, mi, { ceja: 1, sep: 22 }); s += cb;
    } else if (k === 3) { // cuervo
      c = o.color || uno(t, ['#34344f', '#2f4452', '#4a3a55']); s = lin('M-10 -46V-4M10 -46V-4M-10 -4l-11 5M-10 -4l0 7M-10 -4l11 5M10 -4l-11 5M10 -4l0 7M10 -4l11 5', 5, '#b57a34') + P(t, 'M20 -62L78 -34L68 -50L88 -54L34 -98Z', c) + P(t, 'M-16 -134Q0 -140 16 -134Q50 -96 36 -54Q0 -30 -36 -54Q-50 -96 -16 -134Z', c) + lin('M-14 -82l7 8l7 -8M2 -66l7 8l7 -8M-22 -64l7 8l7 -8M4 -96l7 8l7 -8', 3, cla(c, .25)) + hilo('M-20 -124Q0 -112 20 -124', 11, '#8f3440') + raya('M-20 -124Q0 -112 20 -124', 11, HUESO);
      s += g(-26, -108, P(t, 'M0 0Q-26 26 -22 66L-10 54L-4 66L4 50Q14 26 0 0Z', c)) + g(26, -108, vivo(t, 'saluda', P(t, br === 'cadera' ? 'M0 0Q26 26 22 66L10 54L4 66L-4 50Q-14 26 0 0Z' : 'M0 14Q30 4 60 -34L54 -12L70 -12L52 6L62 12Q34 34 4 30Z', c)));
      cb = P(t, 'M-52 0Q-54 -52 0 -52T52 0Q50 42 0 42T-52 0Z', c) + P(t, 'M-8 -50L-20 -74L-2 -62L4 -82L12 -50Z', c, ' stroke-width="4"') + rostro(t, 0, -6, 1, c, mi, { pico: 1 }) + (t.azar() < .5 && !o.gorro ? gorro(t, 'copa', '#34303f') : ''); return sombra(44) + g(0, pose === 'salta' ? -30 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s + g(0, -164, vivo(t, 'cabecea', cb))));
    } else { // polilla
      cb = uno(t, ['#b58a58', '#8f7ba8', '#6f9a94']); s = g(0, -96, vivo(t, 'mece', P(t, 'M10 -6Q50 -88 108 -70Q112 -28 74 -4Q92 30 58 46Q26 34 10 10Z', cb) + P(t, 'M-10 -6Q-50 -88 -108 -70Q-112 -28 -74 -4Q-92 30 -58 46Q-26 34 -10 10Z', cb) + OV(76, -42, 13, 13, LUZ, ' stroke-width="4"') + OV(-76, -42, 13, 13, LUZ, ' stroke-width="4"') + OV(76, -42, 5, 5, INK, SIN) + OV(-76, -42, 5, 5, INK, SIN) + lin('M22 -8Q50 -30 88 -20M20 8Q40 16 62 26M-22 -8Q-50 -30 -88 -20M-20 8Q-40 16 -62 26', 3, INK))) + patas(t, pose, c, 0, som(c, .4), 9, 46) + g(0, -84, P(t, lana(t, 25, 40, 18, 1.12), c)) + lin('M-20 -74Q0 -66 20 -74M-18 -60Q0 -52 18 -60', 6, cla(c, .4));
      cb = lin('M-14 -46Q-26 -80 -54 -84M14 -46Q26 -80 54 -84', 4.5, INK) + lin('M-22 -66l-14 4M-32 -76l-10 9M-24 -70l0 -14M-38 -80l-4 -12M22 -66l14 4M32 -76l10 9M24 -70l0 -14M38 -80l4 -12', 3.4, INK) + P(t, lana(t, 50, 46, 24, 1.08), c) + rostro(t, 0, -4, 1, c, mi, {}); cb = g(0, -152, vivo(t, 'cabecea', cb)); y = -100;
    }
    if (k !== 2) s += cb; if (o.gorro && k !== 2) s += g(0, k === 4 ? -152 : -158, gorro(t, o.gorro, '#34303f'));
    s += g(x, y, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, m, m)) : brazo(t, br, m, m));
    return sombra(k === 2 ? 62 : 46) + g(0, pose === 'salta' ? -30 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }
  function conPatas(t, fig, w, y, c) { return sombra(w + 6) + vivo(t, 'respira', patas(t, 'parado', HUESO, '#7D2C3C', '#2c2438', r(w * .4), 46) + g(-w, y - 34, brazo(t, 'cuelga', c, HUESO), 0, 1) + g(0, -34, fig) + g(w, y - 34, vivo(t, 'saluda', brazo(t, uno(t, ['arriba', 'abre']), c, HUESO)))); }

  function nube(t, x, y, w, c, a) { return g(x, y, p('M' + r(-w) + ' 14Q' + r(-w * .6) + ' ' + r(-w * .1) + ' ' + r(-w * .3) + ' ' + r(-w * .08) + 'Q' + r(-w * .2) + ' ' + r(-w * .3) + ' ' + r(w * .06) + ' ' + r(-w * .24) + 'Q' + r(w * .3) + ' ' + r(-w * .22) + ' ' + r(w * .34) + ' ' + r(-w * .06) + 'Q' + r(w * .7) + ' ' + r(-w * .08) + ' ' + r(w * 1.1) + ' 12Q0 30 ' + r(-w) + ' 14Z', c, SIN + ' opacity="' + a + '"') + '<g opacity=".5">' + lin(espiral(-w * .06, -w * .04, w * .045, 4, 1) + espiral(w * .42, 2, w * .03, 3, 1) + espiral(-w * .46, 3, w * .03, 3, 1), 4, cla(c, .4)) + '</g>'); }
  function techo(t, w, h, k, c) { return P(t, 'M' + r(-w * .64) + ' 4Q' + r(-w * .16) + ' ' + r(-h * .36) + ' ' + r(k) + ' ' + r(-h) + 'Q' + r(w * .3) + ' ' + r(-h * .4) + ' ' + r(w * .64) + ' 2Q0 ' + r(w * .13) + ' ' + r(-w * .64) + ' 4Z', c) + lin('M' + r(-w * .34) + ' ' + r(-h * .2) + 'q' + r(w * .1) + ' 8 ' + r(w * .2) + ' 0M' + r(w * .04) + ' ' + r(-h * .22) + 'q' + r(w * .1) + ' 8 ' + r(w * .2) + ' 0M' + r(-w * .1) + ' ' + r(-h * .42) + 'q' + r(w * .1) + ' 7 ' + r(w * .2) + ' 0', 3, som(c, .5)); }
  function ventana(x, y, a, b, luz) { return p('M' + r(x - a) + ' ' + r(y) + 'V' + r(y - b) + 'Q' + r(x - a) + ' ' + r(y - b - a * 1.5) + ' ' + r(x) + ' ' + r(y - b - a * 1.7) + 'Q' + r(x + a) + ' ' + r(y - b - a * 1.5) + ' ' + r(x + a) + ' ' + r(y - b) + 'V' + r(y) + 'Z', luz ? LUZ : '#2D2A44', ' stroke-width="3.4"') + lin('M' + r(x) + ' ' + r(y) + 'V' + r(y - b - a * 1.5) + 'M' + r(x - a) + ' ' + r(y - b * .6) + 'h' + r(a * 2), 2.6, INK); }
  function torre(t, w, h, c, tc, k) { return P(t, 'M' + r(-w * .54) + ' 10Q' + r(-w * .4) + ' ' + r(-h * .5) + ' ' + r(-w * .5 + k) + ' ' + -h + 'H' + r(w * .5 + k) + 'Q' + r(w * .4) + ' ' + r(-h * .5) + ' ' + r(w * .54) + ' 10Z', c) + g(k, -h, techo(t, w, w * entre(t, 1.2, 1.7), k + entre(t, -12, 12), tc)); }

  function apaga(m) { var q = u.rgb(m), l = q[0] * .3 + q[1] * .59 + q[2] * .11; return mezcla('#' + q.map(function (v) { return ('0' + Math.max(0, Math.min(255, Math.round(l + (v - l) * .66))).toString(16)).slice(-2); }).join(''), '#2a2142', .2 + Math.max(0, l / 255 - .62) * .6); }
  // Contraluz: el mismo muñeco detrás, corrido, en ámbar por un lado y en verde azulado por el otro
  function contraluz(t, s, e) {
    var n = t.pre + 'z' + t.nd++, b = s.replace(/<ellipse[^>]*opacity=[^>]*\/>/g, '').replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"').replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"').replace(/ opacity="[^"]*"/g, '');
    t.defs[n] = [n, '<g id="' + n + '" stroke="currentColor">' + b + '</g>']; return '<use href="#' + n + '" x="' + e * 3.4 + '" y="-2" style="color:#F2A541"/><use href="#' + n + '" x="' + e * -3.4 + '" y="-1" style="color:#2FA8A0"/>' + s;
  }
  function farol(t, x, y, l) { return g(x, y, vivo(t, 'mece', lin('M0 0V' + l, 4, INK) + g(0, l, OV(0, 34, 150, 150, def(t, 'farol', function (n) { return '<radialGradient id="' + n + '">' + st(0, '#FFC25A', .62) + st(1, '#FF9A3A', 0) + '</radialGradient>'; }), SIN) + p('M-22 8L-16 64H16L22 8Z', '#FFD479', ' stroke-width="5"') + p('M-28 10L0 -18L28 10ZM-20 62H20V72H-20Z', INK) + lin('M0 8V62', 4, INK) + OV(0, 42, 6, 11, '#FFFFFF', SIN)))); }
  function rama(e) { return '<g transform="' + (e < 0 ? 'translate(1600 0) scale(-1 1)' : '') + '">' + p('M-20 -20H190Q170 30 250 62Q340 84 420 70Q500 60 498 96Q490 124 462 112Q474 92 442 92Q330 116 236 92Q190 78 160 70Q150 130 196 178Q220 214 190 234Q160 236 166 210Q184 200 164 180Q110 130 112 80Q70 110 62 240Q60 400 -20 520Z', '#0D0916', SIN) + '</g>'; }
  function escena(t, c, noc, q) {
    var e = t.azar() < .5 ? 1 : -1, X = function (v) { return 800 + e * v; }, k = piso(t.azar() * 3), o = q.fondo(), Z = function (x, y, s, m, giro, esp) { return u.en(x, y, s, contraluz(t, m, esp ? -e : e), giro, esp); }, luz = function (n, x, col, a) { return p('M0 0h1600v900H0Z', def(t, n, function (i) { return '<radialGradient id="' + i + '" cx="' + x + '" cy=".62" r=".62">' + st(0, col, a) + st(1, col, 0) + '</radialGradient>'; }), SIN); };
    o += luz('verde', e > 0 ? 0 : 1, '#1F9C98', .55) + luz('ambar', e > 0 ? 1 : 0, '#F08A2C', .5);
    if (k === 0) { // sobre el cerro enroscado, con alguien enorme mirando desde el borde
      o += p('M' + X(-700) + ' 960Q' + X(-420) + ' 900 ' + X(-250) + ' 780Q' + X(-120) + ' 690 ' + X(20) + ' 706Q' + X(170) + ' 716 ' + X(190) + ' 800Q' + X(190) + ' 860 ' + X(130) + ' 850Q' + X(96) + ' 836 ' + X(120) + ' 808Q' + X(150) + ' 900 ' + X(330) + ' 960Z', '#120D1C', SIN) + lin('M' + X(-330) + ' 840Q' + X(-140) + ' 700 ' + X(20) + ' 712Q' + X(160) + ' 720 ' + X(182) + ' 796', 5, '#F2A541');
      o += Z(X(-60), 716, 2.45, peque(t, q.con({ pose: 'parado', brazo: uno(t, ['arriba', 'cadera', 'abre']), mira: 1 })), 0, e < 0) + Z(X(500), 1130, 4.3, bicho(t, { pose: 'parado', brazo: 'arriba', mira: 1 }), e * 6, e > 0);
    } else if (k === 1) { // retrato: altísimo, casi se sale del cuadro
      o += Z(X(330), 960, 2.7, bicho(t, { pose: 'parado', brazo: uno(t, ['cadera', 'arriba']), mira: 1 }), 0, e > 0) + Z(X(-120), 1090, 4.1, peque(t, q.con({ pose: 'parado', brazo: uno(t, ['cadera', 'apunta', 'abre']), mira: .6 })), e * -2, e < 0);
    } else o += Z(X(-430), 930, 2.9, peque(t, q.con({ pose: 'parado', brazo: 'cuelga', mira: 1 })), 0, e < 0) + Z(X(440), 960, 3.1, peque(t, q.con({ pose: 'parado', brazo: 'cadera', mira: 1 })), 0, e > 0) + Z(X(10), 1090, 4, bicho(t, { pose: 'parado', brazo: 'arriba', mira: .1 }), 0, e < 0);
    return o + rama(e) + farol(t, X(-800 + 474), 104, r(entre(t, 60, 130))) + farol(t, X(-800 + 184), 226, r(entre(t, 70, 150)));
  }

  L.agrega('gotico', {
    escena: escena,
    tinta: INK, grosor: 4.5, cel: cel, rostro: rostro, peque: peque, bicho: bicho, conPatas: conPatas, sombraPiso: sombra,
    linea: function (c, w, s) { return '<g stroke="' + INK + '" stroke-width="' + Math.min(w, 4.5) + '">' + s + '</g>'; },
    tvCielo: function (t, c, noc, nubes) {
      var x = t.sol = t.fondo ? entre(t, 720, 880) : entre(t, 420, 1180), y = entre(t, 270, 320), R = t.fondo ? 285 : noc ? 138 : 104, i, l, b = noc ? '#4a4270' : '#8d8296', o = p('M0 0h1600v900H0Z', u.grad(t, noc ? [[0, '#0f0b20'], [.45, mezcla(c[0], '#2f2750', .7)], [.8, mezcla(c[1], '#6f5a86', .7)]] : [[0, mezcla(c[0], '#4c4766', .72)], [.5, mezcla(c[0], '#a08f98', .7)], [.82, mezcla(c[1], '#e6c48e', .66)]]), SIN);
      o += OV(x, y, R * 3.6, R * 3, def(t, 'halo', function (n) { return '<radialGradient id="' + n + '">' + st(0, noc ? '#cfc3e6' : '#ffe9bd', .75) + st(.36, noc ? '#a796cf' : '#f6d6a0', .34) + st(1, noc ? '#6a5a9a' : '#e0b888', 0) + '</radialGradient>'; }), SIN);
      if (noc) o += u.estrellas(t, 44, 460); for (i = 0; i < 3; i++) o += nube(t, entre(t, 100, 1500), entre(t, 110, 420), entre(t, 170, 260), b, .35);
      o += OV(x, y, R, R, noc ? '#EFE6C4' : '#F2DDAA', SIN) + '<g transform="translate(' + r(x) + ' ' + r(y) + ')">' + (noc ? [[-46, -36, 24], [38, 34, 32], [-30, 58, 15], [52, -50, 17], [-72, 22, 12]].map(function (a) { return OV(a[0], a[1], a[2], a[2] * .86, '#CFC29C', SIN + ' opacity=".7"'); }).join('') : '<g opacity=".4">' + lin(espiral(-10, 0, 14, 5, 1), 5, '#C99A5C') + '</g>') + '</g>';
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 210, 390), entre(t, 100, 160), noc ? '#6a5f92' : '#cbbcc0', .85)); return o;
    },
    tvNube: function (t, x, y, w) { return nube(t, x, y, w, '#b9adc4', .8); },
    tvSuelo: function (t, y, c, k, o) {
      var q = [], x, d, i, s, h, m = '', z = '', b = mezcla(c, '#4a4560', .35); for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); d = u.curva(q);
      s = p(d + 'V960H-160Z', u.grad(t, [[0, cla(b, .1)], [.2, som(b, .16)], [1, som(b, .68)]]), SIN) + lin(d, 5, INK) + '<g transform="translate(0 8)" opacity=".5">' + lin(d, 5, cla(b, .42)) + '</g>';
      for (i = 0; i < (k === 3 ? 13 : 6); i++) { x = t.azar() * W; h = entre(t, 28, k === 3 ? 190 : 60); m += 'M' + r(x) + ' ' + r(y(x) + h) + 'q' + r(entre(t, 30, 60)) + ' -14 ' + r(entre(t, 90, 170)) + ' -2'; }
      for (i = 0; i < (k === 3 ? 11 : 5); i++) { x = t.azar() * W; h = k === 3 ? entre(t, 16, 180) : 4; z += 'M' + r(x) + ' ' + r(y(x) + h) + 'q0 -12 -9 -17M' + r(x + 5) + ' ' + r(y(x) + h) + 'q1 -14 5 -23M' + r(x + 10) + ' ' + r(y(x) + h) + 'q3 -9 12 -12'; }
      return s + lin(m, 3, som(b, .5)) + lin(z, 3.6, k === 3 ? INK : som(b, .5));
    },
    tvMonte: function (t, w, h, c, nev) {
      var f = t.azar() < .5, X = function (v) { return r((f ? -v : v) * w); }, Y = function (v) { return r(-h * v); }, b = mezcla(c, '#4a4468', .4), lomo = 'M' + X(-1) + ' 60Q' + X(-.42) + ' ' + Y(.1) + ' ' + X(-.17) + ' ' + Y(.7) + 'Q' + X(-.04) + ' ' + Y(1.08) + ' ' + X(.16) + ' ' + Y(1.06) + 'Q' + X(.34) + ' ' + Y(1.02) + ' ' + X(.3) + ' ' + Y(.87) + 'Q' + X(.23) + ' ' + Y(.79) + ' ' + X(.16) + ' ' + Y(.86);
      return p(lomo + 'Q' + X(.15) + ' ' + Y(.93) + ' ' + X(.21) + ' ' + Y(.94) + 'Q' + X(.07) + ' ' + Y(.98) + ' ' + X(.12) + ' ' + Y(.66) + 'Q' + X(.42) + ' ' + Y(.12) + ' ' + X(1) + ' 60Z', u.grad(t, [[0, cla(b, .12)], [1, som(b, .3)]]), SIN) + '<g opacity=".55">' + lin('M' + X(-.3) + ' ' + Y(.3) + 'Q' + X(0) + ' ' + Y(.18) + ' ' + X(.2) + ' ' + Y(.36) + 'M' + X(-.44) + ' ' + Y(.1) + 'Q' + X(0) + ' ' + Y(-.02) + ' ' + X(.36) + ' ' + Y(.12) + 'M' + X(-.2) + ' ' + Y(.54) + 'Q' + X(-.02) + ' ' + Y(.44) + ' ' + X(.12) + ' ' + Y(.54), 4, som(b, .4)) + '</g>' + (nev ? lin('M' + X(-.17) + ' ' + Y(.68) + 'Q' + X(-.04) + ' ' + Y(1.05) + ' ' + X(.16) + ' ' + Y(1.03) + 'Q' + X(.32) + ' ' + Y(1) + ' ' + X(.28) + ' ' + Y(.88), 13, '#ece8f0') : '');
    },
    tvArbol: function (t, c) {
      var b = mezcla(c, '#5a4a60', .35), i, h = '', f = t.azar() < .5 ? -1 : 1, z = [[-62, -128], [-30, -166], [6, -190], [40, -162], [66, -120], [-46, -98], [50, -92], [14, -146], [-14, -132]];
      for (i = 0; i < z.length; i++) h += B(t, z[i][0] + entre(t, -6, 6), z[i][1], entre(t, 13, 21), entre(t, 11, 17), b, ' stroke-width="3.4"');
      return '<g transform="scale(' + f + ' 1)">' + P(t, 'M-24 6Q-9 -4 -12 -34Q-20 -64 -4 -92L-34 -108L-31 -114L2 -106L4 -140L12 -140L12 -104L40 -124L44 -119L14 -88Q2 -62 10 -34Q10 -4 26 6Q0 0 -24 6Z', '#4a3a48') + lin(espiral(-58, -112, 5, 3, 1) + 'M-34 -110q-10 -4 -14 2' + espiral(48, -122, 5, 3, 1) + 'M-4 -30q6 -14 2 -30M-2 -10q8 -8 6 -16', 4, INK) + vivo(t, 'mece', h) + '</g>';
    },
    tvPino: function (t, c, nev) { var b = mezcla(c, '#33405a', .4), k = entre(t, -16, 16); return p('M-7 6V-30H7V6Z', '#4a3a48') + vivo(t, 'mece', P(t, 'M' + r(k) + ' -204Q' + r(k * .5 + 12) + ' -160 34 -138Q24 -134 16 -138Q26 -108 48 -86Q36 -80 22 -86Q34 -52 62 -26Q46 -16 30 -24Q0 -8 -30 -24Q-46 -16 -62 -26Q-34 -52 -22 -86Q-36 -80 -48 -86Q-26 -108 -16 -138Q-24 -134 -34 -138Q' + r(k * .5 - 12) + ' -160 ' + r(k) + ' -204Z', b) + (nev ? lin('M-30 -140Q-14 -154 ' + r(k - 3) + ' -188M-44 -88Q-26 -104 -18 -122M-56 -28Q-34 -46 -26 -70', 8, '#ece8f0') : lin('M-10 -120q8 6 18 0M-14 -66q12 8 28 0M-6 -44q8 5 18 0', 3, som(b, .5)))); },
    tvMata: function (t, w, c) { var b = mezcla(c, '#4a4560', .4); return P(t, 'M' + -w + ' 8Q' + r(-w * 1.06) + ' ' + r(-w * .4) + ' ' + r(-w * .54) + ' ' + r(-w * .42) + 'Q' + r(-w * .34) + ' ' + r(-w * .84) + ' ' + r(w * .1) + ' ' + r(-w * .66) + 'Q' + r(w * .5) + ' ' + r(-w * .74) + ' ' + r(w * .62) + ' ' + r(-w * .36) + 'Q' + r(w * 1.06) + ' ' + r(-w * .34) + ' ' + w + ' 8Z', b, ' stroke-width="4"') + lin(espiral(-w * .5, -w * .16, w * .06, 3, 1) + espiral(w * .05, -w * .38, w * .07, 3, 1) + espiral(w * .52, -w * .12, w * .06, 3, 1), 3, som(b, .55)); },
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
    tvPalacio: function (t, noc) { var c = uno(t, ['#7a7090', '#8a7a72', '#66788a']), tc = uno(t, ['#5e3340', '#453a5c', '#33485a']), s = ''; [[-118, 46, 170, -8], [112, 48, 196, 8], [-66, 50, 236, -6], [62, 52, 214, 8], [0, 66, 290, 4]].forEach(function (a) { s += g(a[0], 0, torre(t, a[1], a[2], c, tc, a[3]) + ventana(a[3] * .8, -a[2] + 58, 9, 20, noc || t.azar() < .5)); }); return sombra(180) + s + P(t, 'M-104 10V-92L-92 -92V-104H-70V-92H-50V-104H-28V-92H-10V-104H12V-92H30V-104H52V-92H72V-104H94V-92L104 -92V10Z', c) + lin('M-96 -66h34M-30 -74h28M44 -62h40M-86 -30h26M52 -28h34', 3, som(c, .5)) + P(t, 'M-26 10V-34Q-22 -66 0 -72Q22 -66 26 -34V10Z', '#3d2a38', ' stroke-width="4"') + ventana(-66, -34, 9, 18, true) + ventana(66, -34, 9, 18, true); },
    tvMarco: function (t, c, tipo) { return this(t, '#120D1C', tipo); },
    final: function (t, s) {
      var R = /#(?:[0-9a-f]{6})(?=")/g, k; s = s.replace(R, apaga); for (k in t.defs) t.defs[k][1] = t.defs[k][1].replace(R, apaga);
      return s + p('M0 0h1600v900H0Z', def(t, 'vineta', function (n) { return '<radialGradient id="' + n + '" cx=".5" cy=".5" r=".72">' + st(.52, '#0B0716', 0) + st(1, '#0B0716', .72) + '</radialGradient>'; }), SIN);
    }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
