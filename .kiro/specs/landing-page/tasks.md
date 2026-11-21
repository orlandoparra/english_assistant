# Implementation Plan — Landing Page (Home)

## Overview

Gran parte de la home ya está implementada (Hero, Navbar, Misión, Por qué). Este plan se
centra en completar la sección del **Método de los 4 Elementos** y en verificar la
coherencia visual y responsive del conjunto. Todas las tareas son de frontend (Next.js +
Tailwind) y no requieren cambios en el backend.

## Tasks

- [ ] 1. Crear el componente `MethodSection` con su contenido
  - Crear `src/components/MethodSection.tsx` como Server Component sin props.
  - Definir el array interno de las 4 habilidades (Listening, Speaking, Reading, Writing)
    con: componente de icono (de `SolidIcons`), nombre, etiqueta en español y descripción,
    según la tabla del diseño.
  - Importar los iconos `HeadphonesSolid`, `ChatSolid`, `BookSolid` y `PencilBoxOutline`
    desde `src/components/icons/SolidIcons.tsx`.
  - _Requisitos: 4.1, 4.2, 4.3_

- [ ] 2. Maquetar el encabezado de la sección (eyebrow + título)
  - Aplicar el patrón compartido: eyebrow "Qué vas a dominar" y título "El Método de los
    4 Elementos", con tipografía Inter y color de marca, dentro de un contenedor centrado
    (`mx-auto max-w-2xl text-center`).
  - Añadir el subtítulo opcional ("Un enfoque integral que desarrolla las cuatro
    habilidades clave del inglés.").
  - Usar `id="elementos"` en la `section` para que coincida con el ancla de la Navbar.
  - _Requisitos: 4.1, 5.1, 5.3_

- [ ] 3. Maquetar la rejilla de 4 tarjetas (responsive)
  - Rejilla `grid gap-6 sm:grid-cols-2 lg:grid-cols-4`: 1 columna en móvil, 2 en tablet,
    4 en escritorio.
  - Cada tarjeta: fondo blanco, `rounded-3xl`, sombra marcada, icono azul royal
    (`text-[#2a4b9b]`) centrado arriba, nombre de la habilidad, su traducción al español
    y la descripción, con estilo coherente con `WhySection`.
  - _Requisitos: 4.2, 4.3, 4.4, 5.3_

- [ ] 4. Montar la sección en la home en el orden correcto
  - Importar y renderizar `<MethodSection />` en `src/app/page.tsx` después de
    `<WhySection />`, respetando el orden Hero → Misión → Por qué → 4 Elementos.
  - _Requisitos: 4.1, 5.4_

- [ ] 5. Verificar coherencia visual y responsive
  - Revisar en móvil, tablet y escritorio que no haya desbordes horizontales y que las
    tarjetas se reorganicen según lo esperado.
  - Confirmar que el patrón eyebrow + título y la paleta coinciden con el resto de la home.
  - Ejecutar `npx tsc --noEmit` y revisar diagnostics del editor sin errores.
  - _Requisitos: 5.1, 5.2, 5.3_

- [ ] 6. Actualizar la documentación de arquitectura
  - Añadir `MethodSection.tsx` a la estructura de componentes en `docs/arquitectura.html`
    y reflejar el orden actual de secciones de la home.
  - _Requisitos: 5.4_

## Task Dependency Graph

```mermaid
graph TD
  T1[1. Crear MethodSection + contenido]
  T2[2. Encabezado eyebrow + título]
  T3[3. Rejilla de 4 tarjetas responsive]
  T4[4. Montar en page.tsx]
  T5[5. Verificar visual y responsive]
  T6[6. Actualizar arquitectura.html]

  T1 --> T2
  T1 --> T3
  T2 --> T4
  T3 --> T4
  T4 --> T5
  T5 --> T6
```

## Notes

- La sección reutiliza el patrón de encabezado y el estilo de tarjetas ya establecido en
  `WhySection`, por lo que no se introducen nuevos tokens ni tipografías.
- Los iconos provienen de `SolidIcons.tsx` (ya existente); si algún icono no encaja
  visualmente, puede sustituirse por otro del mismo archivo sin afectar la estructura.
- No se añaden tests automatizados: la validación es por `tsc` y revisión visual en los
  tres breakpoints.
