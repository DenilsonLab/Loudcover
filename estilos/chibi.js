/* Loudcover, estilo "chibi": paisaje pastel con pegatinas de borde blanco, línea café y arcoíris.
   Se carga después de loudcover.js y se usa con data-estilo="chibi". */
(function (L) {
  if (!L) { console.error('Loudcover: carga loudcover.js antes que los archivos de estilos/'); return; }
  var u = L.util, p = u.p, lin = u.lin, OV = u.OV, uno = u.uno, entre = u.entre, r = u.r, r1 = u.r1, SIN = u.SIN, W = u.W, vivo = u.vivo, piso = u.piso, mezcla = u.mezcla;
  var INK = '#5b3a36';
  function g(x, y, s, giro, esp) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (giro ? ' rotate(' + r(giro) + ')' : '') + (esp ? ' scale(-1 1)' : '') + '">' + s + '</g>'; }
  function def(t, k, f) { if (!t.defs[k]) { var n = t.pre + t.nd++; t.defs[k] = [n, f(n)]; } return 'url(#' + t.defs[k][0] + ')'; }
  function som(c) { return mezcla(c, u.luz(c) > .8 ? '#e79ab8' : '#a0508f', .26); }
  function cla(c, k) { return mezcla(c, '#ffffff', k || .5); }
  function pastel(c) { return mezcla(c, '#fff4fa', u.luz(c) < .3 ? .2 : .34); }
  // Sombra suave de dos tonos
  function cel(t, c) { return def(t, 'c' + c, function (n) { return '<radialGradient id="' + n + '" cx=".4" cy=".26" r=".84"><stop offset=".66" stop-color="' + c + '"/><stop offset=".74" stop-color="' + som(c) + '"/></radialGradient>'; }); }
  function P(t, d, c, x) { return p(d, cel(t, c), x); }
  // Borde blanco de sticker: la misma figura detrás, en blanco y más gorda. Los detalles sin línea no hacen falta
  function sticker(s) {
    s = s.replace(/\u0002[^\u0003]*\u0003/g, ''); var b = s.replace(/<(path|ellipse)[^>]*\/>/g, function (m) { if (m.indexOf('stroke="none"') > 0 || m.indexOf('opacity') > 0) return ''; return m.replace(/fill="[^"]*"/, m.indexOf('fill="none"') > 0 ? 'fill="none"' : 'fill="#FFFFFF"').replace(/ stroke="[^"]*"/, '').replace(/stroke-width="([\d.]+)"/, function (a, w) { return 'stroke-width="' + r1(+w + 15) + '"'; }); });
    while (/<g[^>]*><\/g>/.test(b)) b = b.replace(/<g[^>]*><\/g>/g, ''); return '\u0002<g stroke="#FFFFFF" stroke-width="20">' + b + '</g>\u0003' + s;
  }

  function flor(t, x, y, R, c) { var i, s = ''; for (i = 0; i < 5; i++) s += OV(Math.cos(i * 1.2566 - 1.57) * R, Math.sin(i * 1.2566 - 1.57) * R, R * .72, R * .72, c, SIN); return g(x, y, s + OV(0, 0, R * .5, R * .5, '#ffd25e', SIN)); }
  function nube(t, x, y, w, c, som) { // bolitas esponjosas con mejillas de color
    var d = '', i, n = 5, q; for (i = 0; i < n; i++) { q = Math.sin((i + .5) / n * 3.1416); d += 'M' + r(x - w * .8 + i * w * .4) + ' ' + r(y - w * .22 * q) + 'm' + r(-w * (.2 + .16 * q)) + ' 0a' + r(w * (.2 + .16 * q)) + ' ' + r(w * (.2 + .16 * q)) + ' 0 1 0 ' + r(w * (.4 + .32 * q)) + ' 0a' + r(w * (.2 + .16 * q)) + ' ' + r(w * (.2 + .16 * q)) + ' 0 1 0 ' + r(-w * (.4 + .32 * q)) + ' 0Z'; }
    return '<g transform="translate(0 9)">' + p(d, som, SIN) + '</g>' + p(d, c, SIN);
  }
  function brillos(t, n, y0, y1, c) { var d = '', i, x, y, k; for (i = 0; i < n; i++) { x = t.azar() * W; y = entre(t, y0, y1); k = entre(t, 7, 17); d += 'M' + r(x) + ' ' + r(y - k) + 'Q' + r(x + k * .16) + ' ' + r(y - k * .16) + ' ' + r(x + k) + ' ' + r(y) + 'Q' + r(x + k * .16) + ' ' + r(y + k * .16) + ' ' + r(x) + ' ' + r(y + k) + 'Q' + r(x - k * .16) + ' ' + r(y + k * .16) + ' ' + r(x - k) + ' ' + r(y) + 'Q' + r(x - k * .16) + ' ' + r(y - k * .16) + ' ' + r(x) + ' ' + r(y - k) + 'Z'; } return vivo(t, 'titila', p(d, c, SIN)); }

  // Pegatinas del cielo
  function pegatina(t, k, c) {
    return sticker([
      function () { return P(t, u.estrellita(62, 34, 5), '#ffd98a') + lin('M-22 -8l8 -14', 7, '#fff6d8'); },
      function () { return P(t, 'M0 54Q-76 6 -58 -32Q-34 -64 0 -28Q34 -64 58 -32Q76 6 0 54Z', '#ff9fb8') + lin('M-40 -22q6 -14 18 -14', 7, '#ffffff'); },
      function () { return lin('M-62 40A62 62 0 0 1 62 40', 40) + lin('M-70 40A70 70 0 0 1 70 40', 13, '#ff9fb8') + lin('M-57 40A57 57 0 0 1 57 40', 13, '#ffd98a') + lin('M-44 40A44 44 0 0 1 44 40', 13, '#8fc9f5') + P(t, 'M-88 48Q-96 26 -74 24Q-60 10 -46 26Q-26 28 -34 48ZM88 48Q96 26 74 24Q60 10 46 26Q26 28 34 48Z', '#ffffff'); },
      function () { var i, d = ''; for (i = 0; i < 5; i++) d += OV(Math.cos(i * 1.257 - 1.57) * 34, Math.sin(i * 1.257 - 1.57) * 34, 26, 26, cel(t, c)); return d + OV(0, 0, 21, 21, '#ffd98a'); }
    ][k]());
  }
  function escena(t, c, noc, q) {
    var i, l = [], f = q.frente(800), o = q.fondo() + f.suelo(); for (i = 0; i < 4; i++) l.splice(piso(t.azar() * (l.length + 1)), 0, i);
    [[190, 200, .8], [430, 150, .6], [1180, 150, .62], [1410, 215, .82]].forEach(function (a, i) { o += u.en(a[0] + entre(t, -40, 40), a[1] + entre(t, -20, 20), a[2], vivo(t, i % 2 ? 'mece' : 'flota', pegatina(t, l[i], uno(t, ['#ffb3c8', '#c9b5fb', '#a9d8ff', '#ffc78f']))), entre(t, -14, 14)); });
    return o + f.mata();
  }

  L.agrega('chibi', {
    escena: escena,
    tinta: INK, grosor: 4.5, cel: cel,
    linea: function (c, w, s) { return '<g stroke="' + mezcla(c, '#ffffff', .3) + '" stroke-width="' + r1(w * .7) + '">' + s + '</g>'; },
    viejo: function (t, s) { return sticker(this(t, s)); },
    tvCielo: function (t, c, noc, nubes) {
      var x = u.solX(t), y = entre(t, 230, 285), a = noc ? mezcla(c[0], '#7a6ad0', .35) : mezcla(c[0], '#ffffff', .12), b = noc ? mezcla(c[1], '#e59ad0', .4) : mezcla(c[1], '#fff0f6', .5), o = p('M0 0h1600v900H0Z', u.grad(t, [[0, a], [.68, b]]), SIN), i, l, z = '', q;
      // Círculos de luz desenfocada
      for (i = 0; i < 14; i++) { q = entre(t, 16, 70); z += OV(t.azar() * W, entre(t, 40, 560), q, q, '#ffffff', SIN); } o += '<g opacity="' + (noc ? .07 : .2) + '">' + z + '</g>';
      if (noc) o += u.estrellas(t, 50, 500); else if (t.azar() < .6) { q = x < 800 ? 1150 : 450; o += '<g opacity=".7">' + ['#ff9fb0', '#ffc78f', '#fff09a', '#aee8c0', '#a9d2ff', '#cdb5f7'].map(function (k, i) { return lin('M' + (q - 420 + i * 20) + ' 660A' + (420 - i * 20) + ' ' + (420 - i * 20) + ' 0 0 1 ' + (q + 420 - i * 20) + ' 660', 21, k).replace('stroke-linecap', 'data-l'); }).join('') + '</g>'; }
      o += OV(x, y, 150, 150, noc ? '#fff3c9' : '#fff8d6', SIN + ' opacity=".28"') + (noc ? g(x, y, sticker(p('M16 -76A78 78 0 1 0 66 52A66 66 0 0 1 16 -76Z', cel(t, '#ffeaa6'), ' stroke="#e0b45c"')), -8) : g(x, y, sticker(vivo(t, 'mece', p(u.estrellita(100, 78, 14), '#ffd98a', ' stroke="#f0b04e"')) + OV(0, 0, 70, 70, cel(t, '#ffeaa0'), ' stroke="#f0b04e"'))));
      l = u.sitios(t, nubes, 60, 1540); for (i = 0; i < nubes; i++) if (Math.abs(l[i] - x) > 220) o += vivo(t, 'deriva', nube(t, l[i], entre(t, 220, 380), entre(t, 70, 125), noc ? mezcla(c[1], '#dcd0ff', .55) : '#ffffff', noc ? mezcla(c[1], '#a898ee', .5) : mezcla(c[0], '#ffffff', .5)));
      return o + brillos(t, 12, 50, 540, noc ? '#fff7cf' : '#ffffff');
    },
    tvCasa: function (t, noc, nev) { return sticker(this(t, noc, nev)); }, tvPalacio: function (t, noc) { return sticker(this(t, noc)); },
    tvNube: function (t, x, y, w, c, som) { return nube(t, x, y, w * .8, c, som); },
    tvSuelo: function (t, y, c, k, o) { c = pastel(c); var s = this(t, y, c, k, o), i, x, z = ''; if (k === 3 && !(o && o.pasto === 0)) for (i = 0; i < 16; i++) { x = t.azar() * W; z += flor(t, x, y(x) + entre(t, 50, 180), entre(t, 6, 10), uno(t, ['#ffffff', '#ffc2d6', '#d9c8fb', '#bfe3ff'])); } return s + z; },
    tvAgua: function (t, y, c) { return this(t, y, pastel(c)); }, tvMonte: function (t, w, h, c, nev) { c = pastel(c); return p('M' + r(-w * 1.05) + ' 60Q' + r(-w * .6) + ' ' + r(-h * .3) + ' ' + r(-w * .3) + ' ' + r(-h * .8) + 'Q0 ' + r(-h * 1.16) + ' ' + r(w * .3) + ' ' + r(-h * .8) + 'Q' + r(w * .6) + ' ' + r(-h * .3) + ' ' + r(w * 1.05) + ' 60Z', c, SIN) + (nev ? p('M' + r(-w * .38) + ' ' + r(-h * .66) + 'Q0 ' + r(-h * 1.32) + ' ' + r(w * .38) + ' ' + r(-h * .66) + 'Q' + r(w * .3) + ' ' + r(-h * .52) + ' ' + r(w * .19) + ' ' + r(-h * .64) + 'Q' + r(w * .1) + ' ' + r(-h * .5) + ' 0 ' + r(-h * .62) + 'Q' + r(-w * .1) + ' ' + r(-h * .48) + ' ' + r(-w * .2) + ' ' + r(-h * .63) + 'Q' + r(-w * .3) + ' ' + r(-h * .54) + ' ' + r(-w * .38) + ' ' + r(-h * .66) + 'Z', '#ffffff', SIN) : ''); },
    tvArbol: function (t, c) { c = pastel(c); return '<g stroke="' + mezcla(c, INK, .55) + '" stroke-width="4">' + P(t, 'M-12 8Q-8 -20 -10 -60H10Q8 -20 12 8Z', '#c99a7c') + vivo(t, 'mece', P(t, u.esponja(t, 0, -108, 58, 52, 9), c) + OV(-20, -132, 17, 11, cla(c, .6), SIN) + u.lunares('#ff9fb0', [[22, -98, 6], [-26, -92, 6], [4, -120, 5]])) + '</g>'; },
    final: function (t, s) { return s.replace(/[\u0002\u0003]/g, '').split(u.LAPIZ).join(INK) + brillos(t, 7, 560, 860, '#ffffff'); }
  });
})(typeof module !== 'undefined' && module.exports ? require('../loudcover.js') : window.loudcover);
