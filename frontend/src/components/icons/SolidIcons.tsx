/**
 * SolidIcons: colección de iconos SVG SÓLIDOS (rellenos) dibujados a mano,
 * en el estilo macizo de la referencia (como Material "filled").
 *
 * Por qué existen: los iconos de `lucide-react` son de línea y al rellenarlos
 * con `fill` se deforman. Estos están pensados para rellenarse limpiamente.
 *
 * Uso:
 *   import { UserPlusSolid } from "@/components/icons/SolidIcons";
 *   <UserPlusSolid className="h-10 w-10 text-[#2a4b9b]" />
 *
 * - Heredan el color del texto (`fill="currentColor"`), así se pintan con
 *   `text-[...]` de Tailwind.
 * - Aceptan cualquier prop de SVG (className, style, etc.).
 */

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Base común: viewBox 24x24, relleno con el color actual. */
function SolidIcon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Tarjeta de identificación / estudiante (como la referencia). */
export function IdCardSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13A1.5 1.5 0 0 1 19.5 20h-15A1.5 1.5 0 0 1 3 18.5v-13Zm5.5 2.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5ZM5.25 16.5c0-1.8 1.7-3 3.25-3s3.25 1.2 3.25 3v.25h-6.5v-.25ZM14 8.75a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5h-4Zm0 3a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5h-4Zm0 3a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5H14Z" />
    </SolidIcon>
  );
}

/** Usuario con "+" (futuros estudiantes / registrarse). */
export function UserPlusSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M10 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-7 15c0-3.2 3.1-5 7-5s7 1.8 7 5v1H3v-1Zm16-9v-2h-2a1 1 0 1 1 0-2h2V2a1 1 0 1 1 2 0v2h2a1 1 0 1 1 0 2h-2v2a1 1 0 1 1-2 0Z" />
    </SolidIcon>
  );
}

/** Lápiz en recuadro (exámenes / escritura). */
export function PencilBoxSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M5 3A2.5 2.5 0 0 0 2.5 5.5v13A2.5 2.5 0 0 0 5 21h13a2.5 2.5 0 0 0 2.5-2.5V12a1 1 0 1 0-2 0v6.5a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5v-13A.5.5 0 0 1 5 5h6.5a1 1 0 1 0 0-2H5Zm14.8.2a1.9 1.9 0 0 0-2.7 0l-7 7a1 1 0 0 0-.26.46l-.8 3a1 1 0 0 0 1.22 1.22l3-.8a1 1 0 0 0 .46-.26l7-7a1.9 1.9 0 0 0 0-2.7l-.92-.92Z" />
    </SolidIcon>
  );
}

/** Birrete de graduación (cursos / niveles). */
export function GraduationSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M11.6 3.1a1 1 0 0 1 .8 0l9 4a1 1 0 0 1 0 1.8l-9 4a1 1 0 0 1-.8 0l-9-4a1 1 0 0 1 0-1.8l9-4ZM6 12.9v3.4c0 .5.27.96.7 1.2 1.3.75 3.2 1.5 5.3 1.5s4-.75 5.3-1.5c.43-.24.7-.7.7-1.2v-3.4l-5.6 2.5a2 2 0 0 1-1.6 0L6 12.9Zm14-1.2a1 1 0 0 0-2 0V16a1 1 0 1 0 2 0v-4.3Z" />
    </SolidIcon>
  );
}

/** Auriculares (listening / comprensión auditiva). */
export function HeadphonesSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M12 3a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h1a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1H5v-.2a7 7 0 0 1 14 0V14h-2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1a3 3 0 0 0 3-3v-5a9 9 0 0 0-9-9Z" />
    </SolidIcon>
  );
}

/** Burbuja de chat (speaking / confianza al hablar). */
export function ChatSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M12 3C6.75 3 2.5 6.6 2.5 11c0 2 .9 3.85 2.4 5.25-.17 1.3-.7 2.5-1.5 3.4a.6.6 0 0 0 .5 1c2-.1 3.6-.8 4.7-1.6 1.2.35 2.5.55 3.9.55 5.25 0 9.5-3.6 9.5-8s-4.25-8-9.5-8Z" />
    </SolidIcon>
  );
}

/** Trofeo (progreso / logros). */
export function TrophySolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M6 4a1 1 0 0 0-1 1v1H3.5A1.5 1.5 0 0 0 2 7.5C2 10 3.9 12 6.3 12.3c.6 1.4 1.8 2.5 3.2 2.9V17H8a1 1 0 0 0 0 2h8a1 1 0 0 0 0-2h-1.5v-1.8c1.4-.4 2.6-1.5 3.2-2.9C20.1 12 22 10 22 7.5A1.5 1.5 0 0 0 20.5 6H19V5a1 1 0 0 0-1-1H6ZM5 8v-.5h0V8c0 1.1.7 2 1.7 2.4A6 6 0 0 1 6.5 8H5Zm14 0h-1.5c0 .9-.1 1.7-.2 2.4C18.3 10 19 9.1 19 8Z" />
    </SolidIcon>
  );
}

/** Libro abierto (vocabulario / lectura). */
export function BookSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M11 4.2C9.4 3.4 7.5 3 5.5 3c-1 0-2 .1-2.9.35A1 1 0 0 0 2 4.3v13a1 1 0 0 0 1.3.96C4 18.1 4.75 18 5.5 18c1.9 0 3.7.5 5.5 1.5V4.2Zm2 15.3c1.8-1 3.6-1.5 5.5-1.5.75 0 1.5.1 2.2.26A1 1 0 0 0 22 17.3v-13a1 1 0 0 0-.6-.95C20.5 3.1 19.5 3 18.5 3c-2 0-3.9.4-5.5 1.2v15.3Z" />
    </SolidIcon>
  );
}

/** Globo terráqueo (idioma / mundo). */
export function GlobeSolid(props: IconProps) {
  return (
    <SolidIcon {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 7h-3.1a15.6 15.6 0 0 0-1.1-4.2A8 8 0 0 1 18.9 9ZM12 4c.8 0 1.9 1.8 2.5 5h-5C10.1 5.8 11.2 4 12 4ZM4.6 15A8 8 0 0 1 4 12c0-1 .2-2 .5-3h3.3a18 18 0 0 0 0 6H4.6Zm.5 2h3.1c.3 1.6.7 3 1.1 4.2A8 8 0 0 1 5.1 17ZM12 20c-.8 0-1.9-1.8-2.5-5h5C13.9 18.2 12.8 20 12 20Zm-2.3-7a16 16 0 0 1 0-6h4.6a16 16 0 0 1 0 6H9.7Zm5 6.2c.4-1.2.8-2.6 1.1-4.2h3.1a8 8 0 0 1-4.2 4.2ZM16.2 11a18 18 0 0 0 0-6h3.3c.3 1 .5 2 .5 3s-.2 2-.5 3h-3.3Z" />
    </SolidIcon>
  );
}

/** Nota con lápiz / editar en recuadro abierto. Estilo de LÍNEA gruesa (como la
    referencia del lápiz): pensado para usarse con `stroke` en vez de `fill`.
    Hereda el color con `stroke="currentColor"`. */
export function PencilBoxOutline(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      <path d="M15.5 4.5a2.1 2.1 0 0 1 3 3L11 15l-4 1 1-4 7.5-7.5Z" />
    </svg>
  );
}
