# Loudcover

Random SVG cover images, drawn in the browser. No dependencies, no image files.
*Portadas SVG al azar, dibujadas en el navegador. Sin dependencias ni archivos de imagen.*

**[English](#english)** | **[Español](#español)**

![Animated countryside](docs/animado.svg)

| | | |
|---|---|---|
| ![City, 90s cartoon](docs/noventa.svg) | ![Space, vintage comic](docs/retro.svg) | ![Castle, chibi](docs/chibi.svg) |
| ![Sea, 3D vinyl](docs/vinilo.svg) | ![Forest, gothic](docs/gotico.svg) | ![Countryside, editorial](docs/editorial.svg) |
| ![Sea, TV cartoon](docs/mar.svg) | ![Volcano, comic](docs/volcan.svg) | ![Castle, colored pencil](docs/castillo.svg) |
| ![Underwater, chalkboard](docs/submarino.svg) | ![Forest, cut paper](docs/bosque.svg) | ![City, two inks](docs/ciudad.svg) |
| ![Candy land, TV cartoon](docs/dulces.svg) | ![Space, TV cartoon](docs/espacio.svg) | ![Tiles](docs/azulejos.svg) |

---

## English

### What it is

Loudcover draws a different cover image every time your page opens. It uses noise and randomness to choose the shapes, the colors and the landscape, and produces an SVG that fills the space you give it.

- **Fast:** computing a cover usually takes 1 to 8 ms, depending on the style.
- **Hand-drawn feel:** the same noise nudges every stroke and builds the paper grain, so nothing looks perfectly straight or flat.
- **Small:** a single file of about 100 KB (33 KB gzipped). Extra styles are separate files that add 3 to 6 KB gzipped each.
- **Repeatable:** the same seed, with the same figure, palette and style, always gives the same drawing.

The name plays on *cloud cover*, *loud* (as in noise) and *cover* image.

### How to use it

**Without downloading anything**

```html
<div data-loudcover style="height:60vh"></div>
<script src="https://cdn.jsdelivr.net/gh/DenilsonLab/Loudcover@main/loudcover.js"></script>
```

Paste those two lines into your page and you are done. The file comes from this repository through jsDelivr, a free service, and it is always the latest version. To stay on a fixed one, replace `main` with a full commit hash.

**Downloading it**

```bash
git clone https://github.com/DenilsonLab/Loudcover.git
```

Copy `loudcover.js` into your project. If you want the extra styles, copy the `estilos` folder too and keep it next to the file.

```html
<div data-loudcover style="height:60vh"></div>
<script src="loudcover.js"></script>
```

**With npm**

```bash
npm install github:DenilsonLab/Loudcover
```

See below how to use it [in React, Next.js, Vue and others](#in-react-nextjs-vue-and-others).

### A title on top

Whatever you put inside the `div` sits on top of the drawing:

```html
<div data-loudcover data-figura="paisaje" style="height:60vh; display:grid; place-items:center">
  <h1 style="background:#fff; color:#111; padding:.3em .6em">My page</h1>
</div>
```

The `div` needs a height, or something inside that gives it one. The script can go anywhere in the page, including the `<head>`. If you place it right after the `div`, the cover shows up together with the page.

### Options

All of them are optional. Anything you leave out is picked at random, except the style, which is `tele`, and movement, which only appears if you ask for it. Names and values are in Spanish.

| Attribute | What it does | Example |
|---|---|---|
| `data-figura` | Chooses what is drawn | `data-figura="mar"` |
| `data-estilo` | Chooses how the landscape is drawn | `data-estilo="comic"` |
| `data-animar` | Adds movement | `data-animar` |
| `data-paleta` | Chooses the colors or the mood | `data-paleta="2"` |
| `data-semilla` | Fixes the drawing, with a number from 1 or a text, such as an article name | `data-semilla="7"` |

**Values for `data-figura`**

| Family | Pick one at random | Figures |
|---|---|---|
| Landscapes | `paisaje` | `campo` (countryside), `desierto` (desert), `mar` (sea), `nieve` (snow), `espacio` (space), `ciudad` (city), `submarino` (under the sea), `volcan` (volcano), `dulces` (sweets), `castillo` (castle), `bosque` (forest) |
| Abstract patterns | `abstracta` | `papel` (cut paper), `olas` (waves), `corrientes` (currents), `mosaico` (mosaic), `azulejos` (tiles), `puntos` (dots) |

**Values for `data-estilo`** (landscapes only)

| Value | How it looks |
|---|---|
| `tele` | The default. Like the background of an animated show: thick lines up front and a painted distance |
| `contorno` | Flat colors with a dark outline |
| `plano` | Flat, with no lines |
| `comic` | Thick lines, print dots and rays in the sky |
| `lapiz` | Colored pencil hatching on notebook paper |
| `pizarra` | Chalk on a blackboard |
| `recorte` | Cut paper with shadows |
| `duotono` | Printed with two inks |
| `azar` | A different one each time |

**Extra styles.** Each one stages and paints the same landscapes its own way. They live in separate files, so your page only loads the one it uses:

| Value | What it looks like | File |
|---|---|---|
| `noventa` | Backgrounds from 90s and 2000s cartoons: slightly tilted camera, angular shapes, thick ink and brush strokes | `estilos/noventa.js` |
| `retro` | Vintage comic page with no text: the landscape in one big panel plus two close-ups, with halftone dots and few colors | `estilos/retro.js` |
| `chibi` | Pastel landscape with white-bordered stickers, rainbows and sparkles | `estilos/chibi.js` |
| `vinilo` | Vinyl and clay diorama: round shapes, almost no lines, soft volume | `estilos/vinilo.js` |
| `gotico` | Autumn tale: curled hills, crooked houses, lanterns and falling leaves | `estilos/gotico.js` |
| `editorial` | Book plate in ink and watercolor, with bare paper showing at the edges | `estilos/editorial.js` |

```html
<div data-loudcover data-estilo="chibi" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
<script src="estilos/chibi.js"></script>
```

If you leave out the last line, `loudcover.js` looks for the file in the `estilos` folder next to it, but the cover takes a little longer to appear. `azar` also picks from the extra styles the page has loaded.

**Movement**

With `data-animar`, clouds drift, waves and trees sway, the windmill turns and cars drive by. Abstract patterns move too. It is only CSS: it stops when the cover is out of view, stays still if the device is very slow, and stays off for people who asked their device for less motion.

**Values for `data-paleta`**

- For landscapes it is the mood: `0` day, `1` sunset, `2` night, `3` candy. For `espacio` they are four color schemes.
- For abstract patterns it is one of eight palettes, from `0` to `7`.

For example, an animated sea at night that is different every time:

```html
<div data-loudcover data-figura="mar" data-paleta="2" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
```

### In React, Next.js, Vue and others

Install it with npm and call `loudcover.pinta(element)` once the element is on the page. For example, in React or Next.js:

```jsx
'use client'; // only needed in Next.js
import { useEffect, useRef } from 'react';
import loudcover from 'loudcover';

export function Cover({ children }) {
  const ref = useRef(null);
  useEffect(() => loudcover.pinta(ref.current), []);
  return (
    <div ref={ref} data-loudcover data-figura="paisaje" data-animar style={{ height: '60vh' }}>
      {children}
    </div>
  );
}
```

In Vue, call it in `onMounted`; in Svelte, in `onMount`. TypeScript types are included.

For an extra style, import it once with `import 'loudcover/estilos/chibi.js';` and set `data-estilo="chibi"`.

If you want the cover drawn on the server, call `loudcover()` there: it returns the SVG as text. It adds 5 to 200 KB to the HTML, depending on the figure and style.

### From JavaScript

If you add covers after the page has loaded, `loudcover.pinta()` draws the missing ones. With an element, `loudcover.pinta(element)` draws it again:

```js
button.onclick = () => loudcover.pinta(document.querySelector('#cover'));
```

The `loudcover()` function returns the SVG as text. If you insert it yourself with movement, call `loudcover.vigila(element)` afterwards so it pauses out of view:

```js
document.querySelector('#cover').innerHTML = loudcover({ figura: 'campo', semilla: 7, estilo: 'lapiz', animar: true });
```

In Node, for example to save a file:

```js
const fs = require('fs');
const loudcover = require('./loudcover.js');

fs.writeFileSync('cover.svg', loudcover({ figura: 'paisaje' }));
```

### If something does not show up

- Open the browser console: a misspelled figure or style, or a missing file, is reported there.
- Check that the `div` has a height.
- If your site uses a strict security policy (CSP), the movement needs `style-src 'unsafe-inline'` and the paper grain needs `img-src data:`. Without them, the cover is still drawn.

### Try the demo

`index.html` lets you choose a figure, style, colors and movement, and copy the code. The page is in Spanish. Open it with a local server:

```bash
npx serve .
```

### What is in the repository

| Path | Contents |
|---|---|
| `loudcover.js` | The generator. It is the only file you need |
| `estilos/` | The extra styles |
| `loudcover.d.ts` | The TypeScript types |
| `pruebas/` | The automated tests: `npm test` |
| `index.html` | The demo page |
| `docs/` | The images in this README |
| `paisajes/` | The first experiment: realistic landscapes made from noise, with all their parameters. Each image takes several seconds |

### Origin

Loudcover was made with the help of [Claude](https://claude.com/claude-code), Anthropic's AI, for use in a separate project.

### License

[MIT](LICENSE). You are free to use, change and share it, as long as you keep the license notice.

---

## Español

### Qué es

Loudcover dibuja una imagen de portada distinta cada vez que se abre tu página. Usa ruido y azar para decidir las formas, los colores y el paisaje, y entrega un SVG que llena el espacio que le des.

- **Rápido:** calcular una portada toma normalmente entre 1 y 8 ms, según el estilo.
- **Hecho a mano:** el mismo ruido mueve un poco cada trazo y arma el grano del papel, así nada queda recto ni liso.
- **Liviano:** un solo archivo de unos 100 KB (33 KB comprimido con gzip). Los estilos extra van aparte y suman 3 a 6 KB comprimidos cada uno.
- **Repetible:** la misma semilla, con la misma figura, paleta y estilo, siempre da el mismo dibujo.

El nombre juega con *cloud cover* (cielo nublado), *loud* (ruidoso) y *cover* (portada).

### Cómo usarlo

**Sin descargar nada**

```html
<div data-loudcover style="height:60vh"></div>
<script src="https://cdn.jsdelivr.net/gh/DenilsonLab/Loudcover@main/loudcover.js"></script>
```

Pega esas dos líneas en tu página y listo. El archivo sale de este repositorio a través de jsDelivr, un servicio gratuito, y siempre trae la última versión. Para quedarte con una fija, cambia `main` por el código completo de un commit.

**Descargándolo**

```bash
git clone https://github.com/DenilsonLab/Loudcover.git
```

Copia `loudcover.js` a tu proyecto. Si vas a usar los estilos extra, copia también la carpeta `estilos` y déjala al lado.

```html
<div data-loudcover style="height:60vh"></div>
<script src="loudcover.js"></script>
```

**Con npm**

```bash
npm install github:DenilsonLab/Loudcover
```

Más abajo está cómo usarlo [en React, Next.js, Vue y otros](#en-react-nextjs-vue-y-otros).

### Un título encima

Lo que pongas dentro del `div` queda encima del dibujo:

```html
<div data-loudcover data-figura="paisaje" style="height:60vh; display:grid; place-items:center">
  <h1 style="background:#fff; color:#111; padding:.3em .6em">Mi página</h1>
</div>
```

El `div` necesita una altura o algo adentro que se la dé. El script puede ir en cualquier parte de la página, también en el `<head>`. Si lo dejas justo después del `div`, la portada aparece junto con la página.

### Opciones

Todas son opcionales. Lo que no fijes sale al azar, menos el estilo, que es `tele`, y el movimiento, que solo aparece si lo pides.

| Atributo | Qué hace | Ejemplo |
|---|---|---|
| `data-figura` | Elige qué se dibuja | `data-figura="mar"` |
| `data-estilo` | Elige cómo se dibuja el paisaje | `data-estilo="comic"` |
| `data-animar` | Le da movimiento | `data-animar` |
| `data-paleta` | Elige los colores o el ambiente | `data-paleta="2"` |
| `data-semilla` | Fija el dibujo, con un número desde 1 o un texto, como el nombre de un artículo | `data-semilla="7"` |

**Valores de `data-figura`**

| Familia | Una al azar | Figuras |
|---|---|---|
| Paisajes | `paisaje` | `campo`, `desierto`, `mar`, `nieve`, `espacio`, `ciudad`, `submarino`, `volcan`, `dulces`, `castillo`, `bosque` |
| Tramas abstractas | `abstracta` | `papel`, `olas`, `corrientes`, `mosaico`, `azulejos`, `puntos` |

**Valores de `data-estilo`** (solo para paisajes)

| Valor | Cómo se ve |
|---|---|
| `tele` | El normal. Como el fondo de una serie animada: línea gruesa adelante y lejanía pintada |
| `contorno` | Colores planos con línea oscura |
| `plano` | Sin líneas |
| `comic` | Línea gruesa, puntos de imprenta y rayos en el cielo |
| `lapiz` | Rayado de lápices de colores sobre hoja de cuaderno |
| `pizarra` | Tiza sobre pizarra |
| `recorte` | Papel recortado con sombra |
| `duotono` | Impreso con dos tintas |
| `azar` | Uno distinto cada vez |

**Estilos extra.** Cada uno arma y pinta los mismos paisajes a su manera. Van en archivos aparte, para que tu página cargue solo el que usa:

| Valor | Cómo se ve | Archivo |
|---|---|---|
| `noventa` | Fondos de los dibujos animados de los 90 y 2000: cámara apenas chueca, formas angulosas, tinta gruesa y pincelada | `estilos/noventa.js` |
| `retro` | Página de cómic antiguo sin texto: el paisaje en una viñeta grande y dos acercamientos, con puntos de imprenta y pocos colores | `estilos/retro.js` |
| `chibi` | Paisaje pastel con pegatinas de borde blanco, arcoíris y brillos | `estilos/chibi.js` |
| `vinilo` | Maqueta de vinilo y plastilina: formas redondas, casi sin líneas, con volumen suave | `estilos/vinilo.js` |
| `gotico` | Cuento de otoño: cerros enroscados, casas chuecas, faroles y hojas que caen | `estilos/gotico.js` |
| `editorial` | Lámina de libro en tinta y acuarela, con el papel a la vista en los bordes | `estilos/editorial.js` |

```html
<div data-loudcover data-estilo="chibi" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
<script src="estilos/chibi.js"></script>
```

Si olvidas la última línea, `loudcover.js` busca el archivo en la carpeta `estilos` que está a su lado, pero la portada tarda un poco más en aparecer. `azar` elige también entre los estilos extra que la página haya cargado.

**Movimiento**

Con `data-animar` las nubes avanzan, las olas y los árboles se mecen, el molino gira y los autos pasan. Las tramas abstractas también se mueven. Es solo CSS: se detiene cuando la portada no está a la vista, queda quieta si el equipo es muy lento y no se activa si la persona pidió menos movimiento en su equipo.

**Valores de `data-paleta`**

- En los paisajes es el ambiente: `0` día, `1` atardecer, `2` noche, `3` caramelo. En `espacio` son cuatro combinaciones de colores.
- En las tramas abstractas es una de las ocho paletas, de `0` a `7`.

Por ejemplo, un mar de noche, animado y siempre distinto:

```html
<div data-loudcover data-figura="mar" data-paleta="2" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
```

### En React, Next.js, Vue y otros

Instálalo con npm y llama a `loudcover.pinta(elemento)` cuando el elemento ya esté en la página. Por ejemplo, en React o Next.js:

```jsx
'use client'; // solo hace falta en Next.js
import { useEffect, useRef } from 'react';
import loudcover from 'loudcover';

export function Portada({ children }) {
  const ref = useRef(null);
  useEffect(() => loudcover.pinta(ref.current), []);
  return (
    <div ref={ref} data-loudcover data-figura="paisaje" data-animar style={{ height: '60vh' }}>
      {children}
    </div>
  );
}
```

En Vue llámalo en `onMounted`; en Svelte, en `onMount`. Trae tipos para TypeScript.

Para un estilo extra, impórtalo una vez con `import 'loudcover/estilos/chibi.js';` y pon `data-estilo="chibi"`.

Si prefieres que la portada venga dibujada desde el servidor, usa ahí `loudcover()`, que devuelve el SVG como texto. Suma entre 5 y 200 KB al HTML, según la figura y el estilo.

### Desde JavaScript

Si agregas portadas después de cargar la página, `loudcover.pinta()` dibuja las que falten. Con un elemento, `loudcover.pinta(elemento)`, lo dibuja de nuevo:

```js
boton.onclick = () => loudcover.pinta(document.querySelector('#portada'));
```

La función `loudcover()` devuelve el SVG como texto. Si lo pones tú con movimiento, llama después a `loudcover.vigila(elemento)` para que se pause fuera de la vista:

```js
document.querySelector('#portada').innerHTML = loudcover({ figura: 'campo', semilla: 7, estilo: 'lapiz', animar: true });
```

En Node, por ejemplo para guardar un archivo:

```js
const fs = require('fs');
const loudcover = require('./loudcover.js');

fs.writeFileSync('portada.svg', loudcover({ figura: 'paisaje' }));
```

### Si algo no aparece

- Abre la consola del navegador: si una figura o un estilo está mal escrito, o falta un archivo, ahí sale el aviso.
- Revisa que el `div` tenga altura.
- Si tu sitio usa una política de seguridad (CSP) estricta, el movimiento necesita `style-src 'unsafe-inline'` y el grano del papel, `img-src data:`. Sin eso, la portada igual se dibuja.

### Probar la demo

`index.html` permite elegir figura, estilo, colores y movimiento, y copiar el código. Ábrela con un servidor local:

```bash
npx serve .
```

### Qué hay en el repositorio

| Ruta | Contenido |
|---|---|
| `loudcover.js` | El generador. Es lo único que necesitas |
| `estilos/` | Los estilos extra |
| `loudcover.d.ts` | Los tipos para TypeScript |
| `pruebas/` | Las pruebas automáticas: `npm test` |
| `index.html` | La página de demostración |
| `docs/` | Las imágenes de este README |
| `paisajes/` | El experimento inicial: paisajes realistas hechos con ruido, con todos sus parámetros. Tarda varios segundos por imagen |

### Origen

Loudcover se hizo con ayuda de [Claude](https://claude.com/claude-code), la IA de Anthropic, para usarlo en un proyecto aparte.

### Licencia

[MIT](LICENSE). Puedes usarlo, cambiarlo y compartirlo libremente, manteniendo el aviso de licencia.
