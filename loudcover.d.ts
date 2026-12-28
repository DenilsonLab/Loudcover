declare namespace loudcover {
  type Paisaje = 'campo' | 'desierto' | 'mar' | 'nieve' | 'espacio' | 'submarino' | 'volcan' | 'dulces' | 'castillo' | 'bosque' | 'ciudad';
  type Abstracta = 'papel' | 'olas' | 'corrientes' | 'mosaico' | 'azulejos' | 'puntos';
  type Estilo = 'tele' | 'contorno' | 'plano' | 'comic' | 'lapiz' | 'pizarra' | 'recorte' | 'duotono';
  /** In separate files: also import 'loudcover/estilos/<name>.js'. / Van en archivos aparte. */
  type EstiloExtra = 'noventa' | 'retro' | 'chibi' | 'vinilo' | 'gotico' | 'editorial';
  type Lado = 'izquierda' | 'derecha' | 'centro' | 'arriba' | 'abajo';

  type Scene = 'countryside' | 'desert' | 'sea' | 'snow' | 'space' | 'underwater' | 'volcano' | 'candy' | 'castle' | 'forest' | 'city'
    | 'paper' | 'waves' | 'currents' | 'mosaic' | 'tiles' | 'dots' | 'landscape' | 'abstract';
  /** 'nineties', 'retro', 'chibi', 'vinyl', 'gothic' and 'editorial' need their own file: noventa, retro, chibi, vinilo, gotico, editorial. */
  type Style = 'tv' | 'outline' | 'flat' | 'comic' | 'pencil' | 'chalkboard' | 'cutout' | 'duotone' | 'nineties' | 'retro' | 'chibi' | 'vinyl' | 'gothic' | 'editorial' | 'random';
  type Palette = number | 'day' | 'sunset' | 'night' | 'candy' | 'auto' | 'theme';
  type Side = 'left' | 'right' | 'center' | 'top' | 'bottom';

  /** English and Spanish names do the same. / Los nombres en inglés y en español hacen lo mismo. */
  interface Opciones {
    /** What to draw. 'landscape' and 'abstract' pick one at random from that family. */
    scene?: Scene;
    /** Landscapes only. 'tv' if you leave it out. */
    style?: Style;
    /** Landscapes: a mood, 'auto' (visitor's time of day) or 'theme' (dark mode). Patterns: 0 to 7. */
    palette?: Palette;
    /** Your brand colors, in hex or rgb(): '#0b3c49, #f2c14e'. */
    colors?: string | string[];
    /** Keeps a calm area for a title. */
    textSide?: Side;
    /** A whole number from 1, or a text. The same seed always gives the same drawing. */
    seed?: number | string;
    animate?: boolean;

    /** Con 'paisaje' o 'abstracta' sale una al azar de esa familia. */
    figura?: Paisaje | Abstracta | 'paisaje' | 'abstracta';
    /** Solo para paisajes. Si no se indica, 'tele'. Con 'azar' sale cualquiera. */
    estilo?: Estilo | EstiloExtra | 'azar';
    /** Paisajes: 0 día, 1 atardecer, 2 noche, 3 caramelo, 'auto' (según la hora) o 'tema' (modo oscuro). Abstractas: de 0 a 7. */
    paleta?: number | 'dia' | 'atardecer' | 'noche' | 'caramelo' | 'auto' | 'tema';
    /** Los colores de tu marca, en hex o rgb(): '#0b3c49, #f2c14e'. */
    colores?: string | string[];
    /** Deja una zona tranquila para un título. */
    ladoTexto?: Lado;
    /** Un entero desde 1 o un texto. La misma semilla da siempre el mismo dibujo. */
    semilla?: number | string;
    animar?: boolean;
  }
  type Options = Opciones;
  /** 1200 x 630 if you leave the size out. / Si no se indica el tamaño, 1200 x 630. */
  interface OpcionesImagen extends Opciones { width?: number; height?: number; format?: 'png' | 'jpg'; ancho?: number; alto?: number; formato?: 'png' | 'jpg' }
  interface Ultima {
    figura: Paisaje | Abstracta; semilla: number; paleta: number; estilo: Estilo | EstiloExtra | null; animar: boolean;
    colores?: string; ladoTexto?: Lado;
    /** With textSide: the color of the calm area, and a text color that reads well on it. / Con ladoTexto: el color de la zona tranquila y uno para el texto. */
    velo?: string; texto?: string;
  }
  /** Draws the covers still missing on the page. With an element, draws it again. Does nothing on the server. / Dibuja las portadas que falten; con un elemento, lo dibuja de nuevo. */
  function draw(element?: Element | null): void;
  function pinta(elemento?: Element | null): void;
  /** For covers you insert yourself: pauses movement out of view. / Para portadas que pones tú con innerHTML: pausa el movimiento fuera de la vista. */
  function watch(element: Element): void;
  function vigila(elemento: Element): void;
  /** PNG or JPG image, in the browser only. / Imagen PNG o JPG, solo en el navegador. */
  function image(options?: OpcionesImagen): Promise<Blob>;
  function imagen(opciones?: OpcionesImagen): Promise<Blob>;
  const paisajes: Paisaje[];
  const abstractas: Abstracta[];
  const figuras: (Paisaje | Abstracta)[];
  /** Estilos que se pueden usar ahora, con los extras ya cargados. */
  const estilos: (Estilo | EstiloExtra)[];
  /** Estilos que van en archivos aparte. */
  const extras: EstiloExtra[];
  /** English name to Spanish name, for each option. / De cada nombre en inglés a su nombre en español. */
  const nombres: Record<'figura' | 'estilo' | 'paleta' | 'ladoTexto', Record<string, string | number>>;
  /** What was chosen for the last cover. / Lo que se eligió en la última portada dibujada. */
  let ultima: Ultima;
}
/** Returns the cover as SVG text. Anything you leave out is random. / Devuelve la portada como texto SVG. */
declare function loudcover(options?: loudcover.Opciones): string;
export = loudcover;
