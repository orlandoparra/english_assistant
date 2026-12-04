import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { primaryButton3D } from "@/lib/buttonStyles";

/**
 * HowItWorksSection: sección "Cómo funciona" (tres pasos para empezar).
 *
 * Reemplaza a "Áreas de Aprendizaje", que repetía las habilidades del hero y
 * de "Los 4 Elementos". Responde a la duda de quien llega por primera vez:
 * cómo se empieza. Todo lo que dice coincide con lo que la plataforma ofrece
 * hoy (registro gratuito, elección de nivel o prueba, autoaprendizaje).
 *
 * Diseño tomado del código de referencia del propietario: tarjetas blancas
 * sobre fondo cálido, icono sólido azul, título en serif (DM Serif Display)
 * y una línea azul bajo el título que se alarga al pasar el mouse (64 → 96 px);
 * la tarjeta además sube y gana sombra. Cada tarjeta lleva el número del paso.
 *
 * Se usa `[&:hover]` / `group-[&:hover]:` (no `hover:`) para que el efecto
 * también se vea en la vista móvil de F12, y `active:` para que responda al
 * tocar en el celular.
 */

/**
 * Iconos SÓLIDOS (rellenos) en azul con detalles blancos por dentro, al
 * estilo de la referencia (libro y globo rellenos tipo Font Awesome).
 * Dibujados a mano sobre una cuadrícula de 24×24.
 */
const ICON_BLUE = "#2563eb";
const iconProps = {
  width: 40,
  height: 40,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

const steps = [
  {
    title: "Crea tu cuenta gratis",
    desc: "Regístrate en un minuto con tu nombre y tu correo. Sin pagos ni tarjetas.",
    // Persona rellena con un "+" (registro).
    icon: (
      <svg {...iconProps} fill={ICON_BLUE}>
        <circle cx="9" cy="7.5" r="4.2" />
        <path d="M1.5 20.2C1.5 16.4 4.9 14 9 14s7.5 2.4 7.5 6.2V21a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" />
        <rect x="18" y="7" width="2.4" height="8.4" rx="1.2" />
        <rect x="15" y="10" width="8.4" height="2.4" rx="1.2" />
      </svg>
    ),
  },
  {
    title: "Elige tu nivel",
    desc: "Escoge tu nivel de A1 a C2. Si no sabes cuál es el tuyo, haz la prueba de nivel gratuita.",
    // Barras rellenas que suben (los niveles de A1 a C2).
    icon: (
      <svg {...iconProps} fill={ICON_BLUE}>
        <rect x="1.5" y="15" width="4.2" height="7" rx="1.2" />
        <rect x="7" y="11" width="4.2" height="11" rx="1.2" />
        <rect x="12.5" y="6.5" width="4.2" height="15.5" rx="1.2" />
        <rect x="18" y="2" width="4.2" height="20" rx="1.2" />
      </svg>
    ),
  },
  {
    title: "Aprende a tu ritmo",
    desc: "Estudia desde tu panel cuando y donde quieras, y sigue tu progreso paso a paso.",
    // Libro relleno con dos rayas blancas en la tapa y la franja de las
    // páginas abajo (como el libro de la referencia).
    icon: (
      <svg {...iconProps}>
        {/* Tapa */}
        <rect x="3.5" y="1.5" width="17" height="17" rx="2.6" fill={ICON_BLUE} />
        {/* Rayas blancas de la tapa */}
        <rect x="8" y="5.6" width="8.5" height="1.8" rx="0.9" fill="#ffffff" />
        <rect x="8" y="9" width="8.5" height="1.8" rx="0.9" fill="#ffffff" />
        {/* Páginas: marco azul con franja blanca */}
        <rect x="3.5" y="17" width="17" height="5.5" rx="2" fill={ICON_BLUE} />
        <rect x="5.8" y="18.6" width="12.5" height="2.2" rx="1.1" fill="#ffffff" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-[#fdfbf7]">
      <div className="mx-auto max-w-[1120px] px-6 py-16 md:py-20">
        {/* Encabezado */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
            <Sparkles
              className="h-4 w-4"
              style={{ color: "#facc15", fill: "#facc15" }}
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-[#2563eb]">Empieza en 3 pasos</span>
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-slate-600 sm:text-4xl">
            Cómo funciona
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-[family-name:var(--font-inter)] text-base leading-7 text-slate-600">
            Empezar a aprender inglés con nosotros es así de sencillo.
          </p>
        </div>

        {/* Pasos: 1 columna en móvil, 3 desde tablet */}
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map(({ title, desc, icon }, i) => (
            <li
              key={title}
              className="group relative flex flex-col items-center rounded-2xl border border-black/5 bg-white/95 p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-[transform,box-shadow] duration-300 ease-out [&:hover]:-translate-y-2 [&:hover]:shadow-[0_12px_40px_rgba(0,0,0,0.15)] active:-translate-y-2 active:shadow-[0_12px_40px_rgba(0,0,0,0.15)]"
            >
              {/* Número del paso */}
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f0fe] text-xs font-bold text-[#1d54d8]"
              >
                {i + 1}
              </span>

              <div className="mb-4 flex justify-center">{icon}</div>
              <h3 className="mb-3 font-[family-name:var(--font-dm-serif)] text-lg font-normal text-[#111827]">
                <span className="sr-only">Paso {i + 1}: </span>
                {title}
              </h3>
              {/* Línea azul que se alarga al pasar el mouse (64 → 96 px) */}
              <span
                aria-hidden="true"
                className="mb-4 block h-1 w-16 bg-[#3b82f6] transition-[width] duration-500 ease-out group-[&:hover]:w-24 group-active:w-24"
              />
              <p className="text-sm leading-[1.7] text-[#4b5563]">{desc}</p>
            </li>
          ))}
        </ol>

        {/* Llamada a la acción */}
        {/* Botón con la forma y el color de los botones principales de la
            página, más el borde blanco y la sombra de las flechas de "Niveles"
            para el efecto 3D; crece al pasar el mouse. */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/register"
            className={`${primaryButton3D} px-7 py-3.5 text-base`}
          >
            Crear mi cuenta gratis
            <ArrowRight className="h-[18px] w-[18px] text-white" strokeWidth={3} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
