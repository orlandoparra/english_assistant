# Requirements Document

## Introduction

La landing page (ruta `/`) es la cara pública de English Assistant. Su objetivo es
presentar la plataforma a visitantes no autenticados, generar confianza y llevarlos a
registrarse o iniciar sesión. Sigue una narrativa persuasiva de arriba hacia abajo:
primero engancha (Hero), luego conecta (Misión), después convence con beneficios
(Por qué), muestra el contenido/método (4 Elementos) y cierra invitando a actuar.

Todas las secciones comparten una identidad visual coherente: paleta azul noche +
celeste/aguamarina, tipografía Inter para títulos de sección y Montserrat para el
cuerpo, tarjetas redondeadas, y un diseño totalmente responsive (móvil, tablet,
escritorio).

## Glossary

- **Hero**: encabezado principal de la página, con titular, llamada a la acción e imagen.
- **Navbar**: barra de navegación superior (dentro del Hero), sticky al hacer scroll.
- **Sección Misión**: bloque "Nuestra Misión / Bienvenida" que explica el propósito.
- **Sección Por qué**: bloque de beneficios/diferenciadores de la plataforma.
- **Método de los 4 Elementos**: sección que presenta las 4 habilidades del inglés
  (Listening, Speaking, Reading, Writing) como método central.
- **CTA** (Call To Action): botón o enlace que invita a una acción (registrarse, etc.).
- **MCER**: Marco Común Europeo de Referencia para las lenguas (niveles A1–C2).
- **Visitante**: usuario no autenticado que navega la landing page.

## Requirements

### Requirement 1: Encabezado (Hero) con navegación

**User Story:** Como visitante, quiero ver de inmediato qué es la plataforma y
cómo empezar, para decidir rápido si me interesa.

#### Acceptance Criteria

1. WHEN el visitante abre la ruta `/` THEN la página SHALL mostrar el Hero con el titular
   principal, un subtítulo y un botón primario "Comenzar Ahora" que enlaza a `/register`.
2. THE Hero SHALL incluir una barra de navegación (Navbar) con el logo, los items de
   navegación (Inicio, ¿Por qué nosotros?, Niveles, 4 Elementos, Preguntas, Contacto) y
   el acceso a inicio de sesión.
3. WHILE el visitante hace scroll THE Navbar SHALL permanecer fija en la parte superior
   (sticky).
4. THE Hero SHALL mostrar la imagen de una estudiante integrada con el fondo mediante un
   desvanecido en sus bordes.
5. WHERE el ancho de pantalla corresponde a móvil o tablet THE Hero SHALL reordenar y
   redimensionar sus elementos para mantenerse legible y proporcionado.

### Requirement 2: Sección Misión / Bienvenida

**User Story:** Como visitante, quiero entender el propósito de la plataforma y
a quién está dirigida, para sentir que encaja con mi necesidad.

#### Acceptance Criteria

1. THE sección Misión SHALL mostrar un antetítulo "Nuestra Misión", el título "Bienvenido
   a English Assistant" y un texto que explique que la plataforma es un complemento para
   estudiantes de universidades e institutos.
2. THE sección Misión SHALL incluir una imagen de apoyo y un botón "Conoce nuestros cursos".
3. THE texto de la Misión SHALL dejar claro que la plataforma NO emite certificaciones.
4. WHERE el ancho corresponde a móvil THE sección SHALL ordenar el contenido como
   Título → Imagen → Párrafos → Botón, y en escritorio SHALL mostrar imagen y texto en
   dos columnas.

### Requirement 3: Sección "Por qué English Assistant"

**User Story:** Como visitante, quiero conocer los beneficios diferenciales de
la plataforma, para convencerme de elegirla.

#### Acceptance Criteria

1. THE sección Por qué SHALL mostrar un antetítulo "Por qué English Assistant" y un título
   de sección.
2. THE sección Por qué SHALL presentar exactamente tres tarjetas de beneficio:
   "Aprendizaje 100% flexible", "Ruta clara de A1 a C2" y "Acompañamiento y progreso".
3. THE sección Por qué SHALL NOT repetir el contenido del Método de los 4 Elementos.
4. THE tarjetas SHALL mostrar un icono, un título y un texto descriptivo, con estilo
   coherente con el resto de la home.

### Requirement 4: Sección "Método de los 4 Elementos"

**User Story:** Como visitante, quiero ver qué habilidades voy a desarrollar y
cómo es el método, para valorar la calidad de la formación.

#### Acceptance Criteria

1. THE sección 4 Elementos SHALL mostrar un antetítulo (p. ej. "Qué vas a dominar") y el
   título "El Método de los 4 Elementos".
2. THE sección 4 Elementos SHALL presentar cuatro tarjetas correspondientes a las cuatro
   habilidades del inglés: Listening, Speaking, Reading y Writing.
3. THE cada tarjeta SHALL mostrar un icono, el nombre de la habilidad y una breve
   descripción de lo que el estudiante entrena.
4. WHERE el ancho corresponde a móvil THE cuatro tarjetas SHALL apilarse en una columna, y
   en escritorio SHALL distribuirse en una fila de cuatro.

### Requirement 5: Coherencia visual y responsive

**User Story:** Como visitante en cualquier dispositivo, quiero una página que se
vea cuidada y consistente, para confiar en la plataforma.

#### Acceptance Criteria

1. THE landing page SHALL usar la tipografía Inter para los títulos de sección y mantener
   la paleta de marca (azul noche, celeste/aguamarina, acentos).
2. THE landing page SHALL ser responsive en móvil, tablet y escritorio sin desbordes
   horizontales.
3. THE todas las secciones SHALL seguir el mismo patrón de antetítulo + título + contenido
   para dar unidad visual.
4. THE orden de las secciones en la home SHALL ser: Hero → Misión → Por qué → 4 Elementos.

## Secciones futuras (fuera del alcance actual)

Estas secciones se añadirán en iteraciones posteriores y se documentarán aquí cuando se
aborden: Cómo funciona, Niveles (A1–C2), Preguntas frecuentes (FAQ), Contacto, y el
llamado final a la acción (CTA de cierre) antes del Footer.
