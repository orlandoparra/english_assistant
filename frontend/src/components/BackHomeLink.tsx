import Link from "next/link";
import { ChevronLeft } from "lucide-react";

/**
 * BackHomeLink: enlace "Volver al inicio" de las páginas internas (login,
 * registro, nivel y páginas legales).
 *
 * La flecha va en un círculo con el mismo estilo que las flechas del carrusel
 * de niveles y el icono de usuario de la barra móvil: degradado celeste →
 * azul, borde blanco, brillo arriba y una sombra que lo hace sobresalir.
 *
 * `href` permite volver a una sección concreta (p. ej. "/#niveles").
 */
export default function BackHomeLink({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-sm font-semibold text-[#0e1c4e] transition-colors hover:text-[#1d54d8] ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#38bdf8_0%,#1d6fd6_55%,#154fb0_100%)] text-white shadow-[0_5px_12px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] ring-2 ring-white transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
        <ChevronLeft className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      </span>
      Volver al inicio
    </Link>
  );
}
