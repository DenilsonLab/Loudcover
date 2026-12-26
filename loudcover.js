/* Loudcover: portadas SVG al azar, sin dependencias. Licencia MIT, (c) 2026 DenilsonLab.
   Uso:  <div data-loudcover style="height:60vh"></div> y, justo después, este archivo como script.
   Opcional en el div: data-figura="olas" data-semilla="7" data-paleta="2"
   data-figura también acepta "caricatura" (un paisaje al azar) y "abstracta" (una trama al azar).
   En las caricaturas, data-paleta es el ambiente: 0 día, 1 atardecer, 2 noche, 3 caramelo.
   data-estilo cambia cómo se dibuja la caricatura: contorno, plano, comic, lapiz, pizarra, recorte o duotono.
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
    embrujado: ['#b7d3c4 #d6e7d8 #8fa5a5 #9db08a #7f9673 #667e60', '#f58a4b #ffb56b #7a3f66 #8a5570 #6d3f5e #50304d', '#221c48 #3a2f70 #45397d #4a4685 #3a366f #2b2857', '#d8b8f0 #ecd9fa #a682d6 #9fd8b8 #7cc4a4 #5caa8e'],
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
  function fantasma(t) { return p('M-36 6Q-44 -90 0 -90T36 6l-12 -11l-12 11l-12 -11l-12 11l-12 -11Z', '#fff') + p('M-36 -40q-22 -2 -24 -18q14 2 24 -2ZM36 -40q22 -2 24 -18q-14 2 -24 -2Z', '#fff') + cara(t, 0, -56, 1); }
  function calabaza(t) { return p('M-6 -58q-2 -16 10 -20l8 6q-8 4 -7 14Z', '#5a9a4a') + ov(-26, -28, 26, 31, '#ff8f3d') + ov(26, -28, 26, 31, '#ff8f3d') + ov(0, -28, 27, 34, '#ffa24d') + p('M-24 -34l9 -14l9 14ZM6 -34l9 -14l9 14ZM-26 -20q26 12 52 0q-6 22 -26 22t-26 -22Z', '#ffe45a', ' stroke-width="3"'); }
  function lapida(t) { return p('M-28 8v-50a28 28 0 0 1 56 0v50Z', '#b4b6cc') + (t.azar() < .6 ? cara(t, 0, -36, .7) : lin('M0 -56v34M-11 -45h22', 5)); }
  function seco(t, c) { return p('M-13 8Q-5 -40 -15 -72L-50 -98L-43 -106L-13 -90L-9 -136H1L5 -88L38 -114L45 -107L13 -66Q7 -30 15 8Z', c); }
  function murcielago(t) { return p('M0 -8Q-6 -20 -13 -10Q-34 -28 -56 -4Q-38 -6 -32 8Q-18 -2 -10 10L0 18L10 10Q18 -2 32 8Q38 -6 56 -4Q34 -28 13 -10Q6 -20 0 -8Z', '#5a4c86') + ov(-6, 0, 3, 4, '#ffe45a', SIN) + ov(6, 0, 3, 4, '#ffe45a', SIN); }
  function casona(t) { return p('M36 -96V-196H84V-90Z', '#7a64a8') + p('M26 -192L60 -258L94 -192Z', '#4a3b78') + p('M52 -170a8 8 0 0 1 16 0v22h-16Z', '#ffe07a') + p('M-78 8L-68 -108H62L74 8Z', '#8a72b8') + p('M-90 -102L-14 -178L82 -102Z', '#4a3b78') + p('M-46 -84l28 6v26h-28ZM16 -78l28 -6v32h-28Z', '#ffe07a') + p('M-24 8v-34q24 -24 44 0v34l-10 -10l-12 10l-12 -10Z', '#3a2f5e') + ov(-12, -136, 11, 11, '#ffe07a'); }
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
  function dragon(t) { var c = uno(t, ['#a678e0', '#5cc46a', '#ff7a59', '#4fc3b0']); return p('M-26 -86Q-40 -160 -104 -164Q-92 -146 -100 -128Q-82 -132 -78 -112Q-60 -116 -52 -92Q-38 -96 -20 -72Z', '#ffd98a') + rex(t, c) + p('M18 -158l-8 -24l22 20ZM40 -162l4 -24l14 24Z', '#ffd84d'); }
  function caballero(t) { var k = uno(t, VIVOS); return lin('M38 -20V-92M26 -38h24', 6) + p('M-24 6V-38Q-24 -54 0 -54T24 -38V6H6V-8H-6V6Z', '#b9c4dc') + p('M-2 -112Q-34 -128 -38 -96Q-20 -106 -4 -98Z', k) + p('M-26 -52V-78Q-26 -104 0 -104T26 -78V-52Z', '#cdd6ea') + p('M-20 -84h40v24h-40Z', '#fff3dc', ' stroke-width="4"') + cara(t, 0, -74, .55) + p('M-44 -42h32v18q-2 18 -16 24q-14 -6 -16 -24Z', k) + lin('M-28 -36v28M-38 -26h20', 4, '#fff'); }

  // Qué se mueve y cómo, cuando se pide animar
  nube = mueve(nube, 'deriva'); globo = mueve(globo, 'flota'); ovni = mueve(ovni, 'flota'); velero = mueve(velero, 'mece'); ballena = mueve(ballena, 'flota'); pez = mueve(pez, 'flota');
  oveja = mueve(oveja, 'salta'); pinguino = mueve(pinguino, 'salta'); marciano = mueve(marciano, 'salta'); camello = mueve(camello, 'mece'); arbol = mueve(arbol, 'mece'); pino = mueve(pino, 'mece'); palma = mueve(palma, 'mece'); cactus = mueve(cactus, 'mece');
  cohete = mueve(cohete, 'flota'); planeta = mueve(planeta, 'flota'); auto = mueve(auto, 'maneja'); muneco = mueve(muneco, 'mece'); medusa = mueve(medusa, 'flota'); pulpo = mueve(pulpo, 'flota'); submarinito = mueve(submarinito, 'flota'); alga = mueve(alga, 'mece');
  rex = mueve(rex, 'salta'); cuello = mueve(cuello, 'mece'); ptero = mueve(ptero, 'flota'); huevo = mueve(huevo, 'mece'); fantasma = mueve(fantasma, 'flota'); murcielago = mueve(murcielago, 'flota'); calabaza = mueve(calabaza, 'mece'); seco = mueve(seco, 'mece');
  zorro = mueve(zorro, 'mece'); buho = mueve(buho, 'mece'); erizo = mueve(erizo, 'salta'); seta = mueve(seta, 'mece'); paletaDulce = mueve(paletaDulce, 'mece'); helado = mueve(helado, 'mece'); cupcake = mueve(cupcake, 'salta'); gomita = mueve(gomita, 'salta'); caballero = mueve(caballero, 'salta');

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
    embrujado: function (t, c, noc) {
      var o = cielo(t, c, true, 2), a = capa(t, 1, 555, 70, 400), b = capa(t, 2, 630, 70, 460), d = capa(t, 3, 715, 50, 520), s = sitios(t, 6, 290, 1310), l = lejos(t, sitios(t, 4, 280, 1320)), k = '#4a3b6e';
      [l[1], l[2], l[3]].forEach(function (x) { o += en(x, entre(t, 220, 400), entre(t, .7, 1.2), murcielago(t), entre(t, -14, 14)); });
      o += suelo(a, c[3]) + crece(t, a, 1, 120, .48, [s[0]], 130, function (x, y, n) { return en(x, y, .5 + n * .5, seco(t, k)); }) + en(s[0], a(s[0]) + 12, 1.15, casona(t));
      o += suelo(b, c[4]) + crece(t, b, 2, 92, .42, [s[1]], 80, function (x, y, n) { return en(x, y, .55 + n * .35, lapida(t)); }) + en(s[1], b(s[1]) - 26, 1.1, fantasma(t)) + en(l[3], entre(t, 440, 490), .8, fantasma(t), -8) + suelo(d, c[5]);
      return o + en(s[2], d(s[2]) + 16, 1.25, calabaza(t)) + en(s[3], d(s[3]) + 16, .9, calabaza(t)) + en(s[4], d(s[4]) + 14, 1.05, zorro(t, '#5a4c86')) + en(s[5], d(s[5]) + 12, 1, lapida(t));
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
      return o + en(s[0], d(s[0]) + 12, 1.1, dragon(t), 0, s[1] < s[0]) + en(s[1], d(s[1]) + 14, 1.1, caballero(t), 0, s[1] > s[0]) + (t.azar() < .5 ? en(s[2], d(s[2]) + 14, .9, oveja(t)) : en(s[2], d(s[2]) + 14, .8, caballero(t)));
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
  var ESTILOS = ['contorno', 'plano', 'comic', 'lapiz', 'pizarra', 'recorte', 'duotono'];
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
    + '.lc-capa{animation-name:lc-capa;animation-duration:7s}@keyframes lc-capa{from{transform:translate(-14px,-8px)}to{transform:translate(14px,8px)}}'
    + '.lc-late{animation-name:lc-late;animation-duration:2.8s}@keyframes lc-late{from{opacity:.55}to{opacity:1}}'
    + '.lc-corre{stroke-dasharray:120 34;animation-name:lc-corre;animation-duration:4s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-corre{to{stroke-dashoffset:-154}}'
    + '.quieto-lc [class^=lc-]{animation-play-state:paused}@media(prefers-reduced-motion:reduce){[class^=lc-]{animation:none!important}}</style>';
  // Las tramas abstractas se animan por capas completas
  function animarTrama(t, f, s) { var k = { papel: 'capa', olas: 'vaiven', corrientes: 'corre', mosaico: 'late', azulejos: 'late', puntos: 'late' }[f], n = 0; return s.replace(f === 'papel' ? /<g fill-rule/g : /<(path|circle) /g, function (m) { n++; return f === 'azulejos' && n < 6 ? m : m.replace(/^<\w+/, '$& class="lc-' + k + '" style="animation-delay:-' + r(t.h(n, 55) * 200) / 10 + 's"'); }); }

  function loudcover(o) {
    o = o || {};
    var s = o.semilla ? +o.semilla : 1 + piso(Math.random() * 999999), t = herramientas(s), A = Object.keys(FIGURAS), E = Object.keys(ESCENAS), n = o.figura === 'caricatura' ? E : o.figura === 'abstracta' ? A : A.concat(E), a = t.azar(), b = t.azar();
    var f = A.concat(E).indexOf(o.figura) >= 0 ? o.figura : n[piso(a * n.length)], P = TONOS[f] || PALETAS;
    var q = o.paleta === undefined || o.paleta === '' ? piso(b * P.length) : (+o.paleta || 0) % P.length, c = P[q];
    var toon = !!ESCENAS[f], an = !(o.animar === undefined || o.animar === null || o.animar === false || o.animar === 'no' || o.animar === 'false'), e = toon ? (ESTILOS.indexOf(o.estilo) >= 0 ? o.estilo : ESTILOS[piso(t.h(3, 71) * ESTILOS.length)]) : null, x;
    t.anima = an; t.n = 0; t.est = e;
    x = toon ? estilar(t, e, ESCENAS[f](t, c, q === 2), c, 'lc' + s + f.slice(0, 3) + q + e.charAt(0) + (e === 'plano' ? 'l' : '') + '-') : '<path fill="' + c[0] + '" d="M0 0h1600v900H0Z"/>' + (an ? animarTrama(t, f, FIGURAS[f](t, c)) : FIGURAS[f](t, c));
    loudcover.ultima = { figura: f, semilla: s, paleta: q, estilo: e, animar: an };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block;background:' + c[0] + '">' + (an ? CSS : '') + x + '</svg>';
  }
  loudcover.abstractas = Object.keys(FIGURAS); loudcover.caricaturas = Object.keys(ESCENAS); loudcover.figuras = loudcover.abstractas.concat(loudcover.caricaturas);
  loudcover.paletas = PALETAS; loudcover.ambientes = AMBIENTES; loudcover.estilos = ESTILOS; loudcover.tonos = TONOS;
  if (typeof module !== 'undefined' && module.exports) module.exports = loudcover;
  else { raiz.loudcover = loudcover; 
    // Pausa el movimiento de las portadas que no están a la vista
    var ojo = raiz.IntersectionObserver && new IntersectionObserver(function (l) { l.forEach(function (e) { e.target.classList.toggle('quieto-lc', !e.isIntersecting); }); });
    [].forEach.call(document.querySelectorAll('[data-loudcover],[data-portada]'), function (e) { e.innerHTML = loudcover(e.dataset); if (ojo) ojo.observe(e); });
   }
})(this);
