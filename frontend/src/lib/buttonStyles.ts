/**
 * Estilo del botón principal de la plataforma (azul con efecto 3D).
 *
 * - En reposo: azul claro de la marca (#2574de). Es el tono más claro con el
 *   que el texto blanco cumple el contraste mínimo de accesibilidad (4,5:1).
 * - Al pasar el mouse (o al enfocarlo con el teclado): pasa a un azul más
 *   oscuro (#0b3aa0) con una transición de color de 0,3 s.
 * - Sin ningún movimiento: no crece, no sube y no se encoge al pulsarlo.
 * - Borde blanco, brillo arriba y una sombra que lo hace sobresalir, igual que
 *   las flechas del carrusel de niveles.
 *
 * Se usa un color de fondo plano (no un degradado) porque el navegador sí
 * puede animar el cambio entre dos colores planos, pero no entre degradados.
 * El brillo de arriba (sombra interior blanca) mantiene el aspecto 3D.
 *
 * No incluye el tamaño (padding y texto), que se añade en cada botón. En los
 * botones que pueden quedar deshabilitados, añadir `disabled:hover:bg-[#2574de]`
 * para que no se oscurezcan mientras esperan.
 *
 * Cambiar aquí el estilo lo cambia en todos los botones principales. No se usa
 * en los botones de las tarjetas de niveles, que tienen su propio estilo plano.
 */
export const primaryButton3D =
  "inline-flex items-center justify-center gap-3 rounded-xl bg-[#2574de] font-semibold text-white shadow-[0_5px_12px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] ring-2 ring-white transition-colors duration-300 hover:bg-[#0b3aa0] focus-visible:bg-[#0b3aa0]";
