#!/usr/bin/env node
// Guarda una portada en un archivo: npx loudcover cover.svg --scene sea --seed my-post
const fs = require('fs'), path = require('path'), loudcover = require('../loudcover.js');
const AYUDA = `Usage: loudcover <file.svg|file.png|file.jpg> [options]

  --scene        sea, forest, city, landscape, abstract...
  --style        tv, comic, gothic, vinyl...
  --palette      day, sunset, night, candy or a number
  --colors       your brand colors: "#0b3c49,#f2c14e"
  --text-side    left, right, center, top or bottom
  --seed         a number or a text, such as the article address
  --width        1200 if you leave it out
  --height       630 if you leave it out

Spanish names work too (--figura mar --estilo gotico). / También sirven los nombres en español.
PNG and JPG files need one extra package / Para PNG y JPG falta un paquete: npm install sharp`;
function sale(m) { console.error(m); process.exit(1); }

const o = {}, VALE = ['scene', 'figura', 'style', 'estilo', 'palette', 'paleta', 'colors', 'colores', 'textSide', 'ladoTexto', 'seed', 'semilla', 'width', 'ancho', 'height', 'alto'];
let archivo; const args = process.argv.slice(2);
if (!args.length || args.includes('--help') || args.includes('-h')) { console.log(AYUDA); process.exit(args.length ? 0 : 1); }
for (let i = 0; i < args.length; i++) {
  if (!args[i].startsWith('--')) { if (archivo) sale('Only one file at a time. / Un archivo a la vez: ' + args[i]); archivo = args[i]; continue; }
  const m = args[i].match(/^--([^=]+)(?:=([\s\S]*))?$/), k = m ? m[1].replace(/-(\w)/g, function (_, l) { return l.toUpperCase(); }) : '';
  if (!VALE.includes(k)) sale('Unknown option / Opción desconocida: ' + args[i] + '\n\n' + AYUDA);
  const v = m[2] !== undefined ? m[2] : args[++i]; if (v === undefined || (m[2] === undefined && v.startsWith('--'))) sale('Missing value for / Falta el valor de --' + m[1]); o[k] = v;
}
if (!archivo || !/\.(svg|png|jpe?g)$/i.test(archivo)) sale('The file must end in .svg, .png or .jpg. / El archivo debe terminar en .svg, .png o .jpg.');
function medida(a, b, normal) { const v = o[a] === undefined ? o[b] : o[a]; if (v === undefined) return normal; const n = +v; if (!(n >= 1 && n <= 8000 && n === Math.floor(n))) sale('Size must be a whole number from 1 to 8000. / La medida va de 1 a 8000: ' + v); return n; }
const w = medida('width', 'ancho', 1200), h = medida('height', 'alto', 630);
loudcover.extras.forEach(function (n) { require('../estilos/' + n + '.js'); });
const svg = loudcover(o).replace('width="100%" height="100%"', 'width="' + w + '" height="' + h + '"');

// Busca el paquete junto a Loudcover o en la carpeta donde se corre el comando
function busca(n) { try { return require(require.resolve(n, { paths: [__dirname, process.cwd()] })); } catch (e) { return null; } }
(async function () {
  let datos = svg;
  if (!/\.svg$/i.test(archivo)) {
    const sharp = busca('sharp'); if (!sharp) sale('To save PNG or JPG files / Para guardar PNG o JPG: npm install sharp\n\nOr without installing / O sin instalar: npx -p loudcover -p sharp loudcover ' + archivo);
    const i = sharp(Buffer.from(svg)).resize(w, h, { fit: 'fill' }).flatten({ background: '#ffffff' });
    datos = await (/\.png$/i.test(archivo) ? i.png() : i.jpeg({ quality: 85 })).toBuffer();
  }
  fs.mkdirSync(path.dirname(path.resolve(archivo)), { recursive: true }); fs.writeFileSync(archivo, datos);
  console.log(archivo + '  ' + w + ' x ' + h + '  seed ' + loudcover.ultima.semilla);
})().catch(function (e) { sale(e.message); });
