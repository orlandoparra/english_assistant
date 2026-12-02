import { Book, Monitor, Sparkles, TrendingUp } from "lucide-react";

/**
 * WhySection: sección "Por qué English Assistant".
 *
 * Presenta los diferenciadores/beneficios de la plataforma (el "por qué
 * elegirnos") en tres tarjetas. Responde a una pregunta distinta a la sección
 * de contenidos (4 Elementos), por lo que no se solapa con ella.
 *
 * Fondo azul marino de la navbar (#0e1c4e) a todo lo ancho, como la sección
 * de los 4 Elementos: así se distingue de "Áreas de Aprendizaje", que va
 * debajo con fondo blanco y un contenido parecido. Encabezado en claro
 * (pastilla translúcida y título blanco). Los beneficios van sin tarjeta, en
 * columnas separadas por líneas verticales finas, con iconos de línea en
 * dorado.
 */

const benefits = [
  {
    icon: Monitor,
    title: "Aprendizaje 100% flexible",
    text: "Estudia a tu propio ritmo, cuando y donde quieras, con un modelo pensado para estudiantes reales.",
  },
  {
    icon: Book,
    title: "Ruta clara de A1 a C2",
    text: "Avanza paso a paso con contenido organizado por niveles, sin saltarte conceptos clave.",
  },
  {
    icon: TrendingUp,
    title: "Acompañamiento y progreso",
    text: "Haz seguimiento de tu avance y recibe apoyo para mantener el ritmo hasta lograr tu meta.",
  },
];

export default function WhySection() {
  return (
    <section id="nosotros" className="bg-[#0e1c4e]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        {/* Encabezado (en claro sobre el azul) */}
        <div className="mx-auto max-w-2xl text-center">
          {/* Eyebrow: pastilla translúcida con destello dorado, como en la
              sección de los 4 Elementos. */}
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-inset ring-white/15">
            <Sparkles
              className="h-4 w-4"
              style={{ color: "#aca37e", fill: "#aca37e" }}
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-sky-200">Por qué English Assistant</span>
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-white sm:text-4xl">
            Un método profesional, pensado para estudiantes reales
          </h2>
        </div>

        {/* Beneficios sin tarjeta: columnas separadas por una línea vertical
            fina, icono de línea en dorado, título blanco y texto gris claro.
            En móvil se apilan sin separadores. */}
        <div className="mt-14 grid gap-y-12 md:grid-cols-3 md:gap-y-0 md:divide-x md:divide-white/15">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="px-6 text-center lg:px-10">
              <Icon
                className="mx-auto h-11 w-11 text-[#d4b277]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-xl font-bold text-white">
                {title}
              </h3>
              <p className="mx-auto mt-4 max-w-xs text-base leading-8 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
