import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

/**
 * ElementsSection: sección "Los 4 Elementos" (método central de la plataforma).
 *
 * Relaciona cada habilidad del inglés con un elemento de la naturaleza
 * (Aire, Agua, Tierra, Fuego) en cuatro tarjetas, y cierra con un botón
 * "Comenzar hoy" que lleva a /register.
 *
 * - Fondo azul marino de la navbar (#0e1c4e) a todo lo ancho, para destacarla
 *   como sección principal; línea amarilla inferior que la separa del footer.
 * - Encabezado en claro sobre el azul (pastilla translúcida y título blanco).
 * - Tarjetas blancas; al pasar el mouse se elevan con sombra. Se usa
 *   `[&:hover]` (no `hover:`) para que el efecto también se vea en la vista
 *   móvil de F12, y `active:` para que funcione al tocar.
 * - Botón "Comenzar hoy" blanco 3D con texto azul, como el Login de la navbar.
 */

/** Atributos comunes de los iconos de línea (34 px, trazo blanco 1.6). */
const iconProps = {
  width: 34,
  height: 34,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#ffffff",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const elements: {
  element: string;
  skill: string;
  emoji: string;
  subtitle: string;
  desc: string;
  icon: ReactNode;
}[] = [
  {
    element: "Aire",
    skill: "Speaking",
    emoji: "💨",
    subtitle: "Fluidez y pronunciación",
    desc: "Representa la voz, el aire que sale al hablar y la comunicación ligera.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 1a4 4 0 0 0-4 4v7a4 4 0 0 0 8 0V5a4 4 0 0 0-4-4z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
      </svg>
    ),
  },
  {
    element: "Agua",
    skill: "Listening",
    emoji: "💧",
    subtitle: "Comprensión auditiva",
    desc: "Representa \u201csumergirse\u201d en el idioma, fluir con los sonidos y entender el inglés real nativo.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
  {
    element: "Tierra",
    skill: "Writing/Reading",
    emoji: "🌱",
    subtitle: "Estructura y gramática",
    desc: "Representa las bases sólidas, echar raíces en las reglas del idioma y la escritura firme.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    element: "Fuego",
    skill: "Vocabulary",
    emoji: "🔥",
    subtitle: "Vocabulario y agilidad mental",
    desc: "Representa la chispa, aprender palabras rápidas, modismos (slang) y la pasión por el idioma.",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="7" width="15" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-2" />
        <line x1="6" y1="12" x2="13" y2="12" />
        <line x1="6" y1="16" x2="11" y2="16" />
      </svg>
    ),
  },
];

export default function ElementsSection() {
  // Fondo azul marino de la navbar: bloque oscuro que destaca la sección
  // principal. La línea amarilla inferior la separa del footer (casi negro).
  return (
    <section id="elementos" className="border-b-2 border-[#facc15]/70 bg-[#0e1c4e]">
      <div className="mx-auto max-w-[1180px] px-6 py-16 md:py-20">
        {/* Encabezado (en claro sobre el azul) */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-inset ring-white/15">
            <Sparkles
              className="h-4 w-4"
              style={{ color: "#facc15", fill: "#facc15" }}
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-sky-200">Nuestro método</span>
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-white sm:text-4xl">
            Cómo mejorar tu inglés con los 4 Elementos
          </h2>
          <p className="mx-auto mt-4 max-w-[680px] font-[family-name:var(--font-inter)] text-base leading-[1.75] text-slate-300">
            Aprender un idioma es como conectar con la naturaleza: requiere
            raíces firmes, fluidez constante, aire para expresarse y fuego para
            apasionarse.
          </p>
        </div>

        {/* Tarjetas: 1 columna en móvil, 2 en tablet, 4 en escritorio */}
        <div className="mt-14 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {elements.map(({ element, skill, emoji, subtitle, desc, icon }) => (
            <div
              key={element}
              className="rounded-2xl bg-white px-[26px] py-8 transition-all duration-300 ease-in-out [&:hover]:-translate-y-1.5 [&:hover]:shadow-[0_16px_40px_rgba(0,0,0,0.35)] active:-translate-y-1.5 active:shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
            >
              {/* Icono en recuadro con la burbuja del elemento (emoji) */}
              <div className="relative mx-auto mb-5 h-[58px] w-[58px]">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[14px] bg-[#5f6080]">
                  {icon}
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -right-3.5 -top-3.5 flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white text-xl leading-none shadow-[0_2px_8px_rgba(15,23,42,0.15)]"
                >
                  {emoji}
                </span>
              </div>

              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[1px] text-[#5f6080]">
                {subtitle}
              </p>
              <h3 className="mb-3 text-[19px] font-bold text-slate-900">
                {element} — {skill}
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-sm leading-[1.7] text-slate-500">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Botón "Comenzar hoy": blanco 3D con texto azul, como el Login de
            la navbar, para destacar sobre el fondo azul marino. */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#eef2fb_100%)] px-7 py-3.5 text-base font-semibold text-[#1d54d8] shadow-[0_4px_14px_rgba(0,0,0,0.3),inset_0_1px_0_#ffffff] ring-1 ring-inset ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,0,0,0.4),inset_0_1px_0_#ffffff]"
          >
            Comenzar hoy
            <ArrowRight className="h-[18px] w-[18px] text-[#1d54d8]" strokeWidth={2.4} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
