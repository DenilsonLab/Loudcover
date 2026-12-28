/*! Loudcover: random SVG covers, no dependencies. MIT, (c) 2026 DenilsonLab. https://github.com/DenilsonLab/Loudcover */
/* Portadas SVG al azar.
   Uso:  <div data-loudcover style="height:60vh"></div> y este archivo como script, en cualquier parte de la página.
   Lo que haya dentro del div (un título, un botón) queda encima del dibujo.
   Cada opción tiene nombre en español y en inglés, y se puede usar cualquiera (la lista está en NOMBRES):
     data-figura / data-scene            campo, mar, bosque... "paisaje" o "abstracta" para una al azar de esa familia
     data-estilo / data-style            tele (el normal), contorno, plano, comic, lapiz, pizarra, recorte, duotono o azar
     data-paleta / data-palette          en paisajes: 0 día, 1 atardecer, 2 noche, 3 caramelo. "auto" sigue la hora y "tema", el modo oscuro
     data-colores / data-colors          los colores de tu marca: "#0b3c49, #f2c14e"
     data-lado-texto / data-text-side    deja una zona tranquila para el título: izquierda, derecha, centro, arriba o abajo
     data-semilla / data-seed            un número o un texto; la misma semilla da el mismo dibujo
     data-animar / data-animate          movimiento
   Hay más estilos en archivos aparte, dentro de estilos/: noventa, retro, chibi, vinilo, gotico y editorial.
   Desde código: loudcover({ figura, estilo... }) devuelve el SVG como texto (también en Node), loudcover.pinta() dibuja
   las portadas que se agregaron a la página después de cargar y loudcover.imagen() entrega un PNG o un JPG. */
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

  /* ───── Figuras simples ─────
     El ruido decide el relieve, dónde crecen las cosas y su tamaño; el azar, quién aparece y con qué cara.
     Al recortar la portada se ve el centro: lo principal va entre x 540-1060. */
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
    volcan: ['#a9e4ef #d4f3f5 #b98f7c #b9dc7a #8cc460 #5fa84e', '#ff9b73 #ffc48a #8c4b66 #c9a24f #9c8a45 #6b7040', '#2a2c63 #3c4289 #5a4a80 #3d7f6e #2e6a62 #235350', '#ffd6c2 #ffe9de #d99ad0 #b4ead0 #86d8bd #5cc0ab'],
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

  function nube(t, noc) { return p(esponja(t, 0, 0, 84, 30, 9), noc ? '#c4cff0' : '#fff'); }
  function pino(t, c, nev) { return p('M-9 -4v24h18v-24Z', '#8a5a44') + p('M0 -150L34 -98H20L48 -52H30L60 0H-60L-30 -52H-48L-20 -98H-34Z', c) + (nev ? p('M0 -150L34 -98L16 -106L4 -94L-14 -106L-34 -98Z', '#fff') : ''); }
  function arbol(t, c) { var o = p('M-10 4L-6 -60H6L10 4Z', '#8a5a44') + p(esponja(t, 0, -92, 50, 44, 8), c), i, k = t.azar(); if (k < .35) for (i = 0; i < 5; i++) o += ov(entre(t, -38, 38), entre(t, -122, -66), 6, 6, '#ff5d5d', ' stroke-width="3"'); return o; }
  function monte(t, w, h, c, nev) { function q(a, b) { return r(a * w) + ' ' + r(-b * h); } return p('M' + -w + ' 40V0Q' + q(-.35, .55) + ' ' + q(-.12, .95) + 'Q' + q(0, 1.06) + ' ' + q(.12, .95) + 'Q' + q(.35, .55) + ' ' + w + ' 0V40Z', c) + (nev ? p('M' + q(-.296, .697) + 'Q' + q(-.189, .83) + ' ' + q(-.12, .95) + 'Q' + q(0, 1.06) + ' ' + q(.12, .95) + 'Q' + q(.189, .83) + ' ' + q(.296, .697) + 'L' + q(.15, .77) + 'L' + q(.05, .64) + 'L' + q(-.07, .76) + 'L' + q(-.18, .63) + 'Z', '#fff') : ''); }
  function casa(t, noc) { var c = uno(t, VIVOS), v = noc ? '#ffe07a' : '#d7f3fb'; return p('M22 -132h20v60h-20Z', '#c9826b') + vivo(t, 'flota', p(esponja(t, 40, -156, 15, 11, 6), '#fff') + p(esponja(t, 60, -186, 21, 14, 7), '#fff')) + p('M-52 8v-70h104v70Z', '#fff3dc') + p('M-68 -56L0 -116L68 -56Z', c) + p('M-13 8v-40a13 13 0 0 1 26 0v40Z', c) + p('M-42 -44h18v18h-18ZM24 -44h18v18h-18Z', v); }
  function globo(t) { var a = uno(t, VIVOS), b = uno(t, ['#fff3dc', '#ffe07a']); return lin('M-22 -18L-14 26M22 -18L14 26', 4) + p('M-26 -14C-86 -60 -84 -160 0 -160S86 -60 26 -14Z', a) + p('M-10 -14C-36 -60 -36 -130 0 -160C36 -130 36 -60 10 -14Z', b) + p('M-17 24h34l-4 24h-26Z', '#b9774f'); }
  function cactus(t, c) { var o = p('M0 -30h-34a14 14 0 0 1 -14 -14v-28a11 11 0 0 1 22 0v20h26Z', c) + p('M0 -52h30v-26a11 11 0 0 1 22 0v32a14 14 0 0 1 -14 14h-38Z', c) + p('M-23 8V-108a23 23 0 0 1 46 0V8Z', c); return o + lin('M-10 -20v16M9 -34v18', 3) + (t.azar() < .5 ? p(esponja(t, 0, -134, 10, 9, 5), '#ff6f9c') : ''); }
  function mesa(t, w, h, c) { return p('M' + -w + ' 40V0L' + r(-w * .72) + ' ' + -h + 'H' + r(w * .7) + 'L' + w + ' 0V40Z', c) + lin('M' + r(-w * .8) + ' ' + r(-h * .72) + 'H' + r(w * .78), 5, 'rgba(255,255,255,.45)'); }
  function velero(t) { var c = uno(t, VIVOS); return p('M-4 -8v-124h8v124Z', '#b9774f') + p('M10 -126Q70 -70 62 -20H10Z', c) + p('M-10 -108Q-50 -60 -48 -20H-10Z', '#fff') + p('M-68 -8H70Q60 30 40 30H-44Q-62 24 -68 -8Z', '#b9774f') + p('M4 -132l28 8l-28 9Z', c); }
  function palma(t) { var o = p('M-9 4Q-4 -60 14 -104L26 -100Q10 -56 11 4Z', '#b9774f'); [[-28, -46], [32, -48], [-58, -20], [58, -22], [-70, 16], [70, 12]].forEach(function (a) { o += p('M20 -104Q' + r(20 + a[0] * .5) + ' ' + (-140 + r(a[1] * .4)) + ' ' + (20 + a[0]) + ' ' + (-104 + a[1]) + 'Q' + r(20 + a[0] * .4) + ' ' + (-112 + r(a[1] * .5)) + ' 20 -104Z', '#4fbf6a'); }); return o + ov(12, -98, 8, 8, '#8a5a44', ' stroke-width="4"') + ov(28, -96, 8, 8, '#8a5a44', ' stroke-width="4"'); }
  function isla(t) { return p('M-130 24Q-110 -26 0 -28T130 24Z', '#ffe0a0') + en(-6, -22, 1, palma(t)); }
  function iglu(t) { return p('M-84 6Q-84 -86 0 -86T84 6Z', '#e9f6ff') + lin('M-74 -36H74M-46 -70H46M-20 -86V-70M20 -70V-36M-40 -70V-36M-56 -36V4M58 -36V4', 3, '#a9c4e6') + p('M-30 8v-28a30 30 0 0 1 60 0v28Z', '#5a6fae'); }
  function planeta(t, R) { var c = uno(t, VIVOS), an = t.azar() < .5, o = an ? lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 1 ' + R * 1.7 + ' 0', 14) + lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 1 ' + R * 1.7 + ' 0', 6, '#ffe6b0') : ''; o += ov(0, 0, R, R, c); if (!an) o += [[-.55, -.45, .16], [.5, -.55, .2], [.62, .35, .13], [-.5, .6, .17]].map(function (a) { return ov(a[0] * R, a[1] * R, r(a[2] * R), r(a[2] * R * .8), 'rgba(43,37,64,.22)', SIN); }).join(''); return o + (an ? lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 0 ' + R * 1.7 + ' 0', 14) + lin('M' + -R * 1.7 + ' 0A' + R * 1.7 + ' ' + R * .5 + ' 0 0 0 ' + R * 1.7 + ' 0', 6, '#ffe6b0') : ''); }
  function cohete(t) { var c = uno(t, VIVOS); return p('M-18 30Q-24 62 0 92Q24 62 18 30Z', '#ffc94d') + p('M-9 30Q-10 50 0 66Q10 50 9 30Z', '#ff7a59', SIN) + p('M-26 -10Q-58 10 -52 44L-24 28ZM26 -10Q58 10 52 44L24 28Z', c) + p('M0 -110Q48 -60 28 32H-28Q-48 -60 0 -110Z', '#fff3dc') + p('M0 -110Q24 -86 32 -58H-32Q-24 -86 0 -110Z', c) + ov(0, -22, 21, 21, '#c9f5ff'); }
  function auto(t) { return p('M-62 -12Q-64 -38 -40 -40Q-26 -72 0 -72T44 -40Q68 -38 66 -12Z', uno(t, VIVOS)) + p('M-28 -42Q-18 -62 -2 -62V-42ZM8 -42V-62Q24 -60 32 -42Z', '#d7f3fb', ' stroke-width="4"') + [-34, 36].map(function (x) { return ov(x, -10, 15, 15, '#4a4160') + ov(x, -10, 5, 5, '#fff', SIN); }).join('') + ov(60, -28, 5, 6, '#ffe07a', ' stroke-width="3"'); }
  function edificio(t, w, h, c, noc, simple) {
    var a = r(w / 2), k = piso(t.azar() * 4), o = '', on = '', off = '', x, y, f = !simple && t.azar() < .6, n = piso((w - 14) / 30), m = (w - n * 30 + 12) / 2;
    if (k == 0) o = p('M' + -a + ' ' + -h + 'L0 ' + (-h - 46) + 'L' + a + ' ' + -h + 'Z', simple ? c : uno(t, VIVOS)); else if (k == 1) o = lin('M0 ' + -h + 'v-52', 5) + ov(0, -h - 56, 7, 7, '#ff5d5d'); else if (k == 2) o = p('M' + r(-a * .7) + ' ' + -h + 'a' + r(a * .7) + ' ' + r(a * .6) + ' 0 0 1 ' + r(a * 1.4) + ' 0Z', simple ? c : '#fff3dc');
    o += p('M' + -a + ' 30V' + -h + 'H' + a + 'V30Z', c); if (simple) return o;
    for (y = -h + (f ? 92 : 20); y < -44; y += 38) for (x = 0; x < n; x++) { var d = 'M' + r(-a + m + x * 30) + ' ' + y + 'h18v24h-18Z'; if (noc ? t.azar() < .65 : t.azar() < .15) on += d; else off += d; }
    return o + (off ? p(off, noc ? '#3c3a6e' : '#d7f3fb', ' stroke-width="3"') : '') + (on ? p(on, '#ffe07a', ' stroke-width="3"') : '') + p('M-13 2v-28h26v28Z', '#8a5a44');
  }
  function estrellita(R, q, n) { var d = '', i; for (i = 0; i < n * 2; i++) { var a = i / n * 3.1416 - 1.5708, k = i % 2 ? q : R; d += (i ? 'L' : 'M') + r(Math.cos(a) * k) + ' ' + r(Math.sin(a) * k); } return d + 'Z'; }
  function submarinito(t) { return lin('M14 -58v-34h20', 9) + p('M-24 -32v-28h52v28Z', '#ffb03a') + p('M-78 -20l-26 -16v56l26 -16Z', '#ff7a59') + ov(0, 0, 84, 42, '#ffd84d') + p('M-76 18Q0 24 76 18Q46 40 0 40T-76 18Z', '#ffb03a', SIN) + [-34, 4, 42].map(function (x, i) { return ov(x, -4, 16, 16, '#d7f3fb'); }).join(''); }
  function coral(t) { return p('M-9 6V-30Q-36 -30 -36 -62a9 9 0 0 1 18 0Q-18 -48 -9 -48V-88a9 9 0 0 1 18 0v28Q20 -60 20 -76a9 9 0 0 1 18 0Q38 -42 9 -42V6Z', uno(t, ['#ff7a8a', '#ff9f45', '#c98af0', '#ffd25c'])); }
  function alga(t) { return p('M-8 8Q-22 -24 -5 -52T-8 -112Q16 -86 9 -54T12 8Z', uno(t, ['#4fbf7a', '#3aa88a', '#7ccf5a'])); }
  function cofre(t) { return p('M-46 6v-42h92v42Z', '#b9774f') + p('M-46 -36Q-46 -74 0 -74T46 -36Z', '#d08a5a') + ov(-18, -38, 11, 8, '#ffd84d', ' stroke-width="3"') + ov(4, -42, 11, 8, '#ffd84d', ' stroke-width="3"') + ov(24, -38, 11, 8, '#ffd84d', ' stroke-width="3"'); }
  function seta(t, puerta) { var c = uno(t, ['#ff5d5d', '#f0628a', '#ff9f45', '#a678e0']), o = p('M-19 6Q-12 -20 -18 -46H18Q12 -20 19 6Z', '#fff3dc') + p('M-50 -42Q-50 -106 0 -106T50 -42Q0 -28 -50 -42Z', c) + ov(-24, -66, 8, 7, '#fff', SIN) + ov(4, -88, 8, 6, '#fff', SIN) + ov(28, -60, 6, 5, '#fff', SIN); return o + (puerta ? p('M-8 6v-20a8 8 0 0 1 16 0v20Z', '#8a5a44', ' stroke-width="3"') : ''); }
  function paletaDulce(t) { return p('M-5 6V-70H5V6Z', '#fff3dc', ' stroke-width="4"') + ov(0, -104, 44, 44, uno(t, VIVOS)) + lin('M0 -104q0 -12 12 -12q18 0 18 18q0 24 -28 24q-32 0 -32 -32q0 -34 32 -36', 7, 'rgba(255,255,255,.75)'); }
  function helado(t) { return p('M-32 -56L0 18L32 -56Z', '#e0a35c') + lin('M-22 -34L6 4M22 -34L-6 4', 3) + p(esponja(t, 0, -70, 42, 30, 8), uno(t, ['#ffb3cf', '#fff3dc', '#b5ead7'])) + p(esponja(t, 0, -112, 32, 26, 7), uno(t, ['#c9a5f0', '#a5d8f7', '#ffd98a'])) + ov(0, -146, 10, 10, '#ff4d5e'); }
  function cupcake(t) { return p('M-38 -44L-28 6H28L38 -44Z', uno(t, VIVOS)) + lin('M-16 -40l3 42M16 -40l-3 42', 4) + p(esponja(t, 0, -56, 46, 24, 8), '#fff3f7') + p(esponja(t, 0, -84, 29, 20, 7), '#fff3f7') + ov(0, -108, 10, 10, '#ff4d5e'); }
  function dona(t, hueco) { var o = ov(0, -44, 48, 48, '#e0a35c') + p(esponja(t, 0, -46, 40, 40, 10), uno(t, ['#ff9fc4', '#8a5a44', '#a5e0d0', '#c9a5f0'])), i; for (i = 0; i < 9; i++) o += ov(Math.cos(i * .7) * 28, -46 + Math.sin(i * .7) * 28, 4, 3, uno(t, ['#ffe45a', '#fff', '#7ad0f0']), SIN); return o + ov(0, -44, 14, 14, hueco); }
  function torre(w, h, c, tc) { var a = w / 2; return p('M' + -a + ' 20V' + -h + 'H' + a + 'V20Z', c) + p('M' + (-a - 9) + ' ' + -h + 'L0 ' + (-h - w * 1.35) + 'L' + (a + 9) + ' ' + -h + 'Z', tc) + lin('M0 ' + r(-h - w * 1.35) + 'v-26', 4) + p('M0 ' + r(-h - w * 1.35 - 26) + 'l26 8l-26 9Z', '#ffd84d', ' stroke-width="4"') + p('M-8 ' + (-h + 44) + 'v-14a8 8 0 0 1 16 0v14Z', '#4a3b78', ' stroke-width="4"'); }
  function palacio(t) {
    var c = uno(t, ['#e6e0f5', '#fbe6d0', '#dcebf5']), k = uno(t, VIVOS), i, d = 'M-86 20V-92', h = [entre(t, 140, 200), entre(t, 140, 200), entre(t, 190, 250)];
    for (i = 0; i < 6; i++) d += 'h14v14h' + (i < 5 ? '17.6v-14' : '14v-14'); d = 'M-92 20V-94'; for (i = 0; i < 5; i++) d += 'h20v16h' + (i < 4 ? '21v-16' : '0'); d += 'V20Z';
    return en(0, 0, 1, torre(58, r(h[2]), c, k)) + p(d, c) + en(-96, 0, 1, torre(48, r(h[0]), c, k)) + en(96, 0, 1, torre(48, r(h[1]), c, k)) + p('M-22 20v-44a22 22 0 0 1 44 0v44Z', '#8a5a44');
  }

  // Qué se mueve y cómo, cuando se pide animar
  nube = mueve(nube, 'deriva'); globo = mueve(globo, 'flota'); velero = mueve(velero, 'mece'); arbol = mueve(arbol, 'mece'); pino = mueve(pino, 'mece'); palma = mueve(palma, 'mece'); cactus = mueve(cactus, 'mece'); cohete = mueve(cohete, 'flota');
  planeta = mueve(planeta, 'flota'); auto = mueve(auto, 'maneja'); submarinito = mueve(submarinito, 'flota'); alga = mueve(alga, 'mece'); seta = mueve(seta, 'mece'); paletaDulce = mueve(paletaDulce, 'mece'); helado = mueve(helado, 'mece'); cupcake = mueve(cupcake, 'mece');

  function capa(t, k, base, amp, esc) { return function (x) { return base + (t.ruido(x / esc + k * 17, k * 5.3) - .5) * amp; }; }
  function suelo(y, c) { var q = [], x; for (x = -160; x <= W + 240; x += 80) q.push([x, y(x)]); return p(curva(q) + 'V' + (H + 60) + 'H-160Z', c); }
  function agua(y, c) { var x, d = 'M-80 ' + r(y(-80)); for (x = 0; x <= W + 80; x += 80) d += 'Q' + (x - 40) + ' ' + r((y(x - 80) + y(x)) / 2 + 26) + ' ' + x + ' ' + r(y(x)); return p(d + 'V' + (H + 60) + 'H-80Z', c); }
  function rayos(x, y, c) { var d = '', i, a; for (i = 0; i < 14; i++) { a = i / 14 * 6.283; d += 'M' + r(x) + ' ' + r(y) + 'L' + r(x + Math.cos(a) * 1900) + ' ' + r(y + Math.sin(a) * 1900) + 'L' + r(x + Math.cos(a + .22) * 1900) + ' ' + r(y + Math.sin(a + .22) * 1900) + 'Z'; } return p(d, c, SIN); }
  function estrellas(t, n, alto) { var o = ['', '', ''], i; for (i = 0; i < n; i++) { var a = uno(t, [2, 3, 4]); o[i % 3] += ov(t.azar() * W, 30 + t.azar() * alto, a, a, '#fff3b8', SIN); } return o.map(function (s) { return vivo(t, 'titila', s); }).join(''); }
  function cielo(t, c, noc, nubes) {
    var x = solX(t), y = entre(t, 240, 295), o = t.est === 'comic' ? rayos(x, y, c[1]) : ov(x, y, 330, 330, c[1], SIN + ' opacity=".5"') + ov(x, y, 210, 210, c[1], SIN), i, l;
    if (noc) { o += estrellas(t, 46, 490) + ov(x, y, 74, 74, '#ffeeb8') + ov(x - 40, y + 34, 11, 9, '#e8cf90', SIN) + ov(x + 44, y - 36, 14, 12, '#e8cf90', SIN); }
    else { var d = ''; for (i = 0; i < 12; i++) { var a = i / 12 * 6.283; d += 'M' + r(x + Math.cos(a - .15) * 88) + ' ' + r(y + Math.sin(a - .15) * 88) + 'L' + r(x + Math.cos(a) * 118) + ' ' + r(y + Math.sin(a) * 118) + 'L' + r(x + Math.cos(a + .15) * 88) + ' ' + r(y + Math.sin(a + .15) * 88) + 'Z'; } o += vivo(t, 'gira', p(d, '#ffb03a')) + ov(x, y, 74, 74, '#ffd84d'); }
    l = sitios(t, nubes, 40, 1560); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 170) o += en(l[i], entre(t, 185, 330), entre(t, .7, 1.25), nube(t, noc));
    return o;
  }
  // Deja al final el sitio más lejano del sol, para lo que vuela
  function libre(x, l, d) { return l.every(function (a) { return Math.abs(a - x) > d; }); }
  // Vegetación donde el ruido pasa el umbral, lejos de lo principal
  function crece(t, y, k, paso, corte, ocupado, dist, f) { var o = '', x, n; for (x = 20; x < W; x += paso) { n = t.ruido(x / 260 + k * 31, k * 9.7); var u = x + (t.azar() - .5) * paso * .6; if (n > corte && libre(u, ocupado, dist)) o += f(u, y(u) + 6, n); } return o; }

  Object.keys(TONOS).forEach(function (k) { TONOS[k] = TONOS[k].map(function (s) { return s.split(' '); }); });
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
      fondo = ['#27473d', '#4a3430', '#1f2a44', '#45304f'][t.q]; tinta = '#f4f1e4'; ancho = 5;
      cada(function (m, f, sin, w) {
        if (f === 'none') return m.indexOf('dasharray') > 0 ? m : m.replace('/>', ' stroke-dasharray="16 2.5 9 2"/>'); if (f === TINTA) return relleno(m, tinta); if (f[0] !== '#') return relleno(m, 'none', m.indexOf('stroke=') > 0 ? '' : ' stroke-width="3"').replace('stroke="none"', 'stroke="' + tinta + '" stroke-dasharray="7 4"');
        if (sin) return f === '#fff' && /r[xy]="2"/.test(m) ? relleno(m, fondo) : /r[xy]="(210|330|620)"/.test(m) ? relleno(m, 'none').replace('stroke="none"', 'stroke="' + mezcla(f, fondo, .45) + '" stroke-dasharray="4 12"') : m.indexOf('<path') === 0 ? relleno(m, mezcla(f, fondo, f === '#ff6a3d' || f === '#ffc14d' ? .35 : .82)) : relleno(m, mezcla(f, '#ffffff', .3));
        return relleno(m.replace(/ stroke="[^"]*"/, ''), fondo, ' stroke="' + mezcla(f, '#fffbe8', luz(f) < .5 ? .5 : .28) + '" stroke-dasharray="' + (w ? '9 1.5' : '21 2 13 1.5 30 2.5') + '"');
      });
    } else if (e === 'recorte') cada(function (m, f, sin, w, g) {
      if (f === 'none') return w > 12 ? '' : m; if (sin || w || m.indexOf('stroke=') > 0) return m.replace(/ stroke-width="[^"]*"/, w && !sin && m.indexOf('stroke=') < 0 ? ' stroke="none"' : '$&');
      return relleno(m, '#1a1233', ' stroke="none" opacity=".24" transform="translate(' + (g ? '0 -9' : '6 9') + ')"') + m.replace('/>', ' stroke="' + mezcla(f, '#ffffff', .55) + '" stroke-width="2.5"/>');
    });
    else if (e === 'duotono') {
      var T = t.marca ? t.marca.tintas : TINTAS[piso(t.h(7, 91) * TINTAS.length)], tono = function (h) { if (h === TINTA) return T[0]; var l = r(Math.min(1, Math.max(0, luz(h) * 1.25 - .12)) * 7) / 7; return l < .5 ? mezcla(T[0], T[1], .18 + l * 1.64) : mezcla(T[1], T[2], l * 2 - 1); };
      s = s.replace(/#[0-9a-f]{3,6}/g, tono); fondo = tono(c[0]); tinta = T[0];
    }
    t.fondo = fondo; k = ''; for (var q in defs) k += defs[q][1];
    return (k ? '<defs>' + k + '</defs>' : '') + '<path fill="' + fondo + '" d="M0 0h1600v900H0Z"/>' + extra + '<g stroke="' + tinta + '" stroke-width="' + ancho + '" stroke-linejoin="round" stroke-linecap="round">' + s + '</g>';
  }

  /* ───── Movimiento ───── Sólo CSS. Se detiene si la persona pidió menos movimiento */
  var CSS = '<style>[class^=lc-]{transform-box:fill-box;transform-origin:50% 50%;animation:0s ease-in-out infinite alternate}'
    + '.lc-flota{animation-name:lc-flota;animation-duration:2.6s}@keyframes lc-flota{from{transform:translateY(-9px)}to{transform:translateY(9px)}}'
    + '.lc-mece{transform-origin:50% 100%;animation-name:lc-mece;animation-duration:2.2s}@keyframes lc-mece{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}'
    + '.lc-deriva{animation-name:lc-deriva;animation-duration:20s}@keyframes lc-deriva{from{transform:translateX(-70px)}to{transform:translateX(70px)}}'
    + '.lc-vaiven{animation-name:lc-vaiven;animation-duration:3.4s}@keyframes lc-vaiven{from{transform:translate(-30px,-3px)}to{transform:translate(30px,5px)}}'
    + '.lc-gira{animation-name:lc-gira;animation-duration:40s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-gira{to{transform:rotate(360deg)}}'
    + '.lc-titila{animation-name:lc-titila;animation-duration:1.7s}@keyframes lc-titila{from{opacity:.3}to{opacity:1}}'
    + '.lc-cae{animation-name:lc-cae;animation-duration:15s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-cae{to{transform:translateY(900px)}}'
    + '.lc-sube{animation-name:lc-sube;animation-duration:8s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-sube{from{transform:translateY(200px);opacity:0}20%{opacity:1}to{transform:translateY(-560px);opacity:0}}'
    + '.lc-maneja{animation-name:lc-maneja;animation-duration:16s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-maneja{from{transform:translateX(-1650px)}to{transform:translateX(1650px)}}'
    + '.lc-capa{animation-name:lc-capa;animation-duration:7s}@keyframes lc-capa{from{transform:translate(-14px,-8px)}to{transform:translate(14px,8px)}}'
    + '.lc-late{animation-name:lc-late;animation-duration:2.8s}@keyframes lc-late{from{opacity:.55}to{opacity:1}}'
    + '.lc-corre{stroke-dasharray:120 34;animation-name:lc-corre;animation-duration:4s;animation-timing-function:linear;animation-direction:normal}@keyframes lc-corre{to{stroke-dashoffset:-154}}'
    + '.quieto-lc [class^=lc-],.calmo-lc [class^=lc-]{animation-play-state:paused}@media(prefers-reduced-motion:reduce){[class^=lc-]{animation:none!important}}</style>';
  // Las tramas abstractas se animan por capas completas
  function animarTrama(t, f, s) { var k = { papel: 'capa', olas: 'vaiven', corrientes: 'corre', mosaico: 'late', azulejos: 'late', puntos: 'late' }[f], n = 0; return s.replace(f === 'papel' ? /<g fill-rule/g : /<(path|circle) /g, function (m) { n++; return (f === 'azulejos' && n < 6) || (f === 'puntos' && n % 3) ? m : m.replace(/^<\w+/, '$& class="lc-' + k + '" style="animation-delay:-' + r(t.h(n, 55) * 200) / 10 + 's"'); }); }

  /* ───── Estilo tele ─────
     Fondo de serie animada: sombra de un solo corte, línea gruesa adelante y lejanía pintada sin línea. */
  var LAPIZ = '#1f1735';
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


  // [atrás, adelante] sobre una cabeza centrada en 0,0
  function lunares(c, l) { return l.map(function (a) { return OV(a[0], a[1], a[2], a[3] || a[2], c, SIN); }).join(''); }

  // Una niña o un niño: cabeza grande, ropa y peinado al azar. o: {mira, casco, gorro, abrigo, pose, brazo}

  // [silueta, alto de la cara, hombro x, hombro y, punto más alto, ancho de cadera]
  // Un bicho inventado: silueta, cuernos, orejas o antenas, manchas y extremidades al azar
  // Le pone brazos y piernas a una cosa


  // Fondos pintados, sin línea negra
  function tela(t, g) { return p('M0 0h1600v900H0Z', g, SIN); }
  function tvCielo(t, c, noc, nubes) {
    var x = solX(t), y = entre(t, 225, 285), o = tela(t, grad(t, [[0, noc ? osc(c[0], .4) : mezcla(c[0], rgb(c[0])[0] > rgb(c[0])[2] ? '#c23a78' : '#3f6fe0', .42)], [.36, c[0]], [.68, cla(c[1], .45)]])), i, l, b, luz1 = noc ? '#cfd6ff' : '#fff6cf';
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
    o += vivo(t, 'mece', p(d, k, ' stroke="' + b + '" stroke-width="10"') + p(d, k, SIN) + p(esponja(t, 30, -118, 36, 27, 7) + esponja(t, -42, -114, 38, 29, 7) + esponja(t, -5, -152, 44, 34, 8), c, SIN) + p(esponja(t, -16, -166, 24, 13, 6) + esponja(t, -52, -124, 17, 9, 6), cla(c, .42), SIN) + lin('M6 -124q5 -11 15 -9q9 -7 16 3M-46 -92q4 -9 13 -7q8 -6 14 3M22 -92q7 -9 16 -2M-22 -146q6 -9 15 -4', 4, osc(c, .42))); return o;
  }
  function tvPino(t, c, nev) { var o = p('M-8 -36v50h16v-50Z', '#8d5a41', ' stroke="#4a2740"'), d = 'M0 -178L30 -124L18 -128L46 -78L28 -84L62 -22L36 -32Q0 -14 -36 -32L-62 -22L-28 -84L-46 -78L-18 -128L-30 -124Z'; return linea(osc(c, .62), 5, vivo(t, 'mece', o + p(d, c) + p('M0 -178L30 -124L18 -128L46 -78L28 -84L62 -22L36 -32Q18 -22 6 -22L16 -58L2 -80L12 -112L0 -134Z', osc(c, .26), SIN) + (nev ? p('M0 -178L30 -124L18 -128L8 -138L-6 -124L-18 -128L-30 -124ZM-28 -84L-46 -78L-34 -101L-18 -92L-4 -98L-14 -80ZM-52 -40L-62 -22L-36 -32L-20 -27L-26 -44Z', '#ffffff', SIN) : lin('M-20 -108l8 5M-34 -62l10 6M-12 -48l9 4', 4.5, cla(c, .4))))); }
  function tvMata(t, w, c) { var d = cumulo(t, 0, 6, w, w * .72); return p(d, osc(c, .3), ' stroke="' + osc(c, .6) + '" stroke-width="5"') + p(cumulo(t, -w * .1, -w * .08, w * .76, w * .52), c, SIN) + lin('M' + r(-w * .4) + ' ' + r(-w * .22) + 'q8 -9 17 -1M' + r(w * .06) + ' ' + r(-w * .3) + 'q8 -9 17 -1', 4.5, cla(c, .5)); }
  function tvCasa(t, noc, nev) {
    var c = uno(t, VIVOS), m = '#fff0d2', v = noc ? '#ffe47e' : '#bdeaf5', L = osc(c, .62);
    return linea(L, 5, vivo(t, 'flota', p(cumulo(t, 78, -196, 20, 16), '#ffffff', SIN) + p(cumulo(t, 104, -226, 30, 22), '#ffffff', SIN)) + p('M58 -120V-176H86V-104Z', cel(t, '#c9745c')) + p('M52 -182h40v14h-40Z', '#a9563f')
      + p('M32 6V-86L122 -80V0Z', osc(m, .2)) + p('M-74 8L-70 -84L-20 -140L36 -86L34 8Z', m) + lin('M-70 -58H-30M-71 -30H-44M14 -58H33M20 -30H33', 3, osc(m, .25)) + p('M-22 -156L72 -146L136 -72L38 -80Z', cel(t, c)) + lin('M10 -132l84 8M22 -114l92 8M34 -96l92 8', 3.5, osc(c, .35)) + (nev ? p('M-22 -160Q30 -164 72 -152L112 -104Q96 -86 78 -100Q62 -84 46 -98Q34 -92 22 -108Z', '#ffffff', ' stroke-width="3"') : '') + lin('M-88 -72L-22 -152L46 -74', 20) + lin('M-88 -72L-22 -152L46 -74', 11, nev ? '#ffffff' : cla(c, .3))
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
  function viejo(t, s) { return celar(t, s); }
  function atrasDe(t, c, s) { return linea(osc(c, .62), 5, celar(t, s)); }

  /* ───── Piezas de paisaje ───── */
  // El sol va a un tercio del centro y lo principal al otro, para que en un celular se vean los dos
  // Si hay que dejar espacio para un título, los dos se corren hacia el otro lado (o se abren, si va al centro)
  function solX(t) {
    var m = t.azar() < .5 ? -1 : 1, k = entre(t, 110, 250), l = t.lado;
    return (t.sol = l === 'izquierda' ? 780 + k * .5 : l === 'derecha' ? 820 - k * .5 : l === 'centro' ? 800 + m * (k * .6 + 300) : 800 + m * k);
  }
  function focoX(t) { var j = entre(t, -30, 30); return t.lado === 'izquierda' ? t.sol + 290 + j : t.lado === 'derecha' ? t.sol - 290 + j : 1600 - t.sol + j; }
  // Dos cordilleras lejanas que se pierden en la bruma. Las cimas salen de los pliegues del ruido
  function lejania(t, c, y0, alto) {
    var o = '', i, x, n, d; for (i = 0; i < 2; i++) { d = 'M-40 760'; for (x = -40; x <= W + 40; x += 40) { n = 1 - Math.abs(2 * t.ruido(x / 210 + i * 40, 60 + i * 9) - 1); d += 'L' + x + ' ' + r(y0 + i * 34 - alto * (1 - i * .3) * (n * n * .78 + t.ruido(x / 62 + i * 13, 81) * .22)); } o += p(d + 'V760Z', mezcla(c[1], c[2], .26 + i * .2), SIN); } return o;
  }
  function piedra(c, noc, k) { return noc ? mezcla(c[2], '#aab8f4', .24) : mezcla(c[2], c[1], k); }
  // Cinta que serpentea y se ensancha hacia quien mira: sirve de río y de camino. Deja su eje en t.eje
  function cauce(t, x0, y0, x1, w0, w1) {
    var L = [], R = [], i, u, x, y, w, f = t.azar() < .5 ? 1 : -1, n = 9; t.eje = [];
    for (i = 0; i <= n; i++) { u = i / n; y = y0 + (1000 - y0) * Math.pow(u, 1.3); x = x0 + (x1 - x0) * u + f * Math.sin(u * 6.6) * (14 + 105 * u); w = w0 + (w1 - w0) * Math.pow(u, 1.5); L.push([x - w, y]); R.unshift([x + w, y]); t.eje.push([x, y, w]); }
    return curva(L) + curva(R).replace('M', 'L') + 'Z';
  }
  function reflejos(t, l, c) { var d = ''; l.forEach(function (e) { var i, x, w; for (i = 0; i < 2; i++) { w = e[2] * entre(t, .2, .5); x = e[0] + (t.azar() - .5) * e[2] * .9; d += 'M' + r(x - w) + ' ' + r(e[1] + entre(t, -14, 14)) + 'q' + r(w * .5) + ' -5 ' + r(w) + ' 0t' + r(w * .8) + ' 0'; } }); return vivo(t, 'late', lin(d, 4, c)); }
  function rio(t, x0, y0, x1, a, tierra) { var d = cauce(t, x0, y0, x1, 9, 150), b = osc(tierra, .3); return p(d, b, ' stroke="' + b + '" stroke-width="13"') + p(d, grad(t, [[0, cla(a, .5)], [.5, a], [1, osc(a, .16)]]), SIN) + reflejos(t, t.eje.slice(1, 9), cla(a, .72)); }
  // Piedras y pasto que siguen las orillas del cauce recién dibujado
  function orilla(t, c, roca) { var o = '', i, m, e, x; for (i = 2; i < 7; i++) for (m = -1; m < 2; m += 2) if (t.azar() < .8) { e = t.eje[i]; x = e[0] + m * (e[2] + 12 + i * 5); o += t.azar() < .45 ? en(x, e[1] + 6, .3 + i * .075, linea(osc(roca, .5), 5, P(t, 'M-46 10Q-52 -26 -20 -34Q8 -50 30 -28Q54 -20 48 10Q0 18 -46 10Z', roca) + lin('M-22 -18q14 -10 28 -8', 5, cla(roca, .5)))) : en(x, e[1] + 8, .45 + i * .09, vivo(t, 'mece', planta(t, 'pasto', c))); } return o; }
  function camino(t, x0, y0, x1, c) { var d = cauce(t, x0, y0, x1, 8, 104), k = '', i, e; for (i = 2; i < 9; i++) { e = t.eje[i]; k += 'M' + r(e[0] - e[2] * .4) + ' ' + r(e[1]) + 'q' + r(e[2] * .3) + ' 7 ' + r(e[2] * .7) + ' 0'; } return p(d, osc(c, .2), ' stroke="' + osc(c, .2) + '" stroke-width="9"') + p(d, c, SIN) + lin(k, 4, osc(c, .16)); }
  function lago(t, x, y, w, a, tierra) { var l = [], i, k, h = w * .2, b = osc(tierra, .3); for (i = 0; i < 12; i++) { k = i / 12 * 6.283; l.push([x + Math.cos(k) * w * entre(t, .9, 1.08), y + Math.sin(k) * h * entre(t, .86, 1.1)]); } l = curva(l, true); return p(l, b, ' stroke="' + b + '" stroke-width="13"') + p(l, grad(t, [[0, cla(a, .5)], [1, a]]), SIN) + reflejos(t, [[x - w * .3, y - h * .3, w * .4], [x + w * .25, y, w * .45], [x - w * .1, y + h * .45, w * .35]], cla(a, .72)); }
  function aguaClara(c, noc) { return noc ? mezcla(c[0], '#8fb4ea', .5) : mezcla(c[0], '#3aa0cf', .5); }
  // Dos grupos a los lados, más grandes cuanto más cerca del borde: enmarcan y dejan libre el centro
  function lados(t, y, f, e) { var o = '', l = [[.3, 36, .8], [.215, 62, 1.08], [.12, 96, 1.42], [.02, 146, 1.95]]; l.forEach(function (a, i) { [0, 1].forEach(function (m) { if (i < 3 && t.azar() < .18) return; var x = (m ? 1 - a[0] : a[0]) * W + entre(t, -34, 34); o += en(x, y(x) + a[1] + entre(t, -8, 8), a[2] * (e || 1) * entre(t, .9, 1.1), f(t, i)); }); }); return o; }
  function molino(t) {
    var c = uno(t, VIVOS), m = '#fff0d2', a = ''; [0, 90, 180, 270].forEach(function (g) { a += '<g transform="rotate(' + g + ')">' + lin('M0 0V-132', 7) + p('M4 -34H34V-128H4Z', '#fffaf0', ' stroke-width="4"') + lin('M4 -66H34M4 -97H34M19 -34V-128', 3) + '</g>'; });
    return linea(osc(c, .62), 5, p('M-46 10L-30 -158H30L46 10Z', m) + p('M10 10L6 -158H30L46 10Z', osc(m, .16), SIN) + lin('M-34 -40h18M-30 -104h16M16 -70h18M14 -126h14', 3.5, osc(m, .3)) + p('M-15 10V-26Q-15 -44 0 -44T15 -26V10Z', cel(t, osc(c, .3))) + OV(0, -92, 11, 12, '#bdeaf5') + p('M-40 -152Q-32 -206 0 -208Q32 -206 40 -152Z', cel(t, c)) + en(0, -168, 1, vivo(t, 'gira', a), 24) + OV(0, -168, 9, 9, c));
  }
  function faro(t, noc) {
    var c = uno(t, ['#e2506b', '#ff7a59', '#4a7fc0']), m = '#fff4e0', R = '#8d86a0';
    return (noc ? p('M0 -236L-1500 -470V-160ZM0 -236L1500 -400V-90Z', '#fff3b8', SIN + ' opacity=".2"') : '') + linea(osc(R, .6), 5, P(t, 'M-150 44Q-140 -14 -88 -16Q-60 -50 -10 -40Q50 -56 82 -20Q140 -18 156 44Z', R) + lin('M-96 14q20 -14 44 -4M40 6q24 -14 46 2M-30 24q14 -8 30 0', 4) + p('M-34 -34L-22 -204H22L34 -34Z', m) + p('M-31.500 -70L-28 -114H28L31.500 -70ZM-25.500 -152L-23 -190H23L25.500 -152Z', c, SIN) + p('M8 -34L6 -204H22L34 -34Z', osc(m, .5), SIN + ' opacity=".22"') + lin('M-34 -34L-22 -204H22L34 -34') + p('M-10 -34v-22a10 10 0 0 1 20 0v22Z', osc(c, .4)) + p('M-32 -216h64v14h-64Z', osc(c, .25)) + p('M-17 -216v-32h34v32Z', noc ? '#ffe47e' : '#d9f3f7') + P(t, 'M-24 -246Q-14 -276 0 -278Q14 -276 24 -246Z', c) + lin('M0 -278v-16'));
  }
  function cristal(t, c) { var o = '', k = osc(c, .3); [[-34, 74, 17, -18], [32, 92, 19, 15], [0, 140, 24, -2]].forEach(function (a) { var h = a[1] * entre(t, .8, 1.15), w = a[2]; o += '<g transform="translate(' + a[0] + ' 8) rotate(' + a[3] + ')">' + p('M' + -w + ' 0L' + -w + ' ' + r(-h * .76) + 'L' + r(-w * .1) + ' ' + r(-h) + 'L' + w + ' ' + r(-h * .7) + 'V0Z', c) + p('M' + r(w * .2) + ' 0L' + r(-w * .1) + ' ' + r(-h) + 'L' + w + ' ' + r(-h * .7) + 'V0Z', k, SIN) + lin('M' + r(-w * .5) + ' ' + r(-h * .62) + 'V' + r(-h * .3), 4, cla(c, .6)) + '</g>'; }); return linea(osc(c, .6), 5, o); }
  function arcoRoca(t, c) { // arco de piedra gastado por el viento, con sus vetas
    var a = entre(t, -14, 14), d = 'M-196 24L-182 -52L-196 -92L-160 -' + r(158 + a) + 'L-96 -186L-20 -' + r(204 - a) + 'L70 -190L138 -196L176 -132L166 -70L190 -24L186 24H96L88 -36L98 -74L66 -112L6 -128L-52 -110L-86 -62L-80 -20L-92 24Z', k = osc(c, .24);
    return linea(osc(c, .55), 5, p(d, c) + p('M138 -196L176 -132L166 -70L190 -24L186 24H96L88 -36L98 -74L66 -112L6 -128L-52 -110L-40 -128L10 -146L84 -132L118 -86L112 -30L134 -8L128 -76L142 -130Z', k, SIN) + p('M-92 24L-80 -20L-86 -62L-100 -30L-112 24Z', k, SIN) + lin('M-186 -96L-128 -88M-158 -150L-92 -142L-40 -158M10 -170L78 -160M-182 -50L-130 -44', 5, osc(c, .16)) + lin('M-148 -160L-94 -180L-24 -196', 6, cla(c, .4)));
  }
  // Camino de luz del sol o la luna sobre el agua
  function destello(t, y0, y1, c) { var o = ['', ''], i, y, w; for (i = 0; i < 17; i++) { y = y0 + (y1 - y0) * i / 16; w = 26 + (i * 5) * entre(t, .5, 1.3); o[i % 2] += 'M' + r(t.sol - w + entre(t, -16, 16)) + ' ' + r(y) + 'q' + r(w * .5) + ' -6 ' + r(w) + ' 0t' + r(w * .9) + ' 0'; } return o.map(function (d) { return vivo(t, 'late', lin(d, 6, c)); }).join(''); }

  /* ───── Los paisajes ─────
     Cada uno arma cielo, lejanía, terreno y algo que mirar. El primer plano (plantas de borde) lo pone frente(). */
  var TELE = {
    campo: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 545, 70, 420), b = capa(t, 2, 618, 64, 480), v = noc ? ['#3b9a78', '#2f8a80', '#4d8fa8'] : ['#6cc85a', '#48b06a', '#f2b23e', '#f0824f'], h = focoX(t), k = piso(t.azar() * 3), x0 = h + (t.sol - h) * .62, i, x;
      o += lejania(t, c, 520, 190); sitios(t, 4, 60, 1540).forEach(function (x) { var z = entre(t, 170, 300); o += en(x, a(x) + 30, 1, tvMonte(t, r(z * 1.05), r(z), piedra(c, noc, .3), z > 210)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 10 }) + crece(t, a, 1, 58, .42, [], 0, function (x, y, n) { return en(x, y, .28 + n * .34, tvPino(t, noc ? '#2f7a68' : '#4aa86a')); }) + tvSuelo(t, b, c[4], 2, { pasto: 26 });
      o += k === 1 ? camino(t, h, b(h) + 6, 800, mezcla(c[4], '#ffe3b0', .62)) : rio(t, x0, b(x0) + 5, 800, aguaClara(c, noc), c[4]); o += orilla(t, osc(c[4], .2), mezcla(c[2], '#cfc6d6', .5));
      o += crece(t, b, 2, 104, .42, [h, x0], 130, function (x, y, n) { return en(x, y, .55 + n * .4, tvArbol(t, uno(t, v))); });
      if (k < 2) o += tvCerco(t, b, h < 800 ? h - 400 : h + 120, h < 800 ? h - 110 : h + 400, noc ? '#b9a6c9' : '#fff0d2'); o += en(h, b(h) + 10, k === 2 ? 1.25 : 1.1, k === 2 ? viejo(t, molino(t)) : tvCasa(t, noc)); t.foco = [h, b(h) - 90];
      if (t.azar() < .55) o += en(t.sol < 800 ? entre(t, 1010, 1090) : entre(t, 510, 590), entre(t, 300, 340), .85, viejo(t, globo(t)));
      for (i = 0; i < 20; i++) { x = t.azar() * W; if (x < 500 || x > 1100) o += en(x, b(x) + entre(t, 60, 180), .9, p('M0 0v-22', 'none', ' stroke="' + osc(c[4], .5) + '" stroke-width="5"') + p(estrellita(12, 6, 5), uno(t, VIVOS), SIN + ' transform="translate(0 -26)"')); }
      return o + lados(t, b, function () { return tvArbol(t, uno(t, v)); });
    },
    desierto: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 3), a = capa(t, 1, 550, 60, 460), b = capa(t, 2, 625, 70, 520), v = noc ? '#3f9a80' : '#4fb56a', h = focoX(t), k = piso(t.azar() * 3), d = '', i, x;
      o += lejania(t, c, 520, 130); sitios(t, 4, 80, 1520).forEach(function (x) { o += en(x, a(x) + 26, 1, tvMesa(t, r(entre(t, 110, 200)), r(entre(t, 120, 270)), mezcla(c[2], c[1], .16))); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 0 }) + crece(t, a, 1, 80, .46, [], 0, function (x, y, n) { return en(x, y, .28 + n * .3, atrasDe(t, v, tvCactus(t, v))); }); if (k === 1) o += en(h, a(h) + 40, 1.05, arcoRoca(t, mezcla(c[2], c[3], .3))); o += tvSuelo(t, b, c[4], 2, { pasto: 6 });
      for (i = 0; i < 9; i++) { x = t.azar() * W; d += 'M' + r(x) + ' ' + r(b(x) + entre(t, 40, 180)) + 'q' + r(entre(t, 50, 90)) + ' -22 ' + r(entre(t, 120, 190)) + ' 0'; } o += lin(d, 5, osc(c[4], .14)); t.foco = [h, b(h) - 80];
      if (k === 0) { t.foco = [h, b(h)]; o += [-150, 118, 176].map(function (q, i) { return en(h + q, b(h + q) + 22 - i * 4, [1.25, 1.45, 1][i], atrasDe(t, '#3f9a5a', palma(t))); }).join('') + lago(t, h, b(h) + 74, 200, aguaClara(c, noc), c[4]); } else o += camino(t, k === 1 ? h : t.sol, b(k === 1 ? h : t.sol) + 6, 800, mezcla(c[4], '#fff0cf', .5)) + (k === 2 ? en(h, b(h) + 60, 1.7, atrasDe(t, v, tvCactus(t, v))) : '');
      o += crece(t, b, 2, 150, .46, [h, t.sol], 210, function (x, y, n) { return en(x, y, .6 + n * .4, atrasDe(t, v, tvCactus(t, v))); });
      return o + lados(t, b, function (t, i) { return i === 1 ? linea(osc(c[2], .5), 5, P(t, 'M-70 12Q-74 -40 -30 -48Q0 -78 34 -50Q78 -40 74 12Z', mezcla(c[2], c[3], .35))) : atrasDe(t, v, tvCactus(t, v)); });
    },
    mar: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 545, 20, 300), b = capa(t, 2, 612, 26, 340), d = capa(t, 3, 690, 28, 380), h = focoX(t), k = t.azar() < .6, q = h < 800 ? 1 : -1;
      o += lejania(t, c, 552, 90) + vivo(t, 'vaiven', tvAgua(t, a, c[3])) + en(h + q * entre(t, 560, 720), a(800) + 24, 1.1, atrasDe(t, '#e0a35c', isla(t))); if (!k) o += en(h, a(h) + 34, 1.9, atrasDe(t, '#e0a35c', isla(t)));
      o += en(h - q * entre(t, 330, 420), a(h) + 16, .7, viejo(t, velero(t))) + vivo(t, 'vaiven', tvAgua(t, b, c[4])); if (k) o += en(h, b(h) + 34, 1.15, viejo(t, faro(t, noc))); t.foco = [h, b(h) - 110];
      o += en(t.sol + q * entre(t, 190, 260), b(h) + 34, 1.2, viejo(t, velero(t)), entre(t, -5, 5), t.azar() < .5) + vivo(t, 'vaiven', tvAgua(t, d, mezcla(c[4], c[5], .5)));
      return o + destello(t, 572, 800, noc ? '#fff3cf' : cla(c[1], .55)) + lados(t, function () { return 700; }, function (t, i) { return i > 1 ? atrasDe(t, '#3f9a5a', palma(t)) : ''; }, 1.3);
    },
    nieve: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 3), a = capa(t, 1, 550, 60, 420), b = capa(t, 2, 622, 60, 480), h = focoX(t), v = noc ? '#3b8a86' : '#43a08a', f = '', i, q, x, z, k = piso(t.azar() * 3), x0 = h + (t.sol - h) * .6;
      if (noc) for (i = 0; i < 3; i++) { z = []; for (x = -100; x <= 1700; x += 150) z.push([x, 190 + i * 50 + (t.ruido(x / 330 + i * 9, 44) - .5) * 210]); o += vivo(t, 'late', p(curva(z) + curva(z.map(function (e) { return [e[0], e[1] - 130 + i * 20]; }).reverse()).replace('M', 'L') + 'Z', ['#7ff0c8', '#8fd0ff', '#c9a5ff'][i], SIN + ' opacity=".2"')); }
      o += lejania(t, c, 520, 230); sitios(t, 4, 60, 1540).forEach(function (x) { var z = entre(t, 200, 330); o += en(x, a(x) + 30, 1, tvMonte(t, r(z), r(z), piedra(c, noc, .22), true)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 0 }) + crece(t, a, 1, 54, .4, [], 0, function (x, y, n) { return en(x, y, .3 + n * .36, tvPino(t, v, true)); }) + tvSuelo(t, b, c[4], 2, { pasto: 0 });
      o += k === 0 ? lago(t, t.sol, b(t.sol) + 84, 190, noc ? '#8fa8e8' : '#a9dcf0', c[4]) : k === 1 ? rio(t, x0, b(x0) + 5, 800, noc ? '#8fa8e8' : '#8fd0ea', c[4]) : camino(t, h, b(h) + 6, 800, osc(c[4], .1));
      o += crece(t, b, 2, 100, .42, [h, x0], 140, function (x, y, n) { return en(x, y, .6 + n * .5, tvPino(t, v, true)); }) + en(h, b(h) + 10, k === 0 ? 1.35 : 1.15, k === 0 ? viejo(t, iglu(t)) : tvCasa(t, true, true)) + lados(t, b, function () { return tvPino(t, v, true); }, 1.25); t.foco = [h, b(h) - 80];
      for (i = 0; i < 80; i++) { q = uno(t, [3, 4, 6]); f += ov(t.azar() * W, t.azar() * H, q, q, '#fff', SIN); }
      return o + (t.anima ? vivo(t, 'cae', f + '<g transform="translate(0 -900)">' + f + '</g>') : f);
    },
    espacio: function (t, c, noc) {
      var i, x, o = tela(t, grad(t, [[0, mezcla(c[0], '#5a6fc4', .42)], [.5, mezcla(c[0], '#8a78cf', .4)], [.8, mezcla(c[2], '#f0a6b8', .45)]])), a = capa(t, 1, 575, 90, 300), b = capa(t, 2, 640, 70, 480), n = '', R = r(entre(t, 130, 175)), s = solX(t), h = focoX(t), v = [mezcla(c[3], '#8fe0f0', .5), mezcla(c[4], '#f7a8e0', .5), mezcla(c[1], '#b9a5ff', .6)];
      for (i = 0; i < 5; i++) n += cumulo(t, i * 360 + entre(t, -80, 80), entre(t, 380, 560), entre(t, 180, 300), entre(t, 90, 170)); o += p(n, c[1], SIN + ' opacity=".55"') + estrellas(t, 100, 560) + chispas(t, 10);
      o += en(s, entre(t, 260, 300), 1, viejo(t, planeta(t, R)), entre(t, -20, 12)) + en(h, entre(t, 170, 220), 1, viejo(t, planeta(t, r(R * .36))), entre(t, -20, 20)) + en(s < 800 ? 1330 : 270, entre(t, 220, 330), 1, viejo(t, planeta(t, r(R * .5))), entre(t, -20, 20)) + lejania(t, [0, mezcla(c[1], c[3], .3), c[3]], 560, 170);
      function crater(x, y, a) { return OV(x, y, a, a * .3, osc(c[4], .34), SIN) + '<g transform="translate(0 ' + r(a * .08) + ')">' + OV(x, y, a * .86, a * .22, osc(c[4], .5), SIN) + '</g>' + lin('M' + r(x - a) + ' ' + r(y + a * .06) + 'a' + r(a) + ' ' + r(a * .32) + ' 0 0 0 ' + r(a * 2) + ' 0', 6, cla(c[4], .5)); }
      o += tvSuelo(t, a, mezcla(c[3], c[2], .3), 1, { pasto: 0 }) + en(h, a(h) + 50, 1.15, t.azar() < .5 ? arcoRoca(t, mezcla(c[4], c[2], .3)) : en(0, -14, 1.5, viejo(t, cohete(t)), entre(t, -4, 4))) + tvSuelo(t, b, c[3], 2, { pasto: 0 }); t.foco = [h, a(h) - 60];
      for (i = 0; i < 9; i++) { x = t.azar() * W; n = entre(t, 30, 150); o += crater(x, b(x) + n, 16 + n * .4); }
      return o + crece(t, b, 2, 120, .48, [h], 120, function (x, y, n) { return en(x, y, .35 + n * .4, cristal(t, uno(t, v))); }) + lados(t, b, function () { return cristal(t, uno(t, v)); }, 1.05);
    },
    submarino: function (t, c, noc) {
      var i, x, y, o = tela(t, grad(t, [[0, cla(c[1], .3)], [.4, c[0]], [.85, osc(c[2], .3)]])), a = capa(t, 1, 585, 90, 380), b = capa(t, 2, 655, 60, 460), s = solX(t), h = focoX(t), z = '', A = noc ? '#3aa89a' : '#3fae7e', K1 = ['#e0607a', '#f0925a', '#b57ae0', '#f2b84a'];
      for (i = 0; i < 6; i++) { x = i * 300 + entre(t, -80, 80); z += 'M' + r(x) + ' -20h' + r(entre(t, 60, 140)) + 'l-190 760h-170Z'; } o += p(z, cla(c[1], .4), SIN + ' opacity=".28"') + lejania(t, [0, c[0], c[2]], 560, 260);
      if (t.azar() < .6) o += en(s, entre(t, 270, 330), 1.35, viejo(t, submarinito(t)), entre(t, -6, 6), s > 800);
      o += tvSuelo(t, a, c[2], 1, { pasto: 0 }) + crece(t, a, 1, 46, .4, [], 0, function (x, y, n) { return en(x, y, .5 + n * .9, atrasDe(t, A, alga(t))); }) + en(h, a(h) + 56, 1.2, arcoRoca(t, mezcla(c[2], c[3], .35))) + tvSuelo(t, b, c[3], 2, { pasto: 0 }); t.foco = [h, a(h) - 60];
      o += crece(t, b, 2, 74, .4, [h], 90, function (x, y, n) { return en(x, y, .5 + n * .6, atrasDe(t, uno(t, K1), t.azar() < .65 ? coral(t) : alga(t))); }) + en(h + 10, b(h) + 40, 1, viejo(t, cofre(t)));
      for (i = 0; i < 7; i++) { x = t.azar() * W; o += en(x, b(x) + entre(t, 50, 150), entre(t, .5, .9), P(t, estrellita(36, 18, 5), uno(t, K1)), entre(t, 0, 70)); }
      o += lados(t, b, function (t, i) { return atrasDe(t, i % 2 ? uno(t, K1) : A, i % 2 ? coral(t) : alga(t)); }, 1.35);
      z = ''; for (i = 0; i < 26; i++) { x = uno(t, [6, 9, 14]); y = t.azar() * W; z += vivo(t, 'sube', OV(y, 0, x, x, 'rgba(255,255,255,.22)', ' stroke="#fff" stroke-width="3" transform="translate(0 ' + r(entre(t, 180, 760)) + ')"')); } return o + z;
    },
    volcan: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 3), a = capa(t, 1, 550, 60, 420), b = capa(t, 2, 622, 60, 480), h = focoX(t), m = noc ? mezcla(c[2], '#120d2e', .42) : mezcla(c[2], c[1], .2), z = r(entre(t, 300, 350)), F = noc ? '#3a8a6a' : '#3f9a5a', q = t.azar() < .5;
      o += lejania(t, c, 520, 200) + sitios(t, 3, 60, 1540).map(function (x) { return Math.abs(x - h) > 300 ? en(x, a(x) + 30, 1, tvMonte(t, 230, r(entre(t, 150, 220)), m)) : ''; }).join('');
      o += en(h, a(h) + 30, 1, vivo(t, 'flota', tvNube(t, 16, -z - 46, 84, '#ffffff', '#d9cfe6') + tvNube(t, 76, -z - 112, 62, '#ffffff', '#d9cfe6') + tvNube(t, 30, -z - 172, 44, '#ffffff', '#d9cfe6')) + tvMonte(t, 330, z, m) + p('M-40 ' + r(-z * .9) + 'L-16 ' + (-z - 4) + 'H18L42 ' + r(-z * .9) + 'L54 ' + r(-z * .66) + 'Q44 ' + r(-z * .56) + ' 34 ' + r(-z * .72) + 'Q24 ' + r(-z * .36) + ' 6 ' + r(-z * .68) + 'Q-6 ' + r(-z * .5) + ' -18 ' + r(-z * .72) + 'Q-40 ' + r(-z * .5) + ' -50 ' + r(-z * .72) + 'Z', '#ff6a3d', SIN) + p('M-16 ' + (-z - 4) + 'H18L34 ' + r(-z * .9) + 'H-32Z', '#ffc14d', SIN)); t.foco = [h, a(h) - z + 60];
      o += tvSuelo(t, a, c[3], 1, { pasto: 8 }) + crece(t, a, 1, 66, .42, [], 0, function (x, y, n) { return en(x, y, .42 + n * .42, atrasDe(t, F, palma(t))); }) + tvSuelo(t, b, c[4], 2, { pasto: 24 }) + rio(t, h, b(h) + 5, 800, q ? '#ff7a3d' : aguaClara(c, noc), c[4]) + orilla(t, osc(c[4], .2), mezcla(c[2], '#8d7f96', .4));
      o += crece(t, b, 2, 116, .42, [h], 130, function (x, y, n) { return t.azar() < .5 ? en(x, y, .75 + n * .4, atrasDe(t, F, palma(t))) : en(x, y + 6, .6 + n * .3, tvMata(t, 70, noc ? '#3b9a78' : '#6cb85a')); });
      return o + lados(t, b, function (t, i) { return i === 1 ? planta(t, 'helecho', F) : atrasDe(t, F, palma(t)); }, 1.35);
    },
    dulces: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 550, 64, 400), b = capa(t, 2, 622, 64, 470), h = focoX(t), i, x, z = '', L = '#c25a92', x0 = h + (t.sol - h) * .6;
      o += lejania(t, c, 520, 180); sitios(t, 4, 60, 1540).forEach(function (x) { var h = entre(t, 180, 300); o += en(x, a(x) + 30, 1, tvMonte(t, r(h), r(h), mezcla(uno(t, ['#b9785e', '#f08fb8', '#a893ee', c[2]]), noc ? '#b9a8f0' : c[1], .25), true)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 0 }) + crece(t, a, 1, 64, .42, [], 0, function (x, y, n) { return en(x, y, .42 + n * .4, atrasDe(t, L, tvPaleta(t))); }) + tvSuelo(t, b, c[4], 2, { pasto: 0 }) + rio(t, x0, b(x0) + 5, 800, uno(t, ['#8a5a44', '#f58fb8', '#8fd8e8']), c[4]);
      for (i = 0; i < 50; i++) { x = t.azar() * W; if (Math.abs(x - 800) > 230) z += en(x, b(x) + entre(t, 40, 190), 1, p('M-9 -4h18a4 4 0 0 1 0 8h-18a4 4 0 0 1 0 -8Z', uno(t, VIVOS), SIN), t.azar() * 180); } t.foco = [h, b(h) - 90];
      return o + z + crece(t, b, 2, 116, .44, [h, x0], 130, function (x, y, n) { return en(x, y, .75 + n * .45, atrasDe(t, L, tvPaleta(t))); }) + en(h, b(h) + 18, 1.75, viejo(t, uno(t, [helado, cupcake, dona])(t, cla(c[1], .4)))) + lados(t, b, function (t, i) { return i === 1 ? viejo(t, uno(t, [cupcake, helado])(t)) : atrasDe(t, L, tvPaleta(t)); }, 1.1);
    },
    castillo: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), a = capa(t, 1, 545, 50, 420), b = capa(t, 2, 625, 56, 480), h = focoX(t), v = noc ? ['#3b9a78', '#2f8a80'] : ['#6cc85a', '#48b06a', '#f2b23e', '#f08fa8'], k = t.azar() < .5;
      o += lejania(t, c, 520, 210); sitios(t, 4, 60, 1540).forEach(function (x) { var z = entre(t, 150, 260); o += en(x, a(x) + 30, 1, tvMonte(t, r(z * 1.1), r(z), piedra(c, noc, .32), z > 200)); });
      o += tvSuelo(t, a, c[3], 1, { pasto: 8 }) + crece(t, a, 1, 56, .42, [h], 190, function (x, y, n) { return en(x, y, .3 + n * .34, tvPino(t, noc ? '#2f7a68' : '#4aa86a')); }) + tvSuelo(t, b, c[4], 2, { pasto: 24 }) + en(h, b(h) + 2, 1.4, tvPalacio(t, noc)); t.foco = [h, b(h) - 170];
      o += (k ? rio : camino)(t, h, b(h) + 14, 800, k ? aguaClara(c, noc) : mezcla(c[4], '#ffe3b0', .62), c[4]) + orilla(t, osc(c[4], .2), mezcla(c[2], '#cfc6d6', .5)) + [-150, 142].map(function (x) { return en(h + x, b(h + x) + 26, .85, tvMata(t, 74, noc ? '#3b9a78' : '#5cb85e')); }).join('') + crece(t, b, 2, 108, .42, [h], 210, function (x, y, n) { return en(x, y, .55 + n * .42, tvArbol(t, uno(t, v))); });
      if (t.azar() < .5) o += en(t.sol < 800 ? 420 : 1180, entre(t, 300, 330), .85, viejo(t, globo(t)));
      return o + lados(t, b, function () { return tvArbol(t, uno(t, v)); });
    },
    bosque: function (t, c, noc) {
      var i, x, w, o, a = capa(t, 1, 585, 60, 420), b = capa(t, 2, 650, 50, 480), f = '', T = noc ? '#6a5470' : '#9a6547', z = '', v = noc ? '#2f8a80' : c[4], V = noc ? ['#3b9a78', '#2f8a80'] : ['#6cc85a', '#48b06a', '#f2b23e'], s = solX(t), h = focoX(t), q = h < 800 ? 330 : 1270;
      o = tela(t, grad(t, [[0, c[2]], [.45, c[0]], [.75, cla(c[1], .4)]])) + OV(s, 430, 620, 330, cla(c[1], .4), SIN + ' opacity=".5"') + OV(s, 430, 330, 210, cla(c[1], .7), SIN + ' opacity=".5"'); if (noc) o += estrellas(t, 40, 420);
      for (i = 0; i < 11; i++) { x = i * 160 + entre(t, -50, 50); w = r(entre(t, 14, 28)); z += 'M' + r(x - w) + ' 640Q' + r(x - w * .5) + ' 400 ' + r(x - w * .7) + ' -20H' + r(x + w * .7) + 'Q' + r(x + w * .5) + ' 400 ' + r(x + w) + ' 640Z'; } o += p(z, mezcla(c[2], c[0], .5), SIN);
      z = ''; for (i = 0; i < 7; i++) { x = i * 265 + entre(t, -50, 50); if (Math.abs(x - s) < 110) continue; w = r(entre(t, 30, 48)); z += 'M' + r(x - w * 1.5) + ' 660Q' + r(x - w * .6) + ' 560 ' + r(x - w * .7) + ' -20H' + r(x + w * .7) + 'Q' + r(x + w * .6) + ' 560 ' + r(x + w * 1.6) + ' 660Z'; } o += p(z, osc(c[2], .12), SIN);
      z = ''; for (i = 0; i < 4; i++) { x = s - 330 + i * 230 + entre(t, -40, 40); z += 'M' + r(x) + ' -20h' + r(entre(t, 50, 110)) + 'l-210 720h-130Z'; } o += p(z, '#fffbe0', SIN + ' opacity="' + (noc ? .1 : .22) + '"');
      z = ''; for (i = 0; i < 7; i++) z += esponja(t, i * 270, entre(t, -10, 40), 200, 90, 9); o += p(z, osc(v, .3), SIN) + p(z, osc(v, .12), SIN + ' transform="translate(-10 -26)"');
      o += tvSuelo(t, a, c[3], 1) + crece(t, a, 1, 72, .4, [], 0, function (x, y, n) { return t.azar() < .5 ? en(x, y, .4 + n * .5, tvMata(t, 70, uno(t, V))) : en(x, y, .3 + n * .4, tvPino(t, noc ? '#2f7a68' : '#4aa86a')); }) + tvSuelo(t, b, c[4], 2, { pasto: 28 }) + rio(t, s, b(s) + 5, 800, aguaClara([mezcla(c[0], '#8fd0e0', .5)], noc), c[4]) + orilla(t, osc(c[4], .2), noc ? '#6a7a98' : '#b9b4a8');
      o += linea(osc(T, .6), 6, p('M' + r(q - 130) + ' 790Q' + r(q - 50) + ' 700 ' + r(q - 52) + ' 520T' + r(q - 60) + ' -20H' + r(q + 60) + 'Q' + r(q + 44) + ' 300 ' + r(q + 54) + ' 380T' + r(q + 50) + ' 640Q' + r(q + 60) + ' 720 ' + r(q + 140) + ' 790Z', cel(t, T)) + lin('M' + r(q - 22) + ' 120q8 60 -4 120M' + r(q + 16) + ' 60q-6 80 6 150M' + r(q - 18) + ' 420q10 70 -8 140M' + r(q + 14) + ' 500q-4 50 10 90', 5) + OV(q - 2, 330, 24, 32, osc(T, .55)) + OV(q - 2, 334, 13, 20, osc(T, .8), SIN)); t.foco = [h, b(h) - 60];
      o += crece(t, b, 2, 96, .4, [h, s], 110, function (x, y, n) { return en(x, y, .5 + n * .5, viejo(t, seta(t, false))); }) + en(h, b(h) + 34, 2, viejo(t, seta(t, true))) + en(h + 112, b(h) + 52, 1.15, viejo(t, seta(t, false))) + en(h - 104, b(h) + 44, .9, viejo(t, seta(t, false)));
      for (i = 0; i < 16; i++) { x = uno(t, [5, 8]); f += vivo(t, 'titila', OV(entre(t, 60, 1540), entre(t, 300, 700), x, x, '#fff6a0', SIN)); }
      return o + lados(t, b, function (t, i) { return i === 3 ? tvMata(t, 90, uno(t, V)) : i === 1 ? viejo(t, seta(t, false)) : tvMata(t, 64, uno(t, V)); }, 1.1) + f;
    },
    ciudad: function (t, c, noc) {
      var o = tvCielo(t, c, noc, 4), x = -40, w, h, z = '', v = noc ? '#2f8a80' : '#5cbf6a', k = mezcla(c[3], c[1], .25), i;
      while (x < W + 60) { w = entre(t, 60, 120); h = 190 + t.ruido(x / 190, 3) * 330; z += 'M' + r(x) + ' 680V' + r(640 - h) + (t.azar() < .4 ? 'l' + r(w / 2) + ' -34l' + r(w / 2) + ' 34' : t.azar() < .5 ? 'h' + r(w / 2 - 3) + 'v-40h6v40H' + r(x + w) : 'h' + r(w)) + 'V680Z'; x += w - 6; } o += p(z, k, SIN);
      z = ''; for (i = 0; i < 60; i++) { x = t.azar() * W; z += 'M' + r(x) + ' ' + r(entre(t, 330, 600)) + 'h9v13h-9Z'; } o += p(z, noc ? '#ffe47e' : cla(k, .5), SIN + ' opacity=".5"');
      x = -30; while (x < W + 40) { w = entre(t, 112, 170); h = 150 + t.ruido(x / 230, 8) * 330; if (t.azar() < .16) { o += en(x + 60, 652, 1.15, tvArbol(t, v)); x += 116; } else { o += en(x + w / 2, 650, 1, tvEdificio(t, r(w), r(h), uno(t, VIVOS.concat(['#c98a6a', '#8fd0c4'])), noc)); x += w * 1.24 + entre(t, -8, 14); } } t.foco = [focoX(t), 470];
      o += p('M-20 650H1620V960H-20Z', mezcla(c[5], '#e9dff0', .6), SIN) + p('M-20 650H1620v12H-20Z', cla(c[5], .75), SIN); z = ''; for (i = 0; i < 12; i++) z += 'M' + i * 145 + ' 662l-20 44'; o += lin(z, 4, mezcla(c[5], '#e9dff0', .35)) + p('M-20 706H1620V960H-20Z', osc(c[5], .2), SIN) + p('M-20 700H1620v14H-20Z', mezcla(c[5], '#e9dff0', .35), SIN) + lin('M-20 752H1620', 7, '#ffe6a0').replace('/>', ' stroke-dasharray="54 44"/>');
      for (i = 0; i < 7; i++) { x = 100 + i * 235 + entre(t, -40, 40); o += i % 2 ? linea('#3a2a55', 5, lin('M' + r(x) + ' 690V450Q' + r(x) + ' 416 ' + r(x + 40) + ' 416', 15) + lin('M' + r(x) + ' 690V450Q' + r(x) + ' 416 ' + r(x + 40) + ' 416', 6, '#8d86b0') + p('M' + r(x + 22) + ' 416h44l-8 22h-28Z', '#8d86b0') + (noc ? p('M' + r(x + 28) + ' 438h32l70 250h-170Z', '#ffeb9a', SIN + ' opacity=".22"') : '')) : en(x, 694, .9 + t.azar() * .25, tvArbol(t, v)); }
      return o + en(entre(t, 540, 700), 742, 1.15, viejo(t, auto(t))) + en(entre(t, 900, 1080), 800, 1.35, viejo(t, auto(t)), 0, true);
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
  cel = gancho('cel', cel); grad = gancho('grad', grad); linea = gancho('linea', linea); viejo = gancho('viejo', viejo); 
  tela = gancho('tela', tela); tvCielo = gancho('tvCielo', tvCielo); tvNube = gancho('tvNube', tvNube); tvSuelo = gancho('tvSuelo', tvSuelo); tvAgua = gancho('tvAgua', tvAgua); tvMonte = gancho('tvMonte', tvMonte); tvMesa = gancho('tvMesa', tvMesa); tvArbol = gancho('tvArbol', tvArbol); tvPino = gancho('tvPino', tvPino); tvMata = gancho('tvMata', tvMata); tvCasa = gancho('tvCasa', tvCasa); tvEdificio = gancho('tvEdificio', tvEdificio); tvPalacio = gancho('tvPalacio', tvPalacio); tvCactus = gancho('tvCactus', tvCactus); tvPaleta = gancho('tvPaleta', tvPaleta);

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
  var MATAS = { campo: ['flor', 'pasto', 'hojas', 'flor'], desierto: ['pasto', 'bayas', 'hojas'], mar: ['pasto', 'hojas', 'pasto'], nieve: ['bayas', 'helecho', 'bayas'], espacio: ['alga', 'flor', 'bayas'], submarino: ['alga', 'alga', 'hojas'], volcan: ['helecho', 'hojas', 'helecho'], dulces: ['flor', 'bayas', 'flor'], castillo: ['flor', 'hojas', 'pasto', 'flor'], bosque: ['helecho', 'hojas', 'pasto', 'flor'], ciudad: ['flor', 'pasto', 'hojas'] };
  // Loma de adelante con sus plantas. y: altura; suelo() es la loma y mata() va encima de todo
  function frente(t, f, c, noc, y0) {
    var y = capa(t, 6, y0 || 800, 34, 620), V = noc ? ['#4f8f7c', '#3f7f86', '#6f8f6a'] : f === 'desierto' ? ['#9aa05a', '#b58f4e', '#7f9a62'] : f === 'mar' ? ['#a9a860', '#7fa070', '#c2aa62'] : f === 'nieve' ? ['#6f9a8c', '#86a99c', '#5f8a86'] : f === 'dulces' ? ['#8cc0a0', '#b7a0d8', '#7fb4c0'] : f === 'espacio' ? ['#6fa8a0', '#9a80c0', '#c07f9a'] : ['#6fa35a', '#8fb35a', '#4f8f62'],
      F = noc ? ['#e8b7c0', '#f0d9a0', '#b9b0e0'] : ['#f0866a', '#f5b85a', '#e88aa4', '#fff1dc', '#b59ad8'], s = MATAS[f], b = f === 'mar' ? mezcla('#f0d6a0', c[5], noc ? .55 : .12) : f === 'ciudad' ? mezcla(V[0], c[5], .3) : c[5];
    function pon(x, h, z, k) { return en(x, y(x) + h, z, vivo(t, 'mece', planta(t, k || uno(t, s), uno(t, V), uno(t, F))), entre(t, -7, 7), t.azar() < .5); }
    return {
      y: y, suelo: function () { var o = '', i; for (i = 0; i < 9; i++) o += pon(i * 200 + entre(t, -70, 70), 10, entre(t, .6, .95)); return o + tvSuelo(t, y, b, 3, { pasto: f === 'mar' || f === 'nieve' || f === 'dulces' || f === 'espacio' ? 0 : 12 }); },
      mata: function () { var o = '', i, l = [40, 150, 270, 390, 1210, 1330, 1450, 1560]; for (i = 0; i < 8; i++) o += pon(l[i] + entre(t, -26, 26), entre(t, 90, 130), entre(t, 1.25, 1.9) + (i === 0 || i === 7 ? .8 : 0)); for (i = 0; i < 7; i++) o += pon(470 + i * 110 + entre(t, -30, 30), entre(t, 106, 130), entre(t, .7, 1), i % 3 === 1 ? 'pasto' : 0); return o; }
    };
  }

  // Un estilo puede armar su propia composición con escena(t, c, noc, q): q.fondo() da el paisaje y q.frente(y) su primer plano.
  // t.foco queda con el punto principal, [x, y], y t.sol con el centro del sol
  function escenario(t, f, c, noc) { return { figura: f, frente: function (y) { return frente(t, f, c, noc, y); }, fondo: function () { return TELE[f](t, c, noc); } }; }
  function entera(t, c, noc, q) { var o = q.fondo(), f = q.frente(); return o + f.suelo() + f.mata(); }
  // Los estilos básicos usan los mismos paisajes con figuras simples de color plano; estilar() hace el resto
  var BASE = {
    tela: function () { return ''; }, cel: function (t, c) { return c; }, grad: function (t, l) { return l[l.length > 2 ? 1 : 0][1]; }, linea: function (c, w, s) { return s; }, viejo: function (t, s) { return s; },
    tvCielo: cielo, tvNube: function (t, x, y, w) { return en(x, y, w / 84, nube(t)); }, tvSuelo: function (t, y, c, k, o) { var d = '', i, x, h; for (i = 0; i < (o && o.pasto === 0 ? 0 : 12); i++) { x = t.azar() * W; h = entre(t, 26, 150); d += 'M' + r(x) + ' ' + r(y(x) + h) + 'q-3 -10 -9 -15M' + r(x + 6) + ' ' + r(y(x) + h) + 'q1 -12 4 -20'; } return suelo(y, c) + (d ? lin(d, 4, osc(c, .4)) : ''); },
    tvAgua: function (t, y, c) { return agua(y, c); }, tvMonte: monte, tvMesa: mesa, tvArbol: arbol, tvPino: pino, tvMata: function (t, w, c) { return p(esponja(t, 0, -w * .3, w, w * .5, 8), c); }, tvCasa: casa, tvEdificio: function (t, w, h, c, noc) { return edificio(t, w, h, c, noc); }, tvPalacio: palacio, tvCactus: cactus, tvPaleta: paletaDulce
  };

  /* ───── Opciones ───── */
  // Nombres en inglés de cada opción y de sus valores
  var OPCIONES = { scene: 'figura', style: 'estilo', palette: 'paleta', seed: 'semilla', animate: 'animar', colors: 'colores', textSide: 'ladoTexto', width: 'ancho', height: 'alto', format: 'formato' }, NOMBRES = {
    figura: { landscape: 'paisaje', abstract: 'abstracta', countryside: 'campo', desert: 'desierto', sea: 'mar', snow: 'nieve', space: 'espacio', city: 'ciudad', underwater: 'submarino', volcano: 'volcan', candy: 'dulces', castle: 'castillo', forest: 'bosque', paper: 'papel', waves: 'olas', currents: 'corrientes', mosaic: 'mosaico', tiles: 'azulejos', dots: 'puntos', caricatura: 'paisaje', dinosaurios: 'volcan' },
    estilo: { tv: 'tele', outline: 'contorno', flat: 'plano', pencil: 'lapiz', chalkboard: 'pizarra', cutout: 'recorte', duotone: 'duotono', random: 'azar', nineties: 'noventa', '90s': 'noventa', vinyl: 'vinilo', gothic: 'gotico' },
    paleta: { day: 0, sunset: 1, night: 2, candy: 3, dia: 0, 'día': 0, atardecer: 1, noche: 2, caramelo: 3, theme: 'tema', hora: 'auto' },
    ladoTexto: { left: 'izquierda', right: 'derecha', center: 'centro', top: 'arriba', bottom: 'abajo' }
  }, LADOS = ['izquierda', 'derecha', 'centro', 'arriba', 'abajo'];
  // Deja las opciones con su nombre en español, vengan como vengan
  function traduce(o) {
    var q = {}, k, n, v, m; for (k in o) { n = OPCIONES[k] || k; v = o[k]; if (v === undefined || v === null || (n !== 'animar' && v === '')) continue; m = NOMBRES[n]; if (m && typeof v === 'string') { v = v.trim().toLowerCase(); if (m.hasOwnProperty(v)) v = m[v]; } q[n] = v; } return q;
  }
  // Avisa una vez por la consola cuando una opción no existe, y sigue con algo al azar
  var dicho = {};
  function avisa(m) { if (!dicho[m] && typeof console !== 'undefined') { dicho[m] = 1; console.warn('Loudcover: ' + m); } }
  function noHay(que, what, v, l) { var m = NOMBRES[que], en = Object.keys(m).filter(function (k) { return l.indexOf(m[k]) >= 0 && k !== 'caricatura' && k !== 'dinosaurios'; }); avisa('unknown ' + what + ' "' + v + '". Options: ' + en.concat(l.filter(function (n) { return !en.some(function (k) { return m[k] === n; }); })).join(', ') + '. / No existe "' + v + '". Las que hay: ' + l.join(', ')); }
  // Un número entero se usa tal cual. Un texto, como la dirección de un artículo, se convierte en número
  function revuelve(v) { var i, h = 7; for (i = 0; i < v.length; i++) h = Math.imul(h, 31) + v.charCodeAt(i) | 0; return 1 + (h >>> 0) % 999999999; }
  function numero(v) { var n = +v; if (v === undefined || v === null || v === '' || v === false || n === 0) return 1 + piso(Math.random() * 999999); return n > 0 && n < 1e9 && n === piso(n) ? n : revuelve(String(v)); }
  // "auto" sigue la hora del equipo y "tema", su modo claro u oscuro. Las tramas no tienen ambiente: se elige una de fondo claro u oscuro
  function oscuro() { return !!(raiz && raiz.matchMedia && raiz.matchMedia('(prefers-color-scheme:dark)').matches); }
  function paletaDe(v, P, b, toon) {
    if (v === undefined) return piso(b * P.length); if (v !== 'auto' && v !== 'tema') return Math.abs(piso(+v) || 0) % P.length;
    var h = new Date().getHours(), q = v === 'tema' ? (oscuro() ? 2 : 0) : h > 6 && h < 18 ? 0 : h === 6 || h === 18 || h === 19 ? 1 : 2, l; if (toon) return q;
    l = P.map(function (c, i) { return i; }).filter(function (i) { return luz(P[i][0]) < .45 === (q === 2); }); return l.length ? l[piso(b * l.length)] : piso(b * P.length);
  }

  /* ───── Colores propios ─────
     Cada color del dibujo conserva su claridad y toma el tono del color de la marca más parecido, medido en OKLab.
     Así se mantienen luces, sombras y noche, y todo queda dentro de la marca. */
  function aLab(c) {
    var q = rgb(c).map(function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }), l = Math.cbrt(.4122214708 * q[0] + .5363325363 * q[1] + .0514459929 * q[2]), m = Math.cbrt(.2119034982 * q[0] + .6806995451 * q[1] + .1073969566 * q[2]), s = Math.cbrt(.0883024619 * q[0] + .2817188376 * q[1] + .6299787005 * q[2]);
    return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
  }
  // El color más vivo que existe con esa claridad y ese tono, sin pasarse de C
  function deLab(L, C, u, v) {
    var i, a, b, l, m, s, q; for (i = 0; i < 24; i++, C *= .9) {
      a = C * u; b = C * v; l = Math.pow(L + .3963377774 * a + .2158037573 * b, 3); m = Math.pow(L - .1055613458 * a - .0638541728 * b, 3); s = Math.pow(L - .0894841775 * a - 1.291485548 * b, 3);
      q = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; if (Math.min(q[0], q[1], q[2]) > -.002 && Math.max(q[0], q[1], q[2]) < 1.002) break;
    }
    return '#' + q.map(function (v) { v = Math.min(1, Math.max(0, v)); return ('0' + Math.round(255 * (v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055)).toString(16)).slice(-2); }).join('');
  }
  function marcaDe(v) {
    var l = (Array.isArray(v) ? v.join(' ') : String(v)).toLowerCase().match(/rgba?\([^)]*\)|#?\b(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b/g) || [], visto = {}, m;
    l = l.map(function (c) { if (c[0] === 'r') return '#' + (c.match(/[\d.]+/g) || []).slice(0, 3).map(function (n) { return ('0' + Math.min(255, Math.round(+n)).toString(16)).slice(-2); }).join(''); c = c.replace('#', ''); return '#' + (c.length === 3 ? c.replace(/./g, '$&$&') : c.slice(0, 6)); }).filter(function (c) { return /^#[0-9a-f]{6}$/.test(c); }).slice(0, 8);
    if (!l.length) { avisa('no colors found in "' + v + '". Use hex colors: "#0b3c49, #f2c14e". / No hay colores en "' + v + '". Escríbelos así: "#0b3c49, #f2c14e"'); return null; }
    m = l.map(function (c) { var q = aLab(c), C = Math.sqrt(q[1] * q[1] + q[2] * q[2]) || 1e-6; return { hex: c, L: q[0], C: C, u: q[1] / C, v: q[2] / C }; });
    var vivos = m.filter(function (k) { return k.C > .035; }), g = m.filter(function (k) { return k.C > .035; }).length ? vivos : m;
    function tine(c, i) { // i: qué color de la marca usar; sin i, el de tono más parecido
      var y = i === undefined ? c : c + i, q, C, k; if (visto[y]) return visto[y]; if (l.indexOf(c) >= 0 && i === undefined) return c;
      q = aLab(c); C = Math.sqrt(q[1] * q[1] + q[2] * q[2]); k = i === undefined ? g.slice().sort(function (a, b) { return b.u * q[1] + b.v * q[2] - a.u * q[1] - a.v * q[2]; })[0] : m[Math.min(i, m.length - 1)];
      return (visto[y] = deLab(q[0], k.C * Math.min(1, C / Math.min(.11, Math.max(.01, k.C * .8))), k.u, k.v));
    }
    function con(k, L, C) { return deLab(L, k.C * C, k.u, k.v); }
    var a = m[0], z = m[m.length - 1], todo = l.concat([con(a, a.L > .6 ? .32 : .93, .5), con(z, .78, .8), con(z, .5, 1), con(a, a.L > .6 ? .5 : .7, .9)]);
    return { id: revuelve(l.join('')).toString(36), lista: l, tine: tine, trama: todo.slice(0, 5), vivos: g.map(function (k) { return k.hex; }).concat(g.length < 3 ? [con(g[0], .82, .8), con(g[0], .62, 1)] : []), tintas: [con(a, .27, .7), (m[1] || a).hex, con(z, .95, .25)] };
  }

  // arma() hace el dibujo. sinVelo: la zona del título la pone pinta(), que conoce el tamaño real
  function arma(o, sinVelo) {
    o = traduce(o || {});
    var s = numero(o.semilla), t = herramientas(s), A = Object.keys(FIGURAS), E = Object.keys(TELE), n = o.figura === 'paisaje' ? E : o.figura === 'abstracta' ? A : A.concat(E), a = t.azar(), b = t.azar();
    var f = A.concat(E).indexOf(o.figura) >= 0 ? o.figura : n[piso(a * n.length)], P = TONOS[f] || PALETAS, toon = !!TELE[f], M = o.colores ? marcaDe(o.colores) : null, V = VIVOS, lado = LADOS.indexOf(o.ladoTexto) >= 0 ? o.ladoTexto : null;
    if (M && !toon) P = [M.trama];
    var q = paletaDe(o.paleta, P, b, toon), c = P[q];
    if (M && toon) { c = c.map(function (v, i) { return M.tine(v, [0, 0, 1, 2, 2, 2][i]); }); VIVOS = M.vivos; }
    if (o.figura && f !== o.figura && o.figura !== 'paisaje' && o.figura !== 'abstracta') noHay('figura', 'scene', o.figura, ['paisaje', 'abstracta'].concat(A, E));
    if (o.ladoTexto && !lado) noHay('ladoTexto', 'text side', o.ladoTexto, LADOS);
    var an = !(o.animar === undefined || o.animar === null || o.animar === false || o.animar === 'no' || o.animar === 'false'), e = toon ? (ESTILOS.indexOf(o.estilo) >= 0 ? o.estilo : o.estilo === 'azar' ? ESTILOS[piso(t.h(3, 71) * ESTILOS.length)] : 'tele') : null, x, y = (M ? 'm' + M.id : '') + (lado ? 'z' + lado.slice(0, 3) : '');
    if (toon && o.estilo && o.estilo !== 'azar' && e !== o.estilo) { if (OTROS.indexOf(o.estilo) >= 0) avisa('style "' + o.estilo + '" needs its file. / Falta cargar estilos/' + o.estilo + '.js'); else noHay('estilo', 'style', o.estilo, ESTILOS.concat(OTROS.filter(function (n) { return ESTILOS.indexOf(n) < 0; }), 'azar')); }
    t.anima = an; t.n = 0; t.est = e; t.defs = {}; t.nd = 0; t.q = q; t.marca = M; t.lado = lado; t.fondo = 0; t.pre = 'lc' + s + f.slice(0, 3) + q + y + (e === 'tele' ? 't' : e) + '-';
    K = e === 'tele' ? {} : EXTRAS[e] || null;
    try {
      if (K) {
        if (q === 2) c = c.map(function (v) { return mezcla(v, f === 'bosque' ? '#74c4b4' : '#8f93d6', f === 'bosque' ? .5 : .24); }); // noche clara, no tenebrosa
        x = (K.escena || entera)(t, c, q === 2, escenario(t, f, c, q === 2)); if (K.final) x = K.final(t, x, c, q === 2);
        if (K.trazo !== 0) x = entinta(t, x, K.tinta && K.tinta !== 'none' ? K.tinta : LAPIZ, K.trazo || .3); x = pulso(x, K.pulso || 1.5, t.h(5, 9)) + textura(t.pre, K.grano || .24, K.mancha || .1);
        x = '<defs>' + Object.keys(t.defs).map(function (k) { return t.defs[k][1]; }).join('') + '</defs><g stroke="' + (K.tinta || LAPIZ) + '" stroke-width="' + (K.grosor || 6) + '" stroke-linejoin="round" stroke-linecap="round">' + x + '</g>';
      }
      else if (toon) { K = BASE; x = entera(t, c, q === 2, escenario(t, f, c, q === 2)); K = null; x = pulso(estilar(t, e, x, c, 'lc' + s + f.slice(0, 3) + q + y + e.charAt(0) + (e === 'plano' ? 'l' : '') + '-'), 1.5, t.h(5, 9)) + textura(t.pre, .24, .1); }
      else x = '<path fill="' + c[0] + '" d="M0 0h1600v900H0Z"/>' + (an ? animarTrama(t, f, FIGURAS[f](t, c)) : FIGURAS[f](t, c));
    } finally { K = null; VIVOS = V; }
    var cielo0 = c[0]; if (M && toon) { x = x.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?=["';\s)])/gi, function (h) { h = h.toLowerCase(); return M.tine(h.length < 7 ? h.replace(/[^#]/g, '$&$&') : h); }); cielo0 = M.tine(cielo0); }
    var u = { figura: f, semilla: s, paleta: q, estilo: e, animar: an }; if (M) u.colores = M.lista.join(' ');
    if (lado) {
      y = /^#[0-9a-f]{6}$/.test(t.fondo) ? M ? M.tine(t.fondo) : t.fondo : cielo0; a = luz(y) < .42; u.ladoTexto = lado; u.velo = a ? mezcla(y, '#0c0a1e', .62) : mezcla(y, '#ffffff', .76); u.texto = a ? '#ffffff' : mezcla('#1d1838', y, .06);
      if (!sinVelo) x += velo(t.pre + 'v', u.velo, lado);
    }
    loudcover.ultima = u;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block;background:' + cielo0 + '">' + (an ? CSS : '') + x + '</svg>';
  }
  function loudcover(o) { return arma(o); }
  // Bruma del color del cielo, para que el título se lea. Se apaga de a poco
  var BRUMA = [[0, .9], [.5, .88], [.66, .72], [.82, .34], [1, 0]];
  function velo(id, c, l) {
    var g = BRUMA.map(function (a) { return '<stop offset="' + a[0] + '" stop-color="' + c + '" stop-opacity="' + a[1] + '"/>'; }).join(''), k = { izquierda: '0" y1="0" x2="1150" y2="0', derecha: '1600" y1="0" x2="450" y2="0', arriba: '0" y1="0" x2="0" y2="680', abajo: '0" y1="900" x2="0" y2="220' }[l];
    return '<defs>' + (k ? '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + k + '">' + g + '</linearGradient>' : '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(800 450) scale(800 430)">' + g + '</radialGradient>') + '</defs><path d="M0 0h1600v900H0Z" fill="url(#' + id + ')"/>';
  }
  // La misma bruma, pero medida sobre el elemento: en un celular ocupa casi todo el ancho
  function veloCss(c, l) {
    var q = rgb(c).join(','), h = l === 'izquierda' || l === 'derecha', m = l === 'centro', g = BRUMA.map(function (a) { return 'rgba(' + q + ',' + a[1] + ') ' + (h ? 'max(' + r(a[0] * 72) + '%,min(' + r(a[0] * 130) + '%,' + r(a[0] * 620) + 'px))' : r(a[0] * (m ? 100 : 76)) + '%'); }).join(',');
    return m ? 'radial-gradient(closest-side,' + g + ')' : 'linear-gradient(' + { izquierda: 90, derecha: 270, arriba: 180, abajo: 0 }[l] + 'deg,' + g + ')';
  }
  loudcover.nombres = NOMBRES;
  loudcover.abstractas = Object.keys(FIGURAS); loudcover.caricaturas = loudcover.paisajes = Object.keys(TELE); loudcover.figuras = loudcover.abstractas.concat(loudcover.caricaturas);
  loudcover.paletas = PALETAS; loudcover.ambientes = AMBIENTES; loudcover.estilos = ESTILOS; loudcover.tonos = TONOS;
  loudcover.extras = OTROS; loudcover.agrega = function (n, k) { EXTRAS[n] = k; if (ESTILOS.indexOf(n) < 0) ESTILOS.push(n); if (loudcover.listo) loudcover.listo(n); };
  // Lo que usan los estilos de estilos/
  loudcover.util = { W: W, H: H, SIN: SIN, LAPIZ: LAPIZ, r: r, r1: r1, piso: piso, p: p, lin: lin, OV: OV, en: en, uno: uno, entre: entre, sitios: sitios, curva: curva, esponja: esponja, estrellita: estrellita, cumulo: cumulo, estrellas: estrellas, chispas: chispas, lunares: lunares, vivo: vivo, rgb: rgb, mezcla: mezcla, luz: luz, osc: osc, cla: cla, cel: cel, grad: grad, solX: solX };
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
  // Dibuja en un elemento. Si está vacío lo llena; si trae contenido, el dibujo va detrás y el contenido queda encima.
  // misma: conserva figura y semilla, para cambiar solo el ambiente
  function dibuja(e, misma) {
    var o = traduce(e.dataset), d = e.lcEn, s, u, v; if (misma && e.lcUltima) { o.figura = e.lcUltima.figura; o.semilla = e.lcUltima.semilla; }
    s = arma(o, true); u = e.lcUltima = loudcover.ultima;
    if (!d || (d !== e && d.parentNode !== e)) {
      d = e; if (e.firstElementChild || e.textContent.trim()) {
        d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;overflow:hidden;border-radius:inherit';
        ponRelativo(e); e.style.isolation = 'isolate'; e.insertBefore(d, e.firstChild);
      }
      e.lcEn = d;
    }
    d.innerHTML = s;
    if (u.velo) {
      ponRelativo(d); v = document.createElement('div'); v.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none'; v.style.background = veloCss(u.velo, u.ladoTexto) + ' center/' + (u.ladoTexto === 'centro' ? 'max(100%,760px) 112%' : '100% 100%') + ' no-repeat'; d.appendChild(v);
      if (!e.style.color || e.lcColor) { e.style.color = u.texto; e.lcColor = true; }
    } else if (e.lcColor) { e.style.color = ''; e.lcColor = false; }
    loudcover.vigila(e); if (o.paleta === 'tema') sigueTema(e);
  }
  function ponRelativo(e) { if (raiz.getComputedStyle(e).position === 'static') e.style.position = 'relative'; }
  // Con paleta "tema", si la persona cambia a modo oscuro el mismo dibujo pasa a la noche
  var conTema = [], oyeTema;
  function sigueTema(e) {
    if (conTema.indexOf(e) < 0) conTema.push(e); if (oyeTema || !raiz.matchMedia) return; oyeTema = raiz.matchMedia('(prefers-color-scheme:dark)');
    if (oyeTema.addEventListener) oyeTema.addEventListener('change', function () { conTema = conTema.filter(function (e) { return document.contains(e) && traduce(e.dataset).paleta === 'tema'; }); conTema.forEach(function (e) { dibuja(e, true); }); });
  }
  var espera = [], base = '', cola = '.js', pedido = {};
  function estiloDe(e) { return traduce(e.dataset).estilo; }
  function falta(e) { var n = estiloDe(e); return OTROS.indexOf(n) >= 0 && !EXTRAS[n] && pedido[n] !== 'no'; }
  function sinDibujar(e) { return !e.lcEn && espera.indexOf(e) < 0; }
  // pinta() dibuja lo que falta en la página; pinta(elemento) lo dibuja de nuevo. Los estilos extra que no estén, los busca al lado de este archivo
  loudcover.pinta = loudcover.draw = function (e) {
    if (typeof document === 'undefined') return;
    (e ? [e] : [].slice.call(document.querySelectorAll('[data-loudcover],[data-portada]')).filter(sinDibujar)).forEach(function (e) { if (!falta(e)) dibuja(e); else if (espera.indexOf(e) < 0) espera.push(e); });
    if (espera.length) cuando(busca);
  };
  loudcover.watch = loudcover.vigila;
  loudcover.listo = function () { espera = espera.filter(function (e) { if (falta(e)) return true; dibuja(e); }); };
  function busca() {
    espera.forEach(function (e) {
      var n = estiloDe(e), s; if (pedido[n]) return; pedido[n] = 'si'; function nada() { pedido[n] = 'no'; loudcover.listo(); }
      if (!base) return nada();
      function pide(c, f) { s = document.createElement('script'); s.src = base + 'estilos/' + n + c; s.onerror = f; document.head.appendChild(s); }
      pide(cola, cola === '.js' ? nada : function () { pide('.js', nada); });
    });
  }
  // Imagen, solo en el navegador. Recibe las mismas opciones más ancho, alto y formato ('png' o 'jpg'), y promete un Blob.
  // El tamaño normal es el de las vistas previas en redes sociales
  loudcover.imagen = loudcover.image = function (o) {
    o = traduce(o || {}); var w = piso(+o.ancho) || 1200, h = piso(+o.alto) || 630, jpg = /^jpe?g$/i.test(o.formato);
    return new Promise(function (ok, no) {
      if (typeof document === 'undefined') throw new Error('loudcover.image() needs a browser. In Node use: npx loudcover cover.jpg / En Node usa: npx loudcover portada.jpg');
      o.animar = false; var s = loudcover(o).replace('width="100%" height="100%"', 'width="' + w + '" height="' + h + '"'), i = new Image();
      i.onerror = function () { no(new Error('Loudcover: the image could not be created. / No se pudo crear la imagen.')); };
      i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { var l = document.createElement('canvas'); l.width = w; l.height = h; l.getContext('2d').drawImage(i, 0, 0, w, h); l.toBlob(function (b) { if (b) ok(b); else i.onerror(); }, jpg ? 'image/jpeg' : 'image/png', .85); }).catch(no); };
      i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    });
  };
  // Espera a que la página termine de leerse, junto con los scripts que trae
  function cuando(f) { var ya; function g() { if (!ya) { ya = 1; f(); } } if (document.readyState === 'complete') return f(); document.addEventListener('DOMContentLoaded', g); raiz.addEventListener('load', g); }

  if (typeof module !== 'undefined' && module.exports) module.exports = loudcover;
  else if (raiz.loudcover && raiz.loudcover.pinta) raiz.loudcover.pinta(); // el archivo está dos veces en la página
  else {
    raiz.loudcover = loudcover; base = (document.currentScript && document.currentScript.src || '').replace(/[?#].*$/, ''); if (/\.min\.js$/.test(base)) cola = '.min.js'; base = base.replace(/[^\/]*$/, '');
    loudcover.pinta(); if (document.readyState !== 'complete') cuando(function () { loudcover.pinta(); }); // lo que ya está arriba sale al tiro; el resto, al terminar de leer la página
  }
})(typeof window !== 'undefined' ? window : this);
