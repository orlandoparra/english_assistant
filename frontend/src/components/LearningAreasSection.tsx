import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

/**
 * LearningAreasSection: sección "Áreas de Aprendizaje".
 *
 * Presenta lo que la persona va a dominar (vocabulario, gramática,
 * pronunciación y comprensión auditiva) en cuatro tarjetas. Responde a "qué
 * vas a dominar", distinto de WhySection ("por qué elegirnos").
 *
 * Encabezado con el estilo de la home (eyebrow en pastilla y título en Inter).
 * Tarjetas según el diseño de referencia: blancas con borde fino; al pasar el
 * mouse se elevan, se rellenan de morado y el icono y los textos pasan a
 * blanco. Se usa `[&:hover]` (no `hover:`) para que el efecto también se vea
 * en la vista móvil de F12, y `active:` para que funcione al tocar.
 */

/** Atributos comunes de los iconos de línea (40 px, trazo 1.5). */
const iconProps = {
  width: 40,
  height: 40,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const areas: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: "Vocabulario",
    desc: "Aprende palabras y expresiones esenciales organizadas por temas y niveles de dificultad.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    title: "Gramática",
    desc: "Domina las estructuras del idioma con explicaciones claras y ejercicios prácticos.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
      </svg>
    ),
  },
  {
    title: "Pronunciación",
    desc: "Practica con audio nativo y grabación de voz para hablar con confianza y claridad.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 1a4 4 0 0 0-4 4v7a4 4 0 0 0 8 0V5a4 4 0 0 0-4-4z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
      </svg>
    ),
  },
  {
    title: "Comprensión auditiva",
    desc: "Entrena tu oído con diálogos reales y hablantes nativos en distintos contextos.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

export default function LearningAreasSection() {
  return (
    <section id="areas" className="mx-auto max-w-[1180px] px-6 py-16 md:py-20">
      {/* Encabezado */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
          <Sparkles
            className="h-4 w-4"
            style={{ color: "#facc15", fill: "#facc15" }}
            strokeWidth={2.4}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold text-[#2563eb]">Qué vas a dominar</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-slate-600 sm:text-4xl">
          Áreas de Aprendizaje
        </h2>
      </div>

      {/* Tarjetas: 1 columna en móvil, 2 en tablet, 4 en escritorio */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {areas.map(({ title, desc, icon }) => (
          <div
            key={title}
            className="group rounded-2xl border border-slate-200 bg-white px-6 py-9 text-center transition-all duration-300 ease-in-out [&:hover]:-translate-y-1.5 [&:hover]:border-[#7c3aed] [&:hover]:bg-[#7c3aed] [&:hover]:shadow-[0_16px_40px_rgba(124,58,237,0.3)] active:-translate-y-1.5 active:border-[#7c3aed] active:bg-[#7c3aed] active:shadow-[0_16px_40px_rgba(124,58,237,0.3)]"
          >
            <div className="mb-5 flex justify-center text-[#5f6080] transition-colors duration-300 group-[&:hover]:text-white group-active:text-white">
              {icon}
            </div>
            <h3 className="mb-3 text-lg font-bold text-slate-900 transition-colors duration-300 group-[&:hover]:text-white group-active:text-white">
              {title}
            </h3>
            <p className="text-sm leading-[1.7] text-slate-500 transition-colors duration-300 group-[&:hover]:text-white/85 group-active:text-white/85">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
