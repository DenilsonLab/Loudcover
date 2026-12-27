/* Loudcover, estilo "noventa": caricatura de la tele por cable de fines de los 90 y comienzos de los 2000.
   Tinta negra de grosor disparejo, formas angulosas, sonrisas enormes, sombra plana y fondos con pincelada de gouache.
   Se carga después de loudcover.js y se usa con data-estilo="noventa". */
(function (L) {
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, mezcla = u.mezcla, osc = u.osc, cla = u.cla, vivo = u.vivo, piso = u.piso;
  var INK = '#17111d', ROPA = ['#e4572e', '#f3b61f', '#2a9d8f', '#d7386e', '#4a62c9', '#8ac926', '#7b3fa0'], PELO = ['#2b1d2e', '#7a3b1d', '#e2571f', '#f2c12e', '#3b4ba8', '#c9357a', '#1f8a70'], PIEL = ['#ffcf9f', '#eaa56f', '#c9854f', '#8f5a3a', '#6d432c', '#ffdcb8'];
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  // Forma con tinta más gorda abajo a la derecha, como hecha a pincel
  function F(t, d, c, k) { k = k || 1; return '<path d="' + d + '" fill="' + INK + '" transform="translate(' + r1(2.6 * k) + ' ' + r1(3.8 * k) + ')"/>' + p(d, u.cel(t, c)); }
  function palo(d, w, c) { return '<g transform="translate(1.5 2.5)">' + lin(d, w + 9, INK) + '</g>' + lin(d, w + 8, INK) + lin(d, w, c); }

  var MANO = 'M-7 -8L8 -13L27 -22L32 -13L19 -7L38 -5L38 5L19 5L31 14L25 22L7 14L-7 9Z', DEDO = 'M-7 -8L7 -14L15 -9L42 -8L42 2L17 3L16 13L3 15L-7 9Z', PUNO = 'M-9 -9L7 -13L17 -5L16 8L4 14L-9 9Z', ZAPATO = 'M-13 3L-12 -14L5 -16L16 -9L33 -5L35 3Z';
  function brazo(t, pose, c, m, manga) {
    var A = { arriba: ['M0 0L27 10L40 -36', 41, -44, -72, MANO], cadera: ['M0 0L38 12L9 38', 7, 40, 160, PUNO], cuelga: ['M0 0L17 22L14 52', 14, 58, 84, PUNO], abre: ['M0 0L30 18L58 -8', 63, -13, -34, MANO], apunta: ['M0 0L26 12L60 -8', 66, -11, -14, DEDO] }[pose], q = A[0].split('L');
    return palo(A[0], 9, c) + g(A[1], A[2], F(t, A[4], m, .7), A[3]) + (manga ? palo('M0 0L' + q[1].split(' ').map(function (v) { return r(v * .72); }).join(' '), 17, manga) : '');
  }
  function piernas(t, pose, h, sep, c, zap) {
    var a = pose === 'corre' ? ['M' + -sep + ' ' + -h + 'L' + (-sep - 4) + ' -28L' + (-sep - 36) + ' -30', -sep - 42, -26, 68] : pose === 'salta' ? ['M' + -sep + ' ' + -h + 'L' + (-sep - 32) + ' ' + (-h + 12) + 'L' + (-sep - 16) + ' -14', -sep - 16, -8, 26] : ['M' + -sep + ' ' + -h + 'L' + (-sep - 5) + ' -7', -sep - 5, -3, 0],
      b = pose === 'corre' ? ['M' + sep + ' ' + -h + 'L' + (sep + 36) + ' ' + (-h + 8) + 'L' + (sep + 30) + ' -8', sep + 30, -3, -10] : pose === 'salta' ? ['M' + sep + ' ' + -h + 'L' + (sep + 34) + ' ' + (-h + 10) + 'L' + (sep + 26) + ' -16', sep + 26, -10, -16] : ['M' + sep + ' ' + -h + 'L' + (sep + 5) + ' -7', sep + 5, -3, 0];
    return [a, b].map(function (l) { return palo(l[0], 9, c) + g(l[1], l[2], F(t, ZAPATO, zap, .8), l[3]); }).join('');
  }

  // Ojos pegados de distinto porte, cejas en cuña y una boca que casi se sale de la cara
  function rostro(t, x, y, s, piel, mira, o) {
    o = o || {}; var k = o.gesto === undefined ? piso(t.azar() * 6) : o.gesto, un = o.uno, R = un ? 29 : entre(t, 19, 23), Q = un ? 30 : R * entre(t, 1.12, 1.5), e = '', c = '', i, ex, ry, rx, w, B;
    for (i = un ? 0 : -1; i < 2; i += 2) {
      ex = i * R * .9; rx = R * (i > 0 ? 1.08 : .96); ry = Q * (i > 0 ? 1.1 : .94);
      e += '<ellipse cx="' + r1(ex + 1.5) + '" cy="2" rx="' + r1(rx + 1) + '" ry="' + r1(ry + 1.5) + '" fill="' + INK + '"/>' + OV(ex, 0, rx, ry, '#fffffa') + OV(ex + mira * R * .42, k === 2 ? -ry * .3 : 2, un ? 8 : 5.2, un ? 10 : 7.5, INK, SIN);
      if (k === 1 || k === 4) e += p('M' + r1(ex - rx) + ' ' + r1(-ry * .1) + 'A' + r1(rx) + ' ' + r1(ry) + ' 0 0 1 ' + r1(ex + rx) + ' ' + r1(k === 4 ? ry * .1 * i - ry * .2 : -ry * .1) + 'Z', osc(piel, .14));
      w = -ry - 6; c += k === 4 ? 'M' + r(ex + i * 19) + ' ' + r(w - 8) + 'L' + r(ex - i * 12) + ' ' + r(w + 9) + 'L' + r(ex - i * 13) + ' ' + r(w) + 'L' + r(ex + i * 15) + ' ' + r(w - 15) + 'Z' : 'M' + r(ex - 16) + ' ' + r(w - (i > 0 ? 6 : -2)) + 'L' + r(ex + 2) + ' ' + r(w - 13) + 'L' + r(ex + 17) + ' ' + r(w - (i > 0 ? 8 : 2)) + 'L' + r(ex + 1) + ' ' + r(w - 5) + 'Z';
      if (o.pestanas) c += 'M' + r(ex + i * rx * .8) + ' ' + r(-ry * .55) + 'l' + 13 * i + ' -9l' + -6 * i + ' 13Z';
    }
    e = vivo(t, 'ojo', e) + (o.sinCejas ? '' : p(c, o.ceja || INK, ' stroke-width="3"'));
    if (o.nariz !== 0 && !un) { i = piso(t.azar() * 3); e += F(t, ['M-5 -3L20 9L16 17L-5 15Z', 'M-9 0L8 -4L15 7L3 15L-10 10Z', 'M-3 -10L12 12L-6 14Z'][i], osc(piel, .1), .5).replace('<path', '<path stroke-width="4"').replace(/translate\([^)]*\)/, 'translate(1 ' + r1(Q * .62 + 2) + ')').replace(/"\/>$/, '" transform="translate(0 ' + r1(Q * .62) + ')" stroke-width="4"/>'); }
    if (o.boca === 0) return u.en(x, y, s, e);
    B = [
      function () { return p('M-41 -7Q0 11 43 -13Q43 27 3 29Q-36 29 -41 -7Z', '#fffff4') + lin('M-37 11Q3 23 40 5M-23 0L-20 25M-6 3V29M12 2L12 28M28 -4L27 21', 3) + lin('M-48 -9q5 -6 11 2M49 -18q-8 -2 -10 7', 5); },
      function () { return lin('M-24 5Q8 15 36 -10M29 -16q9 2 11 11', 6) + p('M8 7l12 -5l-2 13Z', '#fffff4', ' stroke-width="4"'); },
      function () { return lin('M-28 9L-16 1L-4 9L9 1L25 9', 6); },
      function () { return p('M-37 -4L41 -11Q38 38 4 38Q-29 37 -37 -4Z', '#6f1530') + p('M-33 -2L37 -8L34 6L-29 10Z', '#fffff4', ' stroke-width="3"') + p('M-15 29Q3 14 24 26Q17 35 4 35Q-8 35 -15 29Z', '#f0697f', SIN); },
      function () { return p('M-34 2L34 -4L28 21L-27 24Z', '#fffff4') + lin('M-30 13L31 8M-17 1L-15 23M0 0V23M16 -2L15 22', 3); },
      function () { return lin('M-27 6Q2 18 29 2', 6) + p('M-13 12l3 -15l10 1l0 15ZM5 13l2 -14l10 -1l0 13Z', '#fffff4', ' stroke-width="4"'); }
    ][o.pestanas !== undefined && u.luz(piel) < .62 && (k === 0 || k === 4) ? 1 : k]();
    return u.en(x, y, s, g(0, Q + (un ? 13 : 17), B) + e);
  }

  var CABEZAS = ['M-60 -46L54 -54L46 32L14 48L-34 42Z', 'M-46 -52L48 -50L56 38L-50 46Z', 'M-40 -54L42 -50L62 24L20 50L-46 44L-58 6Z', 'M-42 -62L40 -60L46 44L-38 50Z', 'M-52 -36L-10 -58L52 -44L58 30L-10 50L-46 34Z'];
  var PEINADOS = [
    ['', 'M-60 -10L-70 -50L-50 -46L-48 -86L-22 -58L-4 -100L16 -60L46 -86L46 -54L70 -58L56 -8L42 -34L10 -28L-34 -34Z'],
    ['', 'M-58 -8L-56 -88L58 -96L58 -10L46 -38L-44 -34Z'],
    ['M-44 -62L46 -62L88 50L46 40L30 56L-34 54L-48 42L-86 52Z', 'M-58 2L-50 -64L48 -68L58 -2L40 -34L-6 -26L-38 -36Z'],
    ['M-40 -44L-112 -72L-98 0L-70 -14ZM42 -44L114 -70L98 2L70 -14Z', 'M-58 -4L-54 -60L0 -72L54 -62L58 -6L24 -38L-6 -28L-36 -38Z'],
    ['', 'M-16 -40L-42 -98L-12 -84L0 -120L20 -88L46 -102L20 -40Z'],
    ['', 'M-58 -6L-58 -56L-20 -66L34 -110L92 -92L56 -58L58 -10L42 -38L-42 -32Z'],
    ['M30 -52L78 -96L112 -40L94 34L78 -8L48 -20Z', 'M-58 0L-54 -62L4 -74L54 -60L58 -8L10 -44L-22 -22Z']
  ];
  function gorro(t, k, c) {
    if (k === 'nieve') return F(t, 'M-58 -20L-46 -84L30 -92L58 -22Z', c) + F(t, 'M-64 -34L62 -38L64 -14L-62 -8Z', cla(c, .6)) + F(t, 'M-22 -88L-14 -108L6 -114L20 -100L14 -84Z', '#fffff4', .6);
    if (k === 'sombrero') return F(t, 'M-36 -34L-30 -92L-4 -80L28 -96L38 -34Z', c) + p('M-36 -40L38 -42L37 -54L-34 -52Z', osc(c, .5)) + F(t, 'M-100 -54L-40 -34L40 -36L98 -60L70 -20L-66 -14Z', c);
    return F(t, 'M-58 -16L-48 -76L40 -78L58 -20Z', c) + F(t, 'M30 -40L112 -34L104 -16L34 -16Z', osc(c, .2));
  }

  function peque(t, o) {
    var piel = uno(t, PIEL), pelo = uno(t, PELO), ropa = uno(t, ROPA), otra = uno(t, ['#2f3f8f', '#fff1cf', '#1f6f66', '#f3b61f', '#b3263e']), pose = o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), k = piso(t.azar() * PEINADOS.length), falda = t.azar() < .35, dis = piso(t.azar() * 4), h = r(entre(t, 46, 66)), cab = uno(t, CABEZAS), s, cr, q = PEINADOS[k], y = -h - 48, a = uno(t, [[17, 31], [31, 18], [24, 25]]);
    var br = o.brazo || uno(t, ['arriba', 'cadera', 'cuelga', 'abre', 'apunta']), bl = uno(t, ['cadera', 'cuelga', 'cuelga', 'abre']); if (ropa === otra) otra = '#2f3f8f'; if (o.gorro && k !== 2 && k !== 3) q = ['', PEINADOS[3][1]];
    s = (q[0] ? g(0, y - 48, F(t, q[0], pelo)) : '') + piernas(t, pose, h, 13, falda ? piel : otra, uno(t, ['#e4572e', '#2b2450', '#f3b61f', '#fffff4', '#5a3322']));
    s += g(-a[0], y + 8, brazo(t, bl, o.abrigo ? ropa : piel, o.abrigo ? otra : piel, ropa), 0, 1);
    s += falda ? F(t, 'M-24 ' + (-h - 10) + 'L24 ' + (-h - 10) + 'L48 ' + (-h + 22) + 'L-46 ' + (-h + 18) + 'Z', otra) : F(t, 'M' + (-a[1] - 2) + ' ' + (-h - 12) + 'H' + (a[1] + 2) + 'L' + (a[1] + 6) + ' ' + (-h + 16) + 'L4 ' + (-h + 12) + 'L0 ' + (-h + 4) + 'L-5 ' + (-h + 13) + 'L' + (-a[1] - 5) + ' ' + (-h + 15) + 'Z', otra);
    s += F(t, 'M' + -a[0] + ' ' + (y - 4) + 'L' + a[0] + ' ' + (y - 6) + 'L' + a[1] + ' ' + (-h - 2) + 'L' + -a[1] + ' ' + -h + 'Z', ropa) + (dis === 0 ? lin('M' + (-a[1] + 4) + ' ' + (y + 27) + 'l9 -9l9 9l9 -9l9 9l9 -9', 6, cla(ropa, .8)) : dis === 1 ? p('M-6 ' + (y - 2) + 'h12l-3 9l6 22l-9 9l-9 -9l6 -22Z', otra, ' stroke-width="4"') : dis === 2 ? lin('M-12 ' + (y + 14) + 'L12 ' + (y + 30) + 'M12 ' + (y + 14) + 'L-12 ' + (y + 30), 7, cla(ropa, .8)) : lin('M' + (-a[0] + 1) + ' ' + (y + 18) + 'H' + (a[0] - 1) + 'M' + (-a[1] + 5) + ' ' + (y + 34) + 'H' + (a[1] - 5), 7, cla(ropa, .7)));
    if (o.abrigo) s += palo('M' + (-a[0] - 3) + ' ' + (y + 2) + 'L0 ' + (y + 12) + 'L' + (a[0] + 3) + ' ' + y, 12, otra) + F(t, 'M8 ' + (y + 8) + 'l16 -4l8 36l-15 4Z', otra, .6);
    cr = F(t, 'M-52 -4L-66 -10L-62 14L-48 14ZM50 -6L64 -12L64 12L50 12Z', osc(piel, .08), .6) + F(t, cab, piel) + rostro(t, 0, -10, .84, piel, o.mira || 0, { pestanas: falda, ceja: osc(pelo, .4) }) + F(t, q[1], pelo) + (o.gorro ? gorro(t, o.gorro, uno(t, ROPA)) : '');
    if (o.casco) cr += '<path d="M-52 -78L50 -84L90 -30L82 40L36 66H-40L-84 36L-88 -34Z" fill="none"/>' + p('M-66 -44L-44 -66L-28 -68L-58 -30Z', '#fffffa', SIN) + F(t, 'M-46 56H44L50 72H-52Z', '#e9e6f7', .6);
    s += g(0, y - 48, vivo(t, 'cabecea', cr)) + g(a[0], y + 8, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, o.abrigo ? ropa : piel, o.abrigo ? otra : piel, ropa)) : brazo(t, br, o.abrigo ? ropa : piel, o.abrigo ? otra : piel, ropa));
    return sombra(pose === 'salta' ? 36 : 52) + g(0, pose === 'salta' ? -32 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }

  // [silueta, cara, hombro x, hombro y, alto, cadera, tamaño de la cara]
  var CUERPOS = [
    ['M-14 -212L18 -208L80 -44L-74 -38Z', -112, 50, -92, -204, 30, 1], ['M-68 -196L74 -204L34 -40L-28 -38Z', -148, 52, -112, -198, 15, 1.05], ['M-44 -232L46 -238L56 -42L-50 -38Z', -176, 50, -108, -232, 24, .95],
    ['M-88 -152L84 -164L92 -44L-84 -36Z', -106, 87, -86, -154, 40, 1.05], ['M-62 -182L34 -198L80 -112L56 -42L-58 -36L-80 -100Z', -130, 72, -92, -186, 28, 1.05]
  ];
  function bicho(t, o) {
    var c = o.color || uno(t, ['#6fbf3f', '#8b52c7', '#f0702f', '#e0457f', '#1fa89a', '#f2b61f', '#4a6fd9', '#d13b3b']), B = CUERPOS[o.cuerpo > 2 ? 3 : piso(t.azar() * CUERPOS.length)], pose = o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), un = t.azar() < .25, k = piso(t.azar() * 5), m = piso(t.azar() * 4), y = B[4], w = B === CUERPOS[0] ? 6 : 34, d = osc(c, .32), br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'cuelga', 'apunta']), top = '', s, i;
    if (B === CUERPOS[0] && k < 3) k = 3 + k % 2;
    if (B === CUERPOS[3] && c === '#f2b61f') c = '#1fa89a', d = osc(c, .32);
    if (k === 0) top = F(t, 'M' + (-w - 16) + ' ' + (y + 14) + 'L' + (-w - 34) + ' ' + (y - 42) + 'L' + (-w + 14) + ' ' + (y + 2) + 'Z', '#ffeec4') + F(t, 'M' + (w + 16) + ' ' + (y + 12) + 'L' + (w + 38) + ' ' + (y - 46) + 'L' + (w - 14) + ' ' + y + 'Z', '#ffeec4');
    else if (k === 1) top = F(t, 'M' + (-w - 16) + ' ' + (y + 14) + 'L' + (-w - 22) + ' ' + (y - 68) + 'L' + (-w + 4) + ' ' + (y - 60) + 'L' + (-w + 14) + ' ' + (y + 8) + 'Z', c) + F(t, 'M' + (w - 12) + ' ' + (y + 8) + 'L' + (w + 2) + ' ' + (y - 62) + 'L' + (w + 46) + ' ' + (y - 40) + 'L' + (w + 34) + ' ' + (y - 24) + 'L' + (w + 16) + ' ' + (y + 8) + 'Z', c);
    else if (k === 2) top = F(t, 'M-40 ' + (y + 14) + 'L-46 ' + (y - 24) + 'L-24 ' + (y - 6) + 'L-14 ' + (y - 44) + 'L4 ' + (y - 8) + 'L24 ' + (y - 40) + 'L30 ' + (y - 6) + 'L50 ' + (y - 18) + 'L42 ' + (y + 14) + 'Z', d);
    else if (k === 3) top = vivo(t, 'mece', palo('M-4 ' + (y + 10) + 'L-20 ' + (y - 24) + 'L-34 ' + (y - 40) + 'M6 ' + (y + 10) + 'L20 ' + (y - 28) + 'L38 ' + (y - 38), 1, INK) + F(t, 'M-48 ' + (y - 38) + 'l10 -16l16 6l-2 16l-14 6Z', '#f3b61f', .6) + F(t, 'M30 ' + (y - 42) + 'l12 -12l14 10l-6 16l-16 0Z', '#f3b61f', .6));
    else top = F(t, 'M-6 ' + (y + 10) + 'L-22 ' + (y - 34) + 'L-2 ' + (y - 20) + 'L6 ' + (y - 52) + 'L16 ' + (y - 20) + 'L34 ' + (y - 30) + 'L18 ' + (y + 12) + 'Z', uno(t, ROPA));
    s = piernas(t, pose, 54, B[5], c, t.azar() < .5 ? uno(t, ['#e4572e', '#2b2450', '#f3b61f']) : osc(c, .12)) + g(-B[2], B[3], brazo(t, uno(t, ['cadera', 'cuelga', 'abre']), c, c), 0, 1) + top + F(t, B[0], c, 1.3);
    s += m === 0 ? p('M' + -B[5] + ' -44L' + r(-B[5] * .5) + ' -72L' + r(B[5] * .7) + ' -74L' + B[5] + ' -46Z', cla(c, .55), SIN) : m === 1 ? p('M' + (-B[2] + 16) + ' ' + (B[3] + 6) + 'l14 -5l6 12l-12 6ZM' + (-B[2] + 24) + ' ' + (B[3] + 26) + 'l9 -2l3 9l-10 3ZM' + (B[2] - 24) + ' ' + (B[3] + 10) + 'l12 2l-2 12l-12 -4Z', d, SIN) : m === 2 ? lin('M' + (-B[5] - 4) + ' -58l12 -9M' + -B[5] + ' -48l14 -9M' + (B[5] + 4) + ' -60l-12 -8M' + B[5] + ' -48l-14 -9', 5, d) : '';
    s += rostro(t, B === CUERPOS[4] ? -4 : 1, B[1], B[6], c, o.mira || 0, { uno: un, nariz: t.azar() < .5 ? 0 : 1, sinCejas: t.azar() < .25 });
    if (o.gorro) s += g(0, y + 44, gorro(t, o.gorro, uno(t, ROPA)));
    s += g(B[2], B[3], br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, c, c)) : brazo(t, br, c, c));
    return sombra(pose === 'salta' ? 42 : 62) + g(0, pose === 'salta' ? -32 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }
  function sombra(w) { return p('M' + r(-w * 1.05) + ' 4L' + r(-w * .5) + ' -5L' + r(w * .7) + ' -4L' + r(w * 1.15) + ' 5L' + r(w * .3) + ' 12L' + r(-w * .6) + ' 11Z', 'rgba(24,12,40,.32)', SIN); }
  function conPatas(t, fig, w, y, c) { return sombra(w + 8) + vivo(t, 'respira', piernas(t, 'parado', 44, r(w * .45), c, uno(t, ['#e4572e', '#2b2450', '#f3b61f'])) + g(-w, y - 34, brazo(t, uno(t, ['cadera', 'cuelga']), c, '#fffff4'), 0, 1) + g(0, -34, fig) + g(w, y - 34, vivo(t, 'saluda', brazo(t, uno(t, ['arriba', 'abre', 'cadera']), c, '#fffff4')))); }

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

  // Cámara chueca y personajes encima del lente
  function estallido(t, x, y, R, c) { var d = '', i, n = 13, a, q; for (i = 0; i < n * 2; i++) { a = i / n * Math.PI; q = R * (i % 2 ? .66 : entre(t, .92, 1.2)); d += (i ? 'L' : 'M') + r(x + Math.cos(a) * q * 1.25) + ' ' + r(y + Math.sin(a) * q); } return p(d + 'Z', c, SIN); }
  function escena(t, c, noc, q) {
    var k = piso(t.azar() * 3), e = t.azar() < .5 ? 1 : -1, X = function (v) { return 800 + e * v; }, o = '<g transform="translate(800 450) rotate(' + r(e * entre(t, 6, 10)) + ') scale(1.34) translate(-800 -500)">' + q.fondo() + '</g>', c1 = uno(t, ROPA), i, d = '', l, y;
    if (k === 0) { // la cara contra la cámara
      o += estallido(t, X(-90), 430, 430, cla(c1, .25)) + estallido(t, X(-90), 430, 350, cla(c1, .62)) + u.en(X(500), 900, 2.1, bicho(t, { pose: 'corre', brazo: 'arriba', mira: 1 }), e * 8, e > 0);
      return o + u.en(X(-90), 1130, 4.5, peque(t, q.con({ pose: 'parado', brazo: 'apunta', mira: .3 })), e * -7, e < 0) + u.en(X(265), 1010, 2.6, bicho(t, { pose: 'parado', brazo: 'cadera', mira: .6 }), e * 6, e > 0);
    }
    if (k === 1) { // persecución
      for (i = 0; i < 16; i++) { y = entre(t, 60, 860); l = entre(t, 160, 520); d += 'M' + r(X(entre(t, 100, 900))) + ' ' + r(y) + 'l' + r(e * l) + ' ' + r(l * .06) + 'l' + r(-e * l) + ' ' + r(entre(t, 3, 12)) + 'Z'; } o += p(d, '#fffff4', SIN + ' opacity=".8"');
      o += u.en(X(320), 985, 3.7, bicho(t, { pose: 'corre', brazo: 'arriba', mira: 1 }), e * -8, e > 0); for (i = 0; i < 5; i++) o += u.en(X(150 + i * 80), 872 + (i % 2) * 22, entre(t, .7, 1.3), F(t, 'M-46 8L-40 -18L-16 -22L-4 -44L22 -32L44 -24L48 6Z', '#fff4dc', .8));
      return o + u.en(X(-215), 900, 2.75, peque(t, q.con({ pose: 'corre', brazo: 'arriba', mira: -.7 })), e * -9, e > 0) + u.en(X(-560), 830, 1.7, (t.azar() < .5 ? peque : bicho)(t, { pose: 'corre', brazo: 'arriba', mira: .6 }), e * -6, e > 0);
    }
    // pandilla mirando para abajo: uno gigante, uno mediano, uno que se cuela
    return o + u.en(X(-330), 1000, 3, bicho(t, { pose: 'parado', brazo: 'cadera', mira: .7 }), e * -5, e < 0) + u.en(X(470), 980, 2.6, peque(t, q.con({ pose: 'parado', brazo: 'cadera', mira: .6 })), e * 6, e > 0) + u.en(X(110), 1080, 3.9, (t.azar() < .6 ? bicho : peque)(t, q.con({ pose: 'parado', brazo: 'abre', mira: .1 })), e * 3, e > 0) + u.en(X(-150), 1010, 2, peque(t, q.con({ pose: 'salta', brazo: 'arriba', mira: .5 })), e * -10, e < 0);
  }

  L.agrega('noventa', {
    escena: escena,
    tinta: INK, grosor: 5.5, rostro: rostro, peque: peque, bicho: bicho, conPatas: conPatas, sombraPiso: sombra,
    cel: function (t, c) { var k = 'c' + c; if (!t.defs[k]) { var n = t.pre + t.nd++, m = 'offset=".7" stop-color="'; t.defs[k] = [n, '<linearGradient id="' + n + '" x1="0" y1=".1" x2="1" y2=".42"><stop ' + m + c + '"/><stop ' + m + osc(c, .24) + '"/></linearGradient>']; } return 'url(#' + t.defs[k][0] + ')'; },
    grad: function (t, l) { pila = l; return this(t, l); },
    tela: function (t) { return lavado(t, pila); },
    linea: function (c, w, s) { return '<g stroke="' + osc(c, .3) + '" stroke-width="' + r1(w * .7) + '">' + s + '</g>'; },
    tvCielo: function (t, c, noc, nubes) {
      var x = t.sol = entre(t, 380, 1220), y = entre(t, 225, 285), a = noc ? [osc(c[0], .4), c[0], mezcla(c[1], '#d9a0c0', .25)] : [mezcla(c[0], u.rgb(c[0])[0] > u.rgb(c[0])[2] ? '#c2367a' : '#1f8fb8', .5), c[0], cla(c[1], .4)], o = lavado(t, [[0, a[0]], [.45, a[1]], [1, a[2]]]), i, l, d = '';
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
