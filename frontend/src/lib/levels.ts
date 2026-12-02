/**
 * Datos de los niveles de inglés (MCER A1–C2).
 *
 * Única fuente de datos para el carrusel de la home (LevelsSection) y para la
 * página de detalle de cada nivel (/niveles/[code]).
 *
 * - `slug` es el código en minúscula y forma la URL: /niveles/a1.
 * - `image` es opcional: sin ella se muestra una cabecera de color.
 * - `topics` agrupa los temas del nivel por habilidad. Es contenido de
 *   referencia basado en el MCER y puede ajustarse cuando exista el temario
 *   definitivo de la plataforma.
 */

export type TopicGroup = {
  title: string;
  items: string[];
};

export type Level = {
  slug: string;
  code: string;
  name: string;
  block: string;
  desc: string;
  image?: string;
  /**
   * Encuadre de la foto cuando se recorta (valor CSS de object-position).
   * Por defecto "center". "top" muestra la parte de arriba, útil si se corta
   * la cabeza de la persona.
   */
  imagePosition?: string;
  topics: TopicGroup[];
};

export const levels: Level[] = [
  {
    slug: "a1",
    code: "A1",
    name: "Principiante",
    block: "Usuario básico",
    desc: "Entiende y usa expresiones cotidianas y frases sencillas para presentarte y pedir lo esencial.",
    image: "/images/levels/a1.png",
    topics: [
      {
        title: "Gramática",
        items: [
          "Verbo to be (presente)",
          "Pronombres personales y posesivos",
          "Presente simple",
          "Artículos a, an y the",
          "There is / there are",
        ],
      },
      {
        title: "Vocabulario",
        items: [
          "Saludos y presentaciones",
          "Números, colores y fechas",
          "La familia",
          "Rutina diaria",
          "Comida y bebida",
        ],
      },
      {
        title: "Comunicación",
        items: [
          "Presentarte y presentar a otros",
          "Pedir y dar información personal",
          "Hacer compras sencillas",
        ],
      },
    ],
  },
  {
    slug: "a2",
    code: "A2",
    name: "Elemental",
    block: "Usuario básico",
    desc: "Comunícate en tareas simples y habla de tu entorno, tu rutina y tus necesidades inmediatas.",
    image: "/images/levels/a2.png",
    topics: [
      {
        title: "Gramática",
        items: [
          "Pasado simple (regulares e irregulares)",
          "Presente continuo",
          "Futuro con going to",
          "Comparativos y superlativos",
          "Can / could para habilidad",
        ],
      },
      {
        title: "Vocabulario",
        items: [
          "Viajes y transporte",
          "La ciudad y direcciones",
          "Trabajo y profesiones",
          "Salud y el cuerpo",
          "Tiempo libre",
        ],
      },
      {
        title: "Comunicación",
        items: [
          "Contar experiencias pasadas",
          "Pedir y dar indicaciones",
          "Hacer planes y reservas",
        ],
      },
    ],
  },
  {
    slug: "b1",
    code: "B1",
    name: "Intermedio",
    block: "Usuario independiente",
    desc: "Desenvuélvete en viajes, describe experiencias y expresa opiniones sobre temas conocidos.",
    image: "/images/levels/b1.png",
    topics: [
      {
        title: "Gramática",
        items: [
          "Presente perfecto",
          "Pasado continuo",
          "Condicionales tipo 0 y 1",
          "Verbos modales (must, should, have to)",
          "Voz pasiva básica",
        ],
      },
      {
        title: "Vocabulario",
        items: [
          "Experiencias y emociones",
          "Medio ambiente",
          "Tecnología",
          "Educación y estudios",
          "Phrasal verbs frecuentes",
        ],
      },
      {
        title: "Comunicación",
        items: [
          "Dar y justificar opiniones",
          "Narrar historias",
          "Resolver situaciones de viaje",
        ],
      },
    ],
  },
  {
    slug: "b2",
    code: "B2",
    name: "Intermedio alto",
    block: "Usuario independiente",
    desc: "Conversa con fluidez y naturalidad con hablantes nativos y entiende textos complejos.",
    image: "/images/levels/b2.png",
    // La foto es cuadrada y la tarjeta 4:3: se recorta arriba y abajo. Con
    // "top" no se corta el cabello de la persona.
    imagePosition: "top",
    topics: [
      {
        title: "Gramática",
        items: [
          "Condicionales tipo 2 y 3",
          "Estilo indirecto (reported speech)",
          "Presente perfecto continuo",
          "Voz pasiva avanzada",
          "Oraciones de relativo",
        ],
      },
      {
        title: "Vocabulario",
        items: [
          "Trabajo y negocios",
          "Medios de comunicación",
          "Sociedad y cultura",
          "Collocations",
          "Expresiones idiomáticas",
        ],
      },
      {
        title: "Comunicación",
        items: [
          "Debatir y argumentar",
          "Escribir correos formales",
          "Presentaciones orales",
        ],
      },
    ],
  },
  {
    slug: "c1",
    code: "C1",
    name: "Avanzado",
    block: "Usuario competente",
    desc: "Usa el inglés con flexibilidad y eficacia en contextos sociales, académicos y profesionales.",
    topics: [
      {
        title: "Gramática",
        items: [
          "Inversión para dar énfasis",
          "Oraciones hendidas (cleft sentences)",
          "Condicionales mixtos",
          "Modales en pasado",
          "Conectores avanzados",
        ],
      },
      {
        title: "Vocabulario",
        items: [
          "Lenguaje académico",
          "Registro formal e informal",
          "Matices de significado",
          "Phrasal verbs avanzados",
        ],
      },
      {
        title: "Comunicación",
        items: [
          "Escritura de ensayos",
          "Negociación",
          "Discurso profesional",
        ],
      },
    ],
  },
  {
    slug: "c2",
    code: "C2",
    name: "Maestría",
    block: "Usuario competente",
    desc: "Comprende prácticamente todo lo que oyes y lees, y te expresas con precisión y matices.",
    topics: [
      {
        title: "Gramática",
        items: [
          "Estructuras de estilo y retórica",
          "Elipsis y sustitución",
          "Uso preciso de tiempos verbales",
          "Énfasis y matiz",
        ],
      },
      {
        title: "Vocabulario",
        items: [
          "Modismos y lenguaje figurado",
          "Variantes regionales del inglés",
          "Vocabulario especializado",
        ],
      },
      {
        title: "Comunicación",
        items: [
          "Análisis crítico de textos",
          "Debates de alto nivel",
          "Escritura creativa y profesional",
        ],
      },
    ],
  },
];

/** Busca un nivel por su slug (a1, b2...). Devuelve undefined si no existe. */
export function getLevel(slug: string): Level | undefined {
  return levels.find((level) => level.slug === slug.toLowerCase());
}
