import type { ReactNode } from "react";
import BackHomeLink from "@/components/BackHomeLink";
import Logo from "@/components/Logo";
import SiteNavbar from "@/components/SiteNavbar";

type AuthShellProps = {
  /** Contenido de la tarjeta de formulario (panel derecho). */
  children: ReactNode;
  /** Titular del panel de marca. */
  title?: ReactNode;
  /** Texto descriptivo bajo el titular. */
  subtitle?: string;
};

/**
 * AuthShell: plantilla de las páginas de autenticación (login y registro).
 *
 * - Arriba, la barra de navegación del sitio (SiteNavbar), la misma de la home.
 * - Debajo, en la parte superior izquierda, "Volver al inicio" (BackHomeLink),
 *   fuera de la tarjeta para que se vea bien.
 * - En el centro, una tarjeta compacta que agrupa dos mitades:
 *   - Izquierda (franja superior en móvil): panel de marca azul noche con el
 *     logo, el titular y el texto.
 *   - Derecha: la tarjeta blanca del formulario (`children`).
 */
export default function AuthShell({
  children,
  title = (
    <>
      Continúa tu camino hacia la <span className="text-white">fluidez</span>.
    </>
  ),
  subtitle = "Tu complemento para aprender inglés, desde A1 hasta C2. Avanza a tu ritmo, paso a paso.",
}: AuthShellProps) {
  return (
    <>
      <SiteNavbar />

      <main className="w-full overflow-x-hidden bg-sky-soft px-4 pb-12 pt-6">
        {/* "Volver al inicio", arriba a la izquierda. En móvil y tablet va
            alineado con la tarjeta; en escritorio se alinea con el logo de la
            barra de navegación (mismo ancho máximo de 1600 px y el mismo margen
            izquierdo: px-4 del main + lg:px-4 = 32 px, igual que el px-8 de la
            barra), para quedar más a la izquierda. */}
        <div className="mx-auto w-full max-w-4xl lg:max-w-[1600px] lg:px-4">
          <BackHomeLink />
        </div>

        <div className="mx-auto mt-6 grid w-full min-w-0 max-w-4xl overflow-hidden rounded-3xl shadow-2xl shadow-brand-900/20 md:grid-cols-2">
          {/* Panel de marca (azul noche). En móvil se muestra como franja
              SUPERIOR; en escritorio, como columna izquierda centrada
              verticalmente. */}
          <section className="relative flex flex-col overflow-hidden bg-[linear-gradient(120deg,#07122e_0%,#0b2d6b_45%,#1546a8_100%)] p-6 md:justify-center md:p-10">
            {/* Brillo celeste difuso */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.45),transparent_55%)]"
            />

            {/* Logo: en el flujo normal en móvil; absoluto arriba en escritorio. */}
            <div className="relative mb-5 md:absolute md:left-10 md:top-10 md:mb-0">
              <Logo dark />
            </div>

            <div className="relative">
              {/* Frase de marca: no es el título principal de la página (ese
                  es el h1 del formulario: "Iniciar sesión" / "Crear cuenta"). */}
              <p className="text-2xl font-bold leading-[1.15] text-white sm:text-3xl">
                {title}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/80 md:mt-4">{subtitle}</p>
            </div>
          </section>

          {/* Panel del formulario */}
          <section className="min-w-0 bg-white p-5 sm:p-8 md:p-10">{children}</section>
        </div>
      </main>
    </>
  );
}
