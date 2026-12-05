import Image from "next/image";
import Link from "next/link";

/**
 * Banner de cierre de la home (justo antes del pie de página).
 *
 * Izquierda: frase motivacional en letra manuscrita (Caveat) con un subrayado
 * amarillo. Derecha: invitación a crear la cuenta y botón amarillo que lleva
 * a /register. En móvil se apilan; el divisor vertical solo aparece desde
 * tablet.
 *
 * Los textos solo prometen lo que la plataforma ofrece hoy (gratuita, a tu
 * ritmo, de A1 a C2), igual que los Términos y la FAQ. No se menciona tutoría
 * ni atención personalizada.
 *
 * La imagen decorativa va a la izquierda (cierre-banner.png).
 */
export default function ClosingBanner() {
  return (
    <section className="bg-[#fbfaf6] px-4 pb-14 pt-4 sm:px-8 sm:pb-16" aria-label="Empieza hoy">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-6 overflow-hidden rounded-[24px] bg-[linear-gradient(110deg,#0e1c4e_0%,#14286a_100%)] px-6 py-8 text-center shadow-[0_18px_40px_rgba(14,28,78,0.25)] md:flex-row md:gap-6 md:pb-0 md:pt-5 md:pl-6 md:pr-8 md:text-left">
        {/* Imagen decorativa (PNG transparente, 1312×1199). Next la reduce y
            optimiza; alt vacío porque es solo adorno. */}
        <Image
          src="/images/cierre-banner.png"
          alt=""
          width={1312}
          height={1199}
          sizes="(min-width: 768px) 160px, 128px"
          className="h-32 w-auto flex-shrink-0 [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)] md:h-40 md:self-end md:translate-y-2 md:[mask-image:none] md:[-webkit-mask-image:none]"
        />

        {/* Frase motivacional */}
        <figure className="md:min-w-0 md:flex-1">
          <blockquote className="font-[family-name:var(--font-caveat)] text-2xl font-semibold leading-[1.15] text-white sm:text-[28px]">
            “El aprendizaje es un tesoro que seguirá al estudiante a todas
            partes”
          </blockquote>
          <span
            aria-hidden="true"
            className="mx-auto mt-2 block h-[3px] w-24 rounded-full bg-[#f4b528] md:mx-0"
          />
        </figure>

        {/* Divisor vertical (solo desde tablet) */}
        <span aria-hidden="true" className="hidden h-20 w-px bg-white/25 md:block" />

        {/* Invitación y botón */}
        <div className="flex flex-col items-center gap-4 md:flex-row md:flex-shrink-0 md:gap-6">
          <div className="md:max-w-[250px]">
            <h2 className="text-lg font-bold leading-snug text-white sm:text-xl">
              ¿Listo para mejorar tu inglés?
            </h2>
            <p className="mt-1 text-sm leading-snug text-slate-300">
              Crea tu cuenta gratis y avanza a tu ritmo, de A1 a C2.
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-[#f4b528] px-7 py-3 text-base font-bold text-[#0e1c4e] shadow-[0_5px_12px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.4)] transition-colors duration-300 [&:hover]:bg-[#e0a21c] focus-visible:bg-[#e0a21c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Comenzar
          </Link>
        </div>
      </div>
    </section>
  );
}



