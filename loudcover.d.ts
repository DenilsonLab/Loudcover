declare namespace loudcover {
  type Paisaje = 'campo' | 'desierto' | 'mar' | 'nieve' | 'espacio' | 'submarino' | 'volcan' | 'dulces' | 'castillo' | 'bosque' | 'ciudad';
  type Abstracta = 'papel' | 'olas' | 'corrientes' | 'mosaico' | 'azulejos' | 'puntos';
  type Estilo = 'tele' | 'contorno' | 'plano' | 'comic' | 'lapiz' | 'pizarra' | 'recorte' | 'duotono';
  /** Van en archivos aparte: hay que importar también 'loudcover/estilos/<nombre>.js'. */
  type EstiloExtra = 'noventa' | 'retro' | 'chibi' | 'vinilo' | 'gotico' | 'editorial';
  interface Opciones {
    /** Con 'paisaje' o 'abstracta' sale una al azar de esa familia. */
    figura?: Paisaje | Abstracta | 'paisaje' | 'abstracta';
    /** Un entero desde 1 o un texto. La misma semilla da siempre el mismo dibujo. */
    semilla?: number | string;
    /** Paisajes: 0 día, 1 atardecer, 2 noche, 3 caramelo. Abstractas: de 0 a 7. */
    paleta?: number;
    /** Solo para paisajes. Si no se indica, 'tele'. Con 'azar' sale cualquiera. */
    estilo?: Estilo | EstiloExtra | 'azar';
    animar?: boolean;
  }
  /** Dibuja los elementos con data-loudcover que falten en la página. Con un elemento, lo dibuja de nuevo. En el servidor no hace nada. */
  function pinta(elemento?: Element | null): void;
  /** Para portadas que pones tú con innerHTML: pausa el movimiento fuera de la vista y lo detiene en equipos muy lentos. */
  function vigila(elemento: Element): void;
  const paisajes: Paisaje[];
  const abstractas: Abstracta[];
  const figuras: (Paisaje | Abstracta)[];
  /** Estilos que se pueden usar ahora, con los extras ya cargados. */
  const estilos: (Estilo | EstiloExtra)[];
  /** Estilos que van en archivos aparte. */
  const extras: EstiloExtra[];
  /** Lo que se eligió en la última portada dibujada. */
  let ultima: { figura: Paisaje | Abstracta; semilla: number; paleta: number; estilo: Estilo | EstiloExtra | null; animar: boolean };
}
/** Devuelve la portada como texto SVG. Lo que no se indique sale al azar. */
declare function loudcover(opciones?: loudcover.Opciones): string;
export = loudcover;
