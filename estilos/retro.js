/* Loudcover, estilo "retro": cómic antiguo impreso.
   Pincel negro grueso, sombras en bloque, tramas de puntos y pocos colores sobre papel amarillento.
   Se carga después de loudcover.js y se usa con data-estilo="retro". */
(function (L) {
  if (!L) { console.error('Loudcover: carga loudcover.js antes que los archivos de estilos/'); return; }
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, H = u.H, vivo = u.vivo;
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

  // Línea de pincel que engorda y adelgaza
  function pincel(t, y, k, w) { var a = [], b = [], x, q; for (x = -160; x <= W + 240; x += 80) { q = t.ruido(x / 170 + 9, k * 6.1) * w; a.push([x, y(x) - q * .5]); b.push([x, y(x) + q * .5 + 2]); } return p(u.curva(a) + 'L' + u.curva(b.reverse()).slice(1) + 'Z', INK, SIN); }
  function franjas(t, c, y0, y1, n, baja) { var o = '', i, h = (y1 - y0) / n; for (i = 0; i < n; i++) o += p('M0 ' + r(y0 + i * h) + 'H' + W + 'V' + r(y0 + (i + 1) * h + .5) + 'H0Z', trama(t, c, 15, r1(1.2 + 6 * (baja ? (i + 1) / n : 1 - i / n))), SIN); return o; }
  function burbuja(t, x, y, w, c, som) { var d = u.cumulo(t, x, y, w, w * .55), i, a = ''; for (i = 0; i < 4; i++) a += 'M' + r(x - w * .5 + i * w * .3) + ' ' + r(y - w * .1) + 'q' + r(w * .1) + ' ' + r(-w * .12) + ' ' + r(w * .2) + ' 0'; return g(5, 8, p(d, INK)) + p(d, c, ' stroke-width="6"') + p(u.cumulo(t, x + w * .1, y - 4, w * .8, w * .2), trama(t, som, 12, 3.2), SIN) + lin(a, 4); }
  var pila = [];

  function vineta(t, d, s) { return '<g clip-path="' + def(t, 'v' + d, function (n) { return '<clipPath id="' + n + '"><path d="' + d + '"/></clipPath>'; }) + '">' + s + '</g>' + p(d, 'none', ' stroke-width="11"'); }
  // Página de tres viñetas: una vista general y dos acercamientos del mismo paisaje, al sol y a lo principal.
  // Como se repite, va quieto: solo se mueven las plantas de adelante
  function escena(t, c, noc, q) {
    var id = t.pre + 'f', e = t.azar() < .5 ? 1 : -1, f = q.frente(800), fondo = q.fondo().replace(/ class="lc-[^"]*"/g, ''), C = function (d) { return e > 0 ? d : d.replace(/(-?\d+) (-?\d+)/g, function (m, a, b) { return 1600 - a + ' ' + b; }); };
    function cerca(x, y, s, cx, cy) { x = 800 + e * (x - 800); return '<use href="#' + id + '" transform="translate(' + r(x - cx * s) + ' ' + r(y - cy * s) + ') scale(' + s + ')"/>'; }
    // En un celular se ve el centro: ahí va la viñeta grande
    return p('M0 0h1600v900H0Z', PAPEL, SIN) + vineta(t, C('M34 32L1132 26L1104 872L30 868Z'), '<g id="' + id + '">' + fondo + f.suelo() + '</g>' + f.mata())
      + vineta(t, C('M1168 26L1568 34L1564 424L1154 414Z'), cerca(1364, 220, 1.12, Math.max(200, Math.min(1400, t.sol)), 262)) + vineta(t, C('M1152 450L1564 460L1568 866L1138 872Z'), cerca(1356, 672, 1.5, t.foco[0], Math.min(t.foco[1], 590)));
  }

  L.agrega('retro', {
    escena: escena,
    tinta: INK, grosor: 5.6, cel: cel,
    grad: function (t, l) { pila = l; return l[0][1]; },
    linea: function (c, w, s) { return '<g stroke="' + INK + '" stroke-width="5">' + s + '</g>'; },
    tela: function (t) { var a = tinta(pila[0][1]), b = tinta(pila[pila.length - 1][1]), osc = u.luz(a) < .3; return p('M0 0h1600v900H0Z', osc ? NAVY : CELE, SIN) + (osc ? franjas(t, b === NAVY || b === INK ? AZUL : b, 260, 720, 9, true) : franjas(t, AZUL, 0, 520, 10)); },
    tvCielo: function (t, c, noc, nubes) {
      var x = u.solX(t), y = entre(t, 235, 285), cal = u.rgb(c[0])[0] > u.rgb(c[0])[2], o, i, l, d = '', a;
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
