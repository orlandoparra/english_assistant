# 📝 Notas de diseño — English Assistant

> Archivo de memoria para el asistente de código: aquí se guardan decisiones y
> recordatorios de diseño para consultarlos en sesiones futuras.
> **Úsalo así:** "guarda en las notas de diseño que…" y el asistente lo añade aquí.

## ⭐ Acuerdo de trabajo con el asistente (vigente siempre)

1. **Validar cada instrucción antes/después de aplicar:** cuando el usuario
   pida un cambio (color, diseño, texto, acción…), el asistente debe evaluar
   si **coincide con el resto del proyecto** y decirlo con franqueza. Si algo
   no integra (ej. las flechas verdes: era un color que no existía en ninguna
   otra parte del hero y quedaba huérfano), debe **indicarlo proactivamente**
   con su opinión profesional — sin esperar a que se pregunte.
2. **Sugerencias proactivas:** a medida que avance la plataforma, el asistente
   ofrecerá sugerencias profesionales de mejora en todos los aspectos:
   diseño/UX, consistencia visual, textos/copywriting, accesibilidad,
   rendimiento y buenas prácticas de código.
3. **Regla práctica:** cuando algo pedido choque con la paleta, la tipografía
   o el sistema de diseño vigentes, se aplica igual si el usuario insiste,
   pero **siempre avisando antes** y, de ser posible, ofreciendo una
   alternativa más coherente.

## Hero (HeroV2) — decisiones vigentes

- **Paleta:** azul marino `#0e1c4e` (navbar, franja, textos) · azul de acción
  `#0d3e92` (botones, "Abre tu mundo.") · celeste `#7dd3fc` (íconos) ·
  amarillo `#f5b301` SOLO en la estrella del badge.
- **Titular:** "Aprende inglés. / Abre tu mundo." (regla RAE: solo la primera
  palabra en mayúscula). Tipografía **Plus Jakarta Sans** extrabold.
- **Párrafo del hero:** tipografía **Inter**.
- **Botones:** planos, sin degradado/sombras/aro; `rounded-xl`; el ÚNICO
  efecto permitido es el **movimiento al pasar el mouse**
  (`hover:-translate-y-0.5`); flecha **blanca** fina (18px, trazo 2.4). Azul
  sólido `#0d3e92`.
- **Franja azul:** altura manual (`h-28` móvil/tablet, `lg:h-24`), 2 columnas en
  móvil, 4 en escritorio; íconos celestes `h-9/h-11`; TÍTULOS amarillos
  `#f5b301` (decisión del usuario: el amarillo en texto grande sí se ve
  dorado; solo falló en líneas finas de 2px); subtítulos `slate-300`.
- **Foto (hero-student_a.png, 1672×941 horizontal):** desktop anclada arriba-derecha dentro del
  contenedor de 1600px (54% del ancho) con desvanecidos izquierdo y derecho;
  móvil en flujo debajo del texto, 124% de ancho con desvanecido superior.
  Chaqueta de mezclilla azul — hace eco natural con la paleta navy/celeste
  (el plan de acentos ámbar/dorados quedó descartado con esta foto).
- **Tarjeta "De A1 a C2":** glassmorphism (vidrio blanco), flotante en desktop,
  sobre la foto en móvil.
- **Badge:** pastilla celeste `#e8f0fe`, estrella amarilla, texto
  "Plataforma de Aprendizaje de Inglés" en azul `#2563eb`.
- **Logo:** ENGLISH/ASSISTANT con letter-spacing calibrado para igualar anchos
  (ENGLISH `0.3em`, ASSISTANT `0.09em`), "A" con pierna celeste.

## Pendientes / ideas

- **Cambiar el color de la chaqueta de la joven**: APLICADO — la foto nueva
  (hero-student_b.png?v=2) tiene chaqueta NARANJA/terracota (no amarilla como
  se planeaba). Integra bien con el hero; si se quiere "eco de color", los
  acentos serían ámbar/naranja (≈#d97706), no dorados. La estrella amarilla
  del badge sigue armonizando.
- **YA PROBADO y descartado:** delineado amarillo en los bordes de navbar y
  franja — al usuario le parecía rojizo/anaranjado (las líneas finas de 2px
  de amarillo sobre navy se perciben así). No repetir a menos que la chaqueta
  amarilla justifique una versión más gruesa/intencional.
- **DECIDIDO (definitivo):** el hero claro (`HeroV2.tsx`) es el único en la
  home; el oscuro (`Hero.tsx`) quedó como componente sin usar (por si se
  necesita para algo especial). La imagen vertical `hero-student.png` ya no
  se muestra en la home.
