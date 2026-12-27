/* Loudcover: portadas SVG al azar, sin dependencias. Licencia MIT, (c) 2026 DenilsonLab.
   Uso:  <div data-loudcover style="height:60vh"></div> y, justo después, este archivo como script.
   Opcional en el div: data-figura="olas" data-semilla="7" data-paleta="2"
   data-figura también acepta "caricatura" (un paisaje al azar) y "abstracta" (una trama al azar).
   En las caricaturas, data-paleta es el ambiente: 0 día, 1 atardecer, 2 noche, 3 caramelo.
   data-estilo cambia cómo se dibuja la caricatura: tele (el normal), contorno, plano, comic, lapiz, pizarra, recorte, duotono o azar.
   Hay más estilos en archivos aparte, dentro de estilos/: noventa, retro, chibi, vinilo, gotico y editorial.
   data-animar le da movimiento.
   Desde código (también en Node): loudcover({ figura, semilla, paleta, estilo, animar }) devuelve el SVG como texto. */
(function (raiz) {
  var W = 1600, H = 900, PALETAS = [
    ['#0b3c49', '#16697a', '#489fb5', '#f2c14e', '#f78154'],
    ['#f4d6cc', '#f25c54', '#f7b267', '#2b4162', '#5b8e9b'],
    ['#1d3557', '#457b9d', '#a8dadc', '#f1faee', '#e63946'],
    ['#ffd23f', '#ee4266', '#3bceac', '#0ead69', '#540d6e'],
    ['#264653', '#2a9d8f', '#8ab17d', '#e9c46a', '#e76f51'],
    ['#cfe8ef', '#7fb7be', '#d3f3ee', '#dacc3e', '#bc2c1a'],
    ['#3d1e40', '#7a306c', '#d1495b', '#edae49', '#66a182'],
    ['#e3e7d3', '#8a9b68', '#386641', '#bc4749', '#f2b950']
  ];
  var r = Math.round, piso = Math.floor;

  function herramientas(s) {
    var a = s * 7919 | 0;
    function azar() { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function h(x, y) { var n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
    // Ruido suave de 0 a 1
    function ruido(x, y) { var i = piso(x), j = piso(y), u = x - i, v = y - j; u *= u * (3 - 2 * u); v *= v * (3 - 2 * v); var p = h(i, j), q = h(i, j + 1); p += (h(i + 1, j) - p) * u; q += (h(i + 1, j + 1) - q) * u; return p + (q - p) * v; }
    return { azar: azar, ruido: ruido, h: h };
  }
  // Une puntos con curvas que pasan por los puntos medios
  function curva(p, cerrada) {
    var n = p.length, d, i, a, b;
    if (cerrada) { a = p[n - 1]; d = 'M' + r((a[0] + p[0][0]) / 2) + ' ' + r((a[1] + p[0][1]) / 2); } else d = 'M' + r(p[0][0]) + ' ' + r(p[0][1]);
    for (i = cerrada ? 0 : 1; i < (cerrada ? n : n - 1); i++) { a = p[i]; b = p[(i + 1) % n]; d += 'Q' + r(a[0]) + ' ' + r(a[1]) + ' ' + r((a[0] + b[0]) / 2) + ' ' + r((a[1] + b[1]) / 2); }
    return cerrada ? d + 'Z' : d;
  }
  function mancha(d, c) { return '<path fill="' + c + '" d="' + d + '"/>'; }
  function trazo(d, c, w) { return '<path fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" d="' + d + '"/>'; }

  var FIGURAS = {
    // Capas de papel recortado: curvas de nivel del ruido
    papel: function (t, c) {
      var P = 50, X = W / P + 3, Y = H / P + 3, v = [], i, j, k, o = '', e = 2.6 + t.azar() * 1.6;
      for (j = 0; j < Y; j++) for (i = 0; i < X; i++) v.push(!i || !j || i > X - 2 || j > Y - 2 ? -1 : t.ruido(i * P / W * e * 1.8, j * P / W * e * 1.8) * .75 + t.ruido(i * P / W * e * 4 + 50, j * P / W * e * 4) * .25);
      // Lados: 0 arriba, 1 derecha, 2 abajo, 3 izquierda. Pares salida-llegada para cada caso.
      var T = [[], [2, 3], [1, 2], [1, 3], [0, 1], [0, 1, 2, 3], [0, 2], [0, 3], [3, 0], [2, 0], [3, 0, 1, 2], [1, 0], [3, 1], [2, 1], [3, 2], []];
      for (k = 0; k < 5; k++) {
        var n = .27 + k * .11, sig = {}, pt = {}, d = '';
        for (j = 0; j < Y - 1; j++) for (i = 0; i < X - 1; i++) {
          var q = j * X + i, a = v[q], b = v[q + 1], f = v[q + X + 1], g = v[q + X], s = T[(a > n) * 8 + (b > n) * 4 + (f > n) * 2 + (g > n) * 1];
          var id = [q * 2, q * 2 + 3, (q + X) * 2, q * 2 + 1], x = (i - 1) * P, y = (j - 1) * P;
          var xy = [[x + P * (n - a) / (b - a), y], [x + P, y + P * (n - b) / (f - b)], [x + P * (n - g) / (f - g), y + P], [x, y + P * (n - a) / (g - a)]];
          for (var m = 0; m < s.length; m += 2) { sig[id[s[m]]] = id[s[m + 1]]; pt[id[s[m]]] = xy[s[m]]; }
        }
        for (var z in sig) { if (sig[z] === undefined) continue; var l = [], w = z; while (sig[w] !== undefined) { l.push(pt[w]); var u = sig[w]; sig[w] = undefined; w = u; } if (l.length > 3) d += curva(l, true); }
        if (d) o += '<g fill-rule="evenodd"><path transform="translate(7 11)" opacity=".22" d="' + d + '"/>' + mancha(d, c[(k + 1) % 5]) + '</g>';
      }
      return o;
    },
    // Bandas ondulantes y un disco
    olas: function (t, c) {
      var n = 9, o = '<circle cx="' + r(250 + t.azar() * 1100) + '" cy="' + r(190 + t.azar() * 130) + '" r="' + r(90 + t.azar() * 90) + '" fill="' + c[3] + '"/>', k, x;
      for (k = 0; k < n; k++) { var p = [], y = 230 + k * 76; for (x = -160; x <= W + 240; x += 80) p.push([x, y + (t.ruido(x / 330 + k * 9, k * 3.3) - .5) * (330 - k * 14)]); o += mancha(curva(p) + 'V' + (H + 50) + 'H-160Z', c[[1, 2, 4, 1, 3, 2, 4, 1, 0][k]]); }
      return o;
    },
    // Trazos que siguen la dirección del ruido
    corrientes: function (t, c) {
      var d = ['', '', '', ''], a = t.azar() * 6.3, i, k;
      for (i = 0; i < 150; i++) { var x = (i % 15 + t.azar()) / 15 * 1900 - 250, y = (piso(i / 15) + t.azar()) / 10 * 1100 - 100, p = []; for (k = 0; k < 11; k++) { p.push([x, y]); var g = a + t.ruido(x / 620 + 9, y / 620 + 9) * 6.5; x += Math.cos(g) * 46; y += Math.sin(g) * 46; } d[i * 7 % 4] += curva(p); }
      return d.map(function (s, i) { return trazo(s, c[i + 1], [26, 15, 30, 9][i]); }).join('');
    },
    // Triángulos teñidos por el ruido
    mosaico: function (t, c) {
      var P = 100, p = [], d = ['', '', '', '', ''], i, j;
      for (j = 0; j < 12; j++) for (i = 0; i < 19; i++) p.push([r((i - 1 + (t.azar() - .5) * .75) * P), r((j - 1 + (t.azar() - .5) * .75) * P)]);
      function tri(a, b, e) { var n = t.ruido((a[0] + b[0] + e[0]) / 1500, (a[1] + b[1] + e[1]) / 1500) * 1.5 - .25 + (t.azar() - .5) * .3; d[Math.max(0, Math.min(4, piso(n * 5)))] += 'M' + a.join(' ') + 'L' + b.join(' ') + ' ' + e.join(' ') + 'Z'; }
      for (j = 0; j < 11; j++) for (i = 0; i < 18; i++) { var q = j * 19 + i, a = p[q], b = p[q + 1], e = p[q + 20], f = p[q + 19]; if (t.azar() < .5) { tri(a, b, e); tri(a, e, f); } else { tri(a, b, f); tri(b, e, f); } }
      return d.map(function (s, i) { return '<path fill="' + c[i] + '" stroke="' + c[i] + '" d="' + s + '"/>'; }).join('');
    },
    // Baldosas geométricas
    azulejos: function (t, c) {
      var L = 100, R = 50, F = ['', '', '', '', ''], G = ['', '', '', '', ''], i, j;
      for (j = 0; j < 6; j++) for (i = 0; i < 10; i++) {
        var x = i * L, y = j * L, f = piso(t.ruido(i / 2.3, j / 2.3) * 4.99), g = (f + 1 + piso(t.azar() * 4)) % 5, k = piso(t.azar() * 5), v = t.azar() < .5, m = y + R, n = x + R;
        F[f] += 'M' + x + ' ' + y + 'h100v100h-100Z';
        G[g] += k == 0 ? 'M' + x + ' ' + (v ? y : y + L) + 'h100A100 100 0 0 ' + (v ? 1 : 0) + ' ' + x + ' ' + (v ? y + L : y) + 'Z'
          : k == 1 ? 'M' + x + ' ' + m + 'a50 50 0 0 1 100 0a50 50 0 0 1 -100 0Z'
          : k == 2 ? (v ? 'M' + x + ' ' + y + 'A100 100 0 0 1 ' + (x + L) + ' ' + (y + L) + 'A100 100 0 0 1 ' + x + ' ' + y + 'Z' : 'M' + (x + L) + ' ' + y + 'A100 100 0 0 1 ' + x + ' ' + (y + L) + 'A100 100 0 0 1 ' + (x + L) + ' ' + y + 'Z')
          : k == 3 ? 'M' + x + ' ' + y + 'a50 50 0 0 0 100 0ZM' + x + ' ' + m + 'a50 50 0 0 0 100 0Z'
          : 'M' + n + ' ' + y + 'l50 50l-50 50l-50 -50Z';
      }
      return '<g transform="scale(1.6)">' + F.map(function (s, i) { return '<path fill="' + c[i] + '" stroke="' + c[i] + '" d="' + s + '"/>'; }).join('') + G.map(function (s, i) { return mancha(s, c[i]); }).join('') + '</g>';
    },
    // Trama de puntos: el ruido decide el tamaño
    puntos: function (t, c) {
      var d = {}, i, j, k;
      for (j = 0; j < 21; j++) for (i = 0; i < 34; i++) { var x = i * 50 - 10 + j % 2 * 25, y = j * 45, n = t.ruido(x / 430, y / 430), m = t.ruido(x / 700 + 40, y / 700); k = r(Math.max(0, n * 1.35 - .2) * 7); if (k > 0) { k = Math.min(7, k) * 10 + 1 + piso(m * 3.99); d[k] = (d[k] || '') + 'M' + x + ' ' + y + 'h0'; } }
      return Object.keys(d).map(function (k) { return trazo(d[k], c[k % 10], piso(k / 10) * 7); }).join('');
    }
  };

  /* ───── Paisajes de caricatura ─────
     El ruido decide el relieve, dónde crecen las cosas y su tamaño; el azar, quién aparece y con qué cara.
     Al recortar la portada se ve el centro: los personajes van entre x 260-1340 e y 180-730. */
  var TINTA = '#2b2540', SIN = ' stroke="none"', AMBIENTES = ['Día', 'Atardecer', 'Noche', 'Caramelo'];
  // Por ambiente: cielo, halo, fondo y tres capas de adelante
  var TONOS = {
    campo: ['#8fdcf0 #b9edf7 #8f97d8 #b4df74 #86c95a #57ad4d', '#ffb27a #ffcf8e #b0699f #c3b456 #94a24c #638644', '#2b3a78 #3a4d94 #5665b3 #3f8a72 #2f7263 #235a52', '#ffc4dd #ffdeeb #c59bea #a5e8cb #6fd2b6 #43b5a4'],
    desierto: ['#8fdff0 #c3f0f3 #e58e5a #fbd57e #f4b755 #e49a45', '#ff9e6d #ffc27a #a94f6b #f3a262 #dd7b48 #bf5c40', '#2a2f6b #3d448c #574b93 #9a7cbb #7b5ea5 #5d468a', '#b9f0e2 #dcf8ee #f58fa8 #ffdcb4 #ffbf98 #f99f84'],
    mar: ['#a5e6f7 #d0f4fb #7cc67a #55c3e4 #2ea3d3 #1d83ba', '#ffb37c #ffd596 #8a5f8f #e8798a #b9588f #874687', '#232c66 #35418a #3f7a78 #3570b3 #285896 #1c4378', '#ffd0e0 #ffe6ee #9fe0a8 #a2e2ee #72cbe4 #4cb0d8'],
    nieve: ['#9fd8f5 #cbebfb #8fa9dc #ffffff #e6f2fb #cfe4f6', '#ffbfa0 #ffd9b8 #b183bf #fff3ee #fbdfe0 #ecc6d7', '#1f2d63 #2f4184 #5065ae #c3d3f2 #a2b7e4 #849cd2', '#c9c3f7 #e2defc #8fb8ea #ffffff #fdeaf4 #f8d3e6'],
    espacio: ['#2a1f57 #3b2d77 #5a48a0 #b9a7e6 #9a85d6 #7b66c0', '#3c1746 #5a2366 #7f3a86 #ffb09a #f58a80 #db6672', '#0d1b45 #182c63 #2f4a8c #a8e0b0 #7fca95 #57ac7c', '#0f3b4f #175770 #2b7a8f #f7c680 #e8a35c #cf8345'],
    ciudad: ['#a6e3f5 #d2f3fb #9cb8dd #b9cdea #7cc66a #5f6480', '#ffb48a #ffd5a0 #b7789f #d096ab #a59a50 #584a6b', '#262f6b #37438c #3b4a8f #4c5ca6 #2f7263 #33305a', '#ffcfe2 #ffe6f0 #c7b0ec #dccbf6 #7fd8bb #7a6a9c'],
    submarino: ['#3fb8dc #7fd6ec #2b8fc0 #f3dca0 #e6c580 #d3a962', '#8a5fb5 #b98ad6 #6a4698 #f5b79a #e69a86 #cf7f78', '#152a5c #25458a #1d3a78 #7f8fc4 #6475b0 #4c5c98', '#a8e6e0 #d3f5f0 #7fcfd0 #ffd9e6 #ffc0d6 #f7a3c2'],
    dinosaurios: ['#a9e4ef #d4f3f5 #b98f7c #b9dc7a #8cc460 #5fa84e', '#ff9b73 #ffc48a #8c4b66 #c9a24f #9c8a45 #6b7040', '#2a2c63 #3c4289 #5a4a80 #3d7f6e #2e6a62 #235350', '#ffd6c2 #ffe9de #d99ad0 #b4ead0 #86d8bd #5cc0ab'],
    dulces: ['#bdeaf7 #def6fc #f7a8c9 #fff0c9 #ffd9a0 #f5b8d0', '#ffbd8f #ffdba8 #d77fae #ffe3c0 #ffc79a #f29b9b', '#37296b #4c3b8e #7d5bb0 #8f7fd0 #7565bb #5c4da0', '#ffd3e8 #ffe9f4 #b9a5f0 #c9f2e0 #a5e6d0 #f9b5d4'],
    castillo: ['#9adcf2 #c8effa #9fb3dd #bfe184 #8fcb66 #5fb056', '#ffae88 #ffd09b #a96d9d #c9a95c #98934e #677d48', '#252c66 #37418c #4b569c #3a8070 #2c6a62 #205250', '#ffcbdc #ffe4ec #b9a9ee #b5ecd4 #86d9c0 #58bda9'],
    bosque: ['#bfe8c8 #dcf5dd #7fbf95 #8fce74 #6bb35f #4b964f', '#ffc07a #ffdb9b #c98358 #c9a24a #a08040 #7b6238', '#1d3550 #2c4d6c #2a5162 #2f6b62 #245650 #1a433f', '#e7d3fb #f5eafe #b9a0e0 #b7ebd5 #8fdac0 #68c2aa']
  };
  var VIVOS = ['#ff7a59', '#ffc94d', '#4fc3b0', '#f0628a', '#7a8cf0', '#ff9f45'];

  function p(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  function lin(d, w, c) { return '<path d="' + d + '" fill="none"' + (w ? ' stroke-width="' + w + '"' : '') + (c ? ' stroke="' + c + '"' : '') + '/>'; }
  function ov(x, y, a, b, f, e) { return '<ellipse cx="' + r(x) + '" cy="' + r(y) + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || '') + '/>'; }
  function en(x, y, s, dentro, giro, espejo) { s = r(s * 100) / 100; return '<g transform="translate(' + r(x) + ' ' + r(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + ' scale(' + (espejo ? -s + ' ' + s : s) + ')">' + dentro + '</g>'; }
  function uno(t, l) { return l[piso(t.azar() * l.length)]; }
  function entre(t, a, b) { return a + t.azar() * (b - a); }
  function sitios(t, n, a, b) { var l = [], i, j, q; for (i = 0; i < n; i++) l.push(a + (b - a) * (i + .25 + t.azar() * .5) / n); for (i = n - 1; i > 0; i--) { j = piso(t.azar() * (i + 1)); q = l[i]; l[i] = l[j]; l[j] = q; } return l; }
  // Contorno esponjoso: nubes, copas, ovejas y humo
  function esponja(t, x, y, a, b, n) {
    var d = '', i, g, u, v, q, w, x0, y0;
    for (i = 0; i <= n; i++) { g = (i % n ? i + (t.azar() - .5) * .5 : 0) / n * 6.283; u = x + Math.cos(g) * a; v = y + Math.sin(g) * b; if (i) { q = r(Math.sqrt((u - x0) * (u - x0) + (v - y0) * (v - y0)) * .58); d += 'A' + q + ' ' + q + ' 0 0 1 ' + r(u) + ' ' + r(v); } else d = 'M' + r(u) + ' ' + r(v); x0 = u; y0 = v; }
    return d + 'Z';
  }
  // Envuelve algo en un grupo animado. Sin la opción de animar no agrega nada
  function vivo(t, clase, s) { return t.anima ? '<g class="lc-' + clase + '" style="animation-delay:-' + r(t.h(++t.n, 55) * 200) / 10 + 's">' + s + '</g>' : s; }
  function mueve(f, clase) { return function (t) { return vivo(t, clase, f.apply(null, arguments)); }; }
  function cara(t, x, y, s) {
    if (t.mudo) return ''; if (K) return rostro(t, x, y + 4 * s, s * .66, '#f7b0a0', 0, { nariz: 0 });
    var o = '', k = piso(t.azar() * 5), i;
    for (i = -1; i < 2; i += 2) o += k == 1 || (k == 2 && i > 0) ? lin('M' + (i * 14 - 6) + ' 0q6 -7 12 0', 4) : ov(i * 14, 0, 5.5, 6.5, TINTA, SIN) + ov(i * 14 + 2, -2, 2, 2, '#fff', SIN);
    o = vivo(t, 'ojo', o);
    o += ov(-24, 10, 6, 4, '#ff7d8c', SIN + ' opacity=".65"') + ov(24, 10, 6, 4, '#ff7d8c', SIN + ' opacity=".65"');
    return en(x, y, s, o + (k == 3 ? ov(0, 13, 4, 5.5, '#b8304c', ' stroke-width="3"') : k == 4 ? lin('M-8 11q8 8 16 0', 4) : p('M-10 9h20q-1 13 -10 13t-10 -13Z', '#b8304c', ' stroke-width="3"')));
  }

  function nube(t, noc) { return p(esponja(t, 0, 0, 84, 30, 9), noc ? '#c4cff0' : '#fff') + (t.azar() < .4 ? cara(t, 0, -4, .8) : ''); }
  function pino(t, c, nev) { return p('M-9 -4v24h18v-24Z', '#8a5a44') + p('M0 -150L34 -98H20L48 -52H30L60 0H-60L-30 -52H-48L-20 -98H-34Z', c) + (nev ? p('M0 -150L34 -98L16 -106L4 -94L-14 -106L-34 -98Z', '#fff') : ''); }
  function arbol(t, c) { var o = p('M-10 4L-6 -60H6L10 4Z', '#8a5a44') + p(esponja(t, 0, -92, 50, 44, 8), c), i, k = t.azar(); if (k < .35) for (i = 0; i < 5; i++) o += ov(entre(t, -38, 38), entre(t, -122, -66), 6, 6, '#ff5d5d', ' stroke-width="3"'); else if (k < .6) o += cara(t, 0, -94, .9); return o; }
  function monte(t, w, h, c, nev) { function q(a, b) { return r(a * w) + ' ' + r(-b * h); } return p('M' + -w + ' 40V0Q' + q(-.35, .55) + ' ' + q(-.12, .95) + 'Q' + q(0, 1.06) + ' ' + q(.12, .95) + 'Q' + q(.35, .55) + ' ' + w + ' 0V40Z', c) + (nev ? p('M' + q(-.296, .697) + 'Q' + q(-.189, .83) + ' ' + q(-.12, .95) + 'Q' + q(0, 1.06) + ' ' + q(.12, .95) + 'Q' + q(.189, .83) + ' ' + q(.296, .697) + 'L' + q(.15, .77) + 'L' + q(.05, .64) + 'L' + q(-.07, .76) + 'L' + q(-.18, .63) + 'Z', '#fff') : '') + (t.azar() < .7 ? cara(t, 0, -h * .5, h / 160) : ''); }
  function casa(t, noc) { var c = uno(t, VIVOS), v = noc ? '#ffe07a' : '#d7f3fb'; return p('M22 -132h20v60h-20Z', '#c9826b') + vivo(t, 'flota', p(esponja(t, 40, -156, 15, 11, 6), '#fff') + p(esponja(t, 60, -186, 21, 14, 7), '#fff')) + p('M-52 8v-70h104v70Z', '#fff3dc') + p('M-68 -56L0 -116L68 -56Z', c) + p('M-13 8v-40a13 13 0 0 1 26 0v40Z', c) + p('M-42 -44h18v18h-18ZM24 -44h18v18h-18Z', v); }
  function oveja(t) { return lin('M-22 -18v20M-8 -14v16M10 -14v16M22 -18v20', 7) + p(esponja(t, 0, -38, 38, 23, 9), '#fff') + ov(38, -48, 20, 18, '#ffd9b8') + ov(20, -53, 9, 5, '#ffb9a0', ' stroke-width="4"') + cara(t, 40, -50, .55); }
  function globo(t) { var a = uno(t, VIVOS), b = uno(t, ['#fff3dc', '#ffe07a']); return lin('M-22 -18L-14 26M22 -18L14 26', 4) + p('M-26 -14C-86 -60 -84 -160 0 -160S86 -60 26 -14Z', a) + p('M-10 -14C-36 -60 -36 -130 0 -160C36 -130 36 -60 10 -14Z', b) + p('M-17 24h34l-4 24h-26Z', '#b9774f') + cara(t, 0, -92, 1); }
  function ovni(t, luz) { return (luz ? p('M-34 10L-80 ' + luz + 'H80L34 10Z', '#fff59a', SIN + ' opacity=".55"') : '') + p('M-34 -6a34 36 0 0 1 68 0Z', '#c9f5ff') + p('M-15 -6v-10a15 15 0 0 1 30 0v10Z', '#8fdc6a') + cara(t, 0, -20, .42) + ov(0, 4, 78, 18, '#b9b4d8') + [-48, -16, 16, 48].map(function (x) { return ov(x, 6, 6, 5, '#ffe07a', ' stroke-width="3"'); }).join(''); }
  function cactus(t, c) { var o = p('M0 -30h-34a14 14 0 0 1 -14 -14v-28a11 11 0 0 1 22 0v20h26Z', c) + p('M0 -52h30v-26a11 11 0 0 1 22 0v32a14 14 0 0 1 -14 14h-38Z', c) + p('M-23 8V-108a23 23 0 0 1 46 0V8Z', c); return o + lin('M-10 -20v16M9 -34v18', 3) + (t.azar() < .5 ? p(esponja(t, 0, -134, 10, 9, 5), '#ff6f9c') : '') + (t.azar() < .75 ? cara(t, 0, -86, .72) : ''); }
  function camello(t) { return lin('M-34 -26V2M-20 -26V2M14 -26V2M28 -26V2', 9) + p('M-50 -36Q-52 -66 -34 -70Q-22 -112 -4 -74Q8 -108 24 -70Q44 -66 50 -88V-112Q52 -132 72 -130Q96 -128 96 -112Q94 -102 74 -102Q74 -40 38 -28H-40Q-50 -28 -50 -36Z', '#e0a35c') + lin('M-50 -46q-14 8 -10 24', 5) + ov(70, -118, 4, 5, TINTA, SIN) + lin('M80 -108q8 2 12 -3', 3); }
  function mesa(t, w, h, c) { return p('M' + -w + ' 40V0L' + r(-w * .72) + ' ' + -h + 'H' + r(w * .7) + 'L' + w + ' 0V40Z', c) + lin('M' + r(-w * .8) + ' ' + r(-h * .72) + 'H' + r(w * .78), 5, 'rgba(255,255,255,.45)') + (t.azar() < .75 ? cara(t, 0, -h * .42, h / 125) : ''); }
  function ballena(t) { return lin('M-22 -86q-2 -26 -22 -28M-22 -86q2 -26 22 -28', 6, '#eafaff') + p('M-96 24Q-104 -74 -20 -76Q52 -76 74 -14Q92 -22 88 -50Q66 -62 68 -78Q92 -80 100 -64Q110 -82 132 -76Q130 -58 110 -50Q118 20 60 30Z', '#5f7fe0') + p('M-95 10Q-60 -4 -20 8T50 24L40 40H-90Z', '#dfe9ff') + cara(t, -44, -30, 1); }
  function velero(t) { var c = uno(t, VIVOS); return p('M-4 -8v-124h8v124Z', '#b9774f') + p('M10 -126Q70 -70 62 -20H10Z', c) + p('M-10 -108Q-50 -60 -48 -20H-10Z', '#fff') + p('M-68 -8H70Q60 30 40 30H-44Q-62 24 -68 -8Z', '#b9774f') + p('M4 -132l28 8l-28 9Z', c) + cara(t, 0, 6, .6); }
  function palma(t) { var o = p('M-9 4Q-4 -60 14 -104L26 -100Q10 -56 11 4Z', '#b9774f'); [[-70, 14], [-50, -30], [70, 10], [52, -34], [8, -58]].forEach(function (a) { o += p('M20 -104Q' + r(20 + a[0] * .5) + ' ' + (-140 + r(a[1] * .4)) + ' ' + (20 + a[0]) + ' ' + (-104 + a[1]) + 'Q' + r(20 + a[0] * .4) + ' ' + (-112 + r(a[1] * .5)) + ' 20 -104Z', '#4fbf6a'); }); return o + ov(12, -98, 8, 8, '#8a5a44', ' stroke-width="4"') + ov(28, -96, 8, 8, '#8a5a44', ' stroke-width="4"'); }
  function isla(t) { return p('M-130 24Q-110 -26 0 -28T130 24Z', '#ffe0a0') + en(-6, -22, 1, palma(t)); }
  function pez(t) { return p('M34 0L62 -20V20Z', '#ffc94d') + ov(0, 0, 38, 24, '#ff9f45') + cara(t, -10, -4, .6); }
  function muneco(t) { var c = uno(t, VIVOS); return lin('M-34 -66l-34 -22M34 -66l34 -26', 6, '#8a5a44') + ov(0, -22, 44, 34, '#fff') + ov(0, -74, 32, 29, '#fff') + p('M-30 -96h60v14h-60ZM10 -88h16v34h-16Z', c) + ov(0, -118, 27, 25, '#fff') + cara(t, 0, -124, .72) + p('M0 -120l26 5l-26 5Z', '#ff9f45', ' stroke-width="3"') + p('M-32 -138h64v-9h-14v-34h-36v34h-14Z', '#5a4c86') + ov(0, -66, 3, 3, TINTA, SIN) + ov(0, -30, 3, 3, TINTA, SIN); }
  function pinguino(t) { return p('M-26 2h22l-8 -12ZM4 2h22l-14 -12Z', '#ff9f45') + p('M-34 -40Q-62 -30 -56 -8L-30 -22ZM34 -40Q62 -30 56 -8L30 -22Z', '#4a4f86') + ov(0, -48, 38, 48, '#4a4f86') + ov(0, -38, 26, 34, '#fff') + ov(0, -68, 27, 19, '#fff', SIN) + cara(t, 0, -72, .66) + p('M-7 -68h14l-7 10Z', '#ff9f45', ' stroke-width="3"'); }
  function iglu(t) { return p('M-84 6Q-84 -86 0 -86T84 6Z', '#e9f6ff') + lin('M-74 -36H74M-46 -70H46M-20 -86V-70M20 -70V-36M-40 -70V-36M-56 -36V4M58 -36V4', 3, '#a9c4e6') + p('M-30 8v-28a30 30 0 0 1 60 0v28Z', '#5a6fae'); }
  function planeta(t, R) { var c = uno(t, VIVOS), an = t.azar() < .5, o = an ? lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 1 ' + R * 1.7 + ' 0', 14) + lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 1 ' + R * 1.7 + ' 0', 6, '#ffe6b0') : ''; o += ov(0, 0, R, R, c); if (!an) o += [[-.55, -.45, .16], [.5, -.55, .2], [.62, .35, .13], [-.5, .6, .17]].map(function (a) { return ov(a[0] * R, a[1] * R, r(a[2] * R), r(a[2] * R * .8), 'rgba(43,37,64,.22)', SIN); }).join(''); o += cara(t, 0, -R * .12, R / 44); return o + (an ? lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 0 ' + R * 1.7 + ' 0', 14) + lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 0 ' + R * 1.7 + ' 0', 6, '#ffe6b0') : ''); }
  function cohete(t) { var c = uno(t, VIVOS); return p('M-18 30Q-24 62 0 92Q24 62 18 30Z', '#ffc94d') + p('M-9 30Q-10 50 0 66Q10 50 9 30Z', '#ff7a59', SIN) + p('M-26 -10Q-58 10 -52 44L-24 28ZM26 -10Q58 10 52 44L24 28Z', c) + p('M0 -110Q48 -60 28 32H-28Q-48 -60 0 -110Z', '#fff3dc') + p('M0 -110Q24 -86 32 -58H-32Q-24 -86 0 -110Z', c) + ov(0, -22, 21, 21, '#c9f5ff') + cara(t, 0, -26, .55); }
  function marciano(t) { var c = uno(t, ['#8fdc6a', '#6fd6c8', '#f59ad0', '#ffc94d']), k = piso(t.azar() * 2), o = lin('M-14 -82l-12 -26M14 -82l12 -26', 5) + ov(-27, -112, 7, 7, '#ff7a59') + ov(27, -112, 7, 7, '#ff7a59') + p('M-36 4Q-46 -90 0 -90T36 4L22 -7L11 4L0 -7L-11 4L-22 -7Z', c); return o + (k ? ov(0, -58, 18, 18, '#fff') + ov(3, -56, 8, 9, TINTA, SIN) + ov(6, -60, 3, 3, '#fff', SIN) + p('M-13 -32h26q-2 14 -13 14t-13 -14Z', '#b8304c', ' stroke-width="3"') : cara(t, 0, -56, .95)); }
  function auto(t) { return p('M-62 -12Q-64 -38 -40 -40Q-26 -72 0 -72T44 -40Q68 -38 66 -12Z', uno(t, VIVOS)) + p('M-28 -42Q-18 -62 -2 -62V-42ZM8 -42V-62Q24 -60 32 -42Z', '#d7f3fb', ' stroke-width="4"') + [-34, 36].map(function (x) { return ov(x, -10, 15, 15, '#4a4160') + ov(x, -10, 5, 5, '#fff', SIN); }).join('') + ov(60, -28, 5, 6, '#ffe07a', ' stroke-width="3"'); }
  function edificio(t, w, h, c, noc, simple) {
    var a = r(w / 2), k = piso(t.azar() * 4), o = '', on = '', off = '', x, y, f = !simple && t.azar() < .6, n = piso((w - 14) / 30), m = (w - n * 30 + 12) / 2;
    if (k == 0) o = p('M' + -a + ' ' + -h + 'L0 ' + (-h - 46) + 'L' + a + ' ' + -h + 'Z', simple ? c : uno(t, VIVOS)); else if (k == 1) o = lin('M0 ' + -h + 'v-52', 5) + ov(0, -h - 56, 7, 7, '#ff5d5d'); else if (k == 2) o = p('M' + r(-a * .7) + ' ' + -h + 'a' + r(a * .7) + ' ' + r(a * .6) + ' 0 0 1 ' + r(a * 1.4) + ' 0Z', simple ? c : '#fff3dc');
    o += p('M' + -a + ' 30V' + -h + 'H' + a + 'V30Z', c); if (simple) return o;
    for (y = -h + (f ? 92 : 20); y < -44; y += 38) for (x = 0; x < n; x++) { var d = 'M' + r(-a + m + x * 30) + ' ' + y + 'h18v24h-18Z'; if (noc ? t.azar() < .65 : t.azar() < .15) on += d; else off += d; }
    return o + (off ? p(off, noc ? '#3c3a6e' : '#d7f3fb', ' stroke-width="3"') : '') + (on ? p(on, '#ffe07a', ' stroke-width="3"') : '') + (f ? cara(t, 0, -h + 44, Math.min(1.25, w / 78)) : '') + p('M-13 2v-28h26v28Z', '#8a5a44');
  }
  function estrellita(R, q, n) { var d = '', i; for (i = 0; i < n * 2; i++) { var a = i / n * 3.1416 - 1.5708, k = i % 2 ? q : R; d += (i ? 'L' : 'M') + r(Math.cos(a) * k) + ' ' + r(Math.sin(a) * k); } return d + 'Z'; }
  function pulpo(t) { return p('M-42 -50Q-46 -106 0 -106T42 -50Q44 -24 62 -18Q72 -12 64 -3Q44 4 30 -18Q34 8 22 16Q10 18 10 -12Q8 14 -1 18Q-12 16 -10 -12Q-12 18 -24 16Q-36 6 -30 -18Q-46 4 -64 -3Q-72 -12 -62 -18Q-44 -24 -42 -50Z', uno(t, ['#f0628a', '#a678e0', '#ff8f5a'])) + ov(-26, -84, 5, 4, 'rgba(255,255,255,.55)', SIN) + cara(t, 0, -62, .95); }
  function medusa(t) { return lin('M-26 4q9 14 0 28t0 28M-9 6q9 16 0 32t0 30M9 6q9 16 0 32t0 30M26 4q9 14 0 28t0 28', 5) + p('M-42 0Q-46 -60 0 -60T42 0q-10 11 -21 0q-10 11 -21 0q-10 11 -21 0q-10 11 -21 0Z', uno(t, ['#f7a8d8', '#b9a5f5', '#8fe3dc'])) + cara(t, 0, -28, .8); }
  function submarinito(t) { return lin('M14 -58v-34h20', 9) + p('M-24 -32v-28h52v28Z', '#ffb03a') + p('M-78 -20l-26 -16v56l26 -16Z', '#ff7a59') + ov(0, 0, 84, 42, '#ffd84d') + [-34, 4, 42].map(function (x, i) { return ov(x, -4, 16, 16, '#d7f3fb') + (i == 1 ? cara(t, x, -6, .42) : ''); }).join('') + lin('M-52 26q50 18 104 0', 4); }
  function coral(t) { return p('M-9 6V-30Q-36 -30 -36 -62a9 9 0 0 1 18 0Q-18 -48 -9 -48V-88a9 9 0 0 1 18 0v28Q20 -60 20 -76a9 9 0 0 1 18 0Q38 -42 9 -42V6Z', uno(t, ['#ff7a8a', '#ff9f45', '#c98af0', '#ffd25c'])); }
  function alga(t) { return p('M-8 8Q-22 -24 -5 -52T-8 -112Q16 -86 9 -54T12 8Z', uno(t, ['#4fbf7a', '#3aa88a', '#7ccf5a'])); }
  function cofre(t) { return p('M-46 6v-42h92v42Z', '#b9774f') + p('M-46 -36Q-46 -74 0 -74T46 -36Z', '#d08a5a') + ov(-18, -38, 11, 8, '#ffd84d', ' stroke-width="3"') + ov(4, -42, 11, 8, '#ffd84d', ' stroke-width="3"') + ov(24, -38, 11, 8, '#ffd84d', ' stroke-width="3"') + cara(t, 0, -18, .6); }
  function rex(t, c) { return p('M-14 -110l-16 -6l6 22ZM-36 -86l-20 0l12 20ZM-54 -54l-20 6l16 14Z', '#ffd84d') + p('M-70 -8Q-98 -20 -106 -52Q-76 -36 -52 -54Q-46 -98 -8 -100V-128Q-6 -162 34 -162H60Q88 -160 86 -132Q84 -110 54 -110H40Q46 -70 24 -44L26 2H4L-2 -26L-18 -26L-16 2H-38L-44 -30Q-56 -4 -70 -8Z', c) + lin('M30 -84q18 0 20 12M24 -72q14 2 14 12', 5) + cara(t, 40, -138, .72); }
  function cuello(t, c) { return p('M-114 -10Q-96 -60 -42 -68Q8 -76 24 -62Q40 -80 42 -134Q46 -172 82 -172Q112 -170 112 -148Q110 -128 80 -128Q80 -60 52 -28V2H30V-18H-24V2H-46V-22Q-76 -30 -114 -10Z', c) + [[-30, -46, 9], [-4, -52, 7], [18, -40, 8], [60, -100, 6]].map(function (a) { return ov(a[0], a[1], a[2], a[2], 'rgba(255,255,255,.4)', SIN); }).join('') + cara(t, 80, -152, .62); }
  function ptero(t) { return p('M0 4Q-30 -40 -92 -28Q-56 -10 -36 16Q-14 8 0 24Q14 8 36 16Q56 -10 92 -28Q30 -40 0 4Z', '#e08ac0') + p('M8 -26L34 -52L22 -14Z', '#ffd84d') + ov(0, -10, 24, 20, '#e08ac0') + cara(t, 0, -14, .62); }
  function volcan(t, w, h, c) { var a = r(w * .22); return vivo(t, 'flota', p(esponja(t, 10, -h - 54, 46, 24, 8), '#fff') + p(esponja(t, 44, -h - 100, 32, 18, 7), '#fff')) + p('M' + -w + ' 40V0Q' + r(-w * .42) + ' ' + r(-h * .5) + ' ' + -a + ' ' + -h + 'H' + a + 'Q' + r(w * .42) + ' ' + r(-h * .5) + ' ' + w + ' 0V40Z', c) + p('M' + -a + ' ' + -h + 'H' + a + 'Q' + r(a * 1.3) + ' ' + r(-h * .72) + ' ' + r(a * .8) + ' ' + r(-h * .7) + 'Q' + r(a * .5) + ' ' + r(-h * .86) + ' ' + r(a * .2) + ' ' + r(-h * .66) + 'Q' + r(-a * .2) + ' ' + r(-h * .56) + ' ' + r(-a * .4) + ' ' + r(-h * .78) + 'Q' + r(-a * .8) + ' ' + r(-h * .64) + ' ' + r(-a * 1.1) + ' ' + r(-h * .8) + 'Z', '#ff6a3d') + cara(t, 0, -h * .38, h / 140); }
  function huevo(t) { return ov(0, -34, 32, 40, '#fff3dc') + ov(-14, -56, 6, 5, '#8fd4a8', SIN) + ov(16, -14, 7, 5, '#8fd4a8', SIN) + ov(18, -58, 4, 4, '#f7a8c9', SIN) + cara(t, 0, -36, .72); }
  function zorro(t, c) { return p('M14 0Q66 8 66 -38Q60 -66 46 -46Q40 -22 14 -18Z', c) + p('M66 -38Q60 -66 46 -46Q50 -34 66 -38Z', '#fff', ' stroke-width="4"') + p('M-26 8Q-30 -52 0 -54T26 8Z', c) + p('M-13 8Q-16 -34 0 -36T13 8Z', '#fff', ' stroke-width="4"') + p('M-38 -108L-14 -92H14L38 -108L34 -70Q20 -42 0 -42Q-20 -42 -34 -70Z', c) + cara(t, 0, -74, .75); }
  function seta(t, puerta) { var c = uno(t, ['#ff5d5d', '#f0628a', '#ff9f45', '#a678e0']), o = p('M-19 6Q-12 -20 -18 -46H18Q12 -20 19 6Z', '#fff3dc') + p('M-50 -42Q-50 -106 0 -106T50 -42Q0 -28 -50 -42Z', c) + ov(-24, -66, 8, 7, '#fff', SIN) + ov(4, -88, 8, 6, '#fff', SIN) + ov(28, -60, 6, 5, '#fff', SIN); return o + (puerta ? p('M-8 6v-20a8 8 0 0 1 16 0v20Z', '#8a5a44', ' stroke-width="3"') : cara(t, 0, -24, .5)); }
  function buho(t) { return p('M-30 -78L-34 -98L-10 -86H10L34 -98L30 -78Z', '#a8744f') + ov(0, -46, 34, 46, '#a8744f') + ov(0, -34, 21, 28, '#f0d3a8', ' stroke-width="4"') + ov(-14, -66, 15, 15, '#fff', ' stroke-width="4"') + ov(14, -66, 15, 15, '#fff', ' stroke-width="4"') + vivo(t, 'ojo', ov(-12, -65, 7, 8, TINTA, SIN) + ov(12, -65, 7, 8, TINTA, SIN)) + p('M-6 -56h12l-6 11Z', '#ffb03a', ' stroke-width="3"'); }
  function erizo(t) { var d = 'M44 0', i; for (i = 0; i <= 10; i++) { var a = -i / 10 * 3.0; d += 'L' + r(Math.cos(a) * 58 - 6) + ' ' + r(Math.sin(a) * 58) + 'L' + r(Math.cos(a - .15) * 44 - 6) + ' ' + r(Math.sin(a - .15) * 44); } return p(d + 'L-50 4H44Z', '#8a5a44') + p('M6 4Q4 -34 32 -34Q48 -32 66 -8Q64 4 52 4Z', '#f0d3a8') + ov(66, -8, 5, 5, TINTA, SIN) + cara(t, 34, -16, .5); }
  function paletaDulce(t) { return p('M-5 6V-70H5V6Z', '#fff3dc', ' stroke-width="4"') + ov(0, -104, 44, 44, uno(t, VIVOS)) + lin('M0 -104q0 -12 12 -12q18 0 18 18q0 24 -28 24q-32 0 -32 -32q0 -34 32 -36', 7, 'rgba(255,255,255,.75)') + (t.azar() < .5 ? cara(t, 0, -106, .85) : ''); }
  function helado(t) { return p('M-32 -56L0 18L32 -56Z', '#e0a35c') + lin('M-22 -34L6 4M22 -34L-6 4', 3) + p(esponja(t, 0, -70, 42, 30, 8), uno(t, ['#ffb3cf', '#fff3dc', '#b5ead7'])) + p(esponja(t, 0, -112, 32, 26, 7), uno(t, ['#c9a5f0', '#a5d8f7', '#ffd98a'])) + ov(0, -146, 10, 10, '#ff4d5e') + cara(t, 0, -72, .8); }
  function cupcake(t) { return p('M-38 -44L-28 6H28L38 -44Z', uno(t, VIVOS)) + lin('M-16 -40l3 42M16 -40l-3 42', 4) + p(esponja(t, 0, -56, 46, 24, 8), '#fff3f7') + p(esponja(t, 0, -84, 29, 20, 7), '#fff3f7') + ov(0, -108, 10, 10, '#ff4d5e') + cara(t, 0, -56, .75); }
  function dona(t, hueco) { var o = ov(0, -44, 48, 48, '#e0a35c') + p(esponja(t, 0, -46, 40, 40, 10), uno(t, ['#ff9fc4', '#8a5a44', '#a5e0d0', '#c9a5f0'])), i; for (i = 0; i < 9; i++) o += ov(Math.cos(i * .7) * 28, -46 + Math.sin(i * .7) * 28, 4, 3, uno(t, ['#ffe45a', '#fff', '#7ad0f0']), SIN); return o + ov(0, -44, 14, 14, hueco) + cara(t, 0, -74, .4); }
  function gomita(t) { return p('M-32 6Q-34 -62 0 -62T32 6Z', uno(t, VIVOS)) + lin('M-18 -30q2 -16 10 -20', 5, 'rgba(255,255,255,.7)') + cara(t, 0, -26, .75); }
  function torre(w, h, c, tc) { var a = w / 2; return p('M' + -a + ' 20V' + -h + 'H' + a + 'V20Z', c) + p('M' + (-a - 9) + ' ' + -h + 'L0 ' + (-h - w * 1.35) + 'L' + (a + 9) + ' ' + -h + 'Z', tc) + lin('M0 ' + r(-h - w * 1.35) + 'v-26', 4) + p('M0 ' + r(-h - w * 1.35 - 26) + 'l26 8l-26 9Z', '#ffd84d', ' stroke-width="4"') + p('M-8 ' + (-h + 44) + 'v-14a8 8 0 0 1 16 0v14Z', '#4a3b78', ' stroke-width="4"'); }
  function palacio(t) {
    var c = uno(t, ['#e6e0f5', '#fbe6d0', '#dcebf5']), k = uno(t, VIVOS), i, d = 'M-86 20V-92', h = [entre(t, 140, 200), entre(t, 140, 200), entre(t, 190, 250)];
    for (i = 0; i < 6; i++) d += 'h14v14h' + (i < 5 ? '17.6v-14' : '14v-14'); d = 'M-92 20V-94'; for (i = 0; i < 5; i++) d += 'h20v16h' + (i < 4 ? '21v-16' : '0'); d += 'V20Z';
    return en(0, 0, 1, torre(58, r(h[2]), c, k)) + p(d, c) + en(-96, 0, 1, torre(48, r(h[0]), c, k)) + en(96, 0, 1, torre(48, r(h[1]), c, k)) + p('M-22 20v-44a22 22 0 0 1 44 0v44Z', '#8a5a44') + cara(t, 0, -58, .8);
  }

  // Qué se mueve y cómo, cuando se pide animar
  nube = mueve(nube, 'deriva'); globo = mueve(globo, 'flota'); ovni = mueve(ovni, 'flota'); velero = mueve(velero, 'mece'); ballena = mueve(ballena, 'flota'); pez = mueve(pez, 'flota');
  oveja = mueve(oveja, 'salta'); pinguino = mueve(pinguino, 'salta'); marciano = mueve(marciano, 'salta'); camello = mueve(camello, 'mece'); arbol = mueve(arbol, 'mece'); pino = mueve(pino, 'mece'); palma = mueve(palma, 'mece'); cactus = mueve(cactus, 'mece');
  cohete = mueve(cohete, 'flota'); planeta = mueve(planeta, 'flota'); auto = mueve(auto, 'maneja'); muneco = mueve(muneco, 'mece'); medusa = mueve(medusa, 'flota'); pulpo = mueve(pulpo, 'flota'); submarinito = mueve(submarinito, 'flota'); alga = mueve(alga, 'mece');
  rex = mueve(rex, 'salta'); cuello = mueve(cuello, 'mece'); ptero = mueve(ptero, 'flota'); huevo = mueve(huevo, 'mece');
  zorro = mueve(zorro, 'mece'); buho = mueve(buho, 'mece'); erizo = mueve(erizo, 'salta'); seta = mueve(seta, 'mece'); paletaDulce = mueve(paletaDulce, 'mece'); helado = mueve(helado, 'mece'); cupcake = mueve(cupcake, 'salta'); gomita = mueve(gomita, 'salta');

  function capa(t, k, base, amp, esc) { return function (x) { return base + (t.ruido(x / esc + k * 17, k * 5.3) - .5) * amp; }; }
  function suelo(y, c) { var q = [], x; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); return p(curva(q) + 'V' + (H + 60) + 'H-160Z', c); }
  function agua(y, c) { var x, d = 'M-80 ' + r(y(-80)); for (x = 0; x <= W + 80; x += 80) d += 'Q' + (x - 40) + ' ' + r((y(x - 80) + y(x)) / 2 + 26) + ' ' + x + ' ' + r(y(x)); return p(d + 'V' + (H + 60) + 'H-80Z', c); }
  function rayos(x, y, c) { var d = '', i, a; for (i = 0; i < 14; i++) { a = i / 14 * 6.283; d += 'M' + r(x) + ' ' + r(y) + 'L' + r(x + Math.cos(a) * 1900) + ' ' + r(y + Math.sin(a) * 1900) + 'L' + r(x + Math.cos(a + .22) * 1900) + ' ' + r(y + Math.sin(a + .22) * 1900) + 'Z'; } return p(d, c, SIN); }
  function estrellas(t, n, alto) { var o = ['', '', ''], i; for (i = 0; i < n; i++) { var a = uno(t, [2, 3, 4]); o[i % 3] += ov(t.azar() * W, 30 + t.azar() * alto, a, a, '#fff3b8', SIN); } return o.map(function (s) { return vivo(t, 'titila', s); }).join(''); }
  function cielo(t, c, noc, nubes) {
    var x = entre(t, 330, 1270), y = entre(t, 255, 310), o = t.est === 'comic' ? rayos(x, y, c[1]) : ov(x, y, 330, 330, c[1], SIN + ' opacity=".5"') + ov(x, y, 210, 210, c[1], SIN), i, l;
    t.sol = x;
    if (noc) { o += estrellas(t, 46, 490) + ov(x, y, 74, 74, '#ffeeb8') + ov(x - 40, y + 34, 11, 9, '#e8cf90', SIN) + ov(x + 44, y - 36, 14, 12, '#e8cf90', SIN) + cara(t, x, y - 6, 1.35); }
    else { var d = ''; for (i = 0; i < 12; i++) { var a = i / 12 * 6.283; d += 'M' + r(x + Math.cos(a - .15) * 88) + ' ' + r(y + Math.sin(a - .15) * 88) + 'L' + r(x + Math.cos(a) * 118) + ' ' + r(y + Math.sin(a) * 118) + 'L' + r(x + Math.cos(a + .15) * 88) + ' ' + r(y + Math.sin(a + .15) * 88) + 'Z'; } o += vivo(t, 'gira', p(d, '#ffb03a')) + ov(x, y, 74, 74, '#ffd84d') + cara(t, x, y - 6, 1.35); }
    l = sitios(t, nubes, 40, 1560); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 170) o += en(l[i], entre(t, 185, 330), entre(t, .7, 1.25), nube(t, noc));
    return o;
  }
  // Deja al final el sitio más lejano del sol, para lo que vuela
  function lejos(t, l) { return l.sort(function (a, b) { return Math.abs(a - t.sol) - Math.abs(b - t.sol); }); }
  function libre(x, l, d) { return l.every(function (a) { return Math.abs(a - x) > d; }); }
  // Vegetación donde el ruido pasa el umbral, lejos de los personajes
  function crece(t, y, k, paso, corte, ocupado, dist, f) { var o = '', x, n; for (x = 20; x < W; x += paso) { n = t.ruido(x / 260 + k * 31, k * 9.7); var u = x + (t.azar() - .5) * paso * .6; if (n > corte && libre(u, ocupado, dist)) o += f(u, y(u) + 6, n); } return o; }

  var ESCENAS = {
    campo: function (t, c, noc) {
      var o = cielo(t, c, noc, 4), a = capa(t, 1, 545, 70, 420), b = capa(t, 2, 615, 80, 480), d = capa(t, 3, 700, 56, 520), l = sitios(t, 4, 180, 1420).slice(0, 2 + piso(t.azar() * 3)), s = sitios(t, 4, 300, 1300), v = lejos(t, s.slice(1))[2], i;
      s = [s[0]].concat(s.slice(1).filter(function (x) { return x !== v; }), v);
      l.forEach(function (x) { var h = entre(t, 170, 270); o += en(x, a(x) + 30, 1, monte(t, r(h * entre(t, .8, 1.05)), r(h), c[2], h > 190)); });
      o += suelo(a, c[3]) + crece(t, a, 1, 62, .5, l, 62, function (x, y, n) { return en(x, y, .32 + n * .3, pino(t, noc ? '#2f7a68' : '#3f9a6a')); });
      o += suelo(b, c[4]) + crece(t, b, 2, 105, .48, [s[0]], 120, function (x, y, n) { return en(x, y, .5 + n * .5, arbol(t, uno(t, noc ? ['#3b9a78', '#2f8a80'] : ['#ff9f6b', '#5cc46a', '#8fd45a', '#f7c948']))); }) + en(s[0], b(s[0]) + 4, 1.05, casa(t, noc));
      if (noc && t.azar() < .6) { var y = entre(t, 330, 380); o += en(s[3], y, 1.05, ovni(t, 210)) + en(s[3], y + 150, .8, oveja(t), -14); } else o += en(s[3], entre(t, 400, 440), entre(t, .85, 1.1), globo(t));
      o += suelo(d, c[5]); for (i = 0; i < 26; i++) { var x = t.azar() * W, z = entre(t, 26, 170); if (t.ruido(x / 200, 77) > .42) o += ov(x, d(x) + z, 7, 7, uno(t, VIVOS), ' stroke-width="3"'); }
      return o + s.slice(1, 3).map(function (x) { return en(x, d(x) + 14, entre(t, 1, 1.35), oveja(t), 0, t.azar() < .5); }).join('');
    },
    desierto: function (t, c, noc) {
      var o = cielo(t, c, noc, 2), a = capa(t, 1, 550, 60, 460), b = capa(t, 2, 625, 90, 520), d = capa(t, 3, 725, 60, 560), s = sitios(t, 4, 290, 1310), l = sitios(t, 3, 150, 1450), v = noc ? '#3f9a80' : '#4fb56a';
      l.forEach(function (x) { var h = entre(t, 110, 220); o += en(x, a(x) + 26, 1, mesa(t, r(entre(t, 110, 190)), r(h), c[2])); });
      o += suelo(a, c[3]) + crece(t, a, 1, 90, .55, l, 70, function (x, y, n) { return en(x, y, .25 + n * .25, cactus(t, v)); }) + suelo(b, c[4]);
      o += crece(t, b, 2, 150, .5, [s[0], s[1]], 130, function (x, y, n) { return en(x, y, .5 + n * .4, cactus(t, v)); }) + en(s[0], b(s[0]) + 8, 1.15, camello(t), 0, t.azar() < .5);
      if (t.azar() < (noc ? .8 : .4)) o += en(lejos(t, sitios(t, 4, 290, 1310))[3], entre(t, 300, 370), 1.05, ovni(t, 0), entre(t, -10, 10));
      return o + suelo(d, c[5]) + [s[1], s[2]].map(function (x) { return en(x, d(x) + 14, entre(t, 1.15, 1.6), cactus(t, v)); }).join('');
    },
    mar: function (t, c, noc) {
      var o = cielo(t, c, noc, 4), a = capa(t, 1, 535, 26, 300), b = capa(t, 2, 600, 34, 340), d = capa(t, 3, 672, 36, 380), e = capa(t, 4, 745, 36, 420), s = sitios(t, 5, 280, 1320), g = '';
      sitios(t, 6, 260, 1340).forEach(function (x) { if (Math.abs(x - t.sol) > 150) g += 'M' + r(x) + ' ' + r(entre(t, 330, 440)) + 'q10 -14 20 0q10 -14 20 0'; });
      o += lin(g, 5, noc ? '#c4cff0' : '') + vivo(t, 'vaiven', agua(a, c[3])) + en(s[0], a(s[0]) + 26, 1.05, isla(t)) + (t.azar() < .5 ? en(s[4], a(s[4]) + 10, .62, velero(t)) : '');
      o += vivo(t, 'vaiven', agua(b, c[4])) + en(s[1], b(s[1]) + 14, 1.05, velero(t), entre(t, -7, 7), t.azar() < .5) + vivo(t, 'vaiven', agua(d, c[4])) + en(s[2], d(s[2]) + 34, entre(t, 1, 1.35), ballena(t), 0, t.azar() < .5);
      return o + vivo(t, 'vaiven', agua(e, c[5])) + en(s[3], e(s[3]) - 44, 1.05, pez(t), entre(t, 18, 40)) + lin('M' + r(s[3] - 40) + ' ' + r(e(s[3]) + 6) + 'q34 -20 68 0', 6, '#fff');
    },
    nieve: function (t, c, noc) {
      var o = cielo(t, c, noc, 3), a = capa(t, 1, 545, 60, 420), b = capa(t, 2, 620, 80, 480), d = capa(t, 3, 718, 56, 520), s = sitios(t, 4, 300, 1300), l = sitios(t, 3, 180, 1420), i;
      l.forEach(function (x) { var h = entre(t, 180, 280); o += en(x, a(x) + 30, 1, monte(t, r(h), r(h), c[2], true)); });
      o += suelo(a, c[3]) + crece(t, a, 1, 66, .46, l, 66, function (x, y, n) { return en(x, y, .34 + n * .3, pino(t, '#4aa38a', true)); }) + suelo(b, c[4]);
      o += crece(t, b, 2, 118, .46, [s[0]], 140, function (x, y, n) { return en(x, y, .55 + n * .5, pino(t, '#3c9180', true)); }) + en(s[0], b(s[0]) + 6, 1.1, iglu(t)) + suelo(d, c[5]) + en(s[1], d(s[1]) + 16, 1.15, muneco(t));
      [s[2], s[2] + 84, s[3]].forEach(function (x, i) { if (i != 1 || t.azar() < .7) o += en(x, d(x) + 16, i == 1 ? .72 : entre(t, .95, 1.15), pinguino(t)); });
      var f = ''; for (i = 0; i < 70; i++) { var q = uno(t, [3, 4, 6]); f += ov(t.azar() * W, t.azar() * H, q, q, '#fff', SIN); }
      return o + (t.anima ? vivo(t, 'cae', f + '<g transform="translate(0 -900)">' + f + '</g>') : f);
    },
    espacio: function (t, c) {
      var o = '', i, x, y, b = capa(t, 2, 640, 80, 480), d = capa(t, 3, 725, 60, 520), s = sitios(t, 4, 300, 1300), q = sitios(t, 3, 260, 1340), e = '';
      o = estrellas(t, 70, 610);
      for (i = 0; i < 9; i++) e += 'M' + r(t.azar() * W) + ' ' + r(entre(t, 120, 480)) + 'q3 13 15 15q-12 3 -15 15q-3 -12 -15 -15q12 -2 15 -15Z';
      o = ov(q[0], 300, 330, 330, c[1], SIN) + o + p(e, '#fff3b8', SIN) + en(q[0], entre(t, 280, 330), 1, planeta(t, r(entre(t, 78, 112))), entre(t, -20, 12)) + en(q[1], entre(t, 230, 400), 1, planeta(t, r(entre(t, 34, 56))), entre(t, -20, 20));
      o += en(q[2], entre(t, 330, 400), 1.15, cohete(t), entre(t, 15, 50)) + suelo(b, c[3]);
      function crater(x, y, a) { return ov(x, y, a, r(a * .3), 'rgba(43,37,64,.28)', ' stroke-width="4"'); }
      for (i = 0; i < 6; i++) { x = t.azar() * W; o += crater(x, b(x) + 34 + t.azar() * 20, r(entre(t, 18, 44))); }
      if (t.azar() < .6) o += en(s[3], b(s[3]) - 6, .95, ovni(t, 0)); o += en(s[0], b(s[0]) + 12, .95, marciano(t)) + suelo(d, c[4]);
      for (i = 0; i < 6; i++) { x = t.azar() * W; o += crater(x, d(x) + 50 + t.azar() * 70, r(entre(t, 30, 70))); }
      return o + en(s[1], d(s[1]) + 16, 1.35, marciano(t)) + (t.azar() < .7 ? en(s[2], d(s[2]) + 16, 1.05, marciano(t)) : '');
    },
    submarino: function (t, c, noc) {
      var i, x, o = '', a = capa(t, 1, 600, 80, 380), b = capa(t, 2, 665, 60, 460), d = capa(t, 3, 735, 50, 520), s = sitios(t, 5, 290, 1310), q = sitios(t, 3, 300, 1300);
      t.sol = 800; for (i = 0; i < 5; i++) { x = i * 340 + entre(t, -80, 80); o += p('M' + r(x) + ' -20h' + r(entre(t, 60, 130)) + 'l-190 760h-150Z', c[1], SIN + ' opacity=".35"'); }
      for (i = 0; i < 9; i++) { x = i * 200 + entre(t, -60, 60); o += en(x, entre(t, 230, 480), entre(t, .3, .55), pez(t), 0, t.azar() < .5); }
      o += suelo(a, c[2]) + crece(t, a, 1, 74, .45, [], 0, function (x, y, n) { return en(x, y, .5 + n * .7, alga(t)); }) + en(q[0], entre(t, 290, 350), 1.15, submarinito(t), entre(t, -6, 6), t.azar() < .5) + en(q[1], entre(t, 290, 380), entre(t, .9, 1.25), medusa(t)) + (t.azar() < .6 ? en(q[2], entre(t, 330, 420), .8, medusa(t)) : '');
      o += suelo(b, c[3]) + crece(t, b, 2, 96, .44, [s[0]], 110, function (x, y, n) { return en(x, y, .5 + n * .6, t.azar() < .6 ? coral(t) : alga(t)); }) + en(s[0], b(s[0]) + 6, 1, cofre(t)) + suelo(d, c[4]);
      o += en(s[1], d(s[1]) + 6, 1.35, pulpo(t)) + en(s[2], d(s[2]) + 14, 1.2, coral(t)) + en(s[3], d(s[3]) + 34, 1, p(estrellita(34, 17, 5), '#ff8f5a') + cara(t, 0, 0, .5), 12);
      x = ''; for (i = 0; i < 26; i++) { var R = uno(t, [6, 9, 14]); x += vivo(t, 'sube', ov(t.azar() * W, entre(t, 180, 760), R, R, 'rgba(255,255,255,.35)', ' stroke="#fff" stroke-width="3"')); }
      return o + x;
    },
    dinosaurios: function (t, c, noc) {
      var o = cielo(t, c, noc, 3), a = capa(t, 1, 550, 60, 420), b = capa(t, 2, 620, 80, 480), d = capa(t, 3, 712, 56, 520), s = sitios(t, 4, 300, 1300), l = lejos(t, sitios(t, 3, 260, 1340)), v = ['#7ccf6a', '#ff9f6b', '#7ab8f0', '#c98af0', '#ffd25c'];
      o += en(l[2], a(l[2]) + 30, 1, volcan(t, r(entre(t, 210, 260)), r(entre(t, 210, 260)), c[2])) + en(l[0], a(l[0]) + 30, 1, monte(t, 190, r(entre(t, 120, 180)), c[2]));
      o += en(l[1], entre(t, 320, 370), entre(t, .8, 1.1), ptero(t), entre(t, -10, 10)) + suelo(a, c[3]) + crece(t, a, 1, 90, .5, l, 90, function (x, y, n) { return en(x, y, .35 + n * .35, palma(t)); });
      o += en(s[0], b(s[0]) + 10, 1.25, cuello(t, uno(t, v)), 0, t.azar() < .5) + suelo(b, c[4]) + crece(t, b, 2, 150, .5, [s[0], s[1]], 130, function (x, y, n) { return en(x, y, .6 + n * .5, palma(t)); }) + suelo(d, c[5]);
      return o + en(s[1], d(s[1]) + 10, 1.15, rex(t, uno(t, v)), 0, t.azar() < .5) + en(s[2], d(s[2]) + 16, 1.05, huevo(t)) + (t.azar() < .6 ? en(s[3], d(s[3]) + 12, .62, rex(t, uno(t, v)), 0, t.azar() < .5) : en(s[3], d(s[3]) + 16, .85, huevo(t)));
    },
    dulces: function (t, c, noc) {
      var o = cielo(t, c, noc, 4), a = capa(t, 1, 550, 70, 400), b = capa(t, 2, 625, 80, 470), d = capa(t, 3, 715, 56, 520), s = sitios(t, 5, 290, 1310), l = sitios(t, 3, 180, 1420), i, x;
      l.forEach(function (x) { var h = entre(t, 160, 250); o += en(x, a(x) + 30, 1, monte(t, r(h * .95), r(h), uno(t, ['#c98a6a', '#f7a8c9', '#b9a5f0', c[2]]), true)); });
      o += suelo(a, c[3]) + crece(t, a, 1, 78, .46, l, 60, function (x, y, n) { return en(x, y, .4 + n * .35, paletaDulce(t)); }) + suelo(b, c[4]) + crece(t, b, 2, 116, .5, [s[0], s[1]], 100, function (x, y, n) { return en(x, y, .55 + n * .5, paletaDulce(t)); });
      o += en(s[0], b(s[0]) - 6, 1.1, helado(t)) + en(s[1], b(s[1]) + 8, 1.05, dona(t, c[4])) + suelo(d, c[5]);
      for (i = 0; i < 40; i++) { x = t.azar() * W; o += en(x, d(x) + entre(t, 28, 170), 1, p('M-8 -3h16a3 3 0 0 1 0 6h-16a3 3 0 0 1 0 -6Z', uno(t, VIVOS), SIN), t.azar() * 180); }
      return o + en(s[2], d(s[2]) + 14, 1.2, cupcake(t)) + en(s[3], d(s[3]) + 14, 1.05, gomita(t)) + en(s[4], d(s[4]) + 14, .8, gomita(t));
    },
    castillo: function (t, c, noc) {
      var o = cielo(t, c, noc, 4), a = capa(t, 1, 545, 60, 420), b = capa(t, 2, 615, 70, 480), d = capa(t, 3, 712, 56, 520), s = sitios(t, 4, 300, 1300), l = lejos(t, sitios(t, 3, 320, 1280));
      [l[0], l[1]].forEach(function (x) { var h = entre(t, 150, 230); o += en(x, a(x) + 30, 1, monte(t, r(h), r(h), c[2], h > 190)); });
      o += suelo(a, c[3]) + crece(t, a, 1, 64, .48, [l[2]], 140, function (x, y, n) { return en(x, y, .34 + n * .3, pino(t, noc ? '#2f7a68' : '#3f9a6a')); }) + en(l[2], a(l[2]) + 8, 1.2, palacio(t));
      o += suelo(b, c[4]) + crece(t, b, 2, 120, .5, [l[2]], 110, function (x, y, n) { return en(x, y, .45 + n * .45, arbol(t, uno(t, noc ? ['#3b9a78', '#2f8a80'] : ['#5cc46a', '#8fd45a', '#f7c948']))); }) + suelo(d, c[5]);
      if (Math.abs(l[1] - l[2]) > 230) o += en(l[1], entre(t, 340, 390), .9, globo(t));
      return o + en(s[0], d(s[0]) + 14, 1.3, oveja(t), 0, t.azar() < .5) + en(s[1], d(s[1]) + 14, 1.05, oveja(t), 0, t.azar() < .5) + (t.azar() < .6 ? en(s[2], d(s[2]) + 14, .8, oveja(t), 0, t.azar() < .5) : '');
    },
    bosque: function (t, c, noc) {
      var o = '', i, x, w, a = capa(t, 1, 590, 60, 420), b = capa(t, 2, 650, 60, 480), d = capa(t, 3, 722, 50, 520), s = sitios(t, 5, 290, 1310), q, f = '';
      t.sol = 800; o = t.est === 'comic' ? rayos(800, 420, c[1]) : ov(800, 420, 620, 330, c[1], SIN + ' opacity=".7"'); if (noc) o += estrellas(t, 40, 420);
      for (i = 0; i < 9; i++) { x = i * 200 + entre(t, -60, 60); w = r(entre(t, 22, 44)); o += p('M' + r(x - w) + ' 640Q' + r(x - w * .5) + ' 400 ' + r(x - w * .7) + ' -20H' + r(x + w * .7) + 'Q' + r(x + w * .5) + ' 400 ' + r(x + w) + ' 640Z', c[2], SIN); }
      o += suelo(a, c[3]) + crece(t, a, 1, 80, .46, [], 0, function (x, y, n) { return en(x, y, .4 + n * .4, t.azar() < .5 ? pino(t, noc ? '#2f7a68' : '#3f9a6a') : arbol(t, uno(t, noc ? ['#3b9a78', '#2f8a80'] : ['#5cc46a', '#f7c948', '#ff9f6b']))); });
      q = s[0]; o += p('M' + r(q - 46) + ' 700Q' + r(q - 26) + ' 420 ' + r(q - 40) + ' -20H' + r(q + 40) + 'Q' + r(q + 26) + ' 420 ' + r(q + 46) + ' 700Z', '#8a5a44') + p('M' + r(q) + ' 398q90 4 170 -14l4 16q-80 26 -170 26Z', '#8a5a44') + en(q + 110, 396, 1.1, buho(t));
      o += suelo(b, c[4]) + crece(t, b, 2, 104, .44, [s[1]], 100, function (x, y, n) { return en(x, y, .4 + n * .5, seta(t, false)); }) + en(s[1], b(s[1]) + 6, 1.55, seta(t, true)) + suelo(d, c[5]);
      for (i = 0; i < 16; i++) { x = uno(t, [5, 7]); f += vivo(t, 'titila', ov(entre(t, 60, 1540), entre(t, 300, 700), x, x, '#fff27a', SIN)); }
      return o + en(s[2], d(s[2]) + 14, 1.25, zorro(t, '#ff8f4d')) + en(s[3], d(s[3]) + 12, 1.05, erizo(t), 0, t.azar() < .5) + en(s[4], d(s[4]) + 12, .95, seta(t, false)) + f;
    },
    ciudad: function (t, c, noc) {
      var o = cielo(t, c, noc, 4), x = -40, w, i, h;
      while (x < W + 60) { w = entre(t, 70, 130); h = 150 + t.ruido(x / 190, 3) * 250; o += en(x + w / 2, 640, 1, edificio(t, r(w), r(h), c[3], noc, true)); x += w - 6; }
      x = -30; while (x < W + 40) { w = entre(t, 96, 170); h = 110 + t.ruido(x / 230, 8) * 330; if (t.azar() < .16) { o += en(x + 50, 668, 1, arbol(t, '#5cc46a')); x += 100; } else { o += en(x + w / 2, 664, 1, edificio(t, r(w), r(h), uno(t, VIVOS), noc)); x += w + entre(t, 0, 26); } }
      o += p('M-20 664H1620V960H-20Z', c[4]) + p('M-20 690H1620V960H-20Z', c[5]) + lin('M-20 770H1620', 8, '#ffe6a0').replace('/>', ' stroke-dasharray="60 46"/>');
      sitios(t, 7, 0, 1600).forEach(function (x, i) { if (i < 3) o += en(x, 672, .62, arbol(t, uno(t, ['#5cc46a', '#8fd45a']))); });
      return o + sitios(t, 4, 120, 1480).map(function (x, i) { return i < 3 ? en(x, i % 2 ? 838 : 742, i % 2 ? 1.5 : 1.15, auto(t), 0, i % 2) : ''; }).join('');
    }
  };
  Object.keys(ESCENAS).forEach(function (k) { TONOS[k] = TONOS[k].map(function (s) { return s.split(' '); }); });

  /* ───── Estilos de dibujo ─────
     Cada escena se dibuja una sola vez; el estilo reescribe rellenos y trazos de cada figura. */
  var ESTILOS = ['tele', 'contorno', 'plano', 'comic', 'lapiz', 'pizarra', 'recorte', 'duotono'];
  var TINTAS = [['#23213f', '#ff6b57', '#ffeed8'], ['#0f3d3e', '#2fa58b', '#f6f3d4'], ['#3b1c55', '#e0559b', '#ffe6f1'], ['#102a54', '#3f83d6', '#f4f7e2'], ['#4a1d1f', '#e58a2c', '#fff2cf']];
  function rgb(c) { c = c.slice(1); if (c.length < 6) c = c.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function mezcla(a, b, k) { a = rgb(a); b = rgb(b); return '#' + a.map(function (v, i) { return ('0' + r(v + (b[i] - v) * k).toString(16)).slice(-2); }).join(''); }
  function luz(c) { c = rgb(c); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; }

  function estilar(t, e, s, c, id) { // s: figuras sin estilo. Devuelve el dibujo completo, con fondo
    var tinta = TINTA, ancho = 5, fondo = c[0], defs = {}, nd = 0, extra = '', k;
    function trama(color, base, tipo) { // patrones: puntos de cómic o rayado de lápiz
      var q = color + base; if (!defs[q]) { var n = id + nd++; defs[q] = [n, tipo === 'puntos' ? '<pattern id="' + n + '" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path fill="' + color + '" d="M0 0h22v22H0Z"/><circle cx="11" cy="11" r="5" fill="' + base + '"/></pattern>'
        : '<pattern id="' + n + '" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(' + [-42, 38, -28, 58][nd % 4] + ')"><path fill="' + base + '" d="M0 0h11v11H0Z"/><path fill="' + color + '" d="M0 0h8v11H0Z"/><path fill="' + mezcla(color, '#000000', .12) + '" d="M2 0h2v11H2Z"/></pattern>']; } return 'url(#' + defs[q][0] + ')';
    }
    function cada(f) { s = s.replace(/<(path|ellipse)([^>]*)\/>/g, function (m, g, a) { var q = /fill="([^"]*)"/.exec(a)[1], w = /stroke-width="([\d.]+)"/.exec(a); return f(m, q, a.indexOf('stroke="none"') > 0, w ? +w[1] : 0, a.indexOf('V960') > 0, g); }); }
    function relleno(m, f, mas) { return m.replace(/fill="[^"]*"/, 'fill="' + f + '"').replace('/>', (mas || '') + '/>'); }

    if (e === 'plano') cada(function (m, f, sin, w) { return f === 'none' ? (w > 12 ? '' : m) : sin || m.indexOf('stroke=') > 0 ? m : m.replace(/ stroke-width="[^"]*"/, '').replace('/>', ' stroke="none"/>'); });
    else if (e === 'comic') {
      tinta = '#14101f'; ancho = 8; fondo = trama(c[0], mezcla(c[0], c[1], .55), 'puntos');
      cada(function (m, f, sin, w, g) { if (w) m = m.replace(/stroke-width="[^"]*"/, 'stroke-width="' + r(w * 1.4) + '"'); return g || (f[0] === '#' && /V40Z"/.test(m)) ? relleno(m, trama(f, mezcla(f, '#14101f', .16), 'puntos')) : m; });
    } else if (e === 'lapiz') {
      var hoja = '#fdfaf0', d = ''; tinta = '#3d3b52'; ancho = 3.5; fondo = trama(mezcla(c[0], hoja, .45), hoja);
      for (k = 45; k < H; k += 45) d += 'M0 ' + k + 'H1600'; extra = lin(d, 2, 'rgba(90,130,200,.28)');
      cada(function (m, f, sin, w, g, tag) {
        if (f === 'none') return m; if (sin) return /r[xy]="(210|330|620)"/.test(m) ? relleno(m, trama(mezcla(f, hoja, .3), hoja)) : m; if (f[0] !== '#') return m;
        var o = relleno(m, luz(f) > .97 ? hoja : trama(f, hoja)); return w || tag !== 'path' ? o : o + relleno(m, 'none', ' stroke-width="1.8" transform="' + (g ? 'translate(4 -6)' : 'rotate(1.3) translate(2 -3)') + '"');
      });
    } else if (e === 'pizarra') {
      fondo = ['#27473d', '#4a3430', '#1f2a44', '#45304f'][TONOS_I(c)]; tinta = '#f4f1e4'; ancho = 5;
      cada(function (m, f, sin, w) {
        if (f === 'none') return m.replace('/>', ' stroke-dasharray="16 2.5 9 2"/>'); if (f === TINTA) return relleno(m, tinta); if (f[0] !== '#') return relleno(m, 'none', m.indexOf('stroke=') > 0 ? '' : ' stroke-width="3"').replace('stroke="none"', 'stroke="' + tinta + '" stroke-dasharray="7 4"');
        if (sin) return f === '#fff' && /r[xy]="2"/.test(m) ? relleno(m, fondo) : /r[xy]="(210|330|620)"/.test(m) ? relleno(m, 'none').replace('stroke="none"', 'stroke="' + mezcla(f, fondo, .45) + '" stroke-dasharray="4 12"') : m.indexOf('<path') === 0 ? relleno(m, mezcla(f, fondo, .82)) : relleno(m, mezcla(f, '#ffffff', .3));
        return relleno(m, fondo, ' stroke="' + mezcla(f, '#fffbe8', luz(f) < .5 ? .5 : .28) + '" stroke-dasharray="' + (w ? '9 1.5' : '21 2 13 1.5 30 2.5') + '"');
      });
    } else if (e === 'recorte') cada(function (m, f, sin, w, g) {
      if (f === 'none') return w > 12 ? '' : m; if (sin || w || m.indexOf('stroke=') > 0) return m.replace(/ stroke-width="[^"]*"/, w && !sin ? ' stroke="none"' : '$&');
      return relleno(m, '#1a1233', ' stroke="none" opacity=".24" transform="translate(' + (g ? '0 -9' : '6 9') + ')"') + m.replace('/>', ' stroke="' + mezcla(f, '#ffffff', .55) + '" stroke-width="2.5"/>');
    });
    else if (e === 'duotono') {
      var T = TINTAS[piso(t.h(7, 91) * TINTAS.length)], tono = function (h) { if (h === TINTA) return T[0]; var l = r(Math.min(1, Math.max(0, luz(h) * 1.25 - .12)) * 7) / 7; return l < .5 ? mezcla(T[0], T[1], .18 + l * 1.64) : mezcla(T[1], T[2], l * 2 - 1); };
      s = s.replace(/#[0-9a-f]{3,6}/g, tono); fondo = tono(c[0]); tinta = T[0];
    }
    k = ''; for (var q in defs) k += defs[q][1];
    return (k ? '<defs>' + k + '</defs>' : '') + '<path fill="' + fondo + '" d="M0 0h1600v900H0Z"/>' + extra + '<g stroke="' + tinta + '" stroke-width="' + ancho + '" stroke-linejoin="round" stroke-linecap="round">' + s + '</g>';
  }
  function TONOS_I(c) { for (var k in TONOS) { var i = TONOS[k].indexOf(c); if (i >= 0) return i; } return 0; }

  /* ───── Movimiento ───── Sólo CSS. Se detiene si la persona pidió menos movimiento */
  var CSS = '<style>[class^=lc-]{transform-box:fill-box;transform-origin:50% 50%;animation:0s ease-in-out infinite alternate}'
    + '.lc-flota{animation-name:lc-flota;animation-duration:2.6s}@keyframes lc-flota{from{transform:translateY(-9px)}to{transform:translateY(9px)}}'
    + '.lc-mece{transform-origin:50% 100%;animation-name:lc-mece;animation-duration:2.2s}@keyframes lc-mece{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}'
    + '.lc-salta{transform-origin:50% 100%;animation-name:lc-salta;animation-duration:2.4s;animation-direction:normal}@keyframes lc-salta{0%,58%,100%{transform:none}64%{transform:scale(1.08,.9)}76%{transform:translateY(-24px) scale(.96,1.05)}88%{transform:scale(1.06,.93)}}'
    + '.lc-deriva{animation-name:lc-deriva;animation-duration:20s}@keyframes lc-deriva{from{transform:translateX(-70px)}to{transform:translateX(70px)}}'
    + '.lc-vaiven{animation-name:lc-vaiven;animation-duration:3.4s}@keyframes lc-vaiven{from{transform:translate(-30px,-3px)}to{transform:translate(30px,5px)}}'
    + '.lc-gira{animation-name:lc-gira;animation-duration:40s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-gira{to{transform:rotate(360deg)}}'
    + '.lc-ojo{animation-name:lc-ojo;animation-duration:4.6s;animation-direction:normal}@keyframes lc-ojo{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}'
    + '.lc-titila{animation-name:lc-titila;animation-duration:1.7s}@keyframes lc-titila{from{opacity:.3}to{opacity:1}}'
    + '.lc-cae{animation-name:lc-cae;animation-duration:15s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-cae{to{transform:translateY(900px)}}'
    + '.lc-sube{animation-name:lc-sube;animation-duration:8s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-sube{from{transform:translateY(200px);opacity:0}20%{opacity:1}to{transform:translateY(-560px);opacity:0}}'
    + '.lc-maneja{animation-name:lc-maneja;animation-duration:16s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-maneja{from{transform:translateX(-1650px)}to{transform:translateX(1650px)}}'
    + '.lc-respira{transform-origin:50% 100%;animation-name:lc-respira;animation-duration:1.1s}@keyframes lc-respira{from{transform:none}to{transform:scale(1.018,.972)}}'
    + '.lc-cabecea{transform-origin:50% 90%;animation-name:lc-cabecea;animation-duration:1.7s}@keyframes lc-cabecea{from{transform:rotate(-2.4deg)}to{transform:rotate(2.8deg)}}'
    + '.lc-saluda{transform-origin:12% 88%;animation-name:lc-saluda;animation-duration:.55s}@keyframes lc-saluda{from{transform:rotate(-7deg)}to{transform:rotate(11deg)}}'
    + '.lc-capa{animation-name:lc-capa;animation-duration:7s}@keyframes lc-capa{from{transform:translate(-14px,-8px)}to{transform:translate(14px,8px)}}'
    + '.lc-late{animation-name:lc-late;animation-duration:2.8s}@keyframes lc-late{from{opacity:.55}to{opacity:1}}'
    + '.lc-corre{stroke-dasharray:120 34;animation-name:lc-corre;animation-duration:4s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-corre{to{stroke-dashoffset:-154}}'
    + '.quieto-lc [class^=lc-],.calmo-lc [class^=lc-]{animation-play-state:paused}@media(prefers-reduced-motion:reduce){[class^=lc-]{animation:none!important}}</style>';
  // Las tramas abstractas se animan por capas completas
  function animarTrama(t, f, s) { var k = { papel: 'capa', olas: 'vaiven', corrientes: 'corre', mosaico: 'late', azulejos: 'late', puntos: 'late' }[f], n = 0; return s.replace(f === 'papel' ? /<g fill-rule/g : /<(path|circle) /g, function (m) { n++; return (f === 'azulejos' && n < 6) || (f === 'puntos' && n % 3) ? m : m.replace(/^<\w+/, '$& class="lc-' + k + '" style="animation-delay:-' + r(t.h(n, 55) * 200) / 10 + 's"'); }); }

  /* ───── Estilo tele ─────
     Dibujo de serie animada: personajes armados al azar con cuerpo, cara, pelo, ropa y pose, sombra de un
     solo corte, línea gruesa adelante y fondos pintados sin línea. Tiene sus propias escenas. */
  var LAPIZ = '#1f1735', PIELES = ['#f9c9a0', '#e8a679', '#c98754', '#8f5a3a', '#6b4129', '#fbd9bd'], PELOS = ['#3a2430', '#7a3f22', '#e0662f', '#f2b632', '#4a3a8c', '#d9477a', '#2f8f86', '#f3ead8'];
  function osc(c, k) { var q = rgb(c); return mezcla(c, q[0] > q[2] + 40 ? '#6d1a52' : '#2b1a63', k || .27); }
  function cla(c, k) { return mezcla(c, '#fff8dc', k || .35); }
  function r1(v) { return r(v * 10) / 10; }
  function OV(x, y, a, b, f, e) { return ov(x, y, r1(a), r1(b), f, e); }
  // Sombra de animación: un degradado con corte seco, uno por color
  function cel(t, c) {
    var k = 'c' + c; if (!t.defs[k]) { var n = t.pre + t.nd++, m = 'offset=".7" stop-color="'; t.defs[k] = [n, '<radialGradient id="' + n + '" cx=".36" cy=".28" r=".8"><stop ' + m + c + '"/><stop ' + m + osc(c, .24) + '"/></radialGradient>']; }
    return 'url(#' + t.defs[k][0] + ')';
  }
  function grad(t, l) { var n = t.pre + t.nd++; t.defs[n] = [n, '<linearGradient id="' + n + '" x2="0" y2="1">' + l.map(function (a) { return '<stop offset="' + a[0] + '" stop-color="' + a[1] + '"/>'; }).join('') + '</linearGradient>']; return 'url(#' + n + ')'; }
  // Da sombra a las figuras que ya existían (no toca detalles finos)
  function celar(t, s) { return s.replace(/<(?:path|ellipse)[^>]*\/>/g, function (m) { return m.indexOf('stroke=') > 0 || m.indexOf('stroke-width') > 0 ? m : m.replace(/fill="(#[0-9a-f]{3,6})"/, function (a, c) { return 'fill="' + cel(t, c) + '"'; }); }); }
  function linea(c, w, s) { return '<g stroke="' + c + '" stroke-width="' + w + '">' + s + '</g>'; }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }

  // Brazos y piernas de goma: la misma línea dos veces, gruesa con tinta y delgada con color
  function goma(d, w, c) { return lin(d, w + 10) + lin(d, w, c); }
  function dedos(x, y, g, n, largo, abre) { var d = '', i, a; for (i = 0; i < n; i++) { a = (g + (i - (n - 1) / 2) * abre) * .01745; d += 'M' + r(x) + ' ' + r(y) + 'l' + r1(Math.cos(a) * largo) + ' ' + r1(Math.sin(a) * largo); } return d; }
  function brazo(t, pose, c, m, manga) { // hombro en 0,0; se estira hacia la derecha
    var A = { arriba: ['M0 0Q38 6 42 -46', 44, -56, -82, 4, 21, 30], cadera: ['M0 0Q50 8 36 34Q28 46 8 42', 6, 42, 180, 0, 0, 0], cuelga: ['M0 0Q22 24 15 56', 15, 62, 88, 3, 14, 24], abre: ['M0 0Q28 26 60 6', 68, 0, -28, 4, 19, 30], apunta: ['M0 0Q26 14 62 -12', 70, -16, -20, 1, 26, 0] }[pose];
    var f = A[4] ? dedos(A[1], A[2], A[3], A[4], A[5], A[6]) : '', q = f + 'M' + A[1] + ' ' + A[2] + 'h.1';
    return lin(A[0], 22) + (f ? lin(f, 18) : '') + OV(A[1], A[2], 14, 13, m) + lin(A[0], 12, c) + (f ? lin(f, 9, m) : '') + OV(A[1], A[2], 11, 10, m, SIN) + (manga ? goma(A[0].replace(/Q.*/, '') + { arriba: 'Q18 3 28 -8', cadera: 'Q16 2 28 8', cuelga: 'Q9 10 14 20', abre: 'Q12 12 24 14', apunta: 'Q12 8 24 7' }[pose], 19, manga) : '');
  }
  function zapato(t, x, y, c, g) { return '<g transform="translate(' + r(x) + ' ' + r(y) + ') rotate(' + (g || 0) + ')">' + P(t, 'M-13 2V-12Q-2 -18 8 -10Q28 -10 30 2Z', c) + lin('M-10 2H27', 5, '#fff8e8') + '</g>'; }
  function piernas(t, pose, h, sep, c, zap, calceta) {
    var a = pose === 'corre' ? ['M' + -sep + ' ' + -h + 'Q' + (-sep - 6) + ' -24 ' + (-sep - 34) + ' -26', -sep - 40, -24, 62] : pose === 'salta' ? ['M' + -sep + ' ' + -h + 'Q' + (-sep - 34) + ' ' + (-h + 4) + ' ' + (-sep - 18) + ' -16', -sep - 18, -8, 28] : ['M' + -sep + ' ' + -h + 'Q' + (-sep - 3) + ' -30 ' + -sep + ' -8', -sep, -2, 0],
      b = pose === 'corre' ? ['M' + sep + ' ' + -h + 'Q' + (sep + 40) + ' ' + (-h - 2) + ' ' + (sep + 28) + ' -8', sep + 28, -2, -8] : pose === 'salta' ? ['M' + sep + ' ' + -h + 'Q' + (sep + 36) + ' ' + (-h + 2) + ' ' + (sep + 24) + ' -18', sep + 24, -10, -14] : ['M' + sep + ' ' + -h + 'Q' + (sep + 3) + ' -30 ' + sep + ' -8', sep, -2, 0];
    return [a, b].map(function (l) { return goma(l[0], 13, c) + (calceta && pose === 'parado' ? lin('M' + l[1] + ' -22v10', 13, calceta) : '') + (zap ? zapato(t, l[1], l[2], zap, l[3]) : '<g transform="translate(' + r(l[1]) + ' ' + r(l[2]) + ') rotate(' + l[3] + ')">' + p('M-14 3Q-16 -12 2 -12Q26 -12 26 3Z', c) + lin('M8 2v-6M17 2v-5', 3) + '</g>'); }).join('');
  }

  // Cara con ojos grandes, cejas y boca. mira: -1 izquierda, 1 derecha
  function rostro(t, x, y, s, piel, mira, o) {
    o = o || {}; var k = o.gesto === undefined ? piso(t.azar() * 7) : o.gesto, uno1 = o.uno, R = uno1 ? 29 : entre(t, 17, 22), Q = R * (uno1 ? 1 : entre(t, 1.02, 1.32)), g = uno1 ? 0 : R * (t.azar() < .65 ? .96 : 1.16), e = '', j = '', b = '', i, ex, h, w,
      pr = R * entre(t, .5, .6), mx = mira * R * .36, my = entre(t, -4, 3);
    for (i = uno1 ? 0 : -1; i < 2; i += 2) {
      ex = i * g; h = Q * (k === 4 && i > 0 ? 1.18 : 1);
      e += OV(ex, 0, R, h, '#fffffe', ' stroke-width="5"') + OV(ex + mx, my, pr, pr * 1.12, LAPIZ, SIN) + OV(ex + mx + pr * .36, my - pr * .42, pr * .36, pr * .36, '#fff', SIN);
      if (k === 1 && !uno1 && i < 0 && mira === 9) { w = r1(R * .98); e += p('M' + r1(ex - w) + ' ' + r1(-h * .16) + 'A' + r1(R) + ' ' + r1(h) + ' 0 0 1 ' + r1(ex + w) + ' ' + r1(-h * .16) + 'Z', osc(piel, .1), ' stroke-width="5"'); }
      w = -h - 9; j += { 1: 'M' + r(ex - 13) + ' ' + r(w - 2) + 'h26', 2: 'M' + r(ex - 11) + ' ' + r(w - 7) + 'q11 -12 22 0', 3: i < 0 ? 'M' + r(ex - 13) + ' ' + r(w + 4) + 'q12 -4 26 4' : 'M' + r(ex - 13) + ' ' + r(w - 5) + 'q12 -14 26 0', 5: 'M' + r(ex - 13) + ' ' + r(w - 4) + 'q12 -12 26 1' }[k] || 'M' + r(ex - 12) + ' ' + r(w) + 'q12 -11 24 0';
      if (o.pestanas) b += 'M' + r(ex + i * R * .78) + ' ' + r(-h * .62) + 'l' + 9 * i + ' -8M' + r(ex + i * R * .97) + ' ' + r(-h * .2) + 'l' + 10 * i + ' -4';
    }
    e = vivo(t, 'ojo', e) + (o.sinCejas ? '' : lin(j, 6.5, o.ceja || LAPIZ)) + (b ? lin(b, 4.5) : '');
    if (o.nariz !== 0) { i = o.nariz || 1 + piso(t.azar() * 3); if (!uno1) e += i === 1 ? OV(0, Q * .74, 8.5, 6.5, o.suave ? osc(piel, .12) : mezcla(piel, '#e0405a', .3), ' stroke-width="4"') : i === 2 ? lin('M-3 ' + r(Q * .45) + 'q15 9 1 13', 4.5) : ''; }
    if (o.boca === 0) return en(x, y, s, e);
    h = r(Q + (uno1 ? 9 : 13)); w = '#7d1d3f';
    var B = [
      function () { return p('M-25 0Q0 8 25 0Q23 29 0 29T-25 0Z', w, ' stroke-width="5"') + p('M-20 3.5Q0 9 20 3.5L18 10Q0 15 -18 10Z', '#fff', SIN) + OV(3, 23, 10, 4.5, '#ff7f92', SIN); },
      function () { return lin('M-19 3Q8 15 23 -5M18 -10q8 1 9 9', 5); },
      function () { return OV(0, 9, 9, 12, w, ' stroke-width="5"') + OV(0, 16, 5, 3.5, '#ff7f92', SIN); },
      function () { return p('M-26 -2Q0 7 26 -2Q28 19 0 21Q-28 19 -26 -2Z', '#fff', ' stroke-width="5"'); },
      function () { return p('M2 7Q4 28 14 27Q24 25 20 4Z', '#ff7f92', ' stroke-width="4.5"') + lin('M-23 0Q0 15 25 0M12 9l2 8', 5); },
      function () { return p('M-8 5h16v11q-8 3 -16 0Z', '#fff', ' stroke-width="4"') + lin('M0 6v10', 2.5) + lin('M-22 0Q0 12 22 0', 5); },
      function () { return p('M-20 0Q0 6 20 0Q16 18 0 18T-20 0Z', w, ' stroke-width="5"') + OV(1, 14, 8, 3.5, '#ff7f92', SIN); }
    ][k]();
    w = SIN + (o.suave ? '' : ' opacity=".55"'); ex = o.suave ? mezcla(piel, '#e8506a', .26) : '#ff6f86'; return en(x, y, s, (o.uno ? '' : OV(-g - R * .8, Q + 3, 9, 6, ex, w) + OV(g + R * .8, Q + 3, 9, 6, ex, w)) + '<g transform="translate(0 ' + h + ')">' + B + '</g>' + e);
  }

  var CABEZAS = ['M-50 -4Q-52 -48 0 -48T50 -4Q50 44 0 46T-50 -4Z', 'M-43 -42Q0 -54 43 -42Q54 0 41 38Q0 51 -41 38Q-54 0 -43 -42Z', 'M-41 -30Q-32 -52 0 -51T42 -28Q60 20 35 39Q0 53 -35 39Q-60 20 -41 -30Z', 'M-51 -18Q-46 -50 0 -50T51 -18Q48 26 16 46Q0 53 -16 46Q-48 26 -51 -18Z'];
  // [atrás, adelante] sobre una cabeza centrada en 0,0
  var PEINADOS = [
    ['', 'M-51 -10Q-66 -46 -47 -52L-52 -78L-24 -66L-14 -94L10 -68L32 -86L35 -62L60 -66L49 -42Q59 -26 51 -8Q42 -28 20 -32Q-6 -24 -20 -34Q-40 -32 -51 -10Z'],
    ['', 'M-54 6Q-64 -64 0 -66T54 6Q46 0 44 -18Q0 -34 -44 -18Q-46 0 -54 6Z'],
    ['afro', 'M-48 -16Q-22 -42 0 -33T48 -16Q44 -54 0 -54T-48 -16Z'],
    ['M26 -50Q92 -86 104 -24Q106 24 72 34Q86 -8 38 -20Z', 'M-52 2Q-62 -62 0 -64Q58 -62 51 -6Q36 -34 6 -41Q-10 -20 -40 -18Q-47 -10 -52 2Z'],
    ['moños', 'M-53 0Q-62 -62 0 -64T53 0Q40 -30 0 -40Q-40 -30 -53 0Z'],
    ['M-54 -20Q-62 -66 0 -68T54 -20Q68 40 56 78Q34 62 26 80Q0 66 -24 80Q-34 64 -56 78Q-68 40 -54 -20Z', 'M-52 4Q-62 -62 0 -65Q62 -62 52 4Q46 -26 14 -42Q-6 -16 -42 -18Q-48 -10 -52 4Z'],
    ['', 'M-50 -14Q-54 -50 -30 -54Q-34 -88 4 -92Q50 -94 40 -62Q34 -70 24 -66Q52 -50 50 -14Q38 -32 0 -34T-50 -14Z']
  ];
  function gorro(t, k, c) {
    if (k === 'nieve') return P(t, 'M-52 -16Q-54 -74 0 -76T52 -16Z', c) + goma('M-48 -18Q0 -32 48 -18', 13, cla(c, .55)) + p(esponja(t, 0, -80, 15, 14, 7), '#fff');
    if (k === 'sombrero') return P(t, 'M-32 -34Q-38 -86 -16 -80Q0 -70 16 -80Q38 -86 32 -34Z', c) + lin('M-30 -44Q0 -34 30 -44', 9, osc(c, .55)) + P(t, 'M-82 -46Q-50 -28 0 -30T82 -46Q70 -18 0 -16T-82 -46Z', c);
    return P(t, 'M-51 -16Q-54 -68 0 -68T51 -16Q0 -32 -51 -16Z', c) + P(t, 'M22 -34Q88 -42 94 -20Q62 -10 34 -17Z', osc(c, .2)) + OV(0, -68, 6, 4, cla(c), ' stroke-width="4"');
  }
  function lunares(c, l) { return l.map(function (a) { return OV(a[0], a[1], a[2], a[3] || a[2], c, SIN); }).join(''); }
  function sombraPiso(w) { return OV(0, 3, w, 9, 'rgba(24,12,54,.28)', SIN); }

  // Una niña o un niño: cabeza grande, ropa y peinado al azar. o: {mira, casco, gorro, abrigo, pose, brazo}
  function peque(t, o) {
    var piel = uno(t, PIELES), pelo = uno(t, PELOS), ropa = uno(t, VIVOS), otra = uno(t, ['#3f4a9c', '#fff3dc', '#2f7d78', '#ffcf4a', '#e2506b', '#6a4bb0']), pose = o.pose || uno(t, ['parado', 'parado', 'parado', 'corre', 'salta']), k = piso(t.azar() * PEINADOS.length), falda = t.azar() < .35, dis = piso(t.azar() * 4),
      br = o.brazo || uno(t, ['arriba', 'cadera', 'cuelga', 'abre', 'apunta']), bl = uno(t, ['cadera', 'cuelga', 'cuelga', 'abre']), alto = pose === 'salta' ? -34 : 0, H = PEINADOS[k], cab = uno(t, CABEZAS), s = '', cara1, atras = '';
    if (o.gorro && (k === 0 || k === 6 || k === 2)) H = PEINADOS[1]; if (ropa === otra) otra = '#3f4a9c';
    if (H[0] === 'afro') atras = P(t, esponja(t, 0, -24, 74, 58, 11), pelo); else if (H[0] === 'moños') atras = P(t, esponja(t, -44, -56, 24, 22, 7), pelo) + P(t, esponja(t, 44, -56, 24, 22, 7), pelo); else if (H[0]) atras = P(t, H[0], pelo);
    s += '<g transform="translate(0 -158)">' + atras + '</g>' + piernas(t, pose, 62, 13, falda || dis === 1 ? piel : otra, uno(t, ['#e2506b', '#2f3a78', '#ffcf4a', '#4fb9a8', '#5a3b2e']), t.azar() < .6 ? '#fff' : '');
    s += '<g transform="translate(-24 -104) scale(-1 1)">' + brazo(t, bl, o.abrigo ? ropa : piel, o.abrigo ? otra : piel, ropa) + '</g>';
    s += falda ? P(t, 'M-26 -70H26L42 -40Q0 -28 -42 -40Z', otra) : P(t, 'M-28 -70H28L32 -42Q18 -38 4 -42L0 -52L-4 -42Q-18 -38 -32 -42Z', otra);
    s += P(t, 'M-25 -114Q0 -122 25 -114L29 -64Q0 -56 -29 -64Z', ropa) + (dis === 0 ? lin('M-25 -98Q0 -91 25 -98M-27 -80Q0 -73 27 -80', 7, cla(ropa, .65)) : dis === 1 ? '<g transform="translate(0 -84)">' + p(estrellita(14, 7, 5), cla(ropa, .75), SIN) + '</g>' : dis === 2 ? lin('M-15 -112L-12 -66M15 -112L12 -66', 8, otra) : lin('M0 -112V-64', 3) + OV(0, -84, 3, 3, LAPIZ, SIN) + OV(0, -98, 3, 3, LAPIZ, SIN));
    if (o.abrigo) s += goma('M-22 -112Q0 -98 22 -112', 15, otra) + goma('M14 -106l7 32', 12, otra);
    cara1 = OV(-49, 4, 7, 10, piel) + OV(49, 4, 7, 10, piel) + P(t, cab, piel) + rostro(t, 0, -8, .82, piel, o.mira || 0, { pestanas: k >= 3 && k <= 5, ceja: osc(pelo, .35), suave: 1 }) + (t.azar() < .25 ? lunares(osc(piel, .3), [[-34, 14, 2], [-28, 19, 2], [-38, 20, 2], [34, 14, 2], [28, 19, 2], [38, 20, 2]]) : '') + P(t, H[1], pelo) + (o.gorro ? gorro(t, o.gorro, uno(t, VIVOS)) : k === 1 && t.azar() < .5 ? gorro(t, 'gorra', ropa) : '');
    if (o.casco) cara1 += OV(0, -8, 78, 76, '#d6f6ff', ' fill-opacity=".13"') + lin('M-52 -40Q-40 -62 -16 -68M-60 -22l-1 5', 8, 'rgba(255,255,255,.9)') + goma('M-40 60Q0 74 40 60', 11, '#e9e6f7');
    s += '<g transform="translate(0 -158)">' + vivo(t, 'cabecea', cara1) + '</g><g transform="translate(24 -104)">' + (br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, o.abrigo ? ropa : piel, o.abrigo ? otra : piel, ropa)) : brazo(t, br, o.abrigo ? ropa : piel, o.abrigo ? otra : piel, ropa)) + '</g>';
    return sombraPiso(pose === 'salta' ? 34 : 48) + '<g transform="translate(0 ' + alto + ')">' + vivo(t, pose === 'salta' ? 'flota' : 'respira', s) + '</g>';
  }

  // [silueta, alto de la cara, hombro x, hombro y, punto más alto, ancho de cadera]
  var CUERPOS = [
    ['M-50 -62Q-58 -192 0 -194T50 -62Q48 -36 0 -36T-50 -62Z', -146, 48, -92, -194, 20],
    ['M-68 -72Q-62 -112 -42 -140Q-38 -198 0 -198T42 -140Q62 -112 68 -72Q68 -34 0 -34T-68 -72Z', -154, 56, -104, -198, 28],
    ['M-60 -186Q0 -200 60 -186Q68 -110 58 -42Q0 -32 -58 -42Q-68 -110 -60 -186Z', -142, 60, -96, -192, 28],
    ['M-74 -64Q-86 -158 0 -160T74 -64Q72 -34 0 -34T-74 -64Z', -108, 70, -76, -160, 30],
    ['M-56 -78Q-52 -132 -14 -178Q2 -208 24 -218Q14 -182 36 -148Q62 -112 56 -74Q52 -34 0 -34T-56 -78Z', -112, 52, -80, -166, 24],
    ['M-52 -222Q0 -238 52 -222Q42 -130 54 -44Q0 -32 -54 -44Q-42 -130 -52 -222Z', -176, 46, -106, -228, 22]
  ];
  // Un bicho inventado: silueta, cuernos, orejas o antenas, manchas y extremidades al azar
  function bicho(t, o) {
    var c = o.color || uno(t, ['#7ccf6a', '#a77be8', '#ff8d5c', '#f27aa8', '#46bfb4', '#ffc648', '#6d86ec', '#e2506b']), B = CUERPOS[o.cuerpo === undefined ? piso(t.azar() * CUERPOS.length) : o.cuerpo], panza = cla(c, .5), pose = o.pose || uno(t, ['parado', 'parado', 'corre', 'salta']), k = piso(t.azar() * 6), un = t.azar() < .22, y = B[4], w = Math.min(34, B[2] * .6), s = '', top = '', m = piso(t.azar() * 4), ex = osc(c, .3),
      br = o.brazo || uno(t, ['arriba', 'cadera', 'abre', 'cuelga', 'apunta']);
    function par(f) { return '<g transform="translate(' + r(-w) + ' ' + (y + 14) + ')">' + f + '</g><g transform="translate(' + r(w) + ' ' + (y + 14) + ') scale(-1 1)">' + f + '</g>'; }
    if (B === CUERPOS[4]) k = 5; else if (k === 5 && (B === CUERPOS[0] || B === CUERPOS[5])) k = 4; if (un && c === '#ffc648') c = '#7ccf6a', panza = cla(c, .5), ex = osc(c, .3);
    if (k === 0) top = par(P(t, 'M-12 6Q-34 -14 -22 -44Q-12 -18 12 -8Z', '#fff0cf')); else if (k === 1) top = par(P(t, 'M-14 8Q-34 -30 -12 -76Q6 -84 10 -50Q12 -20 10 4Z', c) + p('M-8 -4Q-20 -34 -8 -60Q2 -40 2 -8Z', cla(mezcla(c, '#ff7d9a', .5), .3), SIN)); else if (k === 2) top = par(OV(-6, -4, 20, 20, cel(t, c)) + OV(-5, -3, 10, 10, mezcla(c, '#ff7d9a', .5), SIN)); else if (k === 3) top = vivo(t, 'mece', lin('M-14 ' + (y + 12) + 'Q-18 ' + (y - 22) + ' -36 ' + (y - 36) + 'M14 ' + (y + 12) + 'Q18 ' + (y - 22) + ' 36 ' + (y - 36), 6) + OV(-38, y - 40, 11, 11, cel(t, '#ffcf4a')) + OV(38, y - 40, 11, 11, cel(t, '#ffcf4a'))); else if (k === 4) top = P(t, 'M-26 ' + (y + 14) + 'L-32 ' + (y - 22) + 'L-10 ' + (y - 8) + 'L0 ' + (y - 38) + 'L12 ' + (y - 8) + 'L32 ' + (y - 24) + 'L26 ' + (y + 14) + 'Z', ex);
    s += piernas(t, pose, 54, B[5], c, t.azar() < .4 ? uno(t, ['#e2506b', '#2f3a78', '#ffcf4a']) : '') + '<g transform="translate(' + -B[2] + ' ' + B[3] + ') scale(-1 1)">' + brazo(t, uno(t, ['cadera', 'cuelga', 'abre']), c, c) + '</g>' + top + P(t, B[0], c);
    s += OV(0, -58, B[2] * .62, 21, panza, SIN) + (m === 0 ? lunares(ex, [[-B[2] * .62, B[3] - 4, 7, 9], [-B[2] * .5, B[3] + 18, 5], [B[2] * .66, B[3] + 6, 6, 8]]) : m === 1 ? lin('M' + r(-B[2] + 5) + ' ' + (B[3] + 4) + 'q16 3 20 -5M' + r(B[2] - 5) + ' ' + (B[3] + 4) + 'q-16 3 -20 -5M' + r(-B[2] + 3) + ' ' + (B[3] + 20) + 'q14 3 18 -5M' + r(B[2] - 3) + ' ' + (B[3] + 20) + 'q-14 3 -18 -5', 5.5, ex) : m === 2 && B[3] - B[1] > 52 ? p('M-7 ' + (B[3] - 6) + 'h14l-3 10l8 26l-12 10l-12 -10l8 -26Z', uno(t, ['#e2506b', '#3f4a9c', '#ffcf4a'])) : '');
    s += rostro(t, 0, B[1], B === CUERPOS[5] || B === CUERPOS[0] ? .84 : 1, c, o.mira || 0, { uno: un, nariz: t.azar() < .5 ? 0 : 1, sinCejas: t.azar() < .3 });
    if (o.gorro) s += '<g transform="translate(0 ' + (y + 40) + ')">' + gorro(t, o.gorro, uno(t, VIVOS)) + '</g>';
    s += '<g transform="translate(' + B[2] + ' ' + B[3] + ')">' + (br === 'arriba' || br === 'abre' ? vivo(t, 'saluda', brazo(t, br, c, c)) : brazo(t, br, c, c)) + '</g>';
    return sombraPiso(pose === 'salta' ? 40 : 58) + '<g transform="translate(0 ' + (pose === 'salta' ? -34 : 0) + ')">' + vivo(t, pose === 'salta' ? 'flota' : 'respira', s) + '</g>';
  }
  // Le pone brazos y piernas a una cosa
  function conPatas(t, fig, w, y, c) { var br = uno(t, ['arriba', 'abre', 'cadera']); return sombraPiso(w + 6) + vivo(t, 'respira', piernas(t, 'parado', 44, r(w * .4), c, uno(t, ['#e2506b', '#2f3a78', '#ffcf4a'])) + '<g transform="translate(' + -w + ' ' + (y - 34) + ') scale(-1 1)">' + brazo(t, uno(t, ['cadera', 'cuelga']), c, '#fff') + '</g><g transform="translate(0 -34)">' + fig + '</g><g transform="translate(' + w + ' ' + (y - 34) + ')">' + vivo(t, 'saluda', brazo(t, br, c, '#fff')) + '</g>'); }


  // Fondos pintados, sin línea negra
  function tela(t, g) { return p('M0 0h1600v900H0Z', g, SIN); }
  function tvCielo(t, c, noc, nubes) {
    var x = t.sol = entre(t, 360, 1240), y = entre(t, 235, 290), o = tela(t, grad(t, [[0, noc ? osc(c[0], .4) : mezcla(c[0], rgb(c[0])[0] > rgb(c[0])[2] ? '#c23a78' : '#3f6fe0', .42)], [.36, c[0]], [.68, cla(c[1], .45)]])), i, l, b, luz1 = noc ? '#cfd6ff' : '#fff6cf';
    if (noc) o += estrellas(t, 60, 480) + chispas(t, 7);
    o += OV(x, y, 300, 300, luz1, SIN + ' opacity=".13"') + OV(x, y, 205, 205, luz1, SIN + ' opacity=".2"') + OV(x, y, 132, 132, luz1, SIN + ' opacity=".35"');
    o += noc ? OV(x, y, 82, 82, cel(t, '#fff1c4'), SIN) + lunares('#e6cf97', [[x - 34, y - 26, 15, 12], [x + 22, y + 30, 19, 15], [x - 22, y + 38, 8, 6], [x + 38, y - 20, 9, 8]]) : OV(x, y, 82, 82, '#fff0a8', SIN) + OV(x, y, 66, 66, '#ffe06a', SIN);
    // cúmulos lejanos sobre el horizonte
    b = ''; for (i = 0; i < 6; i++) b += cumulo(t, i * 300 + entre(t, -60, 120), 560, entre(t, 130, 230), entre(t, 90, 190)); o += p(b, mezcla(c[1], noc ? '#8f9be0' : '#ffffff', noc ? .16 : .5), SIN);
    l = sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 190) o += vivo(t, 'deriva', tvNube(t, l[i], entre(t, 210, 360), entre(t, 80, 150), noc ? mezcla(c[1], '#aab4ee', .45) : '#ffffff', noc ? mezcla(c[1], '#6b74c4', .4) : mezcla(c[0], '#ffffff', .52)));
    return o;
  }
  function chispas(t, n) { var d = '', i; for (i = 0; i < n; i++) d += 'M' + r(entre(t, 40, 1560)) + ' ' + r(entre(t, 60, 440)) + 'q3 13 15 15q-12 3 -15 15q-3 -12 -15 -15q12 -2 15 -15Z'; return vivo(t, 'titila', p(d, '#fff7cf', SIN)); }
  function cumulo(t, x, y, w, h) { var n = 6, i, a, u, v, d = 'M' + r(x - w) + ' ' + r(y), x0 = x - w, y0 = y, q; for (i = 1; i <= n; i++) { a = 3.1416 * (1 - i / n) + (i < n ? (t.azar() - .5) * .3 : 0); u = x + Math.cos(a) * w; v = y - Math.sin(a) * h * (i < n ? entre(t, .8, 1.1) : 0); q = r(Math.sqrt((u - x0) * (u - x0) + (v - y0) * (v - y0)) * .56); d += 'A' + q + ' ' + q + ' 0 0 1 ' + r(u) + ' ' + r(v); x0 = u; y0 = v; } return d + 'Q' + r(x) + ' ' + r(y + h * .16) + ' ' + r(x - w) + ' ' + r(y) + 'Z'; }
  function tvNube(t, x, y, w, c, som) { var h = w * .5; return p(cumulo(t, x, y, w, h), som, SIN) + p(cumulo(t, x - w * .1, y - h * .16, w * .8, h * .84), c, SIN) + lin('M' + r(x - w * .1) + ' ' + r(y - h * .42) + 'q14 -14 30 -4M' + r(x + w * .28) + ' ' + r(y - h * .3) + 'q12 -10 24 -1', 5, som); }
  // Terreno: luz en el borde, manchas y pasto donde manda el ruido
  function tvSuelo(t, y, c, k, o) {
    o = o || {}; var q = [], x, d, i, m = '', g = '', g2 = '', h, s; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); d = curva(q);
    s = p(d + 'V960H-160Z', grad(t, [[0, c], [1, osc(c, .34)]]), SIN) + '<g transform="translate(0 7)">' + lin(d, 14, cla(c, .38)) + '</g>';
    for (i = 0; i < 12; i++) { x = t.azar() * W; h = entre(t, 40, 190); if (t.ruido(x / 240, k * 7.7) > .4) m += 'M' + r(x - 90) + ' ' + r(y(x) + h) + 'q40 -22 95 -16t90 14q-40 20 -92 16t-93 -14Z'; }
    if (m) s += p(m, osc(c, .16), SIN);
    for (i = 0; i < (o.pasto === undefined ? 34 : o.pasto); i++) { x = t.azar() * W; h = entre(t, 16, 180); d = 'M' + r(x) + ' ' + r(y(x) + h) + 'q-3 -12 -10 -18M' + r(x + 6) + ' ' + r(y(x) + h) + 'q0 -14 3 -24M' + r(x + 12) + ' ' + r(y(x) + h) + 'q3 -10 11 -15'; if (t.ruido(x / 200, k * 3.1) > .5) g += d; else g2 += d; }
    return s + (g ? lin(g, 5, osc(c, .4)) : '') + (g2 ? lin(g2, 5, cla(c, .4)) : '');
  }
  function tvAgua(t, y, c) {
    var x, d = 'M-80 ' + r(y(-80)), b = '', i; for (x = 0; x <= W + 80; x += 80) d += 'Q' + (x - 40) + ' ' + r((y(x - 80) + y(x)) / 2 + 30) + ' ' + x + ' ' + r(y(x));
    for (i = 0; i < 14; i++) { x = t.azar() * W; b += 'M' + r(x) + ' ' + r(y(x) + entre(t, 34, 90)) + 'q18 -9 36 0t' + r(entre(t, 20, 44)) + ' 0'; }
    return p(d + 'V960H-80Z', grad(t, [[0, c], [1, osc(c, .3)]]), SIN) + lin(d, 11, cla(c, .75)) + '<g transform="translate(0 15)">' + lin(d, 5, cla(c, .35)) + '</g>' + lin(b, 5, cla(c, .5));
  }
  function tvMonte(t, w, h, c, nev) {
    var L = [], R = [], i, u, M = [[.05, .8], [-.07, .6], [.09, .42], [-.03, .22], [.12, -.1]], o, N = '', S; function q(a) { return r(a[0] * w) + ' ' + r(-a[1] * h); }
    for (i = 0; i < 5; i++) { u = i / 4; L.push([-(1 - u) * 1 + (i % 4 ? (t.azar() - .5) * .1 : 0), Math.pow(u, 1.25)]); R.push([(1 - u) + (i % 4 ? (t.azar() - .5) * .1 : 0), Math.pow(u, 1.25)]); }
    o = p('M' + -w + ' 60L' + L.map(q).join('L') + 'L' + R.slice(0, 4).reverse().map(q).join('L') + 'V60Z', c, SIN) + p('M' + q(L[4]) + 'L' + M.map(q).join('L') + 'V60H' + w + 'V0L' + R.slice(1, 4).map(q).join('L') + 'Z', osc(c, .2), SIN);
    if (nev) { S = [[-.17, .72], [-.1, .78], [-.05, .66]]; o += p('M' + q(L[3]) + 'L' + q(L[4]) + 'L' + q(M[0]) + 'L' + q([.0, .66]) + 'L' + S.reverse().map(q).join('L') + 'Z', '#ffffff', SIN) + p('M' + q(L[4]) + 'L' + q(R[3]) + 'L' + q([.16, .74]) + 'L' + q([.1, .62]) + 'L' + q([.0, .66]) + 'L' + q(M[0]) + 'Z', '#cbd6f4', SIN); }
    return o + lin('M' + q([-.42, .3]) + 'l26 -20l12 14M' + q([.3, .3]) + 'l18 -12l14 18M' + q([-.62, .1]) + 'l20 -14', 5, osc(c, .3));
  }
  function tvArbol(t, c) {
    var T = '#8d5a41', d = esponja(t, 34, -112, 46, 36, 8) + esponja(t, -38, -108, 48, 38, 8) + esponja(t, 0, -146, 52, 42, 8), k = osc(c, .3), b = osc(c, .62), o;
    o = linea(osc(T, .6), 5, p('M-22 8Q-8 -8 -11 -44L-34 -74L-25 -80L-8 -62L-6 -96H10L9 -58L30 -82L38 -75L13 -40Q10 -8 26 8Q12 2 2 8Q-8 2 -22 8Z', cel(t, T)));
    o += vivo(t, 'mece', p(d, k, ' stroke="' + b + '" stroke-width="10"') + p(d, k, SIN) + p(esponja(t, 30, -118, 36, 27, 7) + esponja(t, -42, -114, 38, 29, 7) + esponja(t, -5, -152, 44, 34, 8), c, SIN) + p(esponja(t, -16, -166, 24, 13, 6) + esponja(t, -52, -124, 17, 9, 6), cla(c, .42), SIN) + lin('M8 -132q9 10 20 2M-34 -96q9 9 19 1M24 -100q8 7 16 0', 4.5, b)); return o;
  }
  function tvPino(t, c, nev) { var o = p('M-8 -8v22h16v-22Z', '#8d5a41', ' stroke="#4a2740"'), d = 'M0 -178L30 -124L18 -128L46 -78L28 -84L62 -22L36 -32Q0 -14 -36 -32L-62 -22L-28 -84L-46 -78L-18 -128L-30 -124Z'; return linea(osc(c, .62), 5, vivo(t, 'mece', o + p(d, c) + p('M0 -178L30 -124L18 -128L46 -78L28 -84L62 -22L36 -32Q18 -22 6 -22L16 -58L2 -80L12 -112L0 -134Z', osc(c, .26), SIN) + (nev ? p('M0 -178L30 -124L18 -128L8 -138L-6 -124L-18 -128L-30 -124ZM-28 -84L-46 -78L-34 -101L-18 -92L-4 -98L-14 -80ZM-52 -40L-62 -22L-36 -32L-20 -27L-26 -44Z', '#ffffff', SIN) : lin('M-20 -108l8 5M-34 -62l10 6M-12 -48l9 4', 4.5, cla(c, .4))))); }
  function tvMata(t, w, c) { var d = cumulo(t, 0, 6, w, w * .72); return p(d, osc(c, .3), ' stroke="' + osc(c, .6) + '" stroke-width="5"') + p(cumulo(t, -w * .1, -w * .08, w * .76, w * .52), c, SIN) + lin('M' + r(-w * .4) + ' ' + r(-w * .22) + 'q8 -9 17 -1M' + r(w * .06) + ' ' + r(-w * .3) + 'q8 -9 17 -1', 4.5, cla(c, .5)); }
  function tvCasa(t, noc) {
    var c = uno(t, VIVOS), m = '#fff0d2', v = noc ? '#ffe47e' : '#bdeaf5', L = osc(c, .62);
    return linea(L, 5, vivo(t, 'flota', p(cumulo(t, 78, -196, 20, 16), '#ffffff', SIN) + p(cumulo(t, 104, -226, 30, 22), '#ffffff', SIN)) + p('M58 -120V-176H86V-104Z', cel(t, '#c9745c')) + p('M52 -182h40v14h-40Z', '#a9563f')
      + p('M32 6V-86L122 -80V0Z', osc(m, .2)) + p('M-74 8L-70 -84L-20 -140L36 -86L34 8Z', m) + lin('M-70 -58H-30M-71 -30H-44M14 -58H33M20 -30H33', 3, osc(m, .25)) + p('M-22 -156L72 -146L136 -72L38 -80Z', cel(t, c)) + lin('M10 -132l84 8M22 -114l92 8M34 -96l92 8', 3.5, osc(c, .35)) + lin('M-88 -72L-22 -152L46 -74', 20) + lin('M-88 -72L-22 -152L46 -74', 11, cla(c, .3))
      + p('M-36 8V-34Q-36 -58 -17 -58T2 -34V8Z', cel(t, osc(c, .35))) + OV(-6, -22, 3.5, 3.5, '#ffd95e', SIN) + OV(-20, -92, 14, 14, v) + lin('M-20 -106v28M-34 -92h28', 3.5) + p('M58 -62L98 -60V-26L58 -26Z', v) + lin('M78 -61v35M58 -44h40', 3.5) + p('M52 -26h52l-5 14h-42Z', cel(t, '#b9774f')) + p(esponja(t, 78, -30, 24, 8, 7), '#6cc46a', SIN) + lunares('#ff6f8a', [[64, -32, 5], [80, -35, 5], [94, -31, 5]]));
  }
  function tvCerco(t, y, a, b, c) { var o = '', x, d1 = '', d2 = '', i = 0; for (x = a; x <= b; x += 46, i++) { d1 += (i ? 'L' : 'M') + r(x) + ' ' + r(y(x) - 14); d2 += (i ? 'L' : 'M') + r(x) + ' ' + r(y(x) - 32); o += 'M' + r(x - 7) + ' ' + r(y(x) + 8) + 'v-52l7 -9l7 9v52Z'; } return linea(osc(c, .6), 5, lin(d1 + d2, 14) + lin(d1 + d2, 6, c) + p(o, c)); }
  function tvEdificio(t, w, h, c, noc) {
    var a = w / 2, l = r(w * .24), k = piso(t.azar() * 5), n = piso((w - 16) / 32), m = (w - n * 32 + 12) / 2, x, y, on = '', off = '', o = '', d, to = uno(t, VIVOS), v = noc ? '#39386f' : cla(mezcla(c, '#bdeaf5', .75), .25), L = osc(c, .58);
    if (k === 0) o = p('M-26 ' + (-h - 26) + 'v26M26 ' + (-h - 26) + 'v26', 'none') + p('M-30 ' + (-h - 24) + 'V' + (-h - 66) + 'H30V' + (-h - 24) + 'Z', cel(t, '#b9774f')) + p('M-36 ' + (-h - 64) + 'L0 ' + (-h - 92) + 'L36 ' + (-h - 64) + 'Z', cel(t, '#7d4a52')); else if (k === 1) o = lin('M0 ' + -h + 'v-64M-14 ' + (-h - 44) + 'h28M-9 ' + (-h - 56) + 'h18', 5); else if (k === 2) o = p('M' + r(-a * .5) + ' ' + -h + 'v-34h' + r(a) + 'v34Z', c); else if (k === 3) o = lin('M-24 ' + -h + 'v-20M24 ' + -h + 'v-20', 5) + p('M-42 ' + (-h - 58) + 'h84v40h-84Z', cel(t, to)) + '<g transform="translate(0 ' + (-h - 38) + ')">' + p(estrellita(15, 7, 5), '#fff3c4', SIN) + '</g>';
    o += p('M' + r(a - 2) + ' ' + -h + 'l' + l + ' 18V10H' + r(a - 2) + 'Z', osc(c, .32)) + p('M' + -a + ' 10L' + r(-a - 3) + ' ' + -h + 'H' + a + 'V10Z', grad(t, [[0, c], [1, osc(c, .18)]])) + p('M' + r(-a - 9) + ' ' + (-h - 10) + 'H' + r(a + 6) + 'v14H' + r(-a - 9) + 'Z', cla(c, .35));
    for (y = -h + 24; y < -84; y += 40) for (x = 0; x < n; x++) { d = 'M' + r(-a + m + x * 32) + ' ' + y + 'h19v25h-19Z'; if (noc ? t.azar() < .6 : t.azar() < .12) on += d; else off += d; }
    o += (off ? p(off, v, ' stroke-width="3.5"') : '') + (on ? p(on, '#ffe47e', ' stroke-width="3.5"') : '');
    d = ''; for (x = 0; x < w - 12; x += 28) d += 'M' + r(-a + 6 + x) + ' -62h14v20q-7 9 -14 0Z';
    return linea(L, 4.5, o + p('M' + r(-a + 8) + ' 8v-46h' + r(w - 48) + 'v46Z', noc ? '#ffe9a0' : '#d9f3f7') + p('M' + r(a - 36) + ' 10v-48h24v48Z', cel(t, to)) + p('M' + r(-a + 4) + ' -62H' + r(a - 4) + 'v20H' + r(-a + 4) + 'Z', '#fff6e4') + p(d, to, SIN) + lin('M' + r(-a + 4) + ' -62H' + r(a - 4) + 'v20H' + r(-a + 4) + 'Z', 4.5));
  }
  function tvMesa(t, w, h, c) { var a = r(w * .76); return p('M' + -w + ' 50L' + -a + ' ' + r(-h * .55) + 'L' + r(-a * .92) + ' ' + -h + 'H' + r(a * .9) + 'L' + a + ' ' + r(-h * .5) + 'L' + w + ' 50Z', c, SIN) + p('M' + r(a * .34) + ' ' + -h + 'H' + r(a * .9) + 'L' + a + ' ' + r(-h * .5) + 'L' + w + ' 50H' + r(w * .3) + 'L' + r(a * .5) + ' ' + r(-h * .4) + 'Z', osc(c, .22), SIN) + p('M' + r(-a * .92) + ' ' + -h + 'H' + r(a * .9) + 'l3 16H' + r(-a * .94) + 'Z', cla(c, .4), SIN) + lin('M' + r(-a * .9) + ' ' + r(-h * .74) + 'h' + r(a * .7) + 'M' + r(-a * .4) + ' ' + r(-h * .5) + 'h' + r(a * .8) + 'M' + r(-a) + ' ' + r(-h * .28) + 'h' + r(a * .6), 6, osc(c, .16)); }
  // Hojas grandes y oscuras en las esquinas, para dar profundidad
  function tvMarco(t, c, tipo) {
    var v = mezcla(c, '#6aa872', .6), roca = tipo === 'roca';
    function lado(s) { return '<g transform="translate(' + (s > 0 ? -10 : 1610) + ' 880) scale(' + s + ' 1)">' + (roca ? vivo(t, 'nada', P(t, 'M-60 40V-90Q-30 -140 10 -122Q46 -112 62 -66Q112 -64 128 -26Q160 -14 176 40Z', mezcla(c, '#d9a08a', .4), ' stroke-width="3"')) : en(16, 34, 1.9, vivo(t, 'mece', planta(t, 'hojas', v)), 8) + en(118, 40, 1.3, vivo(t, 'mece', planta(t, uno(t, ['helecho', 'hojas']), mezcla(v, '#e8d27a', .25))), 14)) + '</g>'; }
    return lado(1) + lado(-1);
  }
  function viejo(t, s) { return celar(t, s); }
  function cosa(t, f, a) { t.mudo = 1; var s = celar(t, f(t, a)); t.mudo = 0; return s; } // sin cara
  // Puestos parejos y en orden al azar, para que nadie tape a nadie
  // i y j son los protagonistas: van al centro, que es lo que se ve en un celular
  function puestos(t, n, a, b, i, j) {
    var l = sitios(t, n, 0, n).map(function (v) { var i = piso(v); return a + (b - a) * (i + .5 + (v - i - .5) * .4) / n; }), c = l.slice().sort(function (a, b) { return Math.abs(a - 800) - Math.abs(b - 800); }), v = l.filter(function (x) { return x !== c[0] && x !== c[1]; }), k = t.azar() < .5 ? 0 : 1;
    return l.map(function (x, m) { return m === i ? c[k] : m === j ? c[1 - k] : v.pop(); });
  }
  function atrasDe(t, c, s) { return linea(osc(c, .62), 5, celar(t, s)); }
  // Reparte de a uno los protagonistas: sitio, tamaño y hacia dónde miran (al centro)
  function actua(t, y, x, s, f, o) { if (t.fondo) return ''; var m = x < 800 ? 1 : -1; o = o || {}; o.mira = t.azar() < .75 ? 1 : entre(t, -.6, .6); return en(x, y(x) + 20, s, f(t, o), 0, m < 0); }

  var TELE = {
    campo: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 540, 70, 420), b = capa(t, 2, 610, 80, 480), d = capa(t, 3, 706, 44, 560), s = puestos(t, 4, 330, 1270, 1, 2), v = noc ? ['#3b9a78', '#2f8a80', '#4d8fa8'] : ['#6cc85a', '#48b06a', '#f2b23e', '#f0824f'], h = s[0], i, x;
      sitios(t, 4, 80, 1520).forEach(function (x) { var z = entre(t, 170, 290); o += en(x, a(x) + 30, 1, tvMonte(t, r(z * 1.05), r(z), mezcla(c[2], c[1], .3), z > 210)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 10 }) + crece(t, a, 1, 74, .46, [], 0, function (x, y, n) { return en(x, y, .3 + n * .28, tvPino(t, noc ? '#2f7a68' : '#4aa86a')); }) + tvSuelo(t, b, c[4], 2, { pasto: 14 });
      x = b(h); o += p('M' + r(h - 34) + ' ' + r(x + 4) + 'Q' + r(h + 70) + ' ' + r(x + 50) + ' ' + r(h - 30) + ' ' + r(x + 96) + 'T' + r(h - 160) + ' 960H' + r(h + 90) + 'Q' + r(h + 10) + ' ' + r(x + 180) + ' ' + r(h + 80) + ' ' + r(x + 100) + 'T' + r(h) + ' ' + r(x + 4) + 'Z', mezcla(c[4], '#ffe3b0', .62), SIN);
      o += crece(t, b, 2, 132, .44, [h], 150, function (x, y, n) { return en(x, y, .7 + n * .5, tvArbol(t, uno(t, v))); }) + tvCerco(t, b, h + 130, h + 460, noc ? '#b9a6c9' : '#fff0d2') + en(h, x + 6, 1.12, tvCasa(t, noc));
      o += en(lejos(t, sitios(t, 4, 280, 1320))[3], entre(t, 325, 350), 1.05, cosa(t, globo)) + tvSuelo(t, d, c[5], 3);
      for (i = 0; i < 16; i++) { x = t.azar() * W; o += en(x, d(x) + entre(t, 60, 180), 1, p('M0 0v-22', 'none', ' stroke="' + osc(c[5], .5) + '" stroke-width="5"') + p(estrellita(12, 6, 5), uno(t, VIVOS), SIN + ' transform="translate(0 -26)"')); }
      return o + en(s[3], d(s[3]) + 16, 1.35, sombraPiso(40) + viejo(t, oveja(t)), 0, t.azar() < .5) + actua(t, d, s[1], 1.32, peque) + actua(t, d, s[2], 1.25, bicho) + tvMarco(t, osc(c[5], .55));
    },
    desierto: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 3), a = capa(t, 1, 550, 60, 460), b = capa(t, 2, 625, 80, 520), d = capa(t, 3, 710, 44, 560), s = puestos(t, 4, 320, 1280, 1, 2), v = noc ? '#3f9a80' : '#4fb56a';
      sitios(t, 4, 80, 1520).forEach(function (x) { o += en(x, a(x) + 26, 1, tvMesa(t, r(entre(t, 110, 200)), r(entre(t, 120, 250)), mezcla(c[2], c[1], .16))); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 0 }) + crece(t, a, 1, 96, .5, [], 0, function (x, y, n) { return en(x, y, .3 + n * .3, atrasDe(t, v, tvCactus(t, v))); }) + tvSuelo(t, b, c[4], 2, { pasto: 6 });
      o += crece(t, b, 2, 170, .48, [s[0]], 150, function (x, y, n) { return en(x, y, .7 + n * .45, atrasDe(t, v, tvCactus(t, v))); }) + en(s[0], b(s[0]) + 10, 1.4, sombraPiso(60) + viejo(t, camello(t)), 0, t.azar() < .5);
      if (t.azar() < .5) o += en(lejos(t, sitios(t, 4, 290, 1310))[3], entre(t, 300, 360), 1.05, viejo(t, ovni(t, 0)), entre(t, -10, 10));
      return o + tvSuelo(t, d, c[5], 3, { pasto: 12 }) + en(s[3], d(s[3]) + 14, 1.35, viejo(t, tvCactus(t, v))) + actua(t, d, s[1], 1.32, peque, { gorro: 'sombrero' }) + actua(t, d, s[2], 1.25, bicho) + tvMarco(t, osc(c[5], .5), 'roca');
    },
    mar: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 540, 26, 300), b = capa(t, 2, 604, 30, 340), d = capa(t, 3, 672, 32, 380), e = capa(t, 4, 748, 30, 420), s = puestos(t, 4, 310, 1290, 3, 2), g = '', k = uno(t, VIVOS);
      sitios(t, 6, 260, 1340).forEach(function (x) { if (Math.abs(x - t.sol) > 170) g += 'M' + r(x) + ' ' + r(entre(t, 330, 440)) + 'q12 -16 22 0q10 -16 24 -2'; });
      o += lin(g, 6, noc ? '#dfe4ff' : osc(c[0], .6)) + vivo(t, 'vaiven', tvAgua(t, a, c[3])) + en(s[0], a(s[0]) + 26, 1.25, atrasDe(t, '#e0a35c', isla(t)));
      o += vivo(t, 'vaiven', tvAgua(t, b, c[4])) + en(s[1], b(s[1]) + 18, 1.25, cosa(t, velero), entre(t, -6, 6), t.azar() < .5) + vivo(t, 'vaiven', tvAgua(t, d, mezcla(c[4], c[5], .5))) + en(s[2], d(s[2]) + 40, 1.45, viejo(t, ballena(t)), 0, s[2] > 800);
      o += en(s[3], d(s[3]) + 26, 1.22, vivo(t, 'mece', P(t, 'M-104 -4Q-60 20 0 20Q80 20 118 -20Q60 -6 0 -8T-104 -4Z', k) + lin('M-70 6Q0 16 78 0', 5, '#fff6e4') + '<g transform="translate(0 -4)">' + (t.fondo ? '' : (t.azar() < .5 ? peque : bicho)(t, { mira: .6, pose: 'parado', brazo: 'abre' })) + '</g>'), 0, s[3] > 800);
      return o + vivo(t, 'vaiven', tvAgua(t, e, c[5])) + en(sitios(t, 3, 360, 1240).sort(function (a, b) { return Math.abs(b - s[3]) - Math.abs(a - s[3]); })[0], 722, 1.15, viejo(t, pez(t)), entre(t, 18, 40));
    },
    nieve: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 3), a = capa(t, 1, 545, 60, 420), b = capa(t, 2, 618, 70, 480), d = capa(t, 3, 708, 44, 560), s = puestos(t, 5, 310, 1290, 2, 3), v = noc ? '#3b8a86' : '#43a08a', f = '', i, q;
      sitios(t, 4, 80, 1520).forEach(function (x) { var z = entre(t, 190, 310); o += en(x, a(x) + 30, 1, tvMonte(t, r(z), r(z), mezcla(c[2], c[1], .22), true)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 0 }) + crece(t, a, 1, 72, .44, [], 0, function (x, y, n) { return en(x, y, .34 + n * .3, tvPino(t, v, true)); }) + tvSuelo(t, b, c[4], 2, { pasto: 0 }) + crece(t, b, 2, 124, .46, [s[0]], 150, function (x, y, n) { return en(x, y, .7 + n * .5, tvPino(t, v, true)); });
      o += en(s[0], b(s[0]) + 8, 1.35, viejo(t, iglu(t))) + tvSuelo(t, d, c[5], 3, { pasto: 0 }) + en(s[1], d(s[1]) + 16, 1.3, sombraPiso(48) + viejo(t, muneco(t))) + en(s[4], d(s[4]) + 18, 1.35, sombraPiso(40) + viejo(t, pinguino(t)));
      o += actua(t, d, s[2], 1.3, peque, { gorro: 'nieve', abrigo: true }) + actua(t, d, s[3], 1.2, bicho, { cuerpo: uno(t, [0, 1, 3]), color: uno(t, ['#e9f0ff', '#8fc7f2', '#a77be8', '#46bfb4']) });
      for (i = 0; i < 70; i++) { q = uno(t, [3, 5, 7]); f += ov(t.azar() * W, t.azar() * H, q, q, '#fff', SIN); }
      return o + tvMarco(t, osc(c[5], .3), 'roca') + (t.anima ? vivo(t, 'cae', f + '<g transform="translate(0 -900)">' + f + '</g>') : f);
    },
    espacio: function (t, c) {
      var i, x, o = tela(t, grad(t, [[0, mezcla(c[0], '#5a6fc4', .42)], [.5, mezcla(c[0], '#8a78cf', .4)], [.8, mezcla(c[2], '#f0a6b8', .45)]])), b = capa(t, 2, 625, 70, 480), d = capa(t, 3, 712, 44, 560), s = puestos(t, 3, 330, 1270, 0, 1), q = sitios(t, 3, 280, 1320), n = '', R = r(entre(t, 95, 130));
      for (i = 0; i < 5; i++) n += cumulo(t, i * 360 + entre(t, -80, 80), entre(t, 380, 560), entre(t, 180, 300), entre(t, 90, 170)); o += p(n, c[1], SIN + ' opacity=".55"') + estrellas(t, 80, 560) + chispas(t, 10);
      o += en(q[0], entre(t, 270, 320), 1, cosa(t, planeta, R), entre(t, -20, 12)) + en(q[1], entre(t, 220, 380), 1, cosa(t, planeta, r(R * .45)), entre(t, -20, 20)) + en(q[2], entre(t, 330, 390), 1.35, cosa(t, cohete), entre(t, 15, 50));
      function crater(x, y, a) { return OV(x, y, a, a * .3, osc(c[4], .34), SIN) + '<g transform="translate(0 ' + r(a * .08) + ')">' + OV(x, y, a * .86, a * .22, osc(c[4], .5), SIN) + '</g>' + lin('M' + r(x - a) + ' ' + r(y + a * .06) + 'a' + r(a) + ' ' + r(a * .32) + ' 0 0 0 ' + r(a * 2) + ' 0', 6, cla(c[4], .5)); }
      o += tvSuelo(t, b, c[3], 1, { pasto: 0 }); for (i = 0; i < 6; i++) { x = t.azar() * W; o += crater(x, b(x) + 40 + t.azar() * 20, entre(t, 20, 44)); }
      if (t.azar() < .6) o += en(q[1], b(q[1]) - 30, 1.1, viejo(t, ovni(t, 0))); o += tvSuelo(t, d, c[4], 3, { pasto: 0 }); for (i = 0; i < 6; i++) { x = t.azar() * W; o += crater(x, d(x) + 70 + t.azar() * 70, entre(t, 34, 74)); }
      return o + actua(t, d, s[0], 1.32, peque, { casco: true, abrigo: true }) + actua(t, d, s[1], 1.28, bicho) + actua(t, d, s[2], t.azar() < .5 ? 1.2 : .9, bicho) + tvMarco(t, osc(c[5], .6), 'roca');
    },
    submarino: function (t, c, noc) {
      var i, x, y, o = tela(t, grad(t, [[0, cla(c[1], .3)], [.4, c[0]], [.85, osc(c[2], .3)]])), a = capa(t, 1, 590, 90, 380), b = capa(t, 2, 650, 60, 460), d = capa(t, 3, 716, 40, 560), s = puestos(t, 5, 300, 1300, 2, 3), q = sitios(t, 3, 300, 1300), z = '';
      t.sol = 800; for (i = 0; i < 5; i++) { x = i * 340 + entre(t, -80, 80); z += 'M' + r(x) + ' -20h' + r(entre(t, 60, 130)) + 'l-190 760h-150Z'; } o += p(z, cla(c[1], .4), SIN + ' opacity=".28"');
      z = ''; for (i = 0; i < 4; i++) { x = i * 440 + entre(t, 0, 200); z += 'M' + r(x - 150) + ' 700Q' + r(x - 90) + ' ' + r(entre(t, 380, 480)) + ' ' + r(x) + ' ' + r(entre(t, 400, 470)) + 'Q' + r(x + 60) + ' 480 ' + r(x + 160) + ' 700Z'; } o += p(z, mezcla(c[0], c[2], .55), SIN);
      for (i = 0; i < 9; i++) o += en(i * 200 + entre(t, -60, 60), entre(t, 230, 470), entre(t, .4, .7), viejo(t, pez(t)), 0, t.azar() < .5);
      o += tvSuelo(t, a, c[2], 1, { pasto: 0 }) + crece(t, a, 1, 74, .44, [], 0, function (x, y, n) { return en(x, y, .7 + n * .9, atrasDe(t, '#3aa88a', alga(t))); }) + en(q[0], entre(t, 290, 340), 1.55, viejo(t, submarinito(t)), entre(t, -6, 6), t.azar() < .5) + en(q[1], entre(t, 300, 380), 1.35, viejo(t, medusa(t))) + (t.azar() < .6 ? en(q[2], entre(t, 340, 420), .95, viejo(t, medusa(t))) : '');
      o += tvSuelo(t, b, c[3], 2, { pasto: 0 }) + crece(t, b, 2, 96, .42, [s[0]], 110, function (x, y, n) { return en(x, y, .7 + n * .7, atrasDe(t, '#e0607a', coral(t))); }) + en(s[0], b(s[0]) + 6, 1.35, cosa(t, cofre)) + tvSuelo(t, d, c[4], 3, { pasto: 0 });
      o += en(s[1], d(s[1]) + 10, 1.6, sombraPiso(60) + viejo(t, pulpo(t))) + actua(t, d, s[2], 1.3, peque, { casco: true, abrigo: true }) + actua(t, d, s[3], 1.22, bicho, { color: uno(t, ['#46bfb4', '#7ccf6a', '#f27aa8', '#ffc648']) }) + en(s[4], d(s[4]) + 60, 1.2, P(t, estrellita(36, 18, 5), '#ff8f5a') + cara(t, 0, 0, .5), 12);
      z = ''; for (i = 0; i < 26; i++) { x = uno(t, [7, 11, 16]); y = t.azar() * W; z += vivo(t, 'sube', OV(y, 0, x, x, 'rgba(255,255,255,.22)', ' stroke="#fff" stroke-width="4" transform="translate(0 ' + r(entre(t, 180, 760)) + ')"')); } return o + z + tvMarco(t, osc(c[2], .6));
    },
    dinosaurios: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 3), a = capa(t, 1, 548, 60, 420), b = capa(t, 2, 615, 70, 480), d = capa(t, 3, 708, 44, 560), s = puestos(t, 4, 320, 1280, 1, 2), l = lejos(t, sitios(t, 3, 280, 1320)), v = ['#7ccf6a', '#ff9f6b', '#7ab8f0', '#c98af0', '#ffcf4a'], m = noc ? mezcla(c[2], '#120d2e', .42) : mezcla(c[2], c[1], .2), h = r(entre(t, 260, 320));
      o += en(l[0], a(l[0]) + 30, 1, tvMonte(t, 230, r(entre(t, 150, 210)), m)) + en(l[2], a(l[2]) + 30, 1, vivo(t, 'flota', tvNube(t, 16, -h - 50, 70, '#ffffff', '#d9cfe6') + tvNube(t, 60, -h - 110, 48, '#ffffff', '#d9cfe6')) + tvMonte(t, 280, h, m) + p('M-34 ' + r(-h * .9) + 'L-14 ' + (-h - 4) + 'H16L36 ' + r(-h * .9) + 'L44 ' + r(-h * .7) + 'Q36 ' + r(-h * .62) + ' 28 ' + r(-h * .74) + 'Q18 ' + r(-h * .5) + ' 6 ' + r(-h * .7) + 'Q-6 ' + r(-h * .58) + ' -16 ' + r(-h * .72) + 'Q-34 ' + r(-h * .6) + ' -42 ' + r(-h * .74) + 'Z', '#ff6a3d', SIN) + p('M-14 ' + (-h - 4) + 'H16L30 ' + r(-h * .9) + 'H-28Z', '#ffc14d', SIN));
      o += en(l[1], entre(t, 310, 360), 1.2, viejo(t, ptero(t)), entre(t, -10, 10)) + tvSuelo(t, a, c[3], 1, { pasto: 8 }) + crece(t, a, 1, 92, .46, l, 90, function (x, y, n) { return en(x, y, .5 + n * .45, atrasDe(t, '#3f9a5a', palma(t))); });
      o += en(s[0], b(s[0]) + 16, 1.75, viejo(t, cuello(t, uno(t, v))), 0, s[0] > 800) + tvSuelo(t, b, c[4], 2) + crece(t, b, 2, 170, .48, s, 120, function (x, y, n) { return en(x, y, .9 + n * .5, atrasDe(t, '#3f9a5a', palma(t))); }) + tvSuelo(t, d, c[5], 3);
      return o + en(s[1], d(s[1]) + 14, 1.55, sombraPiso(70) + viejo(t, rex(t, uno(t, v))), 0, s[1] > 800) + actua(t, d, s[2], 1.28, t.azar() < .7 ? peque : bicho) + en(s[3], d(s[3]) + 16, 1.2, sombraPiso(34) + viejo(t, huevo(t))) + tvMarco(t, osc(c[5], .55));
    },
    dulces: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 548, 64, 400), b = capa(t, 2, 618, 70, 470), d = capa(t, 3, 708, 44, 560), s = puestos(t, 5, 310, 1290, 2, 0), i, x, z = '';
      sitios(t, 4, 80, 1520).forEach(function (x) { var h = entre(t, 170, 280); o += en(x, a(x) + 30, 1, tvMonte(t, r(h), r(h), mezcla(uno(t, ['#b9785e', '#f08fb8', '#a893ee', c[2]]), c[1], .25), true)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 0 }) + crece(t, a, 1, 80, .44, [], 0, function (x, y, n) { return en(x, y, .5 + n * .4, atrasDe(t, '#c25a92', tvPaleta(t))); }) + tvSuelo(t, b, c[4], 2, { pasto: 0 }) + crece(t, b, 2, 132, .46, [], 0, function (x, y, n) { return en(x, y, .9 + n * .5, atrasDe(t, '#c25a92', tvPaleta(t))); }) + tvSuelo(t, d, c[5], 3, { pasto: 0 });
      for (i = 0; i < 44; i++) { x = t.azar() * W; z += en(x, d(x) + entre(t, 40, 180), 1, p('M-9 -4h18a4 4 0 0 1 0 8h-18a4 4 0 0 1 0 -8Z', uno(t, VIVOS), SIN), t.azar() * 180); }
      return o + z + en(s[0], d(s[0]) + 18, 1.3, conPatas(t, viejo(t, cupcake(t)), 36, -34, '#f27aa8'), 0, s[0] > 800) + en(s[1], d(s[1]) + 18, 1.25, conPatas(t, '<g transform="translate(0 -8)">' + cosa(t, dona, cla(c[1], .4)) + rostro(t, 0, -58, .7, '#f7b0a0', 0, { nariz: 0 }) + '</g>', 46, -46, '#e0a35c'), 0, s[1] > 800) + actua(t, d, s[2], 1.3, peque) + en(s[3], d(s[3]) + 16, 1.2, sombraPiso(34) + viejo(t, gomita(t))) + actua(t, d, s[4], .95, bicho, { color: uno(t, ['#f27aa8', '#a77be8', '#46bfb4']) });
    },
    castillo: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 540, 56, 420), b = capa(t, 2, 610, 66, 480), d = capa(t, 3, 706, 44, 560), s = puestos(t, 4, 330, 1270, 0, 1), l = lejos(t, sitios(t, 3, 360, 1240)), v = noc ? ['#3b9a78', '#2f8a80'] : ['#6cc85a', '#48b06a', '#f2b23e', '#f08fa8'], h = l[2];
      sitios(t, 4, 80, 1520).forEach(function (x) { var z = entre(t, 150, 250); o += en(x, a(x) + 30, 1, tvMonte(t, r(z * 1.1), r(z), mezcla(c[2], c[1], .32), z > 200)); });
      o += en(h, a(h) + 4, 1.45, tvPalacio(t, noc)) + tvSuelo(t, a, c[3], 1, { pasto: 8 }) + crece(t, a, 1, 70, .46, [h], 150, function (x, y, n) { return en(x, y, .34 + n * .3, tvPino(t, noc ? '#2f7a68' : '#4aa86a')); });
      o += p('M' + r(h - 24) + ' ' + r(a(h) + 2) + 'Q' + r(h - 70) + ' 640 ' + r(h + 10) + ' 700T' + r(h - 120) + ' 960H' + r(h + 120) + 'Q' + r(h + 150) + ' 740 ' + r(h + 80) + ' 690T' + r(h + 24) + ' ' + r(a(h) + 2) + 'Z', mezcla(c[4], '#ffe3b0', .62), SIN) + '';
      o += crece(t, b, 2, 140, .42, [h], 150, function (x, y, n) { return en(x, y + 10, .65 + n * .5, tvArbol(t, uno(t, v))); }) + tvSuelo(t, d, c[5], 3) + en(lejos(t, sitios(t, 4, 280, 1320))[2], entre(t, 300, 330), .9, cosa(t, globo));
      return o + actua(t, d, s[0], 1.32, peque) + actua(t, d, s[1], 1.25, bicho) + en(s[2], d(s[2]) + 16, 1.4, sombraPiso(40) + viejo(t, oveja(t)), 0, t.azar() < .5) + tvMarco(t, osc(c[5], .55));
    },
    bosque: function (t, c, noc) {
      var i, x, w, o, a = capa(t, 1, 580, 60, 420), b = capa(t, 2, 640, 56, 480), d = capa(t, 3, 712, 40, 560), s = puestos(t, 5, 310, 1290, 3, 2), q = s[0], f = '', T = noc ? '#6a5470' : '#9a6547', z = '', v = noc ? '#2f8a80' : c[4];
      t.sol = 800; o = tela(t, grad(t, [[0, c[2]], [.45, c[0]], [.75, cla(c[1], .4)]])) + OV(800, 460, 640, 300, cla(c[1], .4), SIN + ' opacity=".5"'); if (noc) o += estrellas(t, 40, 420);
      for (i = 0; i < 9; i++) { x = i * 200 + entre(t, -60, 60); w = r(entre(t, 18, 34)); z += 'M' + r(x - w) + ' 640Q' + r(x - w * .5) + ' 400 ' + r(x - w * .7) + ' -20H' + r(x + w * .7) + 'Q' + r(x + w * .5) + ' 400 ' + r(x + w) + ' 640Z'; } o += p(z, mezcla(c[2], c[0], .45), SIN);
      z = ''; for (i = 0; i < 6; i++) { x = i * 310 + entre(t, -50, 80); w = r(entre(t, 34, 52)); z += 'M' + r(x - w * 1.5) + ' 660Q' + r(x - w * .6) + ' 560 ' + r(x - w * .7) + ' -20H' + r(x + w * .7) + 'Q' + r(x + w * .6) + ' 560 ' + r(x + w * 1.6) + ' 660Z'; } o += p(z, osc(c[2], .12), SIN);
      z = ''; for (i = 0; i < 4; i++) { x = 200 + i * 380 + entre(t, -60, 60); z += 'M' + r(x) + ' -20h' + r(entre(t, 50, 110)) + 'l-210 720h-130Z'; } o += p(z, '#fffbe0', SIN + ' opacity="' + (noc ? .09 : .2) + '"');
      z = ''; for (i = 0; i < 7; i++) z += esponja(t, i * 270, entre(t, -10, 40), 200, 90, 9); o += p(z, osc(v, .3), SIN) + p(z, osc(v, .12), SIN + ' transform="translate(-10 -26)"');
      o += tvSuelo(t, a, c[3], 1) + crece(t, a, 1, 96, .42, [], 0, function (x, y, n) { return en(x, y, .5 + n * .5, tvMata(t, 70, uno(t, noc ? ['#3b9a78', '#2f8a80'] : ['#6cc85a', '#48b06a', '#f2b23e']))); });
      o += linea(osc(T, .6), 6, p('M' + r(q - 110) + ' 720Q' + r(q - 50) + ' 660 ' + r(q - 52) + ' 520T' + r(q - 60) + ' -20H' + r(q + 60) + 'Q' + r(q + 44) + ' 300 ' + r(q + 54) + ' 380Q' + r(q + 110) + ' 400 ' + r(q + 200) + ' 376l6 26q-80 40 -150 34Q' + r(q + 40) + ' 640 ' + r(q + 120) + ' 720Z', cel(t, T)) + lin('M' + r(q - 22) + ' 120q8 60 -4 120M' + r(q + 16) + ' 60q-6 80 6 150M' + r(q - 18) + ' 420q10 70 -8 140M' + r(q + 14) + ' 500q-4 50 10 90', 5) + OV(q - 2, 330, 24, 32, osc(T, .55)) + OV(q - 2, 334, 13, 20, osc(T, .8), SIN)) + en(q + 128, 388, 1.3, viejo(t, buho(t)));
      o += tvSuelo(t, b, c[4], 2) + crece(t, b, 2, 110, .42, [s[1]], 110, function (x, y, n) { return en(x, y, .6 + n * .6, viejo(t, seta(t, true))); }) + en(s[1], b(s[1]) + 12, 2.1, viejo(t, seta(t, true))) + tvSuelo(t, d, c[5], 3);
      for (i = 0; i < 16; i++) { x = uno(t, [5, 8]); f += vivo(t, 'titila', OV(entre(t, 60, 1540), entre(t, 300, 700), x, x, '#fff6a0', SIN)); }
      return o + en(s[2], d(s[2]) + 18, 1.6, sombraPiso(46) + viejo(t, zorro(t, '#ff8f4d')), 0, s[2] > 800) + actua(t, d, s[3], 1.3, t.azar() < .5 ? peque : bicho) + (t.azar() < .5 ? actua(t, d, s[4], 1.1, bicho) : en(s[4], d(s[4]) + 16, 1.4, sombraPiso(60) + viejo(t, erizo(t)))) + f + tvMarco(t, osc(c[5], .6));
    },
    ciudad: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), x = -40, w, h, z = '', s = puestos(t, 3, 330, 1270, 0, 1), v = noc ? '#2f8a80' : '#5cbf6a', k = mezcla(c[3], c[1], .25), y = function () { return 712; }, i;
      while (x < W + 60) { w = entre(t, 60, 120); h = 170 + t.ruido(x / 190, 3) * 300; z += 'M' + r(x) + ' 680V' + r(640 - h) + (t.azar() < .4 ? 'l' + r(w / 2) + ' -34l' + r(w / 2) + ' 34' : t.azar() < .5 ? 'h' + r(w / 2 - 3) + 'v-40h6v40H' + r(x + w) : 'h' + r(w)) + 'V680Z'; x += w - 6; } o += p(z, k, SIN);
      z = ''; for (i = 0; i < 60; i++) { x = t.azar() * W; z += 'M' + r(x) + ' ' + r(entre(t, 330, 600)) + 'h9v13h-9Z'; } o += p(z, noc ? '#ffe47e' : cla(k, .5), SIN + ' opacity=".5"');
      x = -30; while (x < W + 40) { w = entre(t, 120, 180); h = 170 + t.ruido(x / 230, 8) * 300; if (t.azar() < .14) { o += en(x + 60, 652, 1.1, tvArbol(t, v)); x += 120; } else { o += en(x + w / 2, 650, 1, tvEdificio(t, r(w), r(h), uno(t, VIVOS.concat(['#c98a6a', '#8fd0c4'])), noc)); x += w * 1.24 + entre(t, -8, 14); } }
      o += p('M-20 650H1620V960H-20Z', mezcla(c[5], '#e9dff0', .6), SIN) + p('M-20 650H1620v12H-20Z', cla(c[5], .75), SIN); z = ''; for (i = 0; i < 12; i++) z += 'M' + i * 145 + ' 662l-34 88'; o += lin(z, 4, mezcla(c[5], '#e9dff0', .35)) + p('M-20 750H1620V960H-20Z', osc(c[5], .2), SIN) + p('M-20 744H1620v18H-20Z', mezcla(c[5], '#e9dff0', .35), SIN) + lin('M-20 846H1620', 9, '#ffe6a0').replace('/>', ' stroke-dasharray="64 50"/>');
      [120, 620, 1120, 1540].forEach(function (x, i) { x += entre(t, -60, 60); o += i % 2 ? linea('#3a2a55', 5, lin('M' + r(x) + ' 670V430Q' + r(x) + ' 396 ' + r(x + 40) + ' 396', 16) + lin('M' + r(x) + ' 670V430Q' + r(x) + ' 396 ' + r(x + 40) + ' 396', 7, '#8d86b0') + p('M' + r(x + 22) + ' 396h44l-8 22h-28Z', '#8d86b0') + (noc ? p('M' + r(x + 28) + ' 418h32l70 240h-170Z', '#ffeb9a', SIN + ' opacity=".22"') : '')) : en(x, 672, .95, tvArbol(t, v)); });
      return o + en(entre(t, 300, 1300), 700, 1, P(t, 'M-14 6V-34Q-14 -48 0 -48T14 -34V6Z', '#e2506b') + P(t, 'M-20 -26h40v10h-40Z', '#e2506b') + P(t, 'M-19 0h38v10h-38Z', '#b93a58')) + actua(t, y, s[0], 1.28, peque) + actua(t, y, s[1], 1.22, bicho) + (t.azar() < .5 ? actua(t, y, s[2], 1.28, peque) : actua(t, y, s[2], 1.05, bicho)) + en(entre(t, 300, 620), 836, 1.7, viejo(t, auto(t))) + en(entre(t, 920, 1300), 912, 1.9, viejo(t, auto(t)), 0, true);
    }
  };
  function tvCactus(t, c) { return p('M0 -30h-34a14 14 0 0 1 -14 -14v-28a11 11 0 0 1 22 0v20h26Z', c) + p('M0 -52h30v-26a11 11 0 0 1 22 0v32a14 14 0 0 1 -14 14h-38Z', c) + p('M-23 8V-108a23 23 0 0 1 46 0V8Z', c) + lin('M-9 -100v22M-9 -62v24M9 -86v26M9 -44v24M-38 -66v12M42 -72v12', 4, cla(c, .5)) + (t.azar() < .5 ? p(esponja(t, 0, -134, 13, 11, 6), '#ff6f9c') : ''); }
  function tvPaleta(t) { var c = uno(t, VIVOS); return p('M-5 6V-70H5V6Z', '#fff3dc') + vivo(t, 'mece', OV(0, -104, 44, 44, c) + lin('M0 -104q0 -12 12 -12q18 0 18 18q0 24 -28 24q-32 0 -32 -32q0 -34 32 -36', 9, cla(c, .75))); }
  function tvPalacio(t, noc) {
    var c = uno(t, ['#e8dcf7', '#fbe3c6', '#d6e8f4']), k = uno(t, VIVOS), v = noc ? '#ffe47e' : '#5a4a8c', L = osc(c, .55), i, d = 'M-96 20V-96'; for (i = 0; i < 5; i++) d += 'h22v16h' + (i < 4 ? '20.5v-16' : '0'); d += 'V20Z';
    function T(x, w, h) { var a = w / 2, l = 'M' + (x - a - 8) + ' ' + -h + 'Q' + (x - a * .3) + ' ' + r(-h - w * .7) + ' ' + x + ' ' + r(-h - w * 1.6) + 'Q' + (x + a * .3) + ' ' + r(-h - w * .7) + ' ' + (x + a + 8) + ' ' + -h + 'Q' + x + ' ' + (-h + 12) + ' ' + (x - a - 8) + ' ' + -h + 'Z'; return p('M' + (x - a) + ' 20V' + -h + 'H' + (x + a) + 'V20Z', c) + p('M' + r(x + a * .3) + ' 20V' + -h + 'H' + (x + a) + 'V20Z', osc(c, .2), SIN) + lin('M' + (x - a) + ' 20V' + -h + 'H' + (x + a) + 'V20') + p(l, cel(t, k)) + lin('M' + x + ' ' + r(-h - w * 1.6) + 'v-30') + vivo(t, 'mece', p('M' + x + ' ' + r(-h - w * 1.6 - 30) + 'q18 -6 32 6q-14 10 -32 10Z', '#ffd24a')) + p('M' + (x - 8) + ' ' + (-h + 50) + 'v-16a8 8 0 0 1 16 0v16Z', v) + lin('M' + r(x - a + 6) + ' ' + r(-h * .5) + 'h10M' + r(x - a + 10) + ' ' + r(-h * .36) + 'h10', 4, osc(c, .25)); }
    return linea(L, 4.5, T(0, 60, r(entre(t, 190, 230))) + T(-52, 34, r(entre(t, 130, 170))) + T(56, 34, r(entre(t, 130, 170))) + p(d, c) + p('M40 20V-80H96V20Z', osc(c, .14), SIN) + lin(d) + T(-100, 48, r(entre(t, 130, 180))) + T(100, 48, r(entre(t, 130, 180))) + p('M-26 20v-46a26 26 0 0 1 52 0v46Z', cel(t, '#9a6547')) + lin('M0 -50v70M-26 -20h52M-13 -48v68M13 -48v68', 3.5) + p('M-60 -34v-14a8 8 0 0 1 16 0v14ZM44 -34v-14a8 8 0 0 1 16 0v14Z', v));
  }

  /* ───── Estilos en archivos aparte ─────
     Cada archivo de estilos/ llama a loudcover.agrega(nombre, {…}) y reemplaza las piezas de "tele" que quiera,
     usando el nombre de la función. Dentro de cada reemplazo, this es la función original. */
  var K = null, EXTRAS = {}, OTROS = ['noventa', 'retro', 'chibi', 'vinilo', 'gotico', 'editorial'];
  function gancho(n, f) { return function () { return (K && K[n] || f).apply(f, arguments); }; }
  rostro = gancho('rostro', rostro); cel = gancho('cel', cel); grad = gancho('grad', grad); linea = gancho('linea', linea); peque = gancho('peque', peque); bicho = gancho('bicho', bicho); conPatas = gancho('conPatas', conPatas); viejo = gancho('viejo', viejo); cosa = gancho('cosa', cosa); sombraPiso = gancho('sombraPiso', sombraPiso);
  tela = gancho('tela', tela); tvCielo = gancho('tvCielo', tvCielo); tvNube = gancho('tvNube', tvNube); tvSuelo = gancho('tvSuelo', tvSuelo); tvAgua = gancho('tvAgua', tvAgua); tvMonte = gancho('tvMonte', tvMonte); tvMesa = gancho('tvMesa', tvMesa); tvMarco = gancho('tvMarco', tvMarco); tvArbol = gancho('tvArbol', tvArbol); tvPino = gancho('tvPino', tvPino); tvMata = gancho('tvMata', tvMata); tvCasa = gancho('tvCasa', tvCasa); tvEdificio = gancho('tvEdificio', tvEdificio); tvPalacio = gancho('tvPalacio', tvPalacio); tvCactus = gancho('tvCactus', tvCactus); tvPaleta = gancho('tvPaleta', tvPaleta);

  /* ───── Pulso de mano y textura ─────
     El ruido también mueve el trazo: cada punto del dibujo se corre un poco con un campo suave, así nada queda recto ni redondo perfecto. */
  var SENO;
  function pulso(s, A, f) {
    var memo = {}, U = 6.283 * f, S = SENO, KX = 1024 / 6.28318;
    if (!S) { S = SENO = new Float32Array(1024); for (var z = 0; z < 1024; z++) S[z] = Math.sin(z / KX); }
    U *= KX;
    var a1 = .031 * KX, a2 = .047 * KX, a3 = .083 * KX, a4 = .109 * KX, b1 = .035 * KX, b2 = .043 * KX, b3 = .091 * KX, b4 = .101 * KX;
    function dx(x, y) { return A * (S[(x * a1 + y * a2 + U) & 1023] + .55 * S[(x * a3 - y * a4 + U * 2) & 1023]); }
    function dy(x, y) { return A * (S[(y * b1 - x * b2 + U * 3) & 1023] + .55 * S[(y * b3 + x * b4 + U) & 1023]); }
    function n(v) { var m = v < 0, q, u; q = (m ? -v : v) * 10 + .5 | 0; u = q % 10; q = (q / 10 | 0) + (u ? '.' + u : ''); return m && q !== '0' ? '-' + q : q; } // más rápido que pasar decimales a texto
    function P2(x, y) { return n(x + dx(x, y)) + ' ' + n(y + dy(x, y)); }
    function camino(d) {
      if (memo[d]) return memo[d]; if (d.length < 14 || d.indexOf('M0 0h1600') === 0) return d;
      var k = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g), i = 0, c, C, x = 0, y = 0, x0 = 0, y0 = 0, px = 0, py = 0, o = '', a, X, Y, prev = '';
      function v() { return +k[i++]; }
      function recta(X, Y) { // una recta larga se parte y cada tramo se curva un poco
        var l = Math.sqrt((X - x) * (X - x) + (Y - y) * (Y - y)), m = l > 1500 ? 0 : l < 16 ? 0 : Math.min(9, Math.ceil(l / 80)), j, a0 = x, b0 = y, a1, b1, mx, my, wx, wy;
        if (!m) { o += 'L' + P2(X, Y); return; }
        for (j = 1; j <= m; j++) { a1 = x + (X - x) * j / m; b1 = y + (Y - y) * j / m; mx = (a0 + a1) / 2; my = (b0 + b1) / 2; wx = 2 * dx(mx, my) - (dx(a0, b0) + dx(a1, b1)) / 2; wy = 2 * dy(mx, my) - (dy(a0, b0) + dy(a1, b1)) / 2; o += 'Q' + n(mx + wx) + ' ' + n(my + wy) + ' ' + P2(a1, b1); a0 = a1; b0 = b1; }
      }
      while (i < k.length) {
        if (/[a-zA-Z]/.test(k[i])) c = k[i++]; else if (c === 'M') c = 'L'; else if (c === 'm') c = 'l';
        C = c.toUpperCase(); a = c !== C; X = a ? x : 0; Y = a ? y : 0;
        if (C === 'Z') { if (Math.abs(x - x0) + Math.abs(y - y0) > 16) recta(x0, y0); o += 'Z'; x = x0; y = y0; }
        else if (C === 'M') { x = x0 = X + v(); y = y0 = Y + v(); o += 'M' + P2(x, y); }
        else if (C === 'L' || C === 'H' || C === 'V') { X = C === 'V' ? x : X + v(); Y = C === 'H' ? y : Y + v(); recta(X, Y); x = X; y = Y; }
        else if (C === 'Q' || C === 'T') { if (C === 'Q') { px = X + v(); py = Y + v(); } else if (prev === 'Q' || prev === 'T') { px = 2 * x - px; py = 2 * y - py; } else { px = x; py = y; } x = X + v(); y = Y + v(); o += 'Q' + P2(px, py) + ' ' + P2(x, y); }
        else if (C === 'C') { o += 'C' + P2(X + v(), Y + v()) + ' ' + P2(X + v(), Y + v()) + ' '; x = X + v(); y = Y + v(); o += P2(x, y); }
        else if (C === 'A') { o += 'A' + v() + ' ' + v() + ' ' + v() + ' ' + v() + ' ' + v() + ' '; x = X + v(); y = Y + v(); o += P2(x, y); }
        else return d;
        prev = C;
      }
      return (memo[d] = o);
    }
    return s.replace(/<ellipse cx="([^"]*)" cy="([^"]*)" rx="([^"]*)" ry="([^"]*)"/g, function (m, x, y, a, b) {
      x = +x; y = +y; a = +a; b = +b; if (a < 4 || a > 420) return m;
      var q = a * .56, w = b * .56, e = A * .09 * (Math.sin(x * 1.7 + y * 2.3 + a) > 0 ? 1 : -1), g = Math.min(3, a * .05) * e * 4; // óvalo dibujado a pulso
      return '<path d="' + 'M' + P2(x - a, y + g) + 'C' + P2(x - a, y - w) + ' ' + P2(x - q + g, y - b) + ' ' + P2(x + g, y - b) + 'C' + P2(x + q, y - b) + ' ' + P2(x + a, y - w - g) + ' ' + P2(x + a, y - g) + 'C' + P2(x + a, y + w) + ' ' + P2(x + q - g, y + b) + ' ' + P2(x - g, y + b) + 'C' + P2(x - q, y + b) + ' ' + P2(x - a, y + w + g) + ' ' + P2(x - a, y + g) + 'Z"';
    }).replace(/ d="([^"]*)"/g, function (m, d) { return ' d="' + camino(d) + '"'; });
  }
  // Contorno del mismo tono que el relleno, en vez de una sola línea negra para todo
  function entinta(t, s, tinta, k) {
    var c = {}, i, q; for (i in t.defs) if (/^c#[0-9a-f]{6}$/i.test(i)) c['url(#' + t.defs[i][0] + ')'] = mezcla(osc(i.slice(1), .55), tinta, k);
    return s.replace(/<path d="[^"]*" fill="(url\([^)]*\))"[^>]*\/>/g, function (m, u) { q = c[u]; return !q || m.indexOf(' stroke="') > 0 ? m : m.replace('/>', ' stroke="' + q + '"/>'); });
  }
  // Papel con grano: una imagen de 96 × 96 hecha con ruido, que se repite. Se arma una sola vez
  var grano;
  function papel() {
    if (grano) return grano; var N = 96, x, y, i, v, h = herramientas(77).h, fila = [], b = [], l = [], A1 = 1, B1 = 0, z, T = '', R = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', crc = [];
    function val(x, y, p, s) { var n = N / p, a = piso(x / p), b = piso(y / p), u = x / p - a, w = y / p - b, H = function (i, j) { return h((i % n) + s * 97, (j % n) + s * 31); }; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); return (H(a, b) * (1 - u) + H(a + 1, b) * u) * (1 - w) + (H(a, b + 1) * (1 - u) + H(a + 1, b + 1) * u) * w; }
    for (y = 0; y < N; y++) { b.push(0); for (x = 0; x < N; x++) { v = .62 * val(x, y, 3, 3) + .38 * h(x + 900, y); fila[x & 1] = Math.max(0, Math.min(15, Math.round(7.5 + (v - .5) * 19))); if (x & 1) b.push(fila[0] << 4 | fila[1]); } }
    for (i = 0; i < 256; i++) { v = i; for (x = 0; x < 8; x++) v = v & 1 ? 0xEDB88320 ^ v >>> 1 : v >>> 1; crc[i] = v >>> 0; }
    function n4(v) { return [v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255]; }
    function trozo(k, d) { var a = k.split('').map(function (c) { return c.charCodeAt(0); }).concat(d), c = 0xFFFFFFFF, i; for (i = 0; i < a.length; i++) c = crc[(c ^ a[i]) & 255] ^ c >>> 8; return n4(d.length).concat(a, n4((c ^ 0xFFFFFFFF) >>> 0)); }
    b.forEach(function (v) { A1 = (A1 + v) % 65521; B1 = (B1 + A1) % 65521; }); z = [120, 1, 1, b.length & 255, b.length >> 8, ~b.length & 255, ~b.length >> 8 & 255].concat(b, n4((B1 << 16 | A1) >>> 0));
    v = []; for (i = 0; i < 16; i++) { v = v.concat(i < 8 ? [120, 84, 78] : [255, 248, 230]); fila[i] = piso(Math.pow(Math.abs(i - 7.5) / 7.5, 1.25) * (i < 8 ? 165 : 235)); }
    l = [137, 80, 78, 71, 13, 10, 26, 10].concat(trozo('IHDR', n4(N).concat(n4(N), [4, 3, 0, 0, 0])), trozo('PLTE', v), trozo('tRNS', fila), trozo('IDAT', z), trozo('IEND', []));
    for (i = 0; i < l.length; i += 3) { v = l[i] << 16 | (l[i + 1] || 0) << 8 | (l[i + 2] || 0); T += R[v >> 18] + R[v >> 12 & 63] + (i + 1 < l.length ? R[v >> 6 & 63] : '=') + (i + 2 < l.length ? R[v & 63] : '='); }
    return (grano = 'data:image/png;base64,' + T);
  }
  // Dos capas con el mismo grano: una fina, como papel, y otra enorme, como pintura que se secó dispareja
  function textura(id, a, b) {
    return '<g data-papel=""><defs><image id="' + id + 'g" width="96" height="96" href="' + papel() + '"/><pattern id="' + id + 'p" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(8) scale(1.5)"><use href="#' + id + 'g"/></pattern><pattern id="' + id + 'm" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(24) scale(46 34)"><use href="#' + id + 'g"/></pattern></defs>'
      + p('M0 0h1600v900H0Z', 'url(#' + id + 'm)', SIN + ' opacity="' + b + '"') + p('M0 0h1600v900H0Z', 'url(#' + id + 'p)', SIN + ' opacity="' + a + '"') + '</g>';
  }

  // Plantas de primer plano. Crecen desde (0, 0) hacia arriba
  function planta(t, k, c, f) {
    var i, s = '', h = entre(t, 80, 120), q = entre(t, -24, 24), d, x, y, n, v = osc(c, .3), a;
    function tallo(w) { return lin('M0 6Q' + r(q * .2) + ' ' + r(-h * .5) + ' ' + r(q) + ' ' + r(-h), w || 6, v); }
    if (k === 'pasto') { for (i = 0; i < 7; i++) { x = (i - 3) * 6; y = entre(t, 34, 88); n = (i - 3) * entre(t, 4, 11); d = 'M' + r(x - 5) + ' 6Q' + r(x + n * .3 - 3) + ' ' + r(-y * .55) + ' ' + r(x + n) + ' ' + r(-y) + 'Q' + r(x + n * .4 + 5) + ' ' + r(-y * .4) + ' ' + r(x + 6) + ' 6Z'; s += p(d, i % 2 ? c : mezcla(c, '#f3e08a', .22), SIN); } return s; }
    if (k === 'hojas') { for (i = 0; i < 5; i++) { a = (i - 2) * 25 + entre(t, -8, 8); h = entre(t, 74, 122); s += '<g transform="rotate(' + r(a) + ')">' + P(t, 'M0 6Q-30 ' + r(-h * .42) + ' ' + r(q * .3) + ' ' + r(-h) + 'Q28 ' + r(-h * .5) + ' 0 6Z', i % 2 ? c : mezcla(c, '#d9c25a', .2), ' stroke-width="3"') + lin('M0 0Q-2 ' + r(-h * .4) + ' ' + r(q * .25) + ' ' + r(-h * .82), 2.6, v) + '</g>'; } return s; }
    if (k === 'helecho') { d = ''; for (i = 1; i < 9; i++) { a = i / 9; x = q * a * a; y = -h * 1.15 * a; n = 34 * (1 - a) + 7; d += 'M' + r(x) + ' ' + r(y) + 'q' + r(-n * .5) + ' -14 ' + r(-n) + ' ' + r(-n * .2) + 'q' + r(n * .5) + ' 10 ' + r(n) + ' ' + r(n * .2) + 'M' + r(x) + ' ' + r(y) + 'q' + r(n * .5) + ' -14 ' + r(n) + ' ' + r(-n * .2) + 'q' + r(-n * .5) + ' 10 ' + r(-n) + ' ' + r(n * .2); } return lin('M0 6Q' + r(q * .1) + ' ' + r(-h * .6) + ' ' + r(q) + ' ' + r(-h * 1.15), 5, v) + p(d, c, SIN); }
    if (k === 'alga') { for (i = 0; i < 3; i++) { x = (i - 1) * 17; y = entre(t, 90, 150); n = i % 2 ? 15 : -15; s += P(t, 'M' + (x - 9) + ' 6Q' + (x + n - 7) + ' ' + r(-y * .3) + ' ' + (x - 6) + ' ' + r(-y * .55) + 'T' + (x + n * .4) + ' ' + r(-y) + 'Q' + (x + 12 - n * .4) + ' ' + r(-y * .7) + ' ' + (x + 8) + ' ' + r(-y * .5) + 'T' + (x + 9) + ' 6Z', i === 1 ? c : mezcla(c, '#d9c25a', .25), ' stroke-width="3"'); } return s; }
    if (k === 'bayas') { s = tallo(5); for (i = 0; i < 6; i++) { a = .3 + i * .13; x = q * a; y = -h * a; n = i % 2 ? 1 : -1; s += lin('M' + r(x) + ' ' + r(y) + 'q' + 12 * n + ' -4 ' + 20 * n + ' -14', 3.4, v) + OV(x + 22 * n, y - 17, 7.5, 8, f, ' stroke-width="2.6"'); } return s; }
    // flor
    s = tallo() + P(t, 'M' + r(q * .2) + ' ' + r(-h * .34) + 'q30 -26 42 -8q-12 20 -42 8ZM' + r(q * .1) + ' ' + r(-h * .2) + 'q-30 -24 -42 -5q14 18 42 5Z', c, ' stroke-width="3"'); d = ''; n = uno(t, [5, 6, 7]); x = entre(t, 0, 6);
    for (i = 0; i < n; i++) { a = i / n * 6.283 + x; y = entre(t, 22, 29); d += 'M0 0Q' + r(Math.cos(a - .55) * y) + ' ' + r(Math.sin(a - .55) * y) + ' ' + r(Math.cos(a) * y * 1.12) + ' ' + r(Math.sin(a) * y * 1.12) + 'Q' + r(Math.cos(a + .6) * y) + ' ' + r(Math.sin(a + .6) * y) + ' 0 0Z'; }
    return s + '<g transform="translate(' + r(q) + ' ' + r(-h) + ')">' + P(t, d, f, ' stroke-width="3"') + OV(0, 0, 8.5, 8, '#f3c65a', ' stroke-width="2.6"') + '</g>';
  }
  var MATAS = { campo: ['flor', 'pasto', 'hojas', 'flor'], desierto: ['pasto', 'bayas', 'hojas'], mar: ['pasto', 'pasto', 'bayas'], nieve: ['bayas', 'helecho', 'bayas'], espacio: ['alga', 'flor', 'bayas'], submarino: ['alga', 'alga', 'hojas'], dinosaurios: ['helecho', 'hojas', 'helecho'], dulces: ['flor', 'bayas', 'flor'], castillo: ['flor', 'hojas', 'pasto', 'flor'], bosque: ['helecho', 'hojas', 'pasto', 'flor'], ciudad: ['flor', 'pasto', 'hojas'] };
  // Loma de adelante con sus plantas. y: altura; piso(x) dice dónde pisa un personaje; mata() va encima de todo
  function frente(t, f, c, noc, y0) {
    var y = capa(t, 6, y0 || 800, 34, 620), V = noc ? ['#4f8f7c', '#3f7f86', '#6f8f6a'] : f === 'desierto' ? ['#9aa05a', '#b58f4e', '#7f9a62'] : f === 'mar' ? ['#a9a860', '#7fa070', '#c2aa62'] : f === 'nieve' ? ['#6f9a8c', '#86a99c', '#5f8a86'] : f === 'dulces' ? ['#8cc0a0', '#b7a0d8', '#7fb4c0'] : f === 'espacio' ? ['#6fa8a0', '#9a80c0', '#c07f9a'] : ['#6fa35a', '#8fb35a', '#4f8f62'],
      F = noc ? ['#e8b7c0', '#f0d9a0', '#b9b0e0'] : ['#f0866a', '#f5b85a', '#e88aa4', '#fff1dc', '#b59ad8'], s = MATAS[f], b = f === 'mar' ? mezcla('#f0d6a0', c[5], noc ? .55 : .12) : f === 'ciudad' ? mezcla(V[0], c[5], .3) : c[5];
    function pon(x, h, z, k) { return en(x, y(x) + h, z, vivo(t, 'mece', planta(t, k || uno(t, s), uno(t, V), uno(t, F))), entre(t, -7, 7), t.azar() < .5); }
    return {
      y: y, suelo: function () { var o = '', i; for (i = 0; i < 9; i++) o += pon(i * 200 + entre(t, -70, 70), 10, entre(t, .6, .95)); return o + tvSuelo(t, y, b, 3, { pasto: f === 'mar' || f === 'nieve' || f === 'dulces' || f === 'espacio' ? 0 : 12 }); },
      mata: function () { var o = '', i, l = [40, 150, 270, 390, 1210, 1330, 1450, 1560]; for (i = 0; i < 8; i++) o += pon(l[i] + entre(t, -26, 26), entre(t, 90, 130), entre(t, 1.25, 1.9) + (i === 0 || i === 7 ? .8 : 0)); for (i = 0; i < 7; i++) o += pon(470 + i * 110 + entre(t, -30, 30), entre(t, 106, 130), entre(t, .7, 1), i % 3 === 1 ? 'pasto' : 0); return o; }
    };
  }

  // Un estilo puede armar su propia composición con escena(t, c, noc, q): q.fondo() da el paisaje sin protagonistas ni marco,
  // y q.con({…}) agrega la ropa que pide el lugar (casco en el espacio, gorro en la nieve)
  var TRAJE = { desierto: { gorro: 'sombrero' }, nieve: { gorro: 'nieve', abrigo: true }, espacio: { casco: true, abrigo: true }, submarino: { casco: true, abrigo: true } }, marcoBase = tvMarco;
  tvMarco = function (t, c, k) { return t.fondo ? '' : marcoBase(t, c, k); };
  function escenario(t, f, c, noc) {
    return { figura: f, frente: function (y) { return frente(t, f, c, noc, y); }, fondo: function () { t.fondo = 1; var s = TELE[f](t, c, noc); t.fondo = 0; return s; }, con: function (o, solo) { var k, q = TRAJE[f] || {}; o = o || {}; for (k in q) if (!solo || k === 'gorro') o[k] = q[k]; return o; } };
  }

  function loudcover(o) {
    o = o || {};
    var s = o.semilla ? +o.semilla : 1 + piso(Math.random() * 999999), t = herramientas(s), A = Object.keys(FIGURAS), E = Object.keys(ESCENAS), n = o.figura === 'caricatura' ? E : o.figura === 'abstracta' ? A : A.concat(E), a = t.azar(), b = t.azar();
    var f = A.concat(E).indexOf(o.figura) >= 0 ? o.figura : n[piso(a * n.length)], P = TONOS[f] || PALETAS;
    var q = o.paleta === undefined || o.paleta === '' ? piso(b * P.length) : (+o.paleta || 0) % P.length, c = P[q];
    var toon = !!ESCENAS[f], an = !(o.animar === undefined || o.animar === null || o.animar === false || o.animar === 'no' || o.animar === 'false'), e = toon ? (ESTILOS.indexOf(o.estilo) >= 0 ? o.estilo : o.estilo === 'azar' ? ESTILOS[piso(t.h(3, 71) * ESTILOS.length)] : 'tele') : null, x;
    t.anima = an; t.n = 0; t.est = e; t.defs = {}; t.nd = 0; t.pre = 'lc' + s + f.slice(0, 3) + q + (e === 'tele' ? 't' : e) + '-';
    K = e === 'tele' ? {} : EXTRAS[e] || null;
    if (K) {
      if (q === 2) c = c.map(function (v) { return mezcla(v, f === 'bosque' ? '#74c4b4' : '#8f93d6', f === 'bosque' ? .5 : .24); }); // noche clara, no tenebrosa
      x = K.escena ? K.escena(t, c, q === 2, escenario(t, f, c, q === 2)) : TELE[f](t, c, q === 2); if (K.final) x = K.final(t, x, c, q === 2);
      if (K.trazo !== 0) x = entinta(t, x, K.tinta && K.tinta !== 'none' ? K.tinta : LAPIZ, K.trazo || .3); x = pulso(x, K.pulso || 1.5, t.h(5, 9)) + textura(t.pre, K.grano || .24, K.mancha || .1);
      x = '<defs>' + Object.keys(t.defs).map(function (k) { return t.defs[k][1]; }).join('') + '</defs><g stroke="' + (K.tinta || LAPIZ) + '" stroke-width="' + (K.grosor || 6) + '" stroke-linejoin="round" stroke-linecap="round">' + x + '</g>'; K = null;
    }
    else x = toon ? pulso(estilar(t, e, ESCENAS[f](t, c, q === 2), c, 'lc' + s + f.slice(0, 3) + q + e.charAt(0) + (e === 'plano' ? 'l' : '') + '-'), 1.5, t.h(5, 9)) + textura(t.pre, .24, .1) : '<path fill="' + c[0] + '" d="M0 0h1600v900H0Z"/>' + (an ? animarTrama(t, f, FIGURAS[f](t, c)) : FIGURAS[f](t, c));
    loudcover.ultima = { figura: f, semilla: s, paleta: q, estilo: e, animar: an };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block;background:' + c[0] + '">' + (an ? CSS : '') + x + '</svg>';
  }
  loudcover.abstractas = Object.keys(FIGURAS); loudcover.caricaturas = Object.keys(ESCENAS); loudcover.figuras = loudcover.abstractas.concat(loudcover.caricaturas);
  loudcover.paletas = PALETAS; loudcover.ambientes = AMBIENTES; loudcover.estilos = ESTILOS; loudcover.tonos = TONOS;
  loudcover.extras = OTROS; loudcover.agrega = function (n, k) { EXTRAS[n] = k; if (ESTILOS.indexOf(n) < 0) ESTILOS.push(n); if (loudcover.listo) loudcover.listo(n); };
  // Lo que usan los estilos de estilos/
  loudcover.util = { W: W, H: H, SIN: SIN, LAPIZ: LAPIZ, VIVOS: VIVOS, PIELES: PIELES, PELOS: PELOS, r: r, r1: r1, piso: piso, p: p, lin: lin, ov: ov, OV: OV, P: P, en: en, uno: uno, entre: entre, sitios: sitios, curva: curva, esponja: esponja, estrellita: estrellita, cumulo: cumulo, estrellas: estrellas, chispas: chispas, lunares: lunares, vivo: vivo, rgb: rgb, mezcla: mezcla, luz: luz, osc: osc, cla: cla, goma: goma, cel: cel, grad: grad, celar: celar, gorro: gorro, sombraPiso: sombraPiso, bicho: bicho, planta: planta };
  // Pausa el movimiento cuando la portada no se ve. Si el equipo es muy lento (menos de unos 16 cuadros por segundo), la deja quieta para no trabar la página
  var ojo;
  function mide(e) {
    var n = 0, t0, raf = raiz.requestAnimationFrame; if (e.lcMide || e.classList.contains('calmo-lc') || !e.querySelector('[class^=lc-]')) return; e.lcMide = true;
    raf(function k(t) {
      if (e.classList.contains('quieto-lc') || document.hidden) { e.lcMide = false; return; }
      if (n === 12) t0 = t; if (n++ < 52) return raf(k);
      e.lcMide = false; if ((t - t0) / 40 > 60) e.classList.add('calmo-lc');
    });
  }
  // Con movimiento, el papel va en una capa propia: así el navegador no lo vuelve a pintar en cada cuadro
  function separa(e) {
    var g = e.querySelector('svg > g > [data-papel], svg > [data-papel]'), s = g && g.ownerSVGElement, d = s && s.parentNode, n; if (!s || !e.querySelector('[class^=lc-]')) return;
    n = s.cloneNode(false); n.removeAttribute('style'); n.appendChild(g); n.style.cssText = 'display:block;position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;will-change:transform';
    if (raiz.getComputedStyle(d).position === 'static') d.style.position = 'relative'; d.insertBefore(n, s.nextSibling);
  }
  loudcover.vigila = function (e) {
    separa(e);
    if (!raiz.IntersectionObserver) return;
    ojo = ojo || new IntersectionObserver(function (l) { l.forEach(function (q) { q.target.classList.toggle('quieto-lc', !q.isIntersecting); if (q.isIntersecting) mide(q.target); }); });
    e.classList.remove('calmo-lc'); ojo.unobserve(e); ojo.observe(e); // dibujo nuevo, medida nueva
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = loudcover;
  else {
    raiz.loudcover = loudcover;
    var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, ''), cajas = [].slice.call(document.querySelectorAll('[data-loudcover],[data-portada]')), pinta = function (e) { e.innerHTML = loudcover(e.dataset); loudcover.vigila(e); };
    var falta = function (e) { return OTROS.indexOf(e.dataset.estilo) >= 0 && !EXTRAS[e.dataset.estilo]; }, espera = cajas.filter(falta);
    cajas.forEach(function (e) { if (!falta(e)) pinta(e); });
    loudcover.listo = function () { espera = espera.filter(function (e) { if (falta(e)) return true; pinta(e); }); };
    // Si la página pide un estilo y no trae su archivo, lo busca al lado de este. Si no llega, dibuja con tele
    var busca = function () { var ya = {}; espera.forEach(function (e) { var n = e.dataset.estilo, s; if (ya[n]) return; ya[n] = 1; s = document.createElement('script'); s.src = base + 'estilos/' + n + '.js'; s.onerror = function () { espera = espera.filter(function (e) { if (e.dataset.estilo !== n) return true; pinta(e); }); }; document.head.appendChild(s); }); };
    if (espera.length) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', busca); else busca(); }
  }
})(typeof window !== 'undefined' ? window : this);
