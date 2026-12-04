/**
 * Estilo del botón principal de la plataforma (azul rey con efecto 3D).
 *
 * - En reposo: azul rey de la referencia (#0d3e92), el mismo del titular
 *   "Expande tu mundo." del hero.
 * - Al pasar el mouse (o al enfocarlo con el teclado): pasa a un azul más
 *   oscuro (#0a2f72) con una transición de color de 0,3 s.
 * - Sin ningún movimiento: no crece, no sube y no se encoge al pulsarlo.
 * - Borde blanco, brillo arriba y una sombra que lo hace sobresalir, igual que
 *   las flechas del carrusel de niveles.
 *
 * El texto blanco tiene contraste de sobra en los dos estados.
 *
 * No incluye el tamaño (padding y texto), que se añade en cada botón. En los
 * botones que pueden quedar deshabilitados, añadir `disabled:hover:bg-[#0d3e92]`
 * para que no cambien de color mientras esperan.
 *
 * Cambiar aquí el estilo lo cambia en todos los botones principales. No se usa
 * en los botones de las tarjetas de niveles, que tienen su propio estilo plano.
 */
export const primaryButton3D =
  "inline-flex items-center justify-center gap-3 rounded-xl bg-[#0d3e92] font-semibold text-white shadow-[0_5px_12px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] ring-2 ring-white transition-colors duration-300 hover:bg-[#0a2f72] focus-visible:bg-[#0a2f72]";
