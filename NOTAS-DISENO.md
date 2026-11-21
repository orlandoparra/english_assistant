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
  móvil, 4 en escritorio; íconos celestes `h-9/h-11`; títulos blancos.
- **Foto (hero-student_b.png):** desktop anclada arriba-derecha dentro del
  contenedor de 1600px (54% del ancho) con desvanecidos izquierdo y derecho;
  móvil en flujo debajo del texto, 124% de ancho con desvanecido superior.
- **Tarjeta "De A1 a C2":** glassmorphism (vidrio blanco), flotante en desktop,
  sobre la foto en móvil.
- **Badge:** pastilla celeste `#e8f0fe`, estrella amarilla, texto
  "Plataforma de Aprendizaje de Inglés" en azul `#2563eb`.
- **Logo:** ENGLISH/ASSISTANT con letter-spacing calibrado para igualar anchos
  (ENGLISH `0.3em`, ASSISTANT `0.09em`), "A" con pierna celeste.

## Pendientes / ideas

- **Cambiar el color de la chaqueta de la joven a amarillo** (misma foto,
  mismo encuadre) para dar más vida al hero. Al hacerlo, valorar reintroducir
  acentos dorados en la franja (íconos y títulos) como "eco de color" de la
  foto. Mantener el resto neutro.
- **YA PROBADO y descartado:** delineado amarillo en los bordes de navbar y
  franja — al usuario le parecía rojizo/anaranjado (las líneas finas de 2px
  de amarillo sobre navy se perciben así). No repetir a menos que la chaqueta
  amarilla justifique una versión más gruesa/intencional.
- El hero oscuro (`Hero.tsx`) se mantiene como alternativa/comparación en la
  home (page.tsx muestra ambos). Al decidir el definitivo, eliminar el otro
  bloque de page.tsx.
