# Loudcover

Random SVG cover images, drawn in the browser. No dependencies, no image files.
*Portadas SVG al azar, dibujadas en el navegador. Sin dependencias ni archivos de imagen.*

**[Español](#español)** | **[English](#english)**

![Campo animado](docs/animado.svg)

| | | |
|---|---|---|
| ![Ciudad, años 90](docs/noventa.svg) | ![Espacio, cómic retro](docs/retro.svg) | ![Bosque, chibi](docs/chibi.svg) |
| ![Campo, vinilo 3D](docs/vinilo.svg) | ![Castillo, gótico](docs/gotico.svg) | ![Ciudad, editorial](docs/editorial.svg) |
| ![Mar, tele](docs/mar.svg) | ![Dinosaurios, cómic](docs/dinosaurios.svg) | ![Castillo, lápiz](docs/castillo.svg) |
| ![Fondo del mar, pizarra](docs/submarino.svg) | ![Bosque, papel recortado](docs/bosque.svg) | ![Ciudad, dos tintas](docs/ciudad.svg) |
| ![Dulces, tele](docs/dulces.svg) | ![Espacio, tele](docs/espacio.svg) | ![Azulejos](docs/azulejos.svg) |

---

## Español

### Qué es

Loudcover dibuja una imagen de portada distinta cada vez que se abre tu página. Usa ruido y azar para decidir las formas, los colores y los personajes, y entrega un SVG que llena el espacio que le des.

- **Rápido:** calcular una portada toma normalmente entre 1 y 8 ms, según el estilo.
- **Hecho a mano:** el mismo ruido mueve un poco cada trazo y arma el grano del papel, así nada queda recto ni liso.
- **Liviano:** un solo archivo de unos 130 KB (42 KB comprimido con gzip). Los estilos extra van aparte y suman 8 a 12 KB cada uno.
- **Repetible:** la misma semilla, con la misma figura, paleta y estilo, siempre da el mismo dibujo.

El nombre juega con *cloud cover* (cielo nublado), *loud* (ruidoso) y *cover* (portada).

### Cómo usarlo

Copia `loudcover.js` a tu proyecto y pega esto donde va la portada:

```html
<div data-loudcover style="height:60vh"></div>
<script src="loudcover.js"></script>
```

Deja el script justo después del `div`, para que la portada aparezca junto con la página. El `div` necesita una altura.

### Opciones

Todas son opcionales. Lo que no fijes sale al azar, menos el estilo, que es `tele`, y el movimiento, que solo aparece si lo pides.

| Atributo | Qué hace | Ejemplo |
|---|---|---|
| `data-figura` | Elige qué se dibuja | `data-figura="mar"` |
| `data-estilo` | Elige cómo se dibuja la caricatura | `data-estilo="comic"` |
| `data-animar` | Le da movimiento | `data-animar` |
| `data-paleta` | Elige los colores o el ambiente | `data-paleta="2"` |
| `data-semilla` | Fija el dibujo, con un número desde 1 | `data-semilla="7"` |

**Valores de `data-figura`**

| Familia | Una al azar | Figuras |
|---|---|---|
| Paisajes de caricatura | `caricatura` | `campo`, `desierto`, `mar`, `nieve`, `espacio`, `ciudad`, `submarino`, `dinosaurios`, `dulces`, `castillo`, `bosque` |
| Tramas abstractas | `abstracta` | `papel`, `olas`, `corrientes`, `mosaico`, `azulejos`, `puntos` |

**Valores de `data-estilo`** (solo para caricaturas)

| Valor | Cómo se ve |
|---|---|
| `tele` | El normal. Como una serie animada: personajes inventados al azar, con cara, ropa y pose, sobre fondos pintados |
| `contorno` | Colores planos con línea oscura |
| `plano` | Sin líneas |
| `comic` | Línea gruesa, puntos de imprenta y rayos en el cielo |
| `lapiz` | Rayado de lápices de colores sobre hoja de cuaderno |
| `pizarra` | Tiza sobre pizarra |
| `recorte` | Papel recortado con sombra |
| `duotono` | Impreso con dos tintas |
| `azar` | Uno distinto cada vez |

**Estilos extra.** Cada uno tiene sus personajes y arma la escena a su manera, con el paisaje que elijas de fondo. Van en archivos aparte, para que tu página cargue solo el que usa:

| Valor | Cómo se ve | Archivo |
|---|---|---|
| `noventa` | Dibujos animados de los 90 y 2000: cámara apenas chueca, personajes angulosos, tinta gruesa y dispareja y fondos con pincelada | `estilos/noventa.js` |
| `retro` | Página de cómic antiguo sin texto: tres viñetas, línea de pincel, puntos de imprenta y pocos colores sobre papel crema | `estilos/retro.js` |
| `chibi` | Stickers sobre un paisaje: cabezas grandes y cuerpos chiquitos, ojos brillantes, colores pastel y borde blanco | `estilos/chibi.js` |
| `vinilo` | Muñecos de vinilo y plastilina al aire libre: formas redondas, volumen suave y marcas de dedos | `estilos/vinilo.js` |
| `gotico` | Cuento de otoño con muñecos de cuadro a cuadro: ojos grandes, costuras, faroles y hojas que caen | `estilos/gotico.js` |
| `editorial` | Lámina de libro: cabezas grandes, narices exageradas y animales de traje, en tinta y acuarela sobre papel | `estilos/editorial.js` |

```html
<div data-loudcover data-estilo="chibi" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
<script src="estilos/chibi.js"></script>
```

Si olvidas la última línea, `loudcover.js` busca el archivo en la carpeta `estilos` que está a su lado, pero la portada tarda un poco más en aparecer. `azar` elige también entre los estilos extra que la página haya cargado.

**Movimiento**

Con `data-animar` las nubes avanzan, las olas se mecen, los personajes saltan y parpadean, y los autos pasan. Las tramas abstractas también se mueven. Es solo CSS: se detiene cuando la portada no está a la vista, queda quieta si el equipo es muy lento y no se activa si la persona pidió menos movimiento en su equipo.

**Valores de `data-paleta`**

- En las caricaturas es el ambiente: `0` día, `1` atardecer, `2` noche, `3` caramelo. En `espacio` son cuatro combinaciones de colores.
- En las tramas abstractas es una de las ocho paletas, de `0` a `7`.

Por ejemplo, un mar de noche, animado y siempre distinto:

```html
<div data-loudcover data-figura="mar" data-paleta="2" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
```

### Instalarlo con npm

```bash
npm install github:DenilsonLab/Loudcover
```

Por ejemplo, en React:

```jsx
import { useState } from 'react';
import loudcover from 'loudcover';

export function Portada() {
  const [svg] = useState(() => loudcover({ figura: 'caricatura', animar: true }));
  return <div style={{ height: '60vh' }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
```

Para un estilo extra, impórtalo una vez: `import 'loudcover/estilos/chibi.js';` y pide `estilo: 'chibi'`.

Si tu página se arma en el servidor (Next.js, Astro), genera la semilla allí y pásala como `semilla`, para que el servidor y el navegador dibujen lo mismo. Las portadas con `data-loudcover` se pausan solas fuera de la vista y se quedan quietas en equipos muy lentos. Si pones el SVG tú, llama a `loudcover.vigila(elemento)` para tener lo mismo.

### Desde JavaScript

La función `loudcover()` devuelve el SVG como texto. En el navegador:

```js
document.querySelector('#portada').innerHTML = loudcover({ figura: 'campo', semilla: 7, estilo: 'lapiz', animar: true });
```

En Node, por ejemplo para guardar un archivo:

```js
const fs = require('fs');
const loudcover = require('./loudcover.js');

fs.writeFileSync('portada.svg', loudcover({ figura: 'caricatura' }));
```

### Probar la demo

`index.html` permite elegir figura, estilo, colores y movimiento, y copiar el código. Ábrela con un servidor local:

```bash
npx serve .
```

### Qué hay en el repositorio

| Ruta | Contenido |
|---|---|
| `loudcover.js` | El generador. Es lo único que necesitas |
| `index.html` | La página de demostración |
| `docs/` | Las imágenes de este README |
| `paisajes/` | El experimento inicial: paisajes realistas hechos con ruido, con todos sus parámetros. Tarda varios segundos por imagen |

### Origen

Loudcover se hizo con ayuda de [Claude](https://claude.com/claude-code), la IA de Anthropic, para usarlo en un proyecto aparte.

### Licencia

[MIT](LICENSE). Puedes usarlo, cambiarlo y compartirlo libremente, manteniendo el aviso de licencia.

---

## English

### What it is

Loudcover draws a different cover image every time your page opens. It uses noise and randomness to choose the shapes, colors and characters, and produces an SVG that fills the space you give it.

- **Fast:** computing a cover usually takes 1 to 8 ms, depending on the style.
- **Hand-drawn feel:** the same noise nudges every stroke and builds the paper grain, so nothing looks perfectly straight or flat.
- **Small:** a single file of about 130 KB (42 KB gzipped). Extra styles are separate files that add 8 to 12 KB each.
- **Repeatable:** the same seed, with the same figure, palette and style, always gives the same drawing.

The name plays on *cloud cover*, *loud* (as in noise) and *cover* image.

### How to use it

Copy `loudcover.js` into your project and paste this where the cover goes:

```html
<div data-loudcover style="height:60vh"></div>
<script src="loudcover.js"></script>
```

Keep the script right after the `div`, so the cover appears together with the page. The `div` needs a height.

### Options

All of them are optional. Anything you leave out is picked at random, except the style, which is `tele`, and movement, which only appears if you ask for it. Names and values are in Spanish.

| Attribute | What it does | Example |
|---|---|---|
| `data-figura` | Chooses what is drawn | `data-figura="mar"` |
| `data-estilo` | Chooses how the cartoon is drawn | `data-estilo="comic"` |
| `data-animar` | Adds movement | `data-animar` |
| `data-paleta` | Chooses the colors or the mood | `data-paleta="2"` |
| `data-semilla` | Fixes the drawing (the seed), with a number from 1 up | `data-semilla="7"` |

**Values for `data-figura`**

| Family | Pick one at random | Figures |
|---|---|---|
| Cartoon landscapes | `caricatura` | `campo` (countryside), `desierto` (desert), `mar` (sea), `nieve` (snow), `espacio` (space), `ciudad` (city), `submarino` (under the sea), `dinosaurios` (dinosaurs), `dulces` (sweets), `castillo` (castle), `bosque` (forest) |
| Abstract patterns | `abstracta` | `papel` (cut paper), `olas` (waves), `corrientes` (currents), `mosaico` (mosaic), `azulejos` (tiles), `puntos` (dots) |

**Values for `data-estilo`** (cartoons only)

| Value | How it looks |
|---|---|
| `tele` | The default. Like an animated TV show: characters made up at random, with faces, clothes and poses, over painted backgrounds |
| `contorno` | Flat colors with a dark outline |
| `plano` | Flat, with no lines |
| `comic` | Thick lines, print dots and rays in the sky |
| `lapiz` | Colored pencil hatching on notebook paper |
| `pizarra` | Chalk on a blackboard |
| `recorte` | Cut paper with shadows |
| `duotono` | Printed with two inks |
| `azar` | A different one each time |

**Extra styles.** Each one has its own characters and stages the scene its own way, with the landscape you pick as the backdrop. They live in separate files, so your page only loads the one it uses:

| Value | What it looks like | File |
|---|---|---|
| `noventa` | 90s and 2000s TV cartoons: slightly tilted camera, angular characters, thick uneven ink and brushed backgrounds | `estilos/noventa.js` |
| `retro` | Vintage comic page with no text: three panels, brush lines, halftone dots and few colors on cream paper | `estilos/retro.js` |
| `chibi` | Stickers over a landscape: big heads and tiny bodies, sparkling eyes, pastel colors and white borders | `estilos/chibi.js` |
| `vinilo` | Vinyl and clay toys outdoors: round shapes, soft volume and finger marks | `estilos/vinilo.js` |
| `gotico` | Autumn tale with stop-motion puppets: big eyes, stitches, lanterns and falling leaves | `estilos/gotico.js` |
| `editorial` | Book plate: big heads, exaggerated noses and animals in suits, in ink and watercolor on paper | `estilos/editorial.js` |

```html
<div data-loudcover data-estilo="chibi" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
<script src="estilos/chibi.js"></script>
```

If you leave out the last line, `loudcover.js` looks for the file in the `estilos` folder next to it, but the cover takes a little longer to appear. `azar` also picks from the extra styles the page has loaded.

**Movement**

With `data-animar`, clouds drift, waves sway, characters jump and blink, and cars drive by. Abstract patterns move too. It is only CSS: it stops when the cover is out of view, stays still if the device is very slow, and stays off for people who asked their device for less motion.

**Values for `data-paleta`**

- For cartoons it is the mood: `0` day, `1` sunset, `2` night, `3` candy. For `espacio` they are four color schemes.
- For abstract patterns it is one of eight palettes, from `0` to `7`.

For example, an animated sea at night that is different every time:

```html
<div data-loudcover data-figura="mar" data-paleta="2" data-animar style="height:60vh"></div>
<script src="loudcover.js"></script>
```

### Install it with npm

```bash
npm install github:DenilsonLab/Loudcover
```

For example, in React:

```jsx
import { useState } from 'react';
import loudcover from 'loudcover';

export function Cover() {
  const [svg] = useState(() => loudcover({ figura: 'caricatura', animar: true }));
  return <div style={{ height: '60vh' }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
```

For an extra style, import it once: `import 'loudcover/estilos/chibi.js';` and ask for `estilo: 'chibi'`.

If your page is rendered on the server (Next.js, Astro), create the seed there and pass it as `semilla`, so the server and the browser draw the same thing. Covers with `data-loudcover` pause by themselves out of view and stay still on very slow devices. If you insert the SVG yourself, call `loudcover.vigila(element)` to get the same.

### From JavaScript

The `loudcover()` function returns the SVG as text. In the browser:

```js
document.querySelector('#cover').innerHTML = loudcover({ figura: 'campo', semilla: 7, estilo: 'lapiz', animar: true });
```

In Node, for example to save a file:

```js
const fs = require('fs');
const loudcover = require('./loudcover.js');

fs.writeFileSync('cover.svg', loudcover({ figura: 'caricatura' }));
```

### Try the demo

`index.html` lets you choose a figure, style, colors and movement, and copy the code. The page is in Spanish. Open it with a local server:

```bash
npx serve .
```

### What is in the repository

| Path | Contents |
|---|---|
| `loudcover.js` | The generator. It is the only file you need |
| `index.html` | The demo page |
| `docs/` | The images in this README |
| `paisajes/` | The first experiment: realistic landscapes made from noise, with all their parameters. Each image takes several seconds |

### Origin

Loudcover was made with the help of [Claude](https://claude.com/claude-code), Anthropic's AI, for use in a separate project.

### License

[MIT](LICENSE). You are free to use, change and share it, as long as you keep the license notice.
