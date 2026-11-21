# Design Document — Landing Page (Home)

## Overview

La landing page se compone en `src/app/page.tsx` como una pila de secciones
independientes, cada una en su propio componente dentro de `src/components/`. El layout
global (`src/app/layout.tsx`) aporta solo lo verdaderamente común (Footer, HelpButton,
AuthProvider); cada sección es autónoma y define su propio espaciado y fondo.

El diseño prioriza:
- **Coherencia visual** mediante un sistema de diseño compartido (tokens de color,
  tipografías y un patrón de encabezado de sección repetido).
- **Composición por secciones** para poder añadir/reordenar sin acoplar.
- **Responsive mobile-first** con utilidades de Tailwind y breakpoints `sm`/`md`/`lg`.

```
page.tsx
 ├── <Hero />            (incluye <Navbar /> sticky)
 ├── <MissionSection />
 ├── <WhySection />
 └── <MethodSection />   (NUEVO: Método de los 4 Elementos)
```

## Architecture

### Estructura de archivos

| Archivo | Responsabilidad |
|---|---|
| `src/app/page.tsx` | Orquesta el orden de las secciones de la home. |
| `src/components/Hero.tsx` | Encabezado + `<Navbar />` sticky, imagen con máscara. |
| `src/components/Navbar.tsx` | Barra de navegación oscura tipo píldora. |
| `src/components/MissionSection.tsx` | Sección Misión / Bienvenida. |
| `src/components/WhySection.tsx` | Sección "Por qué English Assistant" (3 beneficios). |
| `src/components/MethodSection.tsx` | **NUEVO**: Método de los 4 Elementos (4 tarjetas). |
| `src/components/icons/SolidIcons.tsx` | Iconos SVG propios (sólidos y de línea gruesa). |

### Flujo de render

Todos los componentes son **Server Components** por defecto (no requieren estado ni
interacción del cliente), salvo donde haga falta interactividad. Esto mantiene el HTML
estático y rápido. Los enlaces usan `next/link` y las imágenes `next/image`.

## Design System (compartido)

### Tokens de color (definidos en `globals.css`)

- `brand-900` `#0a2540` (azul noche), `brand-700` `#1565a6`, `brand-500` `#2b86c5`.
- Acentos celeste/aguamarina: `#38bdf8`, `#2dd4bf`, `#2563eb`.
- Azul marino de títulos/eyebrow: `#2b5c93`. Azul royal de iconos: `#2a4b9b`.
- Fondos de sección: blanco y degradados suaves según la sección.

### Tipografías (variables CSS en `layout.tsx`)

- **Inter** (`--font-inter`): títulos de sección y antetítulos (eyebrow).
- **Montserrat** (`--font-montserrat`): cuerpo de texto (base del `body`).
- **Poppins** (`--font-poppins`): títulos del Hero y de login/registro.
- **Caveat** (`--font-caveat`): detalle manuscrito decorativo del Hero.

### Patrón de encabezado de sección (eyebrow + título)

Todas las secciones de contenido comparten este patrón para dar unidad:

```tsx
<p className="w-fit font-[family-name:var(--font-inter)] text-base font-bold
              tracking-[0.18em] text-[#2b5c93]">
  {eyebrow}
</p>
<h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold
               leading-tight text-slate-600 sm:text-4xl">
  {título}
</h2>
```

En secciones centradas (Por qué, 4 Elementos) el encabezado va dentro de un
contenedor `mx-auto max-w-2xl text-center`.

### Contenedor de sección

`section` con `mx-auto max-w-6xl px-6 py-16 md:py-20`. Para las rejillas de tarjetas:
`grid gap-6` con `sm:grid-cols-2` y `lg:grid-cols-3` o `lg:grid-cols-4` según el número
de tarjetas.

## Components and Interfaces

### MethodSection (NUEVO)

Sección del Método de los 4 Elementos. Server Component sin props.

**Datos (array interno):**

```ts
type Skill = {
  icon: React.ComponentType<SVGProps<SVGSVGElement>>; // de SolidIcons
  name: string;      // "Listening", "Speaking", "Reading", "Writing"
  es: string;        // etiqueta en español: "Comprensión auditiva", etc.
  text: string;      // descripción breve
};
```

**Contenido:**

| Habilidad | Español | Icono | Descripción |
|---|---|---|---|
| Listening | Comprensión auditiva | `HeadphonesSolid` | Entrena tu oído con audio nativo y diálogos reales en distintos contextos. |
| Speaking | Expresión oral | `ChatSolid` | Gana confianza al hablar con práctica de pronunciación y conversación. |
| Reading | Comprensión lectora | `BookSolid` | Mejora tu comprensión leyendo textos graduados por nivel. |
| Writing | Expresión escrita | `PencilBoxOutline` | Aprende a redactar con claridad, desde frases simples hasta textos completos. |

**Encabezado:** eyebrow "Qué vas a dominar" + título "El Método de los 4 Elementos" +
subtítulo opcional ("Un enfoque integral que desarrolla las cuatro habilidades clave
del inglés.").

**Layout de tarjetas:**
- Rejilla: `grid gap-6 sm:grid-cols-2 lg:grid-cols-4` (apiladas en móvil, 2 en tablet,
  4 en escritorio — cumple Requisito 4.4).
- Cada tarjeta: fondo blanco, `rounded-3xl`, sombra marcada (`shadow-xl`), padding,
  icono azul royal (`text-[#2a4b9b]`) centrado arriba, nombre de la habilidad (con su
  traducción al español como subrayado/secundario) y descripción. Estilo alineado con
  las tarjetas de `WhySection`.

### WhySection (existente)

Sin cambios estructurales. Tres tarjetas con iconos de `lucide-react` en azul royal,
trazo grueso, centradas. Mantiene `id="nosotros"`.

### MissionSection (existente)

Sin cambios. Mantiene `id="mision"`, imagen a la izquierda en escritorio y orden
`Título → Imagen → Párrafos → Botón` en móvil vía utilidades `order-*`.

### Hero + Navbar (existentes)

Sin cambios estructurales. Navbar sticky (`sticky top-3 z-50`), imagen con máscara de
desvanecido, badge con borde en degradado.

## Data Models

No hay modelos de datos ni llamadas a backend en la landing. Todo el contenido es
estático, definido en arrays dentro de cada componente de sección.

## Error Handling

Al ser contenido estático, no hay estados de error de datos. Consideraciones:
- Las imágenes usan `next/image` con `width`/`height` definidos para evitar saltos de
  layout (CLS).
- Los anclas (`#nosotros`, `#niveles`, `#elementos`, etc.) de la Navbar deben
  corresponder a `id` reales de las secciones; los que aún no existen apuntan a futuras
  secciones y no rompen la navegación (simplemente no hacen scroll).

## Testing Strategy

- **Verificación visual manual** en los tres breakpoints (móvil, tablet, escritorio)
  revisando que no haya desbordes horizontales y que el orden sea el correcto.
- **Comprobación de tipos** con `npx tsc --noEmit` tras cada cambio.
- **Diagnostics del editor** (lint/TS) sin errores en los archivos tocados.
- No se añaden tests automatizados de UI en esta fase (contenido estático sin lógica).

## Correctness Properties

Al ser una landing de contenido estático, no hay lógica de negocio que verificar con
property-based testing. Las siguientes son invariantes estructurales/visuales que deben
cumplirse siempre; se validan con comprobación de tipos (`tsc`) y revisión visual.

#### Property 1: Orden de secciones invariante
La home siempre renderiza las secciones en el orden Hero → Misión → Por qué → 4 Elementos
(Requisito 5.4).

#### Property 2: Unicidad de anclas
Cada `id` de sección (`mision`, `nosotros`, `elementos`, …) es único en el documento; no
hay dos secciones con el mismo `id`.

#### Property 3: Cardinalidad de tarjetas
La sección "Por qué" tiene exactamente 3 tarjetas y la del "Método" exactamente 4
(Requisitos 3.2 y 4.2).

#### Property 4: Sin desborde horizontal
En cualquier ancho de viewport, ninguna sección produce scroll horizontal (Requisito 5.2).

#### Property 5: Patrón de encabezado consistente
Toda sección de contenido usa el par eyebrow + título con tipografía Inter (Requisito 5.3).

## Design Decisions

- **Sección propia para los 4 Elementos** (en vez de una tarjeta dentro de "Por qué"):
  elimina la redundancia detectada y da protagonismo al método, que es un diferenciador
  fuerte de la plataforma.
- **Listening/Speaking/Reading/Writing** como los 4 Elementos: es el marco estándar
  (MCER), posiciona el método como serio; vocabulario/gramática/pronunciación quedan como
  herramientas transversales, no como elementos sueltos.
- **Iconos propios (`SolidIcons`)** en la sección del método: dan un sello visual
  distintivo frente a los iconos genéricos de librería.
- **Componentes por sección**: facilita reordenar, reutilizar y mantener sin acoplar.
