declare namespace loudcover {
  type Caricatura = 'campo' | 'desierto' | 'mar' | 'nieve' | 'espacio' | 'submarino' | 'dinosaurios' | 'dulces' | 'castillo' | 'bosque' | 'ciudad';
  type Abstracta = 'papel' | 'olas' | 'corrientes' | 'mosaico' | 'azulejos' | 'puntos';
  type Estilo = 'tele' | 'contorno' | 'plano' | 'comic' | 'lapiz' | 'pizarra' | 'recorte' | 'duotono';
  /** Van en archivos aparte: hay que importar también 'loudcover/estilos/<nombre>.js'. */
  type EstiloExtra = 'noventa' | 'retro' | 'chibi' | 'vinilo' | 'gotico' | 'editorial';
  /** Para portadas que pones tú con innerHTML: pausa el movimiento fuera de la vista y lo detiene en equipos muy lentos. */
  function vigila(elemento: Element): void;
  interface Opciones {
    figura?: Caricatura | Abstracta | 'caricatura' | 'abstracta';
    semilla?: number;
    paleta?: number;
    /** Si no se indica, 'tele'. Con 'azar' sale cualquiera. */
    estilo?: Estilo | EstiloExtra | 'azar';
    animar?: boolean;
  }
}
/** Devuelve la portada como texto SVG. Lo que no se indique sale al azar. */
declare function loudcover(opciones?: loudcover.Opciones): string;
export = loudcover;
