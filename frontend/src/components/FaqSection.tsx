"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";

/**
 * FaqSection: sección "Preguntas Frecuentes" (acordeón).
 *
 * Diseño de referencia del propietario: tarjetas blancas con sombra suave sobre
 * un fondo cálido, pregunta en gris oscuro y flecha azul. Al pulsarla se
 * despliega la respuesta, separada por una línea fina, con una animación suave,
 * y la flecha gira. Solo hay una abierta a la vez.
 *
 * Las respuestas describen la plataforma tal como funciona hoy (autoaprendizaje
 * por niveles A1–C2, Método de los 4 Elementos, registro gratuito y prueba de
 * nivel). No mencionan tutores, clases en vivo ni asesores porque no existen.
 *
 * Client component: necesita estado para saber qué pregunta está abierta.
 */

const faqs = [
  {
    q: "¿Cómo funciona la plataforma?",
    a: "English Assistant es una plataforma de autoaprendizaje: estudias a tu propio ritmo, cuando y donde quieras, desde tu computadora o tu celular. El contenido está organizado por niveles, de A1 a C2, y desde tu panel puedes ver tu nivel y seguir tu progreso.",
  },
  {
    q: "¿Qué niveles de inglés cubren?",
    a: "Cubrimos los seis niveles del Marco Común Europeo de Referencia (MCER), desde Principiante (A1) hasta Maestría (C2). El contenido de cada nivel está organizado paso a paso para que avances sin saltarte conceptos clave. No emitimos certificaciones oficiales.",
  },
  {
    q: "¿Cuál es su metodología de aprendizaje?",
    a: "Seguimos el Método de los 4 Elementos, en el que cada elemento representa una habilidad: Aire (Speaking) para la fluidez y la pronunciación, Agua (Listening) para la comprensión auditiva, Tierra (Writing/Reading) para la estructura y la gramática, y Fuego (Vocabulary) para el vocabulario. Priorizamos el uso práctico del idioma en situaciones reales sobre la memorización de reglas aisladas.",
  },
  {
    q: "¿Cómo es el proceso para empezar?",
    a: "Es muy sencillo: crea tu cuenta gratis y elige tu nivel de inglés al registrarte. Si no sabes cuál es el tuyo, haz la prueba de nivel gratuita, que no requiere registro previo. Después entra a tu panel y empieza a estudiar a tu ritmo.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Fondo cálido muy suave a todo lo ancho, para que las tarjetas blancas
  // resalten (diseño de referencia).
  return (
    <section id="preguntas" className="bg-[#fbfaf6]">
      <div className="mx-auto max-w-[900px] px-6 py-16 md:py-20">
      {/* Encabezado */}
      <div className="text-center">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
          <Sparkles
            className="h-4 w-4"
            style={{ color: "#facc15", fill: "#facc15" }}
            strokeWidth={2.4}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold text-[#2563eb]">Resolvemos tus dudas</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-slate-600 sm:text-4xl">
          Preguntas Frecuentes
        </h2>
        <p className="mt-4 font-[family-name:var(--font-inter)] text-base leading-7 text-slate-600">
          Resolvemos las dudas más comunes sobre nuestra plataforma
        </p>
      </div>

      {/* Acordeón */}
      <div className="mt-12 flex flex-col gap-6">
        {faqs.map(({ q, a }, i) => {
          const open = openIndex === i;
          const buttonId = `faq-pregunta-${i}`;
          const panelId = `faq-respuesta-${i}`;

          return (
            <div
              key={q}
              className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_14px_rgba(15,23,42,0.06)] transition-shadow duration-200 [&:hover]:shadow-[0_6px_22px_rgba(15,23,42,0.10)]"
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left sm:px-7"
                >
                  <span className="font-[family-name:var(--font-inter)] text-base font-semibold text-slate-900 sm:text-[17px]">
                    {q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#233a8b] transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              {/* Respuesta: se despliega animando la altura (grid 0fr -> 1fr),
                  separada de la pregunta por una línea fina. */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!open}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-slate-100 px-6 pb-7 pt-5 sm:px-7">
                    <p className="text-[15px] leading-7 text-slate-600">{a}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
