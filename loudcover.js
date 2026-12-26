/* Loudcover: portadas SVG al azar, sin dependencias.
   Uso:  <div data-loudcover style="height:60vh"></div><script src="loudcover.js"></script>
   Opcional en el div: data-figura="olas" data-semilla="7" data-paleta="2"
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

  function loudcover(o) {
    o = o || {};
    var s = o.semilla ? +o.semilla : 1 + piso(Math.random() * 999999), t = herramientas(s), n = Object.keys(FIGURAS), a = t.azar(), b = t.azar();
    var f = FIGURAS[o.figura] ? o.figura : n[piso(a * n.length)], q = o.paleta === undefined || o.paleta === '' ? piso(b * PALETAS.length) : +o.paleta % PALETAS.length, c = PALETAS[q];
    loudcover.ultima = { figura: f, semilla: s, paleta: q };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" style="display:block;background:' + c[0] + '"><path fill="' + c[0] + '" d="M0 0h1600v900H0Z"/>' + FIGURAS[f](t, c) + '</svg>';
  }
  loudcover.figuras = Object.keys(FIGURAS); loudcover.paletas = PALETAS;
  if (typeof module !== 'undefined' && module.exports) module.exports = loudcover;
  else { raiz.loudcover = loudcover; [].forEach.call(document.querySelectorAll('[data-loudcover],[data-portada]'), function (e) { e.innerHTML = loudcover(e.dataset); }); }
})(this);
