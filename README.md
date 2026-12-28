# Loudcover

Random SVG cover images, drawn in the browser. No dependencies, no image files.
*Portadas SVG al azar, dibujadas en el navegador. Sin dependencias ni archivos de imagen.*

**[English](#english)** | **[Español](#español)** | **[Demo](https://denilsonlab.github.io/Loudcover/)**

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
- **Small:** a single file of 76 KB (31 KB gzipped). Extra styles are separate files that add 3 to 5 KB gzipped each.
- **Yours:** it can use your brand colors, leave room for a title and follow the visitor's time of day or dark mode.
- **Repeatable:** the same seed, with the same scene, palette and style, always gives the same drawing.

The name plays on *cloud cover*, *loud* (as in noise) and *cover* image.

### How to use it

**Without downloading anything**

```html
<div data-loudcover style="height:60vh"></div>
<script src="https://cdn.jsdelivr.net/npm/loudcover@2/loudcover.min.js"></script>
```

Paste those two lines into your page and you are done. The file comes from npm through jsDelivr, a free service, and gets the improvements of version 2. To stay on a fixed version, write it in full: `loudcover@2.2.0`.

**Downloading it**

```bash
git clone https://github.com/DenilsonLab/Loudcover.git
```

Copy `loudcover.min.js` into your project. If you want the extra styles, copy the `estilos` folder too and keep it next to the file.

```html
<div data-loudcover style="height:60vh"></div>
<script src="loudcover.min.js"></script>
```

**With npm**

```bash
npm install loudcover
```

See below how to use it [in React, Next.js, Vue and others](#in-react-nextjs-vue-and-others).

### A title on top

Whatever you put inside the `div` sits on top of the drawing. `data-text-side` keeps one area calm, moves the main shapes away from it and picks a text color that reads well there:

```html
<div data-loudcover data-scene="landscape" data-text-side="left" style="height:60vh; display:flex; align-items:center; padding:2rem">
  <h1>My page</h1>
</div>
```

It can be `left`, `right`, `center`, `top` or `bottom`. You place the text with your own CSS. If you set a `color` in the `style` of the `div`, yours is kept.

The `div` needs a height, or something inside that gives it one. The script can go anywhere in the page, including the `<head>`. If you place it right after the `div`, the cover shows up together with the page.

### Options

All of them are optional. Anything you leave out is picked at random, except the style, which is `tv`, and movement, which only appears if you ask for it.

| Attribute | What it does | Example |
|---|---|---|
| `data-scene` | Chooses what is drawn | `data-scene="sea"` |
| `data-style` | Chooses how the landscape is drawn | `data-style="comic"` |
| `data-palette` | Chooses the mood or the colors | `data-palette="night"` |
| `data-colors` | Paints it with your brand colors | `data-colors="#0b3c49, #f2c14e"` |
| `data-text-side` | Leaves room for a title | `data-text-side="left"` |
| `data-animate` | Adds movement | `data-animate` |
| `data-seed` | Fixes the drawing, with a number from 1 or a text, such as an article name | `data-seed="7"` |

Every name also works in Spanish (`data-figura="mar"` is the same as `data-scene="sea"`), so pages made with earlier versions stay the same.

**Values for `data-scene`**

| Family | Pick one at random | Scenes |
|---|---|---|
| Landscapes | `landscape` | `countryside`, `desert`, `sea`, `snow`, `space`, `city`, `underwater`, `volcano`, `candy`, `castle`, `forest` |
| Abstract patterns | `abstract` | `paper`, `waves`, `currents`, `mosaic`, `tiles`, `dots` |

**Values for `data-style`**

Styles only change the landscapes. Add `data-scene="landscape"`, or a specific one, so an abstract pattern does not come up.

| Value | How it looks |
|---|---|
| `tv` | The default. Like the background of an animated show: thick lines up front and a painted distance |
| `outline` | Flat colors with a dark outline |
| `flat` | Flat, with no lines |
| `comic` | Thick lines, print dots and rays in the sky |
| `pencil` | Colored pencil hatching on notebook paper |
| `chalkboard` | Chalk on a blackboard |
| `cutout` | Cut paper with shadows |
| `duotone` | Printed with two inks |
| `random` | A different one each time |

**Extra styles.** Each one stages and paints the same landscapes its own way. They live in separate files, so your page only loads the one it uses:

| Value | What it looks like | File |
|---|---|---|
| `nineties` | Backgrounds from 90s and 2000s cartoons: slightly tilted camera, angular shapes, thick ink and brush strokes | `estilos/noventa.min.js` |
| `retro` | Vintage comic page with no text: the landscape in one big panel plus two close-ups, with halftone dots and few colors | `estilos/retro.min.js` |
| `chibi` | Pastel landscape with white-bordered stickers, rainbows and sparkles | `estilos/chibi.min.js` |
| `vinyl` | Vinyl and clay diorama: round shapes, almost no lines, soft volume | `estilos/vinilo.min.js` |
| `gothic` | Autumn tale: curled hills, crooked houses, lanterns and falling leaves | `estilos/gotico.min.js` |
| `editorial` | Book plate in ink and watercolor, with bare paper showing at the edges | `estilos/editorial.min.js` |

```html
<div data-loudcover data-scene="landscape" data-style="chibi" data-animate style="height:60vh"></div>
<script src="loudcover.min.js"></script>
<script src="estilos/chibi.min.js"></script>
```

If you leave out the last line, Loudcover looks for the file in the `estilos` folder next to it, but the cover takes a little longer to appear. `random` also picks from the extra styles the page has loaded.

**Movement**

With `data-animate`, clouds drift, waves and trees sway, the windmill turns and cars drive by. Abstract patterns move too. It is only CSS: it stops when the cover is out of view, stays still if the device is very slow, and stays off for people who asked their device for less motion.

**Values for `data-palette`**

- For landscapes it is the mood: `day`, `sunset`, `night` or `candy`. For `space` they are four color schemes.
- For abstract patterns it is one of eight palettes, from `0` to `7`.
- `auto` follows the visitor's clock: day from 7 to 17, sunset at 6, 18 and 19, and night the rest of the time.
- `theme` follows their light or dark mode, and changes with it.

With `auto` and `theme`, abstract patterns get a palette with a light or a dark background.

For example, an animated sea at night that is different every time:

```html
<div data-loudcover data-scene="sea" data-palette="night" data-animate style="height:60vh"></div>
<script src="loudcover.min.js"></script>
```

**Your brand colors**

`data-colors` takes from one to eight colors, in hex or `rgb()`. Each part of the drawing keeps its light or shade and takes on the closest of your colors, so day, night and all the styles still work. With a single color, everything is drawn in its shades.

```html
<div data-loudcover data-colors="#0b3c49, #f2c14e, #f78154" style="height:60vh"></div>
```

### In React, Next.js, Vue and others

Install it with npm and call `loudcover.draw(element)` once the element is on the page. For example, in React or Next.js:

```jsx
'use client'; // only needed in Next.js
import { useEffect, useRef } from 'react';
import loudcover from 'loudcover';

export function Cover({ children }) {
  const ref = useRef(null);
  useEffect(() => loudcover.draw(ref.current), []);
  return (
    <div ref={ref} data-loudcover data-scene="landscape" data-animate style={{ height: '60vh' }}>
      {children}
    </div>
  );
}
```

In Vue, call it in `onMounted`; in Svelte, in `onMount`. TypeScript types are included.

For an extra style, import it once with `import 'loudcover/estilos/chibi.js';` and set `data-style="chibi"`.

If you want the cover drawn on the server, call `loudcover()` there: it returns the SVG as text. It adds 5 to 200 KB to the HTML, depending on the scene and style.

### From JavaScript

If you add covers after the page has loaded, `loudcover.draw()` draws the missing ones. With an element, `loudcover.draw(element)` draws it again:

```js
button.onclick = () => loudcover.draw(document.querySelector('#cover'));
```

The `loudcover()` function returns the SVG as text. If you insert it yourself with movement, call `loudcover.watch(element)` afterwards so it pauses out of view:

```js
document.querySelector('#cover').innerHTML = loudcover({ scene: 'countryside', seed: 7, style: 'pencil', animate: true });
```

### An image for social media

When someone shares a link, sites show the image named in `og:image`. This command creates it as a 1200 × 630 JPG, and with the article name as the seed each article gets its own:

```bash
npx -p loudcover -p sharp loudcover cover.jpg --scene landscape --seed my-first-article --colors "#0b3c49,#f2c14e"
```

The file name decides the format: `.jpg`, `.png` or `.svg`. PNG and JPG use the `sharp` package; SVG needs nothing else. `npx loudcover --help` lists the options.

In the browser, `loudcover.image()` gives you the same as a file:

```js
const file = await loudcover.image({ scene: 'sea', seed: 'my-first-article', format: 'jpg' });
```

### If something does not show up

- Open the browser console: a misspelled scene or style, or a missing file, is reported there.
- Check that the `div` has a height.
- If your site uses a strict security policy (CSP), the movement needs `style-src 'unsafe-inline'` and the paper grain needs `img-src data:`. Without them, the cover is still drawn.

### Try the demo

Go to [denilsonlab.github.io/Loudcover](https://denilsonlab.github.io/Loudcover/) to choose a scene, style, colors and movement, and copy the code. To open `index.html` on your computer, use a local server:

```bash
npx serve .
```

### What is in the repository

| Path | Contents |
|---|---|
| `loudcover.min.js` | The generator, compressed. It is the only file you need |
| `loudcover.js` | The same code, readable. Changes are made here, followed by `npm install` and `npm run min` |
| `estilos/` | The extra styles |
| `bin/` | The command that saves covers as files |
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
- **Liviano:** un solo archivo de 76 KB (31 KB comprimido con gzip). Los estilos extra van aparte y suman 3 a 5 KB comprimidos cada uno.
- **A tu medida:** puede usar los colores de tu marca, dejar espacio para un título y seguir la hora o el modo oscuro de quien visita.
- **Repetible:** la misma semilla, con la misma figura, paleta y estilo, siempre da el mismo dibujo.

El nombre juega con *cloud cover* (cielo nublado), *loud* (ruidoso) y *cover* (portada).

### Cómo usarlo

**Sin descargar nada**

```html
<div data-loudcover style="height:60vh"></div>
<script src="https://cdn.jsdelivr.net/npm/loudcover@2/loudcover.min.js"></script>
```

Pega esas dos líneas en tu página y listo. El archivo sale de npm a través de jsDelivr, un servicio gratuito, y recibe las mejoras de la versión 2. Para quedarte con una versión fija, escríbela completa: `loudcover@2.2.0`.

**Descargándolo**

```bash
git clone https://github.com/DenilsonLab/Loudcover.git
```

Copia `loudcover.min.js` a tu proyecto. Si vas a usar los estilos extra, copia también la carpeta `estilos` y déjala al lado.

```html
<div data-loudcover style="height:60vh"></div>
<script src="loudcover.min.js"></script>
```

**Con npm**

```bash
npm install loudcover
```

Más abajo está cómo usarlo [en React, Next.js, Vue y otros](#en-react-nextjs-vue-y-otros).

### Un título encima

Lo que pongas dentro del `div` queda encima del dibujo. `data-lado-texto` deja una zona tranquila, aleja de ahí las figuras principales y elige un color de texto que se lea bien:

```html
<div data-loudcover data-figura="paisaje" data-lado-texto="izquierda" style="height:60vh; display:flex; align-items:center; padding:2rem">
  <h1>Mi página</h1>
</div>
```

Puede ser `izquierda`, `derecha`, `centro`, `arriba` o `abajo`. El texto lo ubicas tú con tu CSS. Si pones un `color` en el `style` del `div`, se respeta el tuyo.

El `div` necesita una altura o algo adentro que se la dé. El script puede ir en cualquier parte de la página, también en el `<head>`. Si lo dejas justo después del `div`, la portada aparece junto con la página.

### Opciones

Todas son opcionales. Lo que no fijes sale al azar, menos el estilo, que es `tele`, y el movimiento, que solo aparece si lo pides.

| Atributo | Qué hace | Ejemplo |
|---|---|---|
| `data-figura` | Elige qué se dibuja | `data-figura="mar"` |
| `data-estilo` | Elige cómo se dibuja el paisaje | `data-estilo="comic"` |
| `data-paleta` | Elige el ambiente o los colores | `data-paleta="noche"` |
| `data-colores` | Lo pinta con los colores de tu marca | `data-colores="#0b3c49, #f2c14e"` |
| `data-lado-texto` | Deja espacio para un título | `data-lado-texto="izquierda"` |
| `data-animar` | Le da movimiento | `data-animar` |
| `data-semilla` | Fija el dibujo, con un número desde 1 o un texto, como el nombre de un artículo | `data-semilla="7"` |

Todos los nombres funcionan también en inglés: `data-scene="sea"` es lo mismo que `data-figura="mar"`.

**Valores de `data-figura`**

| Familia | Una al azar | Figuras |
|---|---|---|
| Paisajes | `paisaje` | `campo`, `desierto`, `mar`, `nieve`, `espacio`, `ciudad`, `submarino`, `volcan`, `dulces`, `castillo`, `bosque` |
| Tramas abstractas | `abstracta` | `papel`, `olas`, `corrientes`, `mosaico`, `azulejos`, `puntos` |

**Valores de `data-estilo`**

El estilo solo cambia los paisajes. Agrega `data-figura="paisaje"`, o uno en particular, para que no salga una trama abstracta.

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
| `noventa` | Fondos de los dibujos animados de los 90 y 2000: cámara apenas chueca, formas angulosas, tinta gruesa y pincelada | `estilos/noventa.min.js` |
| `retro` | Página de cómic antiguo sin texto: el paisaje en una viñeta grande y dos acercamientos, con puntos de imprenta y pocos colores | `estilos/retro.min.js` |
| `chibi` | Paisaje pastel con pegatinas de borde blanco, arcoíris y brillos | `estilos/chibi.min.js` |
| `vinilo` | Maqueta de vinilo y plastilina: formas redondas, casi sin líneas, con volumen suave | `estilos/vinilo.min.js` |
| `gotico` | Cuento de otoño: cerros enroscados, casas chuecas, faroles y hojas que caen | `estilos/gotico.min.js` |
| `editorial` | Lámina de libro en tinta y acuarela, con el papel a la vista en los bordes | `estilos/editorial.min.js` |

```html
<div data-loudcover data-figura="paisaje" data-estilo="chibi" data-animar style="height:60vh"></div>
<script src="loudcover.min.js"></script>
<script src="estilos/chibi.min.js"></script>
```

Si olvidas la última línea, Loudcover busca el archivo en la carpeta `estilos` que está a su lado, pero la portada tarda un poco más en aparecer. `azar` elige también entre los estilos extra que la página haya cargado.

**Movimiento**

Con `data-animar` las nubes avanzan, las olas y los árboles se mecen, el molino gira y los autos pasan. Las tramas abstractas también se mueven. Es solo CSS: se detiene cuando la portada no está a la vista, queda quieta si el equipo es muy lento y no se activa si la persona pidió menos movimiento en su equipo.

**Valores de `data-paleta`**

- En los paisajes es el ambiente: `dia`, `atardecer`, `noche` o `caramelo`, o su número, de `0` a `3`. En `espacio` son cuatro combinaciones de colores.
- En las tramas abstractas es una de las ocho paletas, de `0` a `7`.
- `auto` sigue el reloj de quien visita: día de 7 a 17, atardecer a las 6, 18 y 19, y noche el resto del tiempo.
- `tema` sigue su modo claro u oscuro, y cambia junto con él.

Con `auto` y `tema`, las tramas abstractas usan una paleta de fondo claro u oscuro.

Por ejemplo, un mar de noche, animado y siempre distinto:

```html
<div data-loudcover data-figura="mar" data-paleta="noche" data-animar style="height:60vh"></div>
<script src="loudcover.min.js"></script>
```

**Los colores de tu marca**

`data-colores` recibe de uno a ocho colores, en hex o `rgb()`. Cada parte del dibujo conserva su luz o su sombra y toma el más parecido de tus colores, así que el día, la noche y todos los estilos siguen funcionando. Con un solo color, todo se dibuja en sus tonos.

```html
<div data-loudcover data-colores="#0b3c49, #f2c14e, #f78154" style="height:60vh"></div>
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

### Una imagen para redes sociales

Cuando alguien comparte un enlace, los sitios muestran la imagen indicada en `og:image`. Este comando la crea en JPG de 1200 × 630, y con el nombre del artículo como semilla cada artículo tiene la suya:

```bash
npx -p loudcover -p sharp loudcover portada.jpg --figura paisaje --semilla mi-primer-articulo --colores "#0b3c49,#f2c14e"
```

El nombre del archivo decide el formato: `.jpg`, `.png` o `.svg`. Para PNG y JPG usa el paquete `sharp`; para SVG no necesita nada más. `npx loudcover --help` muestra las opciones.

En el navegador, `loudcover.imagen()` entrega lo mismo como archivo:

```js
const archivo = await loudcover.imagen({ figura: 'mar', semilla: 'mi-primer-articulo', formato: 'jpg' });
```

### Si algo no aparece

- Abre la consola del navegador: si una figura o un estilo está mal escrito, o falta un archivo, ahí sale el aviso.
- Revisa que el `div` tenga altura.
- Si tu sitio usa una política de seguridad (CSP) estricta, el movimiento necesita `style-src 'unsafe-inline'` y el grano del papel, `img-src data:`. Sin eso, la portada igual se dibuja.

### Probar la demo

Entra a [denilsonlab.github.io/Loudcover](https://denilsonlab.github.io/Loudcover/) para elegir figura, estilo, colores y movimiento, y copiar el código. Para abrir `index.html` en tu computador, usa un servidor local:

```bash
npx serve .
```

### Qué hay en el repositorio

| Ruta | Contenido |
|---|---|
| `loudcover.min.js` | El generador, comprimido. Es lo único que necesitas |
| `loudcover.js` | El mismo código, legible. Los cambios se hacen aquí, seguidos de `npm install` y `npm run min` |
| `estilos/` | Los estilos extra |
| `bin/` | El comando que guarda portadas en archivos |
| `loudcover.d.ts` | Los tipos para TypeScript |
| `pruebas/` | Las pruebas automáticas: `npm test` |
| `index.html` | La página de demostración |
| `docs/` | Las imágenes de este README |
| `paisajes/` | El experimento inicial: paisajes realistas hechos con ruido, con todos sus parámetros. Tarda varios segundos por imagen |

### Origen

Loudcover se hizo con ayuda de [Claude](https://claude.com/claude-code), la IA de Anthropic, para usarlo en un proyecto aparte.

### Licencia

[MIT](LICENSE). Puedes usarlo, cambiarlo y compartirlo libremente, manteniendo el aviso de licencia.
