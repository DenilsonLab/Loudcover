/* Loudcover, estilo "chibi": personajes de dos cabezas de alto, ojos brillantes, línea café y borde de sticker.
   Se carga después de loudcover.js y se usa con data-estilo="chibi". */
(function (L) {
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo, piso = u.piso, mezcla = u.mezcla;
  var INK = '#5b3a36', PIEL = ['#ffe3cf', '#ffd6b8', '#f2bd94', '#d99a6c', '#a86f4b', '#ffe9da'], PELO = ['#6b4a45', '#f7c873', '#f49ab5', '#8fb8ee', '#b79be8', '#8fd6bd', '#d98a5f', '#4f4a6b', '#fff1dc'], ROPA = ['#ff9fb8', '#8fc9f5', '#ffd98a', '#a6e0c4', '#c7aef2', '#ffb596'], IRIS = ['#5a8fd8', '#4fa88a', '#a463c9', '#c9663f', '#d1518a', '#7a5a3a'];
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function som(c) { return mezcla(c, u.luz(c) > .8 ? '#e79ab8' : '#a0508f', .26); }
  function cla(c, k) { return mezcla(c, '#ffffff', k || .5); }
  function pastel(c) { return mezcla(c, '#fff4fa', u.luz(c) < .3 ? .2 : .34); }
  // Sombra suave de dos tonos
  function cel(t, c) { return def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".4" cy=".26" r=".84"><stop offset=".66" stop-color="' + c + '"/><stop offset=".74" stop-color="' + som(c) + '"/></radialGradient>'; }); }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function palo(d, w, c) { return lin(d, w + 8) + lin(d, w, c); }
  // Borde blanco de sticker: la misma figura detrás, en blanco y más gorda. Los detalles sin línea no hacen falta
  function sticker(s) {
    s = s.replace(/\u0002[^\u0003]*\u0003/g, ''); var b = s.replace(/<(path|ellipse)[^>]*\/>/g, function (m) { if (m.indexOf('stroke="none"') > 0 || m.indexOf('opacity') > 0) return ''; return m.replace(/fill="[^"]*"/, m.indexOf('fill="none"') > 0 ? 'fill="none"' : 'fill="#FFFFFF"').replace(/ stroke="[^"]*"/, '').replace(/stroke-width="([\d.]+)"/, function (a, w) { return 'stroke-width="' + r1(+w + 15) + '"'; }); });
    while (/<g[^>]*><\/g>/.test(b)) b = b.replace(/<g[^>]*><\/g>/g, ''); return '\u0002<g stroke="#FFFFFF" stroke-width="20">' + b + '</g>\u0003' + s;
  }

  function ojo(t, x, y, a, b, c, tipo, lado, mira) {
    if (tipo === 'feliz') return lin('M' + r1(x - a) + ' ' + (y + 5) + 'Q' + x + ' ' + r1(y - b * .95) + ' ' + r1(x + a) + ' ' + (y + 5), 6.5);
    var q = def(t, 'i' + c, function (n) { return '<linearGradient id="' + n + '" x2="0" y2="1"><stop offset=".18" stop-color="' + mezcla(c, '#2a1638', .72) + '"/><stop offset=".62" stop-color="' + c + '"/><stop offset="1" stop-color="' + cla(c, .6) + '"/></linearGradient>'; }), m = mira * 2.5;
    return OV(x, y, a + 1.5, b + 1, '#fffffe', SIN) + OV(x + m, y + 1, a, b, q, SIN) + OV(x + m, y + 1, a * .42, b * .48, '#33203f', SIN) + (tipo === 'brillo' ? '<g transform="translate(' + r1(x + m - a * .25) + ' ' + r1(y - b * .3) + ')">' + p('M0 -9Q1.5 -1.5 9 0Q1.5 1.5 0 9Q-1.5 1.5 -9 0Q-1.5 -1.5 0 -9Z', '#fffffe', SIN) + '</g>' : OV(x + m - a * .34, y - b * .4, a * .42, b * .34, '#fffffe', SIN)) + OV(x + m + a * .4, y + b * .48, a * .22, b * .18, '#fffffe', SIN) + OV(x + m + a * .1, y + b * .72, a * .4, b * .14, cla(c, .75), SIN)
      + lin('M' + r1(x - a - 2.5) + ' ' + r1(y - b * .22) + 'Q' + r1(x - a * .7) + ' ' + r1(y - b - 3) + ' ' + x + ' ' + r1(y - b - 2) + 'T' + r1(x + a + 2.5) + ' ' + r1(y - b * .22), 5.5) + lin('M' + r1(x + lado * (a + 2)) + ' ' + r1(y - b * .3) + 'l' + 6 * lado + ' -5M' + r1(x + lado * a * .84) + ' ' + r1(y - b * .74) + 'l' + 5 * lado + ' -6', 3.5);
  }
  // Cara: ojos grandes y bajos, boca chiquita, mejillas
  function cara(t, sep, a, b, mira, o) {
    var k = piso(t.azar() * 6), c = o.iris || uno(t, IRIS), T = k === 1 ? ['feliz', 'feliz'] : k === 2 ? ['ojo', 'feliz'] : k === 3 ? ['brillo', 'brillo'] : ['ojo', 'ojo'], m = piso(t.azar() * 5), y = b + 5, w = '#c4506a', s;
    s = OV(-sep - a * .7, b + 3, 9.5, 5.5, '#ff8fa3', SIN + ' opacity=".6"') + OV(sep + a * .7, b + 3, 9.5, 5.5, '#ff8fa3', SIN + ' opacity=".6"') + lin('M' + r(-sep - a * .7 - 4) + ' ' + (b + 5) + 'l3 -5m3 5l3 -5M' + r(sep + a * .7 - 4) + ' ' + (b + 5) + 'l3 -5m3 5l3 -5', 2, '#e8647f');
    s += vivo(t, 'ojo', ojo(t, -sep, 0, a, b, c, T[0], -1, mira) + ojo(t, sep, 0, a, b, c, T[1], 1, mira)) + (o.ceja ? lin('M' + (-sep - 9) + ' ' + r(-b - (k === 5 ? 15 : 11)) + 'q9 ' + (k === 4 ? 1 : -7) + ' 18 ' + (k === 4 ? 6 : 0) + 'M' + (sep - 9) + ' ' + r(-b - (k === 5 ? 15 : k === 4 ? 5 : 11)) + 'q9 ' + (k === 4 ? -6 : -7) + ' 18 ' + (k === 4 ? -6 : 0), 4, o.ceja) : '');
    return s + [
      function () { return lin('M-9 ' + (y - 2) + 'q4.5 7 9 0q4.5 7 9 0', 4); }, function () { return p('M-10 ' + (y - 3) + 'Q0 ' + (y - 1) + ' 10 ' + (y - 3) + 'Q9 ' + (y + 12) + ' 0 ' + (y + 12) + 'T-10 ' + (y - 3) + 'Z', w, ' stroke-width="3.5"') + OV(0, y + 8, 5, 2.6, '#ff9fb0', SIN); },
      function () { return OV(0, y + 2, 4.5, 5.5, w, ' stroke-width="3.5"'); }, function () { return lin('M-7 ' + (y - 1) + 'q7 8 14 0', 4); }, function () { return p('M-9 ' + (y - 2) + 'Q0 ' + (y + 3) + ' 9 ' + (y - 2) + 'Q7 ' + (y + 8) + ' 0 ' + (y + 8) + 'T-9 ' + (y - 2) + 'Z', w, ' stroke-width="3.5"') + p('M3 ' + (y + .5) + 'l4 -1l-1 5Z', '#fffffe', SIN); }
    ][m]();
  }
  function rostro(t, x, y, s, piel, mira, o) { return u.en(x, y + 3 * s, s, '<g transform="scale(.94)">' + cara(t, 21, 11, 15, mira || 0, {}) + '</g>'); }

  // Cabeza centrada en 0,0: 134 de ancho y 116 de alto. [atrás, adelante]
  var CAB = 'M-66 0Q-68 -58 0 -58T66 0Q66 34 34 50Q16 58 0 58T-34 50Q-66 34 -66 0Z';
  var PEINADOS = [
    ['', 'M-70 8Q-84 -76 0 -78T70 8Q66 -2 60 -12Q54 -4 46 -4Q44 -18 34 -28Q32 -12 18 -6Q10 -14 8 -28Q-2 -10 -20 -6Q-26 -16 -26 -28Q-34 -10 -48 -2Q-54 -6 -58 -14Q-66 -4 -70 8Z'],
    ['M-62 -30Q-120 -40 -112 26Q-108 62 -84 72Q-90 40 -60 20ZM62 -30Q120 -40 112 26Q108 62 84 72Q90 40 60 20Z', 'M-70 10Q-82 -76 0 -78T70 10Q62 4 60 -10Q30 -14 8 -38Q-14 -12 -60 -8Q-62 4 -70 10Z'],
    ['M-68 -20Q-92 50 -70 74Q-44 84 -30 66H30Q44 84 70 74Q92 50 68 -20Z', 'M-71 16Q-84 -78 0 -79T71 16Q62 10 58 -8Q52 -26 46 -30Q44 -12 28 -6Q28 -20 20 -32Q4 -8 -30 -6Q-24 -16 -24 -26Q-44 -10 -58 -6Q-60 8 -71 16Z'],
    ['', 'M-70 6Q-78 -26 -66 -46L-82 -58L-54 -64L-52 -88L-28 -76L-8 -98L10 -78L40 -92L42 -70L74 -66L62 -46Q78 -22 70 6Q62 -2 58 -16L44 -4L34 -26L16 -6L4 -28L-16 -6L-26 -26L-46 -4L-56 -16Q-64 -4 -70 6Z'],
    ['M44 -56Q112 -92 116 -22Q118 26 86 48Q92 4 58 -14Z', 'M-70 10Q-82 -76 0 -78T70 10Q60 0 58 -14Q34 -20 22 -42Q4 -10 -40 -4Q-34 -12 -32 -22Q-50 -10 -60 -6Q-62 2 -70 10Z'],
    ['bollos', 'M-70 10Q-82 -76 0 -78T70 10Q60 2 58 -12Q46 -8 38 -24Q24 -8 6 -8Q8 -16 6 -26Q-10 -8 -32 -8Q-36 -14 -36 -24Q-46 -8 -58 -8Q-60 2 -70 10Z'],
    ['M-66 -30Q-104 40 -88 104Q-66 96 -56 106Q-38 92 -20 100H20Q38 92 56 106Q66 96 88 104Q104 40 66 -30Z', 'M-70 14Q-82 -76 0 -78T70 14Q60 4 58 -12Q58 -20 52 -28Q28 -8 -6 -8Q0 -16 2 -28Q-24 -10 -56 -8Q-60 6 -70 14Z']
  ];
  // Capuchas con orejas de animal
  function capucha(t, c) {
    var k = piso(t.azar() * 3), or = k === 0 ? P(t, 'M-52 -48Q-78 -124 -50 -132Q-24 -134 -20 -68ZM52 -48Q78 -124 50 -132Q24 -134 20 -68Z', c) + p('M-46 -72Q-58 -112 -48 -118Q-36 -118 -34 -76ZM46 -72Q58 -112 48 -118Q36 -118 34 -76Z', '#ffb3c6', SIN) : k === 1 ? OV(-52, -60, 22, 22, cel(t, c)) + OV(52, -60, 22, 22, cel(t, c)) + OV(-52, -60, 11, 11, '#ffb3c6', SIN) + OV(52, -60, 11, 11, '#ffb3c6', SIN) : P(t, 'M-68 -30L-70 -92L-22 -72ZM68 -30L70 -92L22 -72Z', c) + p('M-59 -52L-60 -78L-38 -68ZM59 -52L60 -78L38 -68Z', '#ffb3c6', SIN);
    return [or + P(t, 'M-80 6Q-86 -80 0 -82T80 6Q78 52 40 66H-40Q-78 52 -80 6Z', c), ''];
  }
  function gorrito(t, k, c) {
    if (k === 'nieve') return P(t, 'M-72 -18Q-72 -92 0 -92T72 -18Z', c) + palo('M-68 -20Q0 -36 68 -20', 15, '#fff6ea') + P(t, u.esponja(t, 0, -98, 18, 16, 7), '#fff6ea');
    return P(t, 'M-46 -44Q-50 -100 -22 -96Q0 -84 22 -96Q50 -100 46 -44Z', c) + lin('M-44 -52Q0 -40 44 -52', 9, som(c)) + P(t, 'M-104 -52Q-60 -36 0 -38T104 -52Q92 -20 0 -20T-104 -52Z', c);
  }
  function brazo(t, pose, c, m) { // cortito, con manito redonda
    var A = { arriba: ['M0 0Q16 2 24 -20', 26, -26], cadera: ['M0 0Q24 4 12 18', 10, 19], cuelga: ['M0 0Q12 8 13 20', 14, 23], abre: ['M0 0Q14 6 28 -2', 33, -4], apunta: ['M0 0Q14 6 28 -8', 33, -11] }[pose];
    return palo(A[0], 13, c) + OV(A[1], A[2], 9, 9, m);
  }
  function patas(t, pose, c, z) {
    var a = pose === 'corre' ? [-26, -12, 50] : pose === 'salta' ? [-20, -8, 26] : [-13, -4, 0], b = pose === 'corre' ? [24, -6, -16] : pose === 'salta' ? [22, -12, -22] : [13, -4, 0];
    return [a, b].map(function (q, i) { return palo('M' + (i ? 10 : -10) + ' -24L' + q[0] + ' ' + (q[1] - 6), 13, c) + g(q[0], q[1], P(t, 'M-11 4Q-14 -10 0 -10Q18 -9 17 4Z', z), q[2]); }).join('');
  }
  function peque(t, o) {
    var piel = uno(t, PIEL), pelo = uno(t, PELO), ropa = uno(t, ROPA), otra = uno(t, ROPA), k = piso(t.azar() * PEINADOS.length), q = PEINADOS[k], pose = o.pose || uno(t, ['parado', 'parado', 'parado', 'corre', 'salta']), falda = t.azar() < .5, dis = piso(t.azar() * 4), cap = !o.casco && !o.gorro && t.azar() < .3, br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta', 'cuelga']), s, cb, manga;
    if (otra === ropa) otra = '#fff6ea'; if (cap) o.abrigo = 0; manga = ropa;
    s = (q[0] && q[0] !== 'bollos' && !cap ? g(0, -112, P(t, q[0], pelo)) : '') + patas(t, pose, falda && !cap ? piel : cap ? ropa : otra, uno(t, ['#ff9fb8', '#8f7ad6', '#fffaf2', '#f2b45f', '#7cc4b0'])) + g(-17, -50, brazo(t, uno(t, ['cadera', 'cuelga', 'abre']), manga, o.abrigo ? otra : piel), 0, 1);
    s += falda && !cap ? P(t, 'M-18 -60Q0 -64 18 -60L36 -22Q24 -14 12 -20Q0 -12 -12 -20Q-24 -14 -36 -22Z', ropa) + p('M-17 -46Q0 -40 17 -46L20 -39Q0 -32 -20 -39Z', otra, ' stroke-width="3"') : P(t, 'M-19 -60Q0 -64 19 -60Q28 -36 26 -20Q0 -12 -26 -20Q-28 -36 -19 -60Z', ropa) + (cap ? OV(0, -34, 14, 12, '#fff6ea', SIN) : dis === 0 ? g(0, -36, p('M0 10Q-15 -1 -8 -8Q-2 -11 0 -4Q2 -11 8 -8Q15 -1 0 10Z', otra, SIN)) : dis === 1 ? lin('M-24 -42Q0 -36 24 -42M-26 -30Q0 -24 26 -30', 5, otra) : dis === 2 ? g(0, -36, p(u.estrellita(11, 5.5, 5), otra, SIN)) : lin('M-9 -48v8M9 -48v8M-10 -28h20', 3.5));
    if (o.abrigo) s += palo('M-18 -58Q0 -48 18 -58', 11, otra) + palo('M10 -52l4 18', 10, otra);
    if (cap) q = capucha(t, ropa); else if (q[0] === 'bollos') q = [P(t, u.esponja(t, -52, -62, 26, 25, 9), pelo) + P(t, u.esponja(t, 52, -62, 26, 25, 9), pelo), q[1]]; else q = ['', q[1]];
    cb = q[0] + P(t, CAB, piel) + g(0, 8, cara(t, 29, 15.5, 21, o.mira || 0, { ceja: mezcla(pelo, INK, .5) })) + (cap ? p('M-60 -14Q-54 -54 0 -56T60 -14Q40 -22 30 -34Q10 -16 -20 -18Q-14 -24 -14 -32Q-34 -16 -60 -14Z', cel(t, pelo)) : P(t, q[1], pelo) + (o.gorro ? '' : lin('M-44 -46Q-24 -60 -4 -61M8 -61l9 2', 7, cla(pelo, .7))));
    if (o.gorro) cb += gorrito(t, o.gorro, uno(t, ROPA)); else if (!cap && !o.casco && t.azar() < .45) cb += g(44, -50, t.azar() < .5 ? P(t, 'M0 0Q-26 -20 -24 2Q-24 18 0 4Q24 18 24 0Q24 -20 0 0Z', otra) + OV(0, 1, 6, 6, otra) : [0, 1, 2, 3, 4].map(function (i) { return OV(Math.cos(i * 1.2566) * 9, Math.sin(i * 1.2566) * 9, 7, 7, '#fffaf2', ' stroke-width="3"'); }).join('') + OV(0, 0, 6, 6, '#ffd25e', SIN));
    if (o.casco) cb += OV(0, -8, 92, 86, 'none') + lin('M-66 -44Q-52 -70 -22 -80M-76 -20l-1 6', 8, '#fffffe') + palo('M-44 66Q0 80 44 66', 11, '#f3eefc');
    s += g(0, -112, vivo(t, 'cabecea', cb)) + g(17, -50, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, manga, o.abrigo ? otra : piel)) : brazo(t, br, manga, o.abrigo ? otra : piel));
    return sombra(pose === 'salta' ? 36 : 48) + '<g transform="translate(0 ' + (pose === 'salta' ? -30 : 0) + ') scale(1.14)">' + vivo(t, pose === 'salta' ? 'flota' : 'respira', sticker(s)) + '</g>';
  }

  // Peluches: gatito, conejo, osito, mochi, fantasía con cuernito, pollito
  function bicho(t, o) {
    var c = o.color ? pastel(o.color) : uno(t, ['#ffc2d1', '#b9e4ff', '#ffe3a3', '#c3f0d8', '#d9c8fb', '#ffd0b5', '#fffaf2']), k = piso(t.azar() * 6), pose = o.pose || uno(t, ['parado', 'parado', 'salta']), s, top = '', cuerpo, i = som(c), rosa = '#ffb3c6', br = uno(t, ['arriba', 'abre', 'abre', 'cadera']);
    cuerpo = k === 3 ? 'M-78 -44Q-80 -122 -14 -132Q2 -150 14 -132Q80 -122 78 -44Q76 -10 0 -10T-78 -44Z' : 'M-70 -52Q-74 -138 0 -138T70 -52Q70 -10 0 -10T-70 -52Z';
    if (k === 0) top = P(t, 'M-64 -92L-70 -158L-18 -132ZM64 -92L70 -158L18 -132Z', c) + p('M-57 -112L-60 -142L-34 -128ZM57 -112L60 -142L34 -128Z', rosa, SIN); else if (k === 1) top = P(t, 'M-46 -118Q-70 -204 -42 -210Q-14 -210 -12 -132ZM46 -118Q82 -190 58 -206Q30 -216 12 -132Z', c) + p('M-38 -140Q-50 -188 -40 -194Q-26 -194 -26 -142ZM38 -140Q62 -182 52 -190Q38 -194 26 -142Z', rosa, SIN); else if (k === 2) top = OV(-50, -122, 22, 22, cel(t, c)) + OV(50, -122, 22, 22, cel(t, c)) + OV(-50, -122, 11, 11, rosa, SIN) + OV(50, -122, 11, 11, rosa, SIN); else if (k === 4) top = P(t, 'M-13 -130L4 -188L18 -130Z', '#ffe08a') + lin('M-7 -146l19 -5M-2 -162l12 -4', 3.5) + P(t, 'M-64 -96L-74 -140L-32 -128ZM64 -96L74 -140L32 -128Z', c); else if (k === 5) top = P(t, 'M-14 -130Q-30 -160 -8 -156Q-10 -176 8 -166Q26 -172 20 -150Q30 -140 14 -130Z', i);
    s = (k === 0 || k === 4 ? P(t, 'M50 -34Q104 -30 98 -76Q94 -92 82 -80Q86 -52 48 -54Z', k === 4 ? rosa : c) : '') + g(-26, -6, P(t, 'M-16 6Q-18 -14 0 -14T16 6Z', c)) + g(26, -6, P(t, 'M-16 6Q-18 -14 0 -14T16 6Z', c)) + top + P(t, cuerpo, c) + OV(0, -32, 36, 18, cla(c, .6), SIN) + (k === 5 ? '' : lin('M-30 -124Q-20 -130 -8 -131', 6, '#fffffe'));
    s += g(0, -80, cara(t, 27, 13.5, 18, o.mira || 0, {})) + (k === 0 ? lin('M-62 -70h-18M-60 -60l-16 5M62 -70h18M60 -60l16 5', 3) : '') + (t.azar() < .4 ? g(34, -128, P(t, 'M0 0Q-22 -18 -21 2Q-20 16 0 4Q20 16 21 0Q22 -18 0 0Z', uno(t, ROPA)) + OV(0, 1, 5, 5, '#fffaf2')) : '');
    s += g(-58, -44, vivo(t, 'saluda', P(t, 'M8 -12Q-16 -26 -26 -12Q-26 4 6 10Z', c))) + g(58, -44, vivo(t, 'saluda', P(t, br === 'arriba' ? 'M-8 -10Q0 -40 18 -38Q32 -30 4 8Z' : 'M-8 -12Q16 -26 26 -12Q26 4 -6 10Z', c)));
    if (o.gorro) s += '';
    return sombra(pose === 'salta' ? 44 : 60) + g(0, pose === 'salta' ? -30 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', sticker(s)));
  }
  function sombra(w) { return OV(0, 5, w * 1.15, 11, 'rgba(120,60,120,.2)', SIN); }
  function conPatas(t, fig, w, y, c) { c = uno(t, ROPA); return sombra(w + 6) + vivo(t, 'respira', sticker(patas(t, 'parado', '#ffe3cf', c) + g(-w - 4, y - 18, brazo(t, 'cuelga', '#ffe3cf', '#ffe3cf'), 0, 1) + g(0, -16, fig) + g(w + 4, y - 18, vivo(t, 'saluda', brazo(t, uno(t, ['arriba', 'abre']), '#ffe3cf', '#ffe3cf'))))); }

  function flor(t, x, y, R, c) { var i, s = ''; for (i = 0; i < 5; i++) s += OV(Math.cos(i * 1.2566 - 1.57) * R, Math.sin(i * 1.2566 - 1.57) * R, R * .72, R * .72, c, SIN); return g(x, y, s + OV(0, 0, R * .5, R * .5, '#ffd25e', SIN)); }
  function nube(t, x, y, w, c, som) { // bolitas esponjosas con mejillas de color
    var d = '', i, n = 5, q; for (i = 0; i < n; i++) { q = Math.sin((i + .5) / n * 3.1416); d += 'M' + r(x - w * .8 + i * w * .4) + ' ' + r(y - w * .22 * q) + 'm' + r(-w * (.2 + .16 * q)) + ' 0a' + r(w * (.2 + .16 * q)) + ' ' + r(w * (.2 + .16 * q)) + ' 0 1 0 ' + r(w * (.4 + .32 * q)) + ' 0a' + r(w * (.2 + .16 * q)) + ' ' + r(w * (.2 + .16 * q)) + ' 0 1 0 ' + r(-w * (.4 + .32 * q)) + ' 0Z'; }
    return '<g transform="translate(0 9)">' + p(d, som, SIN) + '</g>' + p(d, c, SIN);
  }
  function brillos(t, n, y0, y1, c) { var d = '', i, x, y, k; for (i = 0; i < n; i++) { x = t.azar() * W; y = entre(t, y0, y1); k = entre(t, 7, 17); d += 'M' + r(x) + ' ' + r(y - k) + 'Q' + r(x + k * .16) + ' ' + r(y - k * .16) + ' ' + r(x + k) + ' ' + r(y) + 'Q' + r(x + k * .16) + ' ' + r(y + k * .16) + ' ' + r(x) + ' ' + r(y + k) + 'Q' + r(x - k * .16) + ' ' + r(y + k * .16) + ' ' + r(x - k) + ' ' + r(y) + 'Q' + r(x - k * .16) + ' ' + r(y - k * .16) + ' ' + r(x) + ' ' + r(y - k) + 'Z'; } return vivo(t, 'titila', p(d, c, SIN)); }

  // Hoja de stickers: el paisaje en una ventana redonda y todo lo demás pegado encima
  function pegatina(t, k, c) {
    var F = { nariz: 0 }, s = [
      function () { return P(t, u.estrellita(62, 34, 5), '#ffd98a') + rostro(t, 0, 4, .5, '#ffd98a', 0, F); },
      function () { return P(t, 'M0 54Q-76 6 -58 -32Q-34 -64 0 -28Q34 -64 58 -32Q76 6 0 54Z', '#ff9fb8') + lin('M-40 -22q6 -14 18 -14', 7, '#ffffff'); },
      function () { return P(t, 'M0 60Q-62 30 -54 -14Q-30 -40 0 -30Q30 -40 54 -14Q62 30 0 60Z', '#ff8a94') + P(t, 'M0 -26L-32 -40L-20 -22L-36 -8L-8 -18L0 -4L8 -18L36 -8L20 -22L32 -40Z', '#a6e0c4') + lin('M-26 6v7M-6 14v7M16 6v7M-16 28v7M8 32v7M28 22v6', 5, '#fff4d8') ; },
      function () { return P(t, 'M-70 30Q-96 -4 -62 -18Q-54 -56 -14 -46Q14 -74 42 -42Q86 -42 80 -4Q92 30 56 32Z', '#ffffff') + rostro(t, 0, -4, .5, '#ffffff', 0, F); },
      function () { return lin('M-62 40A62 62 0 0 1 62 40', 40) + lin('M-70 40A70 70 0 0 1 70 40', 13, '#ff9fb8') + lin('M-57 40A57 57 0 0 1 57 40', 13, '#ffd98a') + lin('M-44 40A44 44 0 0 1 44 40', 13, '#8fc9f5') + P(t, 'M-88 48Q-96 26 -74 24Q-60 10 -46 26Q-26 28 -34 48ZM88 48Q96 26 74 24Q60 10 46 26Q26 28 34 48Z', '#ffffff'); },
      function () { return P(t, 'M-30 -6L0 74L30 -6Z', '#f7c48a') + lin('M-20 14l30 24M-10 38l18 14M20 10l-26 32', 4) + P(t, 'M-40 0Q-52 -60 0 -62Q52 -60 40 0Q28 14 18 0Q8 14 -4 2Q-18 14 -26 0Q-34 10 -40 0Z', c) + rostro(t, 0, -28, .42, c, 0, F) + OV(0, -68, 11, 11, '#ff8a94'); },
      function () { var i, d = ''; for (i = 0; i < 5; i++) d += OV(Math.cos(i * 1.257 - 1.57) * 34, Math.sin(i * 1.257 - 1.57) * 34, 26, 26, cel(t, c)); return d + OV(0, 0, 21, 21, '#ffd98a') + rostro(t, 0, -1, .3, '#ffd98a', 0, F); },
      function () { return P(t, 'M0 -58Q14 -58 58 26Q62 48 40 48H-40Q-62 48 -58 26Q-14 -58 0 -58Z', '#ffffff') + P(t, 'M-26 48V20H26V48Z', '#4f4a6b') + rostro(t, 0, -8, .44, '#ffffff', 0, F); }
    ][k](); return sticker(s);
  }
  function escena(t, c, noc, q) {
    var b = noc ? '#8f93d8' : uno(t, ['#ffd3e0', '#cdeafc', '#d5f3e3', '#fff0c4', '#e4d8fb']), e = t.azar() < .5 ? 1 : -1, X = function (v) { return 800 + e * v; }, k = piso(t.azar() * 2), i, l = [], n, o, R = 372;
    o = p('M0 0h1600v900H0Z', b, SIN) + p('M0 0h1600v900H0Z', def(t, 'papel', function (n) { var w = cla(b, .45), g = ' stroke="none" fill="' + w + '"'; return '<pattern id="' + n + '" width="120" height="120" patternUnits="userSpaceOnUse">' + (k ? '<path d="M0 0h60v120h-60ZM0 0h120v60h-120Z"' + g + ' opacity=".55"/>' : '<circle cx="30" cy="30" r="15"' + g + '/><circle cx="90" cy="90" r="15"' + g + '/>') + '</pattern>'; }), SIN);
    o += OV(812, 446, R + 26, R + 26, '#b06a9a', SIN + ' opacity=".28"') + OV(800, 430, R + 24, R + 24, '#FFFFFF', SIN) + '<g clip-path="' + def(t, 'ventana', function (n) { return '<clipPath id="' + n + '"><circle cx="800" cy="430" r="' + R + '"/></clipPath>'; }) + '"><g transform="translate(-32 -78) scale(1.04)">' + q.fondo() + '</g></g>' + OV(800, 430, R, R, 'none', ' stroke-width="7"');
    // Pegatinas alrededor, sin repetir
    for (i = 0; i < 8; i++) l.splice(piso(t.azar() * (l.length + 1)), 0, i);
    [[120, 150, 1.25], [330, 300, 1.05], [450, 92, .9], [1160, 100, .95], [1290, 290, 1.1], [1480, 140, 1.3], [70, 470, .9], [1540, 460, .95]].forEach(function (a, i) { o += u.en(a[0] + entre(t, -16, 16), a[1] + entre(t, -16, 16), a[2] * 1.12, vivo(t, i % 2 ? 'mece' : 'flota', pegatina(t, l[i], uno(t, ROPA))), entre(t, -18, 18)); });
    o += u.en(X(-590), 850, 2.05, bicho(t, { pose: 'parado', brazo: 'arriba', mira: 1 }), e * -7, e < 0) + u.en(X(590), 850, 2, peque(t, { pose: 'salta', brazo: 'arriba', mira: 1 }), e * 8, e > 0);
    return o + u.en(X(205), 872, 2.35, bicho(t, { pose: 'parado', brazo: uno(t, ['arriba', 'abre']), mira: 1 }), e * 5, e > 0) + u.en(X(-150), 880, 3.05, peque(t, q.con({ pose: uno(t, ['parado', 'salta']), brazo: uno(t, ['arriba', 'abre']), mira: .7 })), e * -4, e < 0);
  }

  L.agrega('chibi', {
    escena: escena,
    tinta: INK, grosor: 4.5, cel: cel, rostro: rostro, peque: peque, bicho: bicho, conPatas: conPatas, sombraPiso: sombra,
    linea: function (c, w, s) { return '<g stroke="' + mezcla(c, '#ffffff', .3) + '" stroke-width="' + r1(w * .7) + '">' + s + '</g>'; },
    viejo: function (t, s) { return sticker(this(t, s)); }, cosa: function (t, f, a) { return sticker(this(t, f, a)); },
    tvCielo: function (t, c, noc, nubes) {
      var x = t.sol = entre(t, 380, 1220), y = entre(t, 230, 285), a = noc ? mezcla(c[0], '#7a6ad0', .35) : mezcla(c[0], '#ffffff', .12), b = noc ? mezcla(c[1], '#e59ad0', .4) : mezcla(c[1], '#fff0f6', .5), o = p('M0 0h1600v900H0Z', u.grad(t, [[0, a], [.68, b]]), SIN), i, l, z = '', q;
      // Círculos de luz desenfocada
      for (i = 0; i < 14; i++) { q = entre(t, 16, 70); z += OV(t.azar() * W, entre(t, 40, 560), q, q, '#ffffff', SIN); } o += '<g opacity="' + (noc ? .07 : .2) + '">' + z + '</g>';
      if (noc) o += u.estrellas(t, 50, 500); else if (t.azar() < .6) { q = x < 800 ? 1150 : 450; o += '<g opacity=".7">' + ['#ff9fb0', '#ffc78f', '#fff09a', '#aee8c0', '#a9d2ff', '#cdb5f7'].map(function (k, i) { return lin('M' + (q - 420 + i * 20) + ' 660A' + (420 - i * 20) + ' ' + (420 - i * 20) + ' 0 0 1 ' + (q + 420 - i * 20) + ' 660', 21, k).replace('stroke-linecap', 'data-l'); }).join('') + '</g>'; }
      o += OV(x, y, 150, 150, noc ? '#fff3c9' : '#fff8d6', SIN + ' opacity=".28"') + (noc ? g(x, y, sticker(p('M16 -76A78 78 0 1 0 66 52A66 66 0 0 1 16 -76Z', cel(t, '#ffeaa6'), ' stroke="#e0b45c"') + g(-34, 10, '<g transform="scale(.6)">' + cara(t, 21, 11, 14, 0, {}) + '</g>')), -8) : g(x, y, sticker(vivo(t, 'mece', p(u.estrellita(100, 78, 14), '#ffd98a', ' stroke="#f0b04e"')) + OV(0, 0, 70, 70, cel(t, '#ffeaa0'), ' stroke="#f0b04e"') + cara(t, 25, 11, 15, 0, {}))));
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 220) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 220, 380), entre(t, 70, 125), noc ? mezcla(c[1], '#dcd0ff', .55) : '#ffffff', noc ? mezcla(c[1], '#a898ee', .5) : mezcla(c[0], '#ffffff', .5)));
      return o + brillos(t, 12, 50, 540, noc ? '#fff7cf' : '#ffffff');
    },
    tvNube: function (t, x, y, w, c, som) { return nube(t, x, y, w * .8, c, som); },
    tvSuelo: function (t, y, c, k, o) { c = pastel(c); var s = this(t, y, c, k, o), i, x, z = ''; if (k === 3 && !(o && o.pasto === 0)) for (i = 0; i < 16; i++) { x = t.azar() * W; z += flor(t, x, y(x) + entre(t, 50, 180), entre(t, 6, 10), uno(t, ['#ffffff', '#ffc2d6', '#d9c8fb', '#bfe3ff'])); } return s + z; },
    tvAgua: function (t, y, c) { return this(t, y, pastel(c)); }, tvMonte: function (t, w, h, c, nev) { c = pastel(c); return p('M' + r(-w * 1.05) + ' 60Q' + r(-w * .6) + ' ' + r(-h * .3) + ' ' + r(-w * .3) + ' ' + r(-h * .8) + 'Q0 ' + r(-h * 1.16) + ' ' + r(w * .3) + ' ' + r(-h * .8) + 'Q' + r(w * .6) + ' ' + r(-h * .3) + ' ' + r(w * 1.05) + ' 60Z', c, SIN) + (nev ? p('M' + r(-w * .38) + ' ' + r(-h * .66) + 'Q0 ' + r(-h * 1.32) + ' ' + r(w * .38) + ' ' + r(-h * .66) + 'Q' + r(w * .3) + ' ' + r(-h * .52) + ' ' + r(w * .19) + ' ' + r(-h * .64) + 'Q' + r(w * .1) + ' ' + r(-h * .5) + ' 0 ' + r(-h * .62) + 'Q' + r(-w * .1) + ' ' + r(-h * .48) + ' ' + r(-w * .2) + ' ' + r(-h * .63) + 'Q' + r(-w * .3) + ' ' + r(-h * .54) + ' ' + r(-w * .38) + ' ' + r(-h * .66) + 'Z', '#ffffff', SIN) : ''); },
    tvArbol: function (t, c) { c = pastel(c); return '<g stroke="' + mezcla(c, INK, .55) + '" stroke-width="4">' + P(t, 'M-12 8Q-8 -20 -10 -60H10Q8 -20 12 8Z', '#c99a7c') + vivo(t, 'mece', P(t, u.esponja(t, 0, -108, 58, 52, 9), c) + OV(-20, -132, 17, 11, cla(c, .6), SIN) + u.lunares('#ff9fb0', [[22, -98, 6], [-26, -92, 6], [4, -120, 5]])) + '</g>'; },
    tvMarco: function (t, c, tipo) { return this(t, mezcla(c, '#7a6cc8', .35), tipo); },
    final: function (t, s) { return s.replace(/[\u0002\u0003]/g, '').split(u.LAPIZ).join(INK) + brillos(t, 7, 560, 860, '#ffffff'); }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
