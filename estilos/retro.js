/* Loudcover, estilo "retro": cómic antiguo impreso.
   Pincel negro grueso, sombras en bloque, tramas de puntos y pocos colores sobre papel amarillento.
   Se carga después de loudcover.js y se usa con data-estilo="retro". */
(function (L) {
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo, piso = u.piso;
  var INK = '#3A2A28', PAPEL = '#F6E9C6', ROJO = '#D6382B', AMA = '#F3C233', AZUL = '#2A66A8', CELE = '#8CC5CF', NAVY = '#34487A', VERDE = '#3E8F66', CARNE = '#F2B98D', CAFE = '#9A5B36';
  // Toda la página usa solo estas tintas
  var TINTAS = [INK, PAPEL, ROJO, AMA, AZUL, CELE, NAVY, VERDE, CARNE, CAFE, '#A9CC8E', '#EE8F4E', '#F0A6A0', '#C98A5C'], memo = {};
  function tinta(c) { if (memo[c]) return memo[c]; var a = u.rgb(c), m = 1e9, q; TINTAS.forEach(function (k) { var b = u.rgb(k), x = (a[0] + b[0]) / 2, R = a[0] - b[0], G = a[1] - b[1], B = a[2] - b[2], d = (2 + x / 256) * R * R + 4 * G * G + (3 - x / 256) * B * B; if (d < m) { m = d; q = k; } }); return (memo[c] = q); }
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  // Trama de puntos en diagonal: paso y radio dan qué tan oscura se ve
  function trama(t, c, paso, R) { return def(t, 'd' + c + paso + '-' + R, function (n) { var a = '<circle cx="'; return '<pattern id="' + n + '" width="' + paso + '" height="' + paso + '" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' + a + paso / 2 + '" cy="' + paso / 2 + '" r="' + R + '" fill="' + c + '" stroke="none"/></pattern>'; }); }
  var oscura = {}; oscura[ROJO] = '#7E1420'; oscura[AMA] = '#D9662B'; oscura[CARNE] = '#D2573C'; oscura[PAPEL] = '#7FA9B5'; oscura[CAFE] = '#4A2318'; oscura['#C98A5C'] = '#9A5B36'; oscura['#EE8F4E'] = '#B23A22'; oscura['#F0A6A0'] = '#C8404A'; oscura['#A9CC8E'] = '#3E8F66'; oscura[CELE] = '#2A66A8';
  // Color + media luna negra al borde. La trama se agrega al final, sobre la misma forma
  function cel(t, c) { c = tinta(c); if (c === INK) return INK; t.sombras = t.sombras || {}; var q = def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".34" cy=".3" r=".82"><stop offset=".86" stop-color="' + c + '"/><stop offset=".86" stop-color="' + (c === PAPEL ? '#B9CFC8' : oscura[c] || NAVY) + '"/></radialGradient>'; }); t.sombras[q] = c; return q; }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  function palo(d, w, c) { return lin(d, w + 13, INK) + lin(d, w, c); }

  var MANO = 'M-9 -9L6 -12Q14 -24 20 -20Q22 -16 15 -8L36 -9Q40 -4 35 0L37 1Q40 6 34 8Q34 14 26 14L6 13L-9 9Z', DEDO = 'M-9 -9L6 -13Q14 -16 18 -9L42 -9Q46 -4 42 0L20 2Q22 8 17 10Q16 16 8 14L-9 9Z', PUNO = 'M-10 -10Q8 -18 18 -8Q24 2 16 10Q4 18 -10 10Z';
  function brazo(t, pose, c, m, w) { // c: manga, m: piel o guante
    var A = { arriba: ['M0 0Q34 14 40 -42', 41, -50, -78, MANO], cadera: ['M0 0Q54 12 14 46', 12, 46, 150, PUNO], cuelga: ['M0 0Q22 26 14 60', 13, 66, 88, PUNO], abre: ['M0 0Q26 30 62 4', 67, 0, -28, MANO], apunta: ['M0 0Q28 20 64 -10', 69, -14, -18, DEDO] }[pose];
    return palo(A[0], w || 17, c) + g(A[1], A[2], P(t, A[4], m), A[3]);
  }
  function piernas(t, pose, h, sep, c, zap) {
    var a = pose === 'corre' ? ['M' + -sep + ' ' + -h + 'Q' + (-sep - 6) + ' -30 ' + (-sep - 42) + ' -30', -sep - 48, -26, 64] : pose === 'salta' ? ['M' + -sep + ' ' + -h + 'Q' + (-sep - 38) + ' ' + (-h + 10) + ' ' + (-sep - 22) + ' -18', -sep - 22, -9, 24] : ['M' + -sep + ' ' + -h + 'L' + (-sep - 5) + ' -10', -sep - 6, -3, 0],
      b = pose === 'corre' ? ['M' + sep + ' ' + -h + 'Q' + (sep + 46) + ' ' + (-h + 4) + ' ' + (sep + 34) + ' -10', sep + 34, -3, -8] : pose === 'salta' ? ['M' + sep + ' ' + -h + 'Q' + (sep + 42) + ' ' + (-h + 8) + ' ' + (sep + 28) + ' -20', sep + 28, -11, -12] : ['M' + sep + ' ' + -h + 'L' + (sep + 5) + ' -10', sep + 5, -3, 0];
    return [a, b].map(function (l) { return palo(l[0], 16, c) + g(l[1], l[2], P(t, 'M-13 3V-10Q0 -17 10 -9Q34 -8 35 3Z', zap), l[3]); }).join('');
  }

  // Cara de caricatura: ojos chicos con párpado pesado, cejas gordas, narizota y surcos de tinta
  function rostro(t, x, y, s, piel, mira, o) {
    o = o || {}; var k = o.gesto === undefined ? piso(t.azar() * 5) : o.gesto, i, ex, e = '', c = '', b, f = o.dama, sp = 1.35;
    if (o.uno) return u.en(x, y, s, OV(0, 0, 27, 24, PAPEL) + OV(mira * 9, 1, 11, 12, INK, SIN) + OV(mira * 9 + 4, -4, 3.5, 3.5, PAPEL, SIN) + lin('M-30 -4Q0 -34 30 -4', 9) + lin('M-24 -34Q0 -46 26 -30', 8) + g(0, 36, boca(t, k, false)));
    for (i = -1; i < 2; i += 2) {
      ex = i * 17; e += OV(ex, 0, 13.5, 15.5, PAPEL, ' stroke-width="4"') + OV(ex + mira * 3.4, 1, 8, 9.5, INK, SIN) + OV(ex + mira * 3.4 + 2.6, -3, 3, 3, PAPEL, SIN) + (f ? lin('M' + (ex + i * 11) + ' -10l' + 8 * i + ' -7M' + (ex + i * 14) + ' -3l' + 8 * i + ' -4', 4) : '');
      c += 'M' + (ex - 10) + ' -25Q' + ex + ' ' + (k === 2 || (k === 4 && i > 0) ? -38 : -33) + ' ' + (ex + 10) + ' -25';
    }
    e = vivo(t, 'ojo', e) + (o.sinCejas ? '' : lin(c, 4.5, o.ceja));
    if (o.nariz !== 0) e += f ? lin('M0 17q5 3 8 0', 4) : P(t, uno(t, ['M-7 17Q-10 8 1 9Q14 8 12 19Q8 28 0 27Q-7 26 -7 17Z', 'M-6 12Q14 10 19 20Q14 29 -5 26Z', 'M-12 19Q-10 10 1 10Q14 10 13 20Q8 28 0 27Q-11 27 -12 19Z']), piel, ' stroke-width="4"');
    b = o.boca === 0 ? '' : g(0, f ? 30 : 38, f ? '<g transform="scale(.62)">' + boca(t, k, f) + '</g>' : '<g transform="scale(.8)">' + boca(t, k, f) + '</g>');
    return u.en(x, y, s, (f || o.nariz === 0 ? '' : OV(-30, 20, 9, 6, '#F0A6A0', SIN) + OV(30, 20, 9, 6, '#F0A6A0', SIN)) + b + e);
  }
  function boca(t, k, f) {
    var L1 = f ? ROJO : INK;
    if (k === 0) return p('M-27 -5Q0 7 28 -7Q24 19 1 20Q-22 19 -27 -5Z', PAPEL, f ? ' stroke="' + ROJO + '" stroke-width="7"' : ' stroke-width="5"');
    if (k === 1) return lin('M-20 0Q2 15 22 -2', f ? 8 : 6, L1);
    if (k === 2) return OV(0, 7, 11, 14, '#7E1420', f ? ' stroke="' + ROJO + '" stroke-width="7"' : ' stroke-width="5"') + p('M-7 1Q0 -4 7 1Z', PAPEL, SIN);
    if (k === 3) return p('M-25 -5L27 -8Q24 26 2 26Q-22 24 -25 -5Z', '#7E1420', f ? ' stroke="' + ROJO + '" stroke-width="7"' : ' stroke-width="5"') + p('M-21 -3L23 -6L20 4L-18 6Z', PAPEL, SIN) + p('M-10 21Q3 9 15 19Q3 28 -10 21Z', ROJO, SIN);
    return lin('M-18 6Q6 12 25 -7', f ? 8 : 7, L1);
  }

  var TIPOS = [
    { // detective
      pelo: function (t, c) { return P(t, 'M-41 -20Q-46 14 -36 24L-34 -14Z', c); }, sobre: function (t) { var k = uno(t, [CAFE, AZUL, VERDE]); return P(t, 'M-38 -36Q-42 -88 -20 -86Q0 -72 20 -88Q42 -88 38 -36Z', k) + p('M-39 -36Q0 -24 39 -36L39 -50Q0 -38 -39 -50Z', INK) + P(t, 'M-66 -40Q-30 -18 4 -20Q48 -22 72 -44Q56 -6 4 -8Q-48 -10 -66 -40Z', k); },
      traje: function (t, c) { return P(t, 'M-36 -118Q0 -130 36 -118L42 -28Q20 -16 0 -30Q-20 -16 -42 -28Z', c) + p('M-13 -122L0 -84L13 -122Z', PAPEL) + p('M-5 -112h10l-2 7l5 18l-8 9l-8 -9l5 -18Z', ROJO, ' stroke-width="4"') + lin('M-18 -120L-22 -98L-4 -72L0 -30M18 -120L22 -98L4 -72M-40 -58Q0 -48 40 -58', 6) + OV(10, -44, 3, 3, INK) + OV(10, -64, 3, 3, INK); }, ropa: [AMA, CAFE, '#EE8F4E'], pant: NAVY
    }, { // dama
      dama: 1, detras: function (t, c) { return P(t, 'M-44 -46Q-20 -80 26 -66Q66 -52 54 -8Q74 14 50 36Q34 52 18 40L-22 42Q-56 48 -54 18Q-70 -8 -44 -46Z', c); }, pelo: function (t, c) { return P(t, 'M-42 0Q-58 -48 -16 -64Q34 -76 46 -32Q50 -10 40 2Q40 -24 16 -38Q-6 -16 -32 -22Q-40 -12 -42 0Z', c) + lin('M-26 -44Q0 -58 26 -44M-34 -34q6 -8 14 -10', 4, '#5A6EA0'); },
      traje: function (t, c) { return P(t, 'M-22 -72Q0 -64 22 -72Q54 -46 60 -24Q0 -4 -60 -24Q-54 -46 -22 -72Z', c) + P(t, 'M-26 -116Q-14 -106 0 -108Q14 -106 26 -116L22 -70Q0 -62 -22 -70Z', c) + u.lunares(PAPEL, [[-34, -30, 6], [-14, -44, 6], [6, -28, 6], [26, -44, 6], [40, -28, 6], [-12, -94, 5], [10, -84, 5]]) + lin('M-22 -71Q0 -63 22 -71', 10, INK); }, ropa: [ROJO, AZUL, VERDE], pant: CARNE, desnudo: 1
    }, { // héroe
      detras: function (t) { return ''; }, capa: 1, pelo: function (t, c) { return P(t, 'M-42 -8Q-52 -62 0 -66Q54 -64 42 -8Q38 -30 26 -38Q14 -26 2 -38Q-14 -26 -26 -36Q-38 -28 -42 -8Z', c); }, antifaz: 1,
      traje: function (t, c) { return P(t, 'M-46 -120Q0 -134 46 -120Q46 -84 24 -54H-24Q-46 -84 -46 -120Z', c) + p('M-27 -64Q0 -54 27 -64V-50Q0 -40 -27 -50Z', PAPEL) + p('M-46 -120Q0 -134 46 -120L40 -96L0 -74L-40 -96Z', PAPEL) + g(0, -98, OV(0, 0, 15, 15, AMA, ' stroke-width="5"') + p(u.estrellita(10, 4.5, 5), INK, SIN)); }, ropa: [VERDE, '#EE8F4E', CELE], pant: null, quijada: 1
    }, { // profesor
      pelo: function (t) { return P(t, u.esponja(t, -44, -8, 17, 20, 7), PAPEL) + P(t, u.esponja(t, 44, -8, 17, 20, 7), PAPEL) + lin('M-8 -56q4 -14 12 -12M4 -57q6 -12 14 -8', 5); }, lentes: 1, bigote: 1,
      traje: function (t, c) { return P(t, 'M-32 -118Q0 -130 32 -118L42 -14Q22 -6 2 -14L0 -60L-2 -14Q-22 -6 -42 -14Z', PAPEL) + p('M-12 -122L0 -76L12 -122Z', c) + lin('M-16 -120L-22 -98L-2 -64M16 -120L22 -98L2 -64M16 -56h16v14h-16', 5); }, ropa: [ROJO, VERDE, AZUL], pant: NAVY, manga: PAPEL
    }
  ];
  function peque(t, o) {
    var T = TIPOS[o.casco ? 2 : piso(t.azar() * TIPOS.length)], f = T.dama, piel = uno(t, [CARNE, CARNE, '#C98A5C', CARNE]), pelo = uno(t, f ? [INK, ROJO, AMA, CAFE] : [INK, INK, CAFE, ROJO]), c = uno(t, T.ropa), pose = o.pose || uno(t, ['parado', 'parado', 'parado', 'corre', 'salta']), manga = f && !o.abrigo ? piel : T.manga || c, m = o.abrigo ? ROJO : T.capa ? PAPEL : piel, w = f ? 11 : 17, sh = f ? 24 : T.capa ? 42 : 34;
    var br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'apunta', 'cuelga']), bl = uno(t, ['cadera', 'cuelga', 'cadera']), cab = f ? 'M-38 -44Q0 -60 38 -44Q46 0 25 42Q0 62 -25 42Q-46 0 -38 -44Z' : T.quijada ? 'M-40 -46Q0 -60 40 -46L43 0L47 38Q30 70 0 68Q-30 70 -47 38L-43 0Z' : 'M-40 -44Q0 -66 40 -44L43 8Q46 38 26 54Q0 70 -26 54Q-46 38 -43 8Z', s = '', q;
    if (T.capa && !o.abrigo) s += vivo(t, 'mece', P(t, 'M-30 -122Q0 -112 30 -122Q58 -70 78 -20Q50 -34 34 -14Q10 -32 -14 -12Q-38 -30 -70 -14Q-54 -70 -30 -122Z', AMA));
    s += (T.detras && !o.casco ? g(0, -172, T.detras(t, pelo)) : '') + piernas(t, pose, f ? 40 : 46, f ? 13 : 15, T.pant === null ? c : T.desnudo ? piel : T.pant, T.capa ? PAPEL : f ? ROJO : INK) + g(-sh, -106, brazo(t, bl, manga, m, w), 0, 1) + T.traje(t, c);
    if (o.abrigo && !o.casco) s += palo('M-26 -118Q0 -102 26 -118', 13, AMA) + palo('M16 -110l8 34', 10, AMA);
    q = P(t, 'M-40 -8Q-56 -14 -52 6Q-50 20 -38 16ZM40 -8Q56 -14 52 6Q50 20 38 16Z', piel) + P(t, cab, piel).replace('/>', ' data-c=""/>') + (T.antifaz && !o.casco && !o.gorro ? p('M-46 -20Q-20 -30 0 -18Q20 -30 46 -20L44 8Q20 20 0 4Q-20 20 -44 8Z', c === ROJO ? NAVY : c) : '') + rostro(t, 0, -2, .92, piel, o.mira || 0, { dama: f, ceja: pelo === AMA ? CAFE : INK, boca: T.bigote ? 0 : 1, sinCejas: T.antifaz && !o.casco && !o.gorro });
    if (T.quijada) q += lin('M0 54v9', 5); if (T.lentes) q += lin('M-34 -4a16 16 0 1 0 32 0a16 16 0 1 0 -32 0ZM2 -4a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z', 3.4); if (T.bigote) q += P(t, 'M0 26Q-16 18 -32 36Q-16 46 0 36Q16 46 32 36Q16 18 0 26Z', PAPEL) + lin('M-9 47Q0 53 10 46', 5);
    q += o.gorro === 'sombrero' ? T.pelo(t, pelo) + TIPOS[0].sobre(t) : o.gorro ? P(t, 'M-42 -22Q-46 -78 0 -80T42 -22Z', ROJO) + palo('M-42 -24Q0 -36 42 -24', 11, PAPEL) + P(t, u.esponja(t, 0, -84, 14, 13, 7), PAPEL) : T.pelo(t, pelo) + (T.sobre ? T.sobre(t) : '');
    if (o.casco) q += OV(0, -4, 74, 76, 'none') + lin('M-50 -36Q-38 -58 -14 -66', 9, PAPEL) + palo('M-40 64Q0 80 40 64', 11, AMA);
    s += g(0, -172, vivo(t, 'cabecea', q)) + g(sh, -106, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, manga, m, w)) : brazo(t, br, manga, m, w));
    return sombra(pose === 'salta' ? 38 : 54) + g(0, pose === 'salta' ? -32 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }

  // Robot de lata, marciano cabezón o monstruo peludo
  function bicho(t, o) {
    var k = o.cuerpo !== undefined ? 2 : piso(t.azar() * 3), pose = k === 0 ? 'parado' : o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), br = o.brazo || uno(t, ['arriba', 'abre', 'apunta', 'cadera']), c, s, sh, y, w, d, i, m;
    if (k === 0) { // robot
      c = uno(t, [CELE, ROJO, AMA]); m = c === ROJO ? AMA : ROJO; sh = 42; y = -112; w = 11;
      s = [-1, 1].map(function (q) { return palo('M' + 18 * q + ' -46V-14', 13, PAPEL) + lin('M' + (18 * q - 8) + ' -36h16M' + (18 * q - 8) + ' -26h16', 4) + P(t, 'M' + (18 * q - 17) + ' 3V-12Q' + (18 * q) + ' -24 ' + (18 * q + 19) + ' -12V3Z', m); }).join('') + g(-sh, y, brazo(t, 'cuelga', PAPEL, m, w), 0, 1) + P(t, 'M-42 -128H42L36 -44H-36Z', c) + p('M-24 -112H24V-84H-24Z', PAPEL) + lin('M-16 -92q8 -18 16 -4t16 -8', 4, ROJO) + OV(-16, -66, 6, 6, AMA) + OV(2, -66, 6, 6, ROJO) + OV(20, -66, 6, 6, CELE) + lin('M-14 -132V-140M14 -132V-140', 16);
      s += g(0, -176, vivo(t, 'cabecea', lin('M0 -38V-58', 6) + vivo(t, 'titila', P(t, 'M0 -70a9 9 0 1 1 -.1 0Z', ROJO)) + P(t, 'M-52 -14h-10v24h10ZM52 -14h10v24h-10Z', m) + P(t, 'M-50 -28Q-50 -40 -38 -40H38Q50 -40 50 -28L46 36H-46Z', c) + OV(-20, -10, 17, 17, PAPEL) + OV(20, -10, 17, 17, PAPEL) + vivo(t, 'ojo', OV(-20 + 4 * (o.mira || 0), -9, 9.5, 10, INK, SIN) + OV(20 + 4 * (o.mira || 0), -9, 9.5, 10, INK, SIN) + OV(-17 + 4 * (o.mira || 0), -13, 3.2, 3.2, PAPEL, SIN) + OV(23 + 4 * (o.mira || 0), -13, 3.2, 3.2, PAPEL, SIN)) + lin('M-17 17Q0 30 17 17', 5)));
      c = PAPEL;
    } else if (k === 1) { // marciano
      c = uno(t, [VERDE, '#A9CC8E', '#F0A6A0']); m = c; d = uno(t, [ROJO, AMA, NAVY]); sh = 24; y = -96; w = 11;
      s = piernas(t, pose, 40, 11, d, INK) + g(-sh, y, brazo(t, 'cuelga', d, c, w), 0, 1) + P(t, 'M-24 -108Q0 -116 24 -108L30 -36Q0 -26 -30 -36Z', d) + lin('M-28 -56Q0 -46 28 -56', 9, d === AMA ? ROJO : AMA) + p('M-30 -108Q0 -84 30 -108L20 -124H-20Z', PAPEL);
      s += g(0, -176, vivo(t, 'cabecea', lin('M-24 -60Q-30 -86 -46 -92M24 -60Q30 -86 46 -92', 5) + OV(-48, -94, 9, 9, AMA) + OV(48, -94, 9, 9, AMA) + P(t, 'M-62 -14Q-62 -70 0 -70T62 -14Q62 46 0 50Q-62 46 -62 -14Z', c).replace('/>', ' data-c=""/>') + '' + vivo(t, 'ojo', OV(-25, -8, 18, 21, PAPEL, ' stroke-width="5"') + OV(25, -8, 18, 21, PAPEL, ' stroke-width="5"') + OV(-22, -6, 11, 13, INK, SIN) + OV(28, -6, 11, 13, INK, SIN) + OV(-18, -11, 4, 4, PAPEL, SIN) + OV(32, -11, 4, 4, PAPEL, SIN) + OV(-43, 17, 9, 6, '#F0A6A0', SIN) + OV(43, 17, 9, 6, '#F0A6A0', SIN)) + g(0, 24, '<g transform="scale(.62)">' + boca(t, uno(t, [1, 1, 3, 4]), false) + '</g>')));
      c = d;
    } else { // monstruo peludo
      c = tinta(o.color || uno(t, [ROJO, VERDE, AZUL, AMA, '#EE8F4E'])); if (c === PAPEL || c === CARNE) c = CELE; m = c; sh = 60; y = -112; w = 18; d = 'M-60 -50'; var B = [[-72, -92], [-62, -140], [-48, -176], [-20, -196], [10, -198], [40, -184], [60, -150], [72, -108], [68, -64], [46, -40], [14, -34], [-20, -34], [-50, -40]], a = [-60, -50];
      B.forEach(function (q) { var n = 2, j, X, Y, l = Math.sqrt((q[0] - a[0]) * (q[0] - a[0]) + (q[1] - a[1]) * (q[1] - a[1])); for (j = 1; j <= n; j++) { X = a[0] + (q[0] - a[0]) * (j - .4) / n + (q[1] - a[1]) / l * 11; Y = a[1] + (q[1] - a[1]) * (j - .4) / n - (q[0] - a[0]) / l * 11; d += 'L' + r(X) + ' ' + r(Y) + 'L' + r(a[0] + (q[0] - a[0]) * j / n) + ' ' + r(a[1] + (q[1] - a[1]) * j / n); } a = q; });
      s = piernas(t, pose, 48, 26, c, c) + g(-sh, y, brazo(t, uno(t, ['cadera', 'cuelga']), c, c, w), 0, 1) + P(t, 'M-42 -166Q-74 -176 -70 -216Q-50 -196 -24 -190ZM42 -166Q74 -176 70 -216Q50 -196 24 -190Z', PAPEL) + P(t, d + 'Z', c) + OV(0, -68, 34, 24, c === AMA || c === '#EE8F4E' ? PAPEL : AMA, SIN) + lin('M-46 -84l8 8M-50 -70l8 8M48 -86l-8 8M52 -72l-8 8', 5) + rostro(t, 0, -136, 1.12, c, o.mira || 0, { uno: t.azar() < .5, nariz: 0 });
      if (o.gorro) s += '';
    }
    s += g(sh, y, br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, c, m, w)) : brazo(t, br, c, m, w));
    return sombra(pose === 'salta' ? 42 : 60) + g(0, pose === 'salta' ? -32 : 0, vivo(t, pose === 'salta' ? 'flota' : 'respira', s));
  }
  function sombra(w) { return OV(6, 3, w * 1.1, 9, NAVY, SIN + ' opacity=".45"'); }
  function conPatas(t, fig, w, y, c) { c = tinta(c); return sombra(w + 6) + vivo(t, 'respira', piernas(t, 'parado', 44, r(w * .45), c, ROJO) + g(-w, y - 34, brazo(t, uno(t, ['cadera', 'cuelga']), c, PAPEL, 10), 0, 1) + g(0, -34, fig) + g(w, y - 34, vivo(t, 'saluda', brazo(t, uno(t, ['arriba', 'abre', 'cadera']), c, PAPEL, 10)))); }

  // Línea de pincel que engorda y adelgaza
  function pincel(t, y, k, w) { var a = [], b = [], x, q; for (x = -160; x <= W + 240; x += 80) { q = t.ruido(x / 170 + 9, k * 6.1) * w; a.push([x, y(x) - q * .5]); b.push([x, y(x) + q * .5 + 2]); } return p(u.curva(a) + 'L' + u.curva(b.reverse()).slice(1) + 'Z', INK, SIN); }
  function franjas(t, c, y0, y1, n, baja) { var o = '', i, h = (y1 - y0) / n; for (i = 0; i < n; i++) o += p('M0 ' + r(y0 + i * h) + 'H' + W + 'V' + r(y0 + (i + 1) * h + .5) + 'H0Z', trama(t, c, 15, r1(1.2 + 6 * (baja ? (i + 1) / n : 1 - i / n))), SIN); return o; }
  function burbuja(t, x, y, w, c, som) { var d = u.cumulo(t, x, y, w, w * .55), i, a = ''; for (i = 0; i < 4; i++) a += 'M' + r(x - w * .5 + i * w * .3) + ' ' + r(y - w * .1) + 'q' + r(w * .1) + ' ' + r(-w * .12) + ' ' + r(w * .2) + ' 0'; return g(5, 8, p(d, INK)) + p(d, c, ' stroke-width="6"') + p(u.cumulo(t, x + w * .1, y - 4, w * .8, w * .2), trama(t, som, 12, 3.2), SIN) + lin(a, 4); }
  var pila = [];

  // Página de cómic: una viñeta grande con el paisaje y dos chicas con los personajes de cerca
  function vineta(t, d, s) { return '<g clip-path="' + def(t, 'v' + d, function (n) { return '<clipPath id="' + n + '"><path d="' + d + '"/></clipPath>'; }) + '">' + s + '</g>' + p(d, 'none', ' stroke-width="11"'); }
  // El paisaje se repite en las tres viñetas, por eso va quieto: solo se mueven los personajes y las plantas
  function escena(t, c, noc, q) {
    var id = t.pre + 'f', e = t.azar() < .5 ? 1 : -1, X = function (v) { return 800 + e * v; }, F1 = q.frente(780), Y = F1.y, o = p('M0 0h1600v900H0Z', PAPEL, SIN), k = piso(t.azar() * 2), P1 = function (o) { return peque(t, q.con(o)); }, C = function (d) { return e > 0 ? d : d.replace(/(-?\d+) (-?\d+)/g, function (m, a, b) { return 1600 - a + ' ' + b; }); }, us = function (x, y, s) { return '<use href="#' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"/>'; };
    // En un celular se ve el centro: ahí va la viñeta grande
    o += vineta(t, C('M34 32L1132 26L1104 872L30 868Z'), '<g id="' + id + '">' + q.fondo().replace(/ class="lc-[^"]*"/g, '') + '</g>' + F1.suelo() + (k ? u.en(X(-310), Y(X(-310)) + 46, 2.05, bicho(t, { pose: 'parado', brazo: 'arriba', mira: .8 }), 0, e < 0) + u.en(X(90), Y(X(90)) + 56, 1.95, P1({ pose: 'parado', brazo: 'arriba', mira: .8 }), 0, e > 0) : u.en(X(-390), Y(X(-390)) + 46, 1.7, P1({ pose: 'corre', brazo: 'arriba', mira: .7 }), e * 3, e < 0) + u.en(X(-60), Y(X(-60)) + 56, 2.05, bicho(t, { pose: 'corre', brazo: 'arriba', mira: .6 }), e * 4, e < 0) + u.en(X(210), Y(X(210)) + 50, 1.4, P1({ pose: 'salta', brazo: 'arriba', mira: .7 }), 0, e > 0)) + F1.mata());
    o += vineta(t, C('M1168 26L1568 34L1564 424L1154 414Z'), us(e > 0 ? 860 : -200, -36, .58) + u.en(X(565), 400, 1.22, P1({ pose: 'parado', brazo: 'arriba', mira: .8 }), 0, e > 0));
    return o + vineta(t, C('M1152 450L1564 460L1568 866L1138 872Z'), us(e > 0 ? 760 : -120, 390, .6) + u.en(X(552), 848, 1.3, bicho(t, { pose: 'parado', brazo: 'abre', mira: .7 }), 0, e > 0));
  }

  L.agrega('retro', {
    escena: escena,
    tinta: INK, grosor: 5.6, cel: cel, rostro: rostro, peque: peque, bicho: bicho, conPatas: conPatas, sombraPiso: sombra,
    grad: function (t, l) { pila = l; return l[0][1]; },
    linea: function (c, w, s) { return '<g stroke="' + INK + '" stroke-width="5">' + s + '</g>'; },
    tela: function (t) { var a = tinta(pila[0][1]), b = tinta(pila[pila.length - 1][1]), osc = u.luz(a) < .3; return p('M0 0h1600v900H0Z', osc ? NAVY : CELE, SIN) + (osc ? franjas(t, b === NAVY || b === INK ? AZUL : b, 260, 720, 9, true) : franjas(t, AZUL, 0, 520, 10)); },
    tvCielo: function (t, c, noc, nubes) {
      var x = t.sol = entre(t, 380, 1220), y = entre(t, 235, 285), cal = u.rgb(c[0])[0] > u.rgb(c[0])[2], o, i, l, d = '', a;
      o = noc ? p('M0 0h1600v900H0Z', NAVY, SIN) + franjas(t, AZUL, 170, 640, 9, true) : p('M0 0h1600v900H0Z', cal ? AMA : PAPEL, SIN);
      if (!noc) { for (i = 0; i < 20; i++) { a = i / 20 * 6.283; d += 'M' + r(x) + ' ' + r(y) + 'L' + r(x + Math.cos(a) * 1900) + ' ' + r(y + Math.sin(a) * 1900) + 'L' + r(x + Math.cos(a + .157) * 1900) + ' ' + r(y + Math.sin(a + .157) * 1900) + 'Z'; } o += p(d, cal ? '#EE8F4E' : CELE, SIN + ' opacity="' + (cal ? .55 : .6) + '"') + franjas(t, cal ? ROJO : AZUL, 0, 470, 10); }
      else o += u.estrellas(t, 60, 480) + u.chispas(t, 9);
      o += OV(x, y, 96, 96, noc ? AMA : cal ? ROJO : AMA, ' stroke-width="8"') + '<g transform="translate(' + r(x) + ' ' + r(y) + ')">' + p('M34 -90A96 96 0 0 1 -34 90Q66 60 34 -90Z', trama(t, noc || !cal ? '#D9662B' : '#7E1420', 14, 4.4), SIN) + (noc ? OV(-34, -24, 15, 12, '#EE8F4E', ' stroke-width="4"') + OV(-8, 36, 20, 15, '#EE8F4E', ' stroke-width="4"') : '') + '</g>';
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 210) o += vivo(t, 'deriva', burbuja(t, l[i], entre(t, 230, 370), entre(t, 90, 155), noc ? CELE : PAPEL, noc ? NAVY : AZUL)); return o;
    },
    tvNube: function (t, x, y, w) { return burbuja(t, x, y, w, PAPEL, AZUL); },
    tvSuelo: function (t, y, c, k, o) {
      var q = [], x, d, b = tinta(c), i, h, m = '', s; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); d = u.curva(q);
      s = p(d + 'V960H-160Z', b, SIN) + '<g transform="translate(0 46)">' + p(d + 'V960H-160Z', trama(t, oscura[b] || NAVY, 15, 2.6), SIN) + '</g>' + (k === 3 ? '<g transform="translate(0 118)">' + p(d + 'V960H-160Z', trama(t, oscura[b] || NAVY, 15, 5.2), SIN) + '</g>' : '') + pincel(t, y, k, 17);
      for (i = 0; i < 15; i++) { x = t.azar() * W; h = entre(t, 30, 180); m += 'M' + r(x) + ' ' + r(y(x) + h) + 'l' + r(entre(t, 26, 80)) + ' -3l-14 7ZM' + r(x + 18) + ' ' + r(y(x) + h + 11) + 'l' + r(entre(t, 16, 50)) + ' -2l-9 5Z'; } return s + p(m, INK, SIN);
    },
    tvMonte: function (t, w, h, c, nev) {
      var b = tinta(c), a = r(w * entre(t, -.15, .15)), S = 'M' + a + ' ' + -h + 'L' + r(w * .5) + ' ' + r(-h * .45) + 'L' + w + ' 60', f = 'M' + -w + ' 60L' + r(-w * .5) + ' ' + r(-h * .42) + 'L' + r(-w * .34) + ' ' + r(-h * .5) + 'L' + S.slice(1) + 'Z'; if (b === PAPEL || b === INK) b = CELE;
      return p(f, b, ' stroke-width="6"') + p('M' + a + ' ' + -h + 'L' + r(w * .5) + ' ' + r(-h * .45) + 'L' + w + ' 60H' + r(w * .1) + 'L' + r(w * .22) + ' ' + r(-h * .34) + 'L' + r(w * .02) + ' ' + r(-h * .52) + 'Z', trama(t, oscura[b] || NAVY, 13, 4.6), SIN) + p('M' + a + ' ' + -h + 'L' + r(w * .5) + ' ' + r(-h * .45) + 'L' + w + ' 60H' + r(w * .72) + 'L' + r(w * .42) + ' ' + r(-h * .3) + 'L' + r(w * .3) + ' ' + r(-h * .5) + 'Z', INK, SIN) + (nev ? p('M' + a + ' ' + -h + 'L' + r(a - w * .2) + ' ' + r(-h * .7) + 'L' + r(a - w * .08) + ' ' + r(-h * .76) + 'L' + a + ' ' + r(-h * .62) + 'L' + r(a + w * .08) + ' ' + r(-h * .76) + 'L' + r(a + w * .14) + ' ' + r(-h * .82) + 'Z', PAPEL, ' stroke-width="4"') : '');
    },
    tvMesa: function (t, w, h, c) { return this(t, w, h, c).replace(SIN, ' stroke-width="6"'); },
    tvMarco: function (t, c, tipo) { return this(t, INK, tipo); },
    final: function (t, s) {
      // Pasa todo a las tintas de imprenta (las que van en mayúscula ya lo están) y agrega la trama en la sombra
      s = s.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?=")/g, tinta); var k; for (k in t.defs) t.defs[k][1] = t.defs[k][1].replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?=")/g, tinta);
      var clip = def(t, 'clip', function (n) { return '<clipPath id="' + n + '" clipPathUnits="objectBoundingBox"><path clip-rule="evenodd" d="M-.1 -.1H1.1V1.1H-.1ZM-.17 .27A.5 .52 0 1 1 .83 .27A.5 .52 0 1 1 -.17 .27Z"/></clipPath>'; });
      s = s.replace(/<(path|ellipse)[^>]*fill="(url\([^)]*\))"[^>]*\/>/g, function (m, e, q) { var c = t.sombras && t.sombras[q]; if (!c || m.indexOf('data-c') > 0 || (e === 'ellipse' && +/rx="([\d.]+)/.exec(m)[1] < 15) || (e === 'path' && m.length < 95)) return m; return m + m.replace(q, trama(t, oscura[c] || NAVY, 9, 2.5)).replace(/ stroke(-width)?="[^"]*"/g, '').replace('/>', ' stroke="none" clip-path="' + clip + '"/>'); });
      // Papel viejo: motas y un velo amarillo
      var d = '', i; for (i = 0; i < 90; i++) d += 'M' + r(t.azar() * W) + ' ' + r(t.azar() * H) + 'h' + uno(t, [2, 3, 5]) + 'v' + uno(t, [2, 3]) + 'h-3Z'; return s + p(d, PAPEL, SIN + ' opacity=".55"') + p('M0 0h1600v900H0Z', '#E8B860', SIN + ' opacity=".1"');
    }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
