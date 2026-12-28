// Crea las versiones comprimidas (.min.js). Antes: npm install. Después: npm run min
const fs = require('fs'), path = require('path'), { minify } = require('terser'), raiz = path.join(__dirname, '..');
const archivos = ['loudcover.js'].concat(fs.readdirSync(path.join(raiz, 'estilos')).filter(function (n) { return /\.js$/.test(n) && !/\.min\.js$/.test(n); }).map(function (n) { return 'estilos/' + n; }));
(async function () {
  for (const a of archivos) {
    const r = await minify(fs.readFileSync(path.join(raiz, a), 'utf8').replace("'../loudcover.js'", "'../loudcover.min.js'"), { compress: { passes: 2 }, mangle: true, format: { comments: /^!/ } });
    fs.writeFileSync(path.join(raiz, a.replace(/\.js$/, '.min.js')), r.code + '\n'); console.log(a, r.code.length);
  }
})();
