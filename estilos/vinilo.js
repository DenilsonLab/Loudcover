/* Loudcover, estilo "vinilo": juguetes de vinilo y plastilina.
   Sin líneas: el volumen sale de degradados con luz principal, sombra cálida y luz de borde, como en un estudio.
   Se carga después de loudcover.js y se usa con data-estilo="vinilo". */
(function (L) {
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo, piso = u.piso, mezcla = u.mezcla;
  var OSCURO = '#4b2238', PIEL = ['#ffd2b0', '#f3b58a', '#d89262', '#a9683f', '#7d4a2e', '#ffdfc8'], PELO = ['#4a2c2a', '#8a4b2a', '#f0b43c', '#e2603a', '#3d3f6b', '#e06a93', '#3aa595', '#f3e6d0'], ROPA = ['#ff6f59', '#ffc145', '#35b0ab', '#f0628a', '#5b7cfa', '#7bc86c', '#9a6ae0'];
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function som(c, k) { return mezcla(c, u.luz(c) > .8 ? '#a8587c' : '#4d1244', k); }
  function cla(c, k) { return mezcla(c, '#fff9f0', k); }
  function st(o, c, a) { return '<stop offset="' + o + '" stop-color="' + c + '"' + (a === undefined ? '' : ' stop-opacity="' + a + '"') + '/>'; }
  // Bola de vinilo: brillo suave arriba a la izquierda, sombra cálida y rebote de luz en el borde
  function cel(t, c) { return def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".46" cy=".44" r=".66" fx=".32" fy=".2">' + st(0, cla(c, .62)) + st(.3, cla(c, .2)) + st(.58, c) + st(.86, som(c, .36)) + st(1, mezcla(som(c, .3), '#ff9d6e', .5)) + '</radialGradient>'; }); }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function bola(t, x, y, a, b, c) { return OV(x, y, a, b === undefined ? a : b, cel(t, c)); }
  // Tubo: tres trazos, de la sombra a la luz
  function tubo(d, w, c) { return lin(d, w, som(c, .34)) + '<g transform="translate(' + r1(-w * .07) + ' ' + r1(-w * .09) + ')">' + lin(d, r1(w * .7), c) + '</g><g transform="translate(' + r1(-w * .16) + ' ' + r1(-w * .2) + ')">' + lin(d, r1(w * .22), cla(c, .5)) + '</g>'; }
  function sombra(t, w) { return OV(8, 5, w * 1.35, 15, def(t, 'sombra', function (n) { return '<radialGradient id="' + n + '">' + st(0, '#2a0f2e', .5) + st(.45, '#2a0f2e', .28) + st(1, '#2a0f2e', 0) + '</radialGradient>'; })); }
  function rubor(t) { return def(t, 'rubor', function (n) { return '<radialGradient id="' + n + '">' + st(0, '#ff5d6c', .6) + st(1, '#ff5d6c', 0) + '</radialGradient>'; }); }
  // Reflejo de la luz de estudio, como una ventana curva
  function brillo(x, y, s, a) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + p('M-20 10Q-16 -10 8 -14Q12 -13 10 -8Q-6 -3 -12 12Q-18 16 -20 10Z', '#ffffff', ' opacity="' + (a || .55) + '"') + '</g>'; }

  function rostro(t, x, y, s, piel, mira, o) {
    o = o || {}; var k = piso(t.azar() * 5), q = piso(t.azar() * 4), e = '', i, ex, sep = o.sep || 27, m = mira * 2.5, b;
    if (o.uno) e = bola(t, 0, -2, 27, 27, '#fffaf0') + OV(m * 2.4, 0, 14, 15, def(t, 'iris' + (i = uno(t, ['#35b0ab', '#5b7cfa', '#f08a3c'])), function (n) { return '<radialGradient id="' + n + '">' + st(.3, '#2b1428') + st(.42, i) + st(1, som(i, .4)) + '</radialGradient>'; })) + OV(m * 2.4 - 5, -7, 5, 5, '#ffffff');
    else for (i = -1; i < 2; i += 2) { ex = i * sep; e += k === 1 || (k === 2 && i > 0) ? lin('M' + (ex - 10) + ' 4q10 -14 20 0', 6, OSCURO) : o.bolas ? bola(t, ex, 0, 16, 17, '#fffaf0') + OV(ex + m * 1.8, 1, 8, 9, '#2b1428') + OV(ex + m * 1.8 - 3, -3, 3, 3, '#ffffff') : OV(ex + m, 1, 9.5, 13, def(t, 'ojo', function (n) { return '<radialGradient id="' + n + '" cx=".5" cy=".5" r=".6" fx=".4" fy=".85">' + st(0, '#7a4a6e') + st(.5, '#321a30') + st(1, '#1d0c1e') + '</radialGradient>'; })) + OV(ex + m - 3, -5, 3.6, 4.2, '#ffffff') + OV(ex + m + 3.5, 6, 1.8, 1.8, '#ffffff', ' opacity=".7"'); }
    e = vivo(t, 'ojo', e); if (o.ceja) for (i = -1; i < 2; i += 2) e += tubo('M' + (i * sep - 10) + ' ' + (-24 - (k === 3 && i > 0 ? 7 : 0)) + 'q10 ' + (k === 4 ? 2 : -7) + ' 20 ' + (k === 4 ? -5 * i : 0), 6.5, o.ceja);
    e += o.uno ? '' : OV(-sep - 15, 19, 15, 10, rubor(t)) + OV(sep + 15, 19, 15, 10, rubor(t)); if (o.nariz) e += bola(t, 0, 13, o.nariz, o.nariz * .8, o.nc || mezcla(piel, '#ff7a6a', .3));
    b = [function () { return lin('M-13 0Q0 13 13 0', 5, '#7a2742'); }, function () { return p('M-17 -3Q0 1 17 -3Q15 19 0 19T-17 -3Z', def(t, 'boca', function (n) { return '<linearGradient id="' + n + '" x2="0" y2="1">' + st(0, '#4a0f2a') + st(1, '#a02a4a') + '</linearGradient>'; })) + p('M-13 -1.5Q0 1.5 13 -1.5L12 4Q0 7 -12 4Z', '#fffaf0') + OV(0, 14.5, 7.5, 4, '#ff7d8c'); }, function () { return OV(0, 4, 6.5, 8, '#6b1838') + OV(0, 8, 3.8, 3, '#ff7d8c'); }, function () { return lin('M-11 2Q3 9 15 -4', 5, '#7a2742'); }][q]();
    return u.en(x, y, s, g(0, o.uno ? 40 : 28, b) + e);
  }

  function brazo(t, pose, c, m) {
    var A = { arriba: ['M0 0Q24 6 30 -30', 32, -40], cadera: ['M0 0Q36 8 20 30', 16, 32], cuelga: ['M0 0Q18 14 17 34', 17, 42], abre: ['M0 0Q20 14 42 -2', 50, -6], apunta: ['M0 0Q20 10 42 -12', 50, -16] }[pose];
    return tubo(A[0], 18, c) + bola(t, A[1], A[2], 12.5, 12, m) + (pose === 'cadera' ? '' : bola(t, A[1] - 9, A[2] - 7, 5.5, 5.5, m));
  }
  function patas(t, pose, c, z, sep) {
    sep = sep || 15; var a = pose === 'corre' ? [-sep - 22, -20, 50] : pose === 'salta' ? [-sep - 14, -12, 24] : [-sep, -6, 0], b = pose === 'corre' ? [sep + 24, -8, -12] : pose === 'salta' ? [sep + 16, -16, -18] : [sep, -6, 0];
    return [a, b].map(function (q, i) { return tubo('M' + (i ? sep : -sep) + ' -46Q' + r((q[0] + (i ? sep : -sep)) / 2 + (i ? 5 : -5)) + ' -32 ' + q[0] + ' ' + (q[1] - 8), 19, c) + g(q[0], q[1], P(t, 'M-15 8Q-19 -14 0 -14Q25 -13 25 3Q25 8 20 8Z', z), q[2]); }).join('');
  }
  var CAB = 'M-70 -2Q-72 -62 0 -62T70 -2Q70 52 0 52T-70 -2Z';
  var PELOS = [
    ['', 'M-76 6Q-86 -80 0 -80T76 6Q62 0 57 -16Q0 -38 -57 -16Q-62 0 -76 6Z'],
    ['afro', 'M-71 -6Q-64 -66 0 -66T71 -6Q58 -30 0 -34T-71 -6Z'],
    ['bolas', 'M-75 2Q-84 -78 0 -78T75 2Q62 -4 54 -20Q30 -14 6 -42Q-16 -12 -56 -14Q-64 -4 -75 2Z'],
    ['', 'M-74 -2Q-90 -58 -46 -74Q-34 -118 34 -110Q92 -100 66 -62Q82 -36 74 -2Q62 -12 54 -30Q0 -44 -54 -26Q-62 -12 -74 -2Z'],
    ['M-72 -26Q-100 44 -76 82Q-56 96 -40 78H40Q56 96 76 82Q100 44 72 -26Z', 'M-76 8Q-86 -80 0 -80T76 8Q62 0 56 -20Q34 -18 20 -42Q-4 -12 -56 -14Q-64 0 -76 8Z'],
    ['', 'M-72 0Q-86 -40 -62 -58Q-66 -92 -32 -82Q-14 -108 10 -86Q40 -104 48 -74Q80 -72 68 -44Q82 -24 72 0Q60 -14 54 -30Q38 -18 24 -32Q4 -16 -14 -32Q-34 -16 -54 -28Q-62 -14 -72 0Z']
  ];
  function gorro(t, k, c) {
    if (k === 'nieve') return P(t, 'M-74 -14Q-76 -92 0 -92T74 -14Z', c) + tubo('M-68 -16Q0 -36 68 -16', 20, '#fff4e4') + bola(t, 0, -98, 19, 18, '#fff4e4') + brillo(-34, -62, 1.2, .4);
    if (k === 'sombrero') return P(t, 'M-48 -40Q-54 -104 -20 -100Q0 -88 20 -100Q54 -104 48 -40Z', c) + tubo('M-46 -48Q0 -34 46 -48', 11, som(c, .5)) + P(t, 'M-106 -54Q-60 -34 0 -36T106 -54Q96 -16 0 -16T-106 -54Z', c) + brillo(-24, -76, .9, .4);
    return P(t, 'M-74 -10Q-78 -82 0 -82T74 -10Q0 -32 -74 -10Z', c) + P(t, 'M20 -30Q104 -42 112 -14Q70 -2 32 -14Z', som(c, .16)) + brillo(-36, -54, 1.1, .5);
  }
  function peque(t, o) {
    var piel = uno(t, PIEL), pelo = uno(t, PELO), ropa = uno(t, ROPA), otra = uno(t, ['#3d4a8c', '#fff1dc', '#2e8b86', '#ffc145', '#d94f5c']), pose = o.pose || uno(t, ['parado', 'parado', 'parado', 'corre', 'salta']), k = piso(t.azar() * PELOS.length), q = PELOS[k], falda = t.azar() < .35, dis = piso(t.azar() * 4), br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta', 'cuelga']), s = '', cb, at = '', m = o.abrigo ? otra : piel;
    if (o.gorro && k !== 2 && k !== 4) q = PELOS[0]; if (ropa === otra) otra = '#3d4a8c';
    if (q[0] === 'afro') at = [[-54, -34, 38], [54, -34, 38], [-30, -70, 40], [30, -70, 40], [0, -80, 38], [-68, 0, 26], [68, 0, 26]].map(function (a) { return bola(t, a[0], a[1], a[2], a[2], pelo); }).join(''); else if (q[0] === 'bolas') at = bola(t, -62, -58, 30, 30, pelo) + bola(t, 62, -58, 30, 30, pelo); else if (q[0]) at = P(t, q[0], pelo);
    s = g(0, -138, at) + patas(t, pose, falda ? piel : otra, uno(t, ['#ffffff', '#d94f5c', '#3b2a4a', '#ffc145'])) + g(-27, -84, brazo(t, uno(t, ['cadera', 'cuelga', 'cuelga', 'abre']), ropa, m), 0, 1);
    s += falda ? P(t, 'M-26 -66H26Q50 -44 48 -32Q0 -16 -48 -32Q-50 -44 -26 -66Z', otra) : P(t, 'M-35 -58H35Q40 -40 32 -32Q0 -22 -32 -32Q-40 -40 -35 -58Z', otra);
    s += P(t, 'M-25 -98Q0 -106 25 -98Q40 -72 34 -52Q0 -42 -34 -52Q-40 -72 -25 -98Z', ropa) + (dis === 0 ? g(0, -72, p('M0 13Q-20 -2 -10 -11Q-2 -14 0 -5Q2 -14 10 -11Q20 -2 0 13Z', cel(t, cla(ropa, .7)))) : dis === 1 ? tubo('M-32 -72Q0 -62 32 -72', 8, cla(ropa, .7)) : dis === 2 ? bola(t, 0, -84, 4.5, 4.5, otra) + bola(t, 0, -68, 4.5, 4.5, otra) : g(0, -72, p(u.estrellita(14, 7, 5), cel(t, '#ffd45a'))));
    if (o.abrigo) s += tubo('M-26 -94Q0 -80 26 -94', 15, otra) + tubo('M15 -86l6 28', 14, otra);
    cb = bola(t, -70, 6, 11, 13, piel) + bola(t, 70, 6, 11, 13, piel) + P(t, CAB, piel) + rostro(t, 0, 2, 1, piel, o.mira || 0, { ceja: k === 1 ? mezcla(pelo, OSCURO, .3) : pelo, nariz: 7.5 }) + P(t, q[1], pelo) + (o.gorro ? gorro(t, o.gorro, uno(t, ROPA)) : t.azar() < .18 ? gorro(t, 'gorra', ropa) : brillo(-38, -50, 1.25, u.luz(pelo) > .7 ? .8 : .42));
    if (o.casco) cb += OV(0, -10, 94, 90, def(t, 'vidrio', function (n) { return '<radialGradient id="' + n + '" cx=".5" cy=".5" r=".5">' + st(.6, '#d9f6ff', .04) + st(.92, '#bfe9ff', .3) + st(1, '#ffffff', .75) + '</radialGradient>'; })) + brillo(-52, -52, 1.7, .8) + tubo('M-48 68Q0 84 48 68', 15, '#f1ecfa');
    s += g(0, -138, vivo(t, 'cabecea', cb)) + g(27, -84, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, ropa, m)) : brazo(t, br, ropa, m));
    return sombra(t, pose === 'salta' ? 38 : 54) + g(0, pose === 'salta' ? -32 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }

  // Juguetes de colección: conejo, oso, monstruo con cuernos, cíclope y gato
  function bicho(t, o) {
    var c = o.color || uno(t, ['#7bc86c', '#9a6ae0', '#ff8552', '#f0628a', '#35b0ab', '#ffc145', '#5b7cfa', '#fff1e2']), k = piso(t.azar() * 5), pose = o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta']), pz = cla(c, .6), otro = uno(t, ROPA), s, a = '', cb, uni = k === 2 || k === 3, y = uni ? -92 : -80, x = uni ? 58 : 27;
    if (uni) { // de una sola pieza
      s = patas(t, pose, c, som(c, .12), 28) + g(-x, y, brazo(t, uno(t, ['cadera', 'cuelga']), c, c), 0, 1);
      if (k === 2) a = P(t, 'M-50 -168Q-92 -186 -76 -226Q-62 -198 -24 -190ZM50 -168Q92 -186 76 -226Q62 -198 24 -190Z', '#fff1d8'); else a = tubo('M0 -190Q-4 -214 14 -226', 9, c) + bola(t, 18, -230, 12, 12, '#ffd45a');
      cb = P(t, k === 2 ? 'M-66 -72Q-78 -190 0 -194T66 -72Q60 -34 0 -34T-66 -72Z' : 'M-70 -96Q-68 -198 0 -198T70 -96Q70 -34 0 -34T-70 -96Z', c) + OV(0, -66, 38, 28, cel(t, pz)) + (k === 2 ? [[-46, -92, 7], [-52, -112, 5], [50, -96, 6], [44, -78, 4.5]].map(function (q) { return bola(t, q[0], q[1], q[2], q[2], som(c, .22)); }).join('') : '') + brillo(-36, -168, 1.25, .5);
      s += a + cb + rostro(t, 0, k === 2 ? -142 : -140, 1, c, o.mira || 0, { uno: k === 3, bolas: 1, sep: 23 }) + (k === 2 ? p('M-15 -103l5 12l6 -10ZM15 -103l-5 12l-6 -10Z', '#fffaf0') : '');
    } else {
      s = patas(t, pose, c, c) + (k === 4 ? tubo('M26 -50Q74 -46 66 -92', 15, c) : '') + g(-x, y, brazo(t, uno(t, ['cadera', 'cuelga']), c, c), 0, 1) + P(t, 'M-25 -98Q0 -106 25 -98Q44 -66 36 -46Q0 -30 -36 -46Q-44 -66 -25 -98Z', c) + OV(0, -62, 22, 20, cel(t, pz));
      if (k === 0) a = P(t, 'M-46 -44Q-72 -132 -44 -140Q-14 -142 -14 -58Z', c) + p('M-38 -64Q-52 -120 -42 -126Q-28 -124 -25 -64Z', cel(t, '#ff9fb0')) + P(t, 'M46 -44Q84 -122 60 -136Q30 -146 14 -58Z', c) + p('M38 -64Q66 -112 56 -122Q38 -126 25 -64Z', cel(t, '#ff9fb0')); else if (k === 1) a = bola(t, -54, -52, 25, 25, c) + bola(t, 54, -52, 25, 25, c) + bola(t, -54, -50, 14, 14, pz) + bola(t, 54, -50, 14, 14, pz); else a = P(t, 'M-66 -20Q-78 -88 -64 -92Q-50 -90 -16 -58ZM66 -20Q78 -88 64 -92Q50 -90 16 -58Z', c) + p('M-59 -40Q-64 -74 -58 -76Q-50 -74 -34 -58ZM59 -40Q64 -74 58 -76Q50 -74 34 -58Z', cel(t, '#ff9fb0'));
      cb = a + P(t, 'M-72 0Q-74 -62 0 -62T72 0Q72 52 0 52T-72 0Z', c) + (k === 1 ? OV(0, 22, 27, 20, cel(t, pz)) : '') + rostro(t, 0, 0, 1, c, o.mira || 0, { nariz: 8.5, nc: k === 1 ? '#4a2c2a' : '#ff7f8f' }) + brillo(-40, -40, 1.25, .55);
      if (o.gorro) cb += gorro(t, o.gorro, otro); s += tubo('M-24 -97Q0 -86 24 -97', 9, otro) + g(0, -138, vivo(t, 'cabecea', cb));
    }
    s += g(x, y, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, c, c)) : brazo(t, br, c, c));
    return sombra(t, pose === 'salta' ? 42 : 60) + g(0, pose === 'salta' ? -32 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }
  function conPatas(t, fig, w, y, c) { return sombra(t, w + 8) + vivo(t, 'respira', patas(t, 'parado', c, uno(t, ROPA), r(w * .42)) + g(-w, y - 34, brazo(t, 'cuelga', c, '#fffaf0'), 0, 1) + g(0, -34, fig) + g(w, y - 34, vivo(t, 'saluda', brazo(t, uno(t, ['arriba', 'abre']), c, '#fffaf0')))); }
  // Las líneas que esperaban heredar la tinta reciben un color propio
  function conLinea(s, c) { return s.replace(/<path (d="[^"]*" fill="none")(?![^>]* stroke=")/g, '<path $1 stroke="' + c + '"'); }

  function nube(t, x, y, w, noc) { var c = noc ? '#8f8fd6' : '#ffffff'; return [[-.62, .02, .3], [.64, .04, .28], [-.3, -.16, .38], [.34, -.12, .36], [0, -.02, .42]].map(function (a) { return bola(t, x + a[0] * w, y + a[1] * w, a[2] * w, a[2] * w * .84, c); }).join(''); }
  function monte(t, w, h, c, nev) { return p('M' + r(-w) + ' 60Q' + r(-w * .52) + ' ' + r(-h * .2) + ' ' + r(-w * .2) + ' ' + r(-h * .84) + 'Q0 ' + r(-h * 1.14) + ' ' + r(w * .2) + ' ' + r(-h * .84) + 'Q' + r(w * .52) + ' ' + r(-h * .2) + ' ' + r(w) + ' 60Z', cel(t, c)) + (nev ? P(t, 'M' + r(-w * .29) + ' ' + r(-h * .67) + 'Q' + r(-w * .2) + ' ' + r(-h * .86) + ' ' + r(-w * .17) + ' ' + r(-h * .89) + 'Q0 ' + r(-h * 1.14) + ' ' + r(w * .17) + ' ' + r(-h * .89) + 'Q' + r(w * .2) + ' ' + r(-h * .86) + ' ' + r(w * .29) + ' ' + r(-h * .67) + 'Q' + r(w * .2) + ' ' + r(-h * .5) + ' ' + r(w * .1) + ' ' + r(-h * .64) + 'Q0 ' + r(-h * .48) + ' ' + r(-w * .1) + ' ' + r(-h * .64) + 'Q' + r(-w * .2) + ' ' + r(-h * .52) + ' ' + r(-w * .29) + ' ' + r(-h * .67) + 'Z', '#ffffff') : ''); }

  // Foto de estudio: fondo sin fin, arco con el paisaje en miniatura y figuras de colección sobre pedestales
  function pedestal(t, x, y, w, h, c) { var q = def(t, 'p' + c, function (n) { return '<linearGradient id="' + n + '">' + st(0, som(c, .2)) + st(.24, cla(c, .5)) + st(.5, c) + st(.86, som(c, .34)) + st(1, mezcla(c, '#ff9d6e', .4)) + '</linearGradient>'; }), b = w * .17; return OV(x + 24, y + h + 8, w * 1.12, b * 1.2, 'rgba(60,20,50,.2)') + p('M' + r(x - w) + ' ' + y + 'V' + (y + h) + 'A' + r(w) + ' ' + r(b) + ' 0 0 0 ' + r(x + w) + ' ' + (y + h) + 'V' + y + 'Z', q) + OV(x, y, w, b, cla(c, .42)) + OV(x, y - 2, w * .93, b * .88, def(t, 'q' + c, function (n) { return '<linearGradient id="' + n + '" x1="0" x2="1" y2=".4">' + st(0, cla(c, .75)) + st(1, cla(c, .12)) + '</linearGradient>'; })); }
  function escena(t, c, noc, q) {
    var b = noc ? '#5a4fa8' : uno(t, ['#ff9f8a', '#ffc76a', '#7fd0c4', '#f59ac0', '#9db4ff', '#b9a4f4']), l = u.sitios(t, 3, 0, ROPA.length), c1 = ROPA[piso(l[0])], c2 = ROPA[piso(l[1])], c3 = ROPA[piso(l[2])], e = t.azar() < .5 ? 1 : -1, X = function (v) { return 800 + e * v; }, V = piso(t.azar() * 3), A = 'M452 790V400A348 348 0 0 1 1148 400V790Z', o, i, x, y, z;
    o = p('M0 0h1600v900H0Z', def(t, 'estudio', function (n) { return '<linearGradient id="' + n + '" x2="0" y2="1">' + st(0, som(b, .12)) + st(.62, cla(b, .3)) + st(.76, cla(b, .52)) + st(1, b) + '</linearGradient>'; })) + OV(560, 330, 900, 620, def(t, 'principal', function (n) { return '<radialGradient id="' + n + '">' + st(0, '#fff6e0', .75) + st(1, '#fff6e0', 0) + '</radialGradient>'; }));
    o += OV(840, 806, 470, 46, 'rgba(60,20,50,.16)') + '<g clip-path="' + def(t, 'arco', function (n) { return '<clipPath id="' + n + '"><path d="' + A + '"/></clipPath>'; }) + '"><g transform="translate(16 -10) scale(.98)">' + q.fondo() + '</g>' + lin(A, 70, 'rgba(60,16,60,.13)') + lin(A, 34, 'rgba(60,16,60,.16)') + '</g>' + tubo('M452 790V400A348 348 0 0 1 1148 400V790', 34, noc ? '#cfc4ff' : '#fff2e0');
    // Cosas flotando
    for (i = 0; i < 9; i++) { x = i < 5 ? entre(t, 40, 380) : entre(t, 1220, 1560); y = entre(t, 60, 470); z = entre(t, 13, 40); o += vivo(t, 'flota', i % 3 === 2 ? tubo('M' + r(x - z) + ' ' + r(y) + 'a' + r(z) + ' ' + r(z) + ' 0 1 0 ' + r(z * 2) + ' 0a' + r(z) + ' ' + r(z) + ' 0 1 0 ' + r(-z * 2) + ' 0', r(z * .6), uno(t, [c1, c2, c3])) : bola(t, x, y, z, z, uno(t, [c1, c2, c3, '#fff2e0']))); }
    var F = function (x, y, s, f, h, c, k, o2) { return pedestal(t, x, y, r(s * 66), h, c) + u.en(x, y + 2, s, f(t, o2), 0, k); };
    if (V === 1) { // el gigante y sus miniaturas
      o += F(X(330), 640, 1.55, bicho, 260, c2, e > 0, { pose: 'parado', brazo: 'arriba', mira: 1 }) + F(X(560), 770, 2.2, bicho, 130, c3, e > 0, { pose: 'parado', brazo: 'cadera', mira: 1 }) + F(X(-600), 760, 1.9, peque, 130, c3, e < 0, { pose: 'parado', brazo: 'arriba', mira: 1 });
      return o + OV(X(-120), 905, 420, 40, 'rgba(60,20,50,.25)') + u.en(X(-120), 1105, 4.7, peque(t, q.con({ pose: 'parado', brazo: 'cadera', mira: .7 })), e * -3, e < 0);
    }
    if (V === 2) { // torre de pedestales
      o += pedestal(t, 800, 800, 330, 90, c3) + pedestal(t, 800, 706, 236, 84, '#fff2e0') + pedestal(t, 800, 622, 150, 74, c1) + u.en(X(0), 624, 2.35, peque(t, q.con({ pose: 'parado', brazo: 'arriba', mira: .4 })), 0, e < 0);
      return o + F(X(-560), 640, 2.2, bicho, 190, c2, e < 0, { pose: 'parado', brazo: 'arriba', mira: 1 }) + F(X(570), 760, 2.4, peque, 80, c2, e > 0, { pose: 'parado', brazo: 'cadera', mira: 1 }) + u.en(X(-255), 850, 1.35, bicho(t, { pose: 'corre', brazo: 'arriba', mira: 1 }), 0, e < 0) + u.en(X(262), 856, 1.45, bicho(t, { pose: 'parado', brazo: 'arriba', mira: 1 }), 0, e > 0);
    }
    o += F(X(-560), 700, 2.15, bicho, 120, c2, e < 0, { pose: 'parado', brazo: uno(t, ['cadera', 'arriba']), mira: 1 }) + F(X(560), 730, 2.1, peque, 90, c3, e > 0, { pose: 'parado', brazo: 'arriba', mira: 1 });
    return o + F(X(215), 760, 2.55, bicho, 74, c3 === c1 ? '#fff2e0' : c1, e > 0, { pose: 'parado', brazo: uno(t, ['cadera', 'arriba', 'abre']), mira: .8 }) + F(X(-165), 812, 3.1, peque, 60, '#fff2e0', e < 0, q.con({ pose: 'parado', brazo: uno(t, ['cadera', 'arriba']), mira: .5 }));
  }

  L.agrega('vinilo', {
    escena: escena,
    tinta: 'none', grosor: 1, cel: cel, rostro: rostro, peque: peque, bicho: bicho, conPatas: conPatas, sombraPiso: function (w) { return '<ellipse cx="6" cy="4" rx="' + r(w * 1.2) + '" ry="12" fill="#2a0f2e" opacity=".22"/>'; },
    linea: function (c, w, s) { return '<g stroke="none">' + conLinea(s, u.osc(c, .1)) + '</g>'; },
    viejo: function (t, s) { return conLinea(this(t, s), OSCURO); }, cosa: function (t, f, a) { return conLinea(this(t, f, a), OSCURO); },
    tvCielo: function (t, c, noc, nubes) {
      var x = t.sol = entre(t, 380, 1220), y = entre(t, 230, 285), o = p('M0 0h1600v900H0Z', u.grad(t, [[0, noc ? mezcla(c[0], '#120a3a', .3) : c[0]], [.7, noc ? mezcla(c[1], '#c77ad0', .3) : cla(c[1], .45)]]), SIN), i, l, q;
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
    tvMarco: function (t, c, tipo) { var b = som(c, .25); return this(t, def(t, 'marco' + b, function (n) { return '<linearGradient id="' + n + '" x2="0" y2="1">' + st(0, mezcla(b, '#ff9d8a', .3)) + st(1, som(b, .3)) + '</linearGradient>'; }), tipo); },
    final: function (t, s) { return conLinea(s, OSCURO); }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
