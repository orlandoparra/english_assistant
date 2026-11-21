import { MonitorSmartphone, Route, TrendingUp } from "lucide-react";

/**
 * WhySection: sección "Por qué English Assistant".
 *
 * Presenta los diferenciadores/beneficios de la plataforma (el "por qué
 * elegirnos") en tres tarjetas. Responde a una pregunta distinta a la sección
 * de contenidos (4 Elementos), por lo que no se solapa con ella.
 *
 * Mantiene el estilo del resto de la home: antetítulo (eyebrow) en Inter y azul
 * marino, título en Inter, y tarjetas redondeadas con iconos a color.
 */

const benefits = [
  {
    icon: MonitorSmartphone,
    title: "Aprendizaje 100% flexible",
    text: "Estudia a tu propio ritmo, cuando y donde quieras, con un modelo pensado para estudiantes reales.",
  },
  {
    icon: Route,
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
    <section id="nosotros" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      {/* Encabezado */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-[family-name:var(--font-inter)] text-base font-bold tracking-[0.18em] text-[#2b5c93]">
          Por qué English Assistant
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-slate-600 sm:text-4xl">
          Un método profesional, pensado para estudiantes reales
        </h2>
      </div>

      {/* Tarjetas de beneficios: icono relleno en azul royal, centrado arriba,
          título y texto centrados, con sombra marcada. */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-3xl bg-white p-8 text-center shadow-xl shadow-slate-300/50 transition-shadow hover:shadow-2xl hover:shadow-slate-400/50"
          >
            <Icon
              className="mx-auto h-11 w-11 text-[#2a4b9b]"
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <h3 className="mt-5 text-lg font-bold text-slate-800">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
