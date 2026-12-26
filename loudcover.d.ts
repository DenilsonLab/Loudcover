declare namespace loudcover {
  type Caricatura = 'campo' | 'desierto' | 'mar' | 'nieve' | 'espacio' | 'submarino' | 'dinosaurios' | 'dulces' | 'castillo' | 'bosque' | 'ciudad';
  type Abstracta = 'papel' | 'olas' | 'corrientes' | 'mosaico' | 'azulejos' | 'puntos';
  type Estilo = 'contorno' | 'plano' | 'comic' | 'lapiz' | 'pizarra' | 'recorte' | 'duotono';
  interface Opciones {
    figura?: Caricatura | Abstracta | 'caricatura' | 'abstracta';
    semilla?: number;
    paleta?: number;
    estilo?: Estilo;
    animar?: boolean;
  }
}
/** Devuelve la portada como texto SVG. Lo que no se indique sale al azar. */
declare function loudcover(opciones?: loudcover.Opciones): string;
export = loudcover;
