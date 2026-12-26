/* Loudcover: portadas SVG al azar, sin dependencias.
   Uso:  <div data-loudcover style="height:60vh"></div> y, justo después, este archivo como script.
   Opcional en el div: data-figura="olas" data-semilla="7" data-paleta="2"
   data-figura también acepta "caricatura" (un paisaje al azar) y "abstracta" (una trama al azar).
   En las caricaturas, data-paleta es el ambiente: 0 día, 1 atardecer, 2 noche, 3 caramelo.
   Desde código (también en Node): loudcover({ figura, semilla, paleta }) devuelve el SVG como texto. */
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
    return { azar: azar, ruido: ruido };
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
    ciudad: ['#a6e3f5 #d2f3fb #9cb8dd #b9cdea #7cc66a #5f6480', '#ffb48a #ffd5a0 #b7789f #d096ab #a59a50 #584a6b', '#262f6b #37438c #3b4a8f #4c5ca6 #2f7263 #33305a', '#ffcfe2 #ffe6f0 #c7b0ec #dccbf6 #7fd8bb #7a6a9c']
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
  function cara(t, x, y, s) {
    var o = '', k = piso(t.azar() * 5), i;
    for (i = -1; i < 2; i += 2) o += k == 1 || (k == 2 && i > 0) ? lin('M' + (i * 14 - 6) + ' 0q6 -7 12 0', 4) : ov(i * 14, 0, 5.5, 6.5, TINTA, SIN) + ov(i * 14 + 2, -2, 2, 2, '#fff', SIN);
    o += ov(-24, 10, 6, 4, '#ff7d8c', SIN + ' opacity=".65"') + ov(24, 10, 6, 4, '#ff7d8c', SIN + ' opacity=".65"');
    return en(x, y, s, o + (k == 3 ? ov(0, 13, 4, 5.5, '#b8304c', ' stroke-width="3"') : k == 4 ? lin('M-8 11q8 8 16 0', 4) : p('M-10 9h20q-1 13 -10 13t-10 -13Z', '#b8304c', ' stroke-width="3"')));
  }

  function nube(t, noc) { return p(esponja(t, 0, 0, 84, 30, 9), noc ? '#c4cff0' : '#fff') + (t.azar() < .4 ? cara(t, 0, -4, .8) : ''); }
  function pino(t, c, nev) { return p('M-9 -4v24h18v-24Z', '#8a5a44') + p('M0 -150L34 -98H20L48 -52H30L60 0H-60L-30 -52H-48L-20 -98H-34Z', c) + (nev ? p('M0 -150L34 -98L16 -106L4 -94L-14 -106L-34 -98Z', '#fff') : ''); }
  function arbol(t, c) { var o = p('M-10 4L-6 -60H6L10 4Z', '#8a5a44') + p(esponja(t, 0, -92, 50, 44, 8), c), i, k = t.azar(); if (k < .35) for (i = 0; i < 5; i++) o += ov(entre(t, -38, 38), entre(t, -122, -66), 6, 6, '#ff5d5d', ' stroke-width="3"'); else if (k < .6) o += cara(t, 0, -94, .9); return o; }
  function monte(t, w, h, c, nev) { function q(a, b) { return r(a * w) + ' ' + r(-b * h); } return p('M' + -w + ' 40V0Q' + q(-.35, .55) + ' ' + q(-.12, .95) + 'Q' + q(0, 1.06) + ' ' + q(.12, .95) + 'Q' + q(.35, .55) + ' ' + w + ' 0V40Z', c) + (nev ? p('M' + q(-.296, .697) + 'Q' + q(-.189, .83) + ' ' + q(-.12, .95) + 'Q' + q(0, 1.06) + ' ' + q(.12, .95) + 'Q' + q(.189, .83) + ' ' + q(.296, .697) + 'L' + q(.15, .77) + 'L' + q(.05, .64) + 'L' + q(-.07, .76) + 'L' + q(-.18, .63) + 'Z', '#fff') : '') + (t.azar() < .7 ? cara(t, 0, -h * .5, h / 160) : ''); }
  function casa(t, noc) { var c = uno(t, VIVOS), v = noc ? '#ffe07a' : '#d7f3fb'; return p('M22 -132h20v60h-20Z', '#c9826b') + p(esponja(t, 40, -156, 15, 11, 6), '#fff') + p(esponja(t, 60, -186, 21, 14, 7), '#fff') + p('M-52 8v-70h104v70Z', '#fff3dc') + p('M-68 -56L0 -116L68 -56Z', c) + p('M-13 8v-40a13 13 0 0 1 26 0v40Z', c) + p('M-42 -44h18v18h-18ZM24 -44h18v18h-18Z', v); }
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
  function capa(t, k, base, amp, esc) { return function (x) { return base + (t.ruido(x / esc + k * 17, k * 5.3) - .5) * amp; }; }
  function suelo(y, c) { var q = [], x; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); return p(curva(q) + 'V' + (H + 60) + 'H-160Z', c); }
  function agua(y, c) { var x, d = 'M-80 ' + r(y(-80)); for (x = 0; x <= W + 80; x += 80) d += 'Q' + (x - 40) + ' ' + r((y(x - 80) + y(x)) / 2 + 26) + ' ' + x + ' ' + r(y(x)); return p(d + 'V' + (H + 60) + 'H-80Z', c); }
  function cielo(t, c, noc, nubes) {
    var x = entre(t, 330, 1270), y = entre(t, 255, 310), o = ov(x, y, 330, 330, c[1], SIN + ' opacity=".5"') + ov(x, y, 210, 210, c[1], SIN), i, l;
    t.sol = x;
    if (noc) { for (i = 0; i < 46; i++) o += ov(t.azar() * W, 40 + t.azar() * 480, uno(t, [2, 3, 4]), uno(t, [2, 3, 4]), '#fff3b8', SIN); o += ov(x, y, 74, 74, '#ffeeb8') + ov(x - 40, y + 34, 11, 9, '#e8cf90', SIN) + ov(x + 44, y - 36, 14, 12, '#e8cf90', SIN) + cara(t, x, y - 6, 1.35); }
    else { var d = ''; for (i = 0; i < 12; i++) { var a = i / 12 * 6.283; d += 'M' + r(x + Math.cos(a - .15) * 88) + ' ' + r(y + Math.sin(a - .15) * 88) + 'L' + r(x + Math.cos(a) * 118) + ' ' + r(y + Math.sin(a) * 118) + 'L' + r(x + Math.cos(a + .15) * 88) + ' ' + r(y + Math.sin(a + .15) * 88) + 'Z'; } o += p(d, '#ffb03a') + ov(x, y, 74, 74, '#ffd84d') + cara(t, x, y - 6, 1.35); }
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
      o += lin(g, 5, noc ? '#c4cff0' : '') + agua(a, c[3]) + en(s[0], a(s[0]) + 26, 1.05, isla(t)) + (t.azar() < .5 ? en(s[4], a(s[4]) + 10, .62, velero(t)) : '');
      o += agua(b, c[4]) + en(s[1], b(s[1]) + 14, 1.05, velero(t), entre(t, -7, 7), t.azar() < .5) + agua(d, c[4]) + en(s[2], d(s[2]) + 34, entre(t, 1, 1.35), ballena(t), 0, t.azar() < .5);
      return o + agua(e, c[5]) + en(s[3], e(s[3]) - 44, 1.05, pez(t), entre(t, 18, 40)) + lin('M' + r(s[3] - 40) + ' ' + r(e(s[3]) + 6) + 'q34 -20 68 0', 6, '#fff');
    },
    nieve: function (t, c, noc) {
      var o = cielo(t, c, noc, 3), a = capa(t, 1, 545, 60, 420), b = capa(t, 2, 620, 80, 480), d = capa(t, 3, 718, 56, 520), s = sitios(t, 4, 300, 1300), l = sitios(t, 3, 180, 1420), i;
      l.forEach(function (x) { var h = entre(t, 180, 280); o += en(x, a(x) + 30, 1, monte(t, r(h), r(h), c[2], true)); });
      o += suelo(a, c[3]) + crece(t, a, 1, 66, .46, l, 66, function (x, y, n) { return en(x, y, .34 + n * .3, pino(t, '#4aa38a', true)); }) + suelo(b, c[4]);
      o += crece(t, b, 2, 118, .46, [s[0]], 140, function (x, y, n) { return en(x, y, .55 + n * .5, pino(t, '#3c9180', true)); }) + en(s[0], b(s[0]) + 6, 1.1, iglu(t)) + suelo(d, c[5]) + en(s[1], d(s[1]) + 16, 1.15, muneco(t));
      [s[2], s[2] + 84, s[3]].forEach(function (x, i) { if (i != 1 || t.azar() < .7) o += en(x, d(x) + 16, i == 1 ? .72 : entre(t, .95, 1.15), pinguino(t)); });
      for (i = 0; i < 70; i++) { var q = uno(t, [3, 4, 6]); o += ov(t.azar() * W, t.azar() * H, q, q, '#fff', SIN); }
      return o;
    },
    espacio: function (t, c) {
      var o = '', i, x, y, b = capa(t, 2, 640, 80, 480), d = capa(t, 3, 725, 60, 520), s = sitios(t, 4, 300, 1300), q = sitios(t, 3, 260, 1340), e = '';
      for (i = 0; i < 70; i++) { x = uno(t, [2, 3, 4]); o += ov(t.azar() * W, t.azar() * 640, x, x, '#fff3b8', SIN); }
      for (i = 0; i < 9; i++) e += 'M' + r(t.azar() * W) + ' ' + r(entre(t, 120, 480)) + 'q3 13 15 15q-12 3 -15 15q-3 -12 -15 -15q12 -2 15 -15Z';
      o = ov(q[0], 300, 330, 330, c[1], SIN) + o + p(e, '#fff3b8', SIN) + en(q[0], entre(t, 280, 330), 1, planeta(t, r(entre(t, 78, 112))), entre(t, -20, 12)) + en(q[1], entre(t, 230, 400), 1, planeta(t, r(entre(t, 34, 56))), entre(t, -20, 20));
      o += en(q[2], entre(t, 330, 400), 1.15, cohete(t), entre(t, 15, 50)) + suelo(b, c[3]);
      function crater(x, y, a) { return ov(x, y, a, r(a * .3), 'rgba(43,37,64,.28)', ' stroke-width="4"'); }
      for (i = 0; i < 6; i++) { x = t.azar() * W; o += crater(x, b(x) + 34 + t.azar() * 20, r(entre(t, 18, 44))); }
      if (t.azar() < .6) o += en(s[3], b(s[3]) - 6, .95, ovni(t, 0)); o += en(s[0], b(s[0]) + 12, .95, marciano(t)) + suelo(d, c[4]);
      for (i = 0; i < 6; i++) { x = t.azar() * W; o += crater(x, d(x) + 50 + t.azar() * 70, r(entre(t, 30, 70))); }
      return o + en(s[1], d(s[1]) + 16, 1.35, marciano(t)) + (t.azar() < .7 ? en(s[2], d(s[2]) + 16, 1.05, marciano(t)) : '');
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

  function loudcover(o) {
    o = o || {};
    var s = o.semilla ? +o.semilla : 1 + piso(Math.random() * 999999), t = herramientas(s), A = Object.keys(FIGURAS), E = Object.keys(ESCENAS), n = o.figura === 'caricatura' ? E : o.figura === 'abstracta' ? A : A.concat(E), a = t.azar(), b = t.azar();
    var f = A.concat(E).indexOf(o.figura) >= 0 ? o.figura : n[piso(a * n.length)], P = TONOS[f] || PALETAS;
    var q = o.paleta === undefined || o.paleta === '' ? piso(b * P.length) : (+o.paleta || 0) % P.length, c = P[q];
    loudcover.ultima = { figura: f, semilla: s, paleta: q };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block;background:' + c[0] + '"><path fill="' + c[0] + '" d="M0 0h1600v900H0Z"/>' + (ESCENAS[f] ? '<g stroke="' + TINTA + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' + ESCENAS[f](t, c, q === 2) + '</g>' : FIGURAS[f](t, c)) + '</svg>';
  }
  loudcover.abstractas = Object.keys(FIGURAS); loudcover.caricaturas = Object.keys(ESCENAS); loudcover.figuras = loudcover.abstractas.concat(loudcover.caricaturas);
  loudcover.paletas = PALETAS; loudcover.ambientes = AMBIENTES; loudcover.tonos = TONOS;
  if (typeof module !== 'undefined' && module.exports) module.exports = loudcover;
  else { raiz.loudcover = loudcover; [].forEach.call(document.querySelectorAll('[data-loudcover],[data-portada]'), function (e) { e.innerHTML = loudcover(e.dataset); }); }
})(this);
