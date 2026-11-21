import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

/**
 * MissionSection: sección "Misión / Bienvenida".
 *
 * Escritorio (md+): dos columnas. La imagen ocupa la columna izquierda (ambas
 * filas con `md:row-span-2`); a la derecha, el encabezado arriba y los párrafos
 * + botón abajo.
 *
 * Móvil: una sola columna apilada. El orden visual se controla con utilidades
 * `order-*` (sin duplicar contenido) para que quede:
 *   Título  ->  Imagen  ->  Párrafos  ->  Botón
 * En `md:` se restablece el orden al flujo natural del grid.
 */
export default function MissionSection() {
  return (
    <section id="mision" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-2 md:gap-y-8">
        {/* 1. Encabezado: antetítulo + título (móvil: order-1) */}
        <div className="order-1 md:order-none md:self-end">
          {/* Antetítulo (eyebrow): misma pastilla del badge del hero (fondo
              celeste suave, destello dorado y texto azul). */}
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
            <Sparkles
              className="h-4 w-4"
              style={{ color: "#f5b301", fill: "#f5b301" }}
              strokeWidth={2.4}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-[#2563eb]">Nuestra Misión</span>
          </p>

          <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-slate-600 sm:text-4xl">
            Bienvenido a English Assistant
          </h2>
        </div>

        {/*
          2. Imagen (móvil: order-2). En escritorio ocupa la columna izquierda a
          lo alto de ambas filas (`md:row-span-2`).
          Cuadro completo: la figura queda contenida dentro del marco
          (`overflow-hidden`). El fondo replica el de la imagen de referencia:
          un degradado muy suave de blanco a rojo pálido hacia la derecha.
        */}
        <div className="relative order-2 overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#f7f1f1_0%,#f6e4e4_60%,#efc9c9_100%)] shadow-sm md:order-first md:row-span-2">
          <div className="relative h-[22rem] w-full sm:h-[450px]">
            <Image
              src="/images/mision.png"
              alt="Estudiante de English Assistant con un libro"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>

        {/* 3. Cuerpo: párrafos + botón (móvil: order-3) */}
        <div className="order-3 md:order-none md:self-start">
          <div className="space-y-4 text-pretty text-base leading-7 text-slate-900">
            <p>
              Somos un complemento para tu formación: un apoyo para estudiantes
              de universidades e&nbsp;institutos que quieren reforzar su inglés
              con&nbsp;un&nbsp;método práctico y personalizado, adaptado a tu
              ritmo.
            </p>
            <p>
              Diseñamos una ruta clara de A1 a C2 que integra vocabulario,
              gramática, pronunciación y comprensión, para que avances paso a
              paso y a tu propio ritmo.
            </p>
            <p>
              Porque dominar el inglés abre nuevas oportunidades académicas y
              profesionales. Ese impacto es lo que nos mueve.
            </p>
          </div>

          <Link
            href="#cursos"
            className="mt-8 inline-flex w-[94%] items-center justify-center gap-3 rounded-xl bg-[linear-gradient(180deg,#2b64e0_0%,#1d54d8_55%,#1a4cc4_100%)] px-7 py-3.5 text-base font-extrabold text-white ring-1 ring-inset ring-white/25 shadow-[0_4px_10px_-4px_rgba(29,84,216,0.28),0_1px_3px_rgba(14,28,78,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,#3b74ea_0%,#2660e0_55%,#1f54cf_100%)] hover:shadow-[0_6px_14px_-4px_rgba(29,84,216,0.32),0_1px_4px_rgba(14,28,78,0.18)] active:translate-y-0 active:shadow-[0_2px_6px_-2px_rgba(29,84,216,0.3)] sm:w-auto sm:justify-start"
          >
            Conoce nuestros cursos
            <ArrowRight
              className="h-[22px] w-[22px] text-[#A7D796]"
              strokeWidth={3.2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
