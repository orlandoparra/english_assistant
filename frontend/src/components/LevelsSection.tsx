"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { levels } from "@/lib/levels";

/**
 * LevelsSection: sección "Niveles de Inglés" (ruta de aprendizaje A1–C2).
 *
 * Carrusel de tarjetas tipo artículo: foto arriba, código y nombre del nivel,
 * descripción y un botón ancho al pie. Se mueve con las flechas o deslizando
 * con el dedo (scroll-snap nativo). Visibles a la vez: 1 en móvil, 2 en
 * tablet y 3 en escritorio.
 *
 * Los datos vienen de src/lib/levels.ts (compartidos con la página de cada
 * nivel). Las imágenes viven en public/images/levels/; un nivel sin `image`
 * muestra una cabecera de color hasta que se añada su foto.
 *
 * "Ver nivel" lleva a /niveles/[slug], la página con todos los temas.
 *
 * Client component: necesita estado para las flechas.
 */

/** Estilo común de las tarjetas del carrusel (prueba de nivel y niveles). */
const cardClass =
  "flex shrink-0 basis-full snap-start flex-col rounded-xl border border-transparent bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.08)] transition-shadow duration-200 sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)] [&:hover]:border-slate-200 [&:hover]:shadow-[0_0_2px_rgba(15,23,42,0.35),0_3px_8px_rgba(15,23,42,0.22)] active:border-slate-200 active:shadow-[0_0_2px_rgba(15,23,42,0.35),0_3px_8px_rgba(15,23,42,0.22)]";

/**
 * Botón circular de flecha del carrusel, con el mismo estilo que el icono de
 * usuario de la barra móvil: círculo con degradado celeste → azul, borde
 * blanco, brillo arriba y una sombra que lo hace sobresalir. `className`
 * decide dónde se ve (a los lados o debajo del carrusel).
 */
function ArrowButton({
  direction,
  disabled,
  onClick,
  className = "",
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
  className?: string;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Nivel anterior" : "Nivel siguiente"}
      className={`h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#38bdf8_0%,#1d6fd6_55%,#154fb0_100%)] text-white shadow-[0_5px_12px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] ring-2 ring-white transition-transform duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 ${className}`}
    >
      <Icon className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
    </button>
  );
}

export default function LevelsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  /** Distancia entre el inicio de una tarjeta y la siguiente (ancho + gap). */
  const step = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!first || !second) return 1;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  /** Deshabilita la flecha correspondiente al llegar al inicio o al final. */
  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollByCards = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * step(), behavior: "smooth" });
  };

  /**
   * Enlace "prueba gratuita" del encabezado: baja hasta el carrusel y lo
   * desplaza hasta la última tarjeta (la de la prueba). Se usa JavaScript
   * porque un ancla normal (#) no mueve un carrusel horizontal.
   */
  const goToTest = () => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollIntoView({ behavior: "smooth", block: "center" });
    track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
  };

  return (
    <section id="niveles" className="mx-auto max-w-[1180px] px-6 py-16 md:py-20">
      {/* Encabezado */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
          <Sparkles
            className="h-4 w-4"
            style={{ color: "#facc15", fill: "#facc15" }}
            strokeWidth={2.4}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold text-[#2563eb]">Tu ruta de aprendizaje</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-inter)] text-3xl font-bold leading-tight text-slate-600 sm:text-4xl">
          Niveles de Inglés
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-[family-name:var(--font-inter)] text-base leading-7 text-slate-600">
          Seis niveles del Marco Común Europeo (MCER), de tus primeras frases a
          un dominio total del idioma. Elige el tuyo.
        </p>
        <p className="mx-auto mt-2 max-w-xl font-[family-name:var(--font-inter)] text-base leading-7 text-slate-600">
          ¿No sabes por dónde empezar? Presenta nuestra{" "}
          <a
            href="#prueba-nivel"
            onClick={(event) => {
              event.preventDefault();
              goToTest();
            }}
            className="font-semibold text-[#1d54d8] underline decoration-[#1d54d8]/40 underline-offset-4 transition-colors hover:text-[#0d3e92] hover:decoration-[#0d3e92]"
          >
            prueba gratuita
          </a>{" "}
          y descubre tu nivel.
        </p>
      </div>

      {/* Carrusel. Flechas a los lados desde tablet; en móvil van debajo,
          centradas, para no restarle ancho a la tarjeta visible. */}
      <div className="mt-12 flex items-center gap-4">
        <ArrowButton
          direction="prev"
          disabled={atStart}
          onClick={() => scrollByCards(-1)}
          className="hidden sm:flex"
        />

        <div
          ref={trackRef}
          onScroll={update}
          className="flex min-w-0 flex-1 snap-x snap-mandatory scroll-px-2 gap-6 overflow-x-auto scroll-smooth px-2 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Niveles de inglés"
        >
          {levels.map(({ slug, code, name, desc, image, imagePosition }) => (
            <article key={code} className={cardClass}>
              {/* Foto (o cabecera de color mientras falte la imagen) */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                {image ? (
                  <Image
                    src={image}
                    alt={`Estudiante en el nivel ${code} ${name}`}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: imagePosition ?? "center" }}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#1d4ed8] to-[#0e1c4e]">
                    <span className="font-[family-name:var(--font-jakarta)] text-6xl font-extrabold text-white">
                      {code}
                    </span>
                  </div>
                )}
              </div>

              {/* Contenido */}
              {/* Altura mínima: deja un espacio amplio entre la descripción y
                  el botón, como en la referencia. */}
              <div className="flex min-h-[15rem] flex-1 flex-col px-1 pt-5">
                <h3 className="font-[family-name:var(--font-inter)] text-xl font-semibold leading-snug text-slate-900">
                  {code} · {name}
                </h3>
                <p className="mb-6 mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{desc}</p>

                {/* Botón ancho al pie (mt-auto lo alinea abajo en todas las
                    tarjetas). Lleva a la página del nivel. */}
                <Link
                  href={`/niveles/${slug}`}
                  className="mt-auto w-full rounded-lg bg-[#1d6fd6] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0d3e92]"
                >
                  Ver nivel
                </Link>
              </div>
            </article>
          ))}

          {/* Última tarjeta: prueba de nivel gratuita. Va al final para que se
              lea como una opción para quien no sabe su nivel, no como un paso
              obligatorio. El párrafo del encabezado ya la anuncia y enlaza aquí. */}
          <article id="prueba-nivel" className={cardClass}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/levels/assessment.jpg"
                alt="Persona realizando la prueba de nivel de inglés"
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex min-h-[15rem] flex-1 flex-col px-1 pt-5">
              <h3 className="font-[family-name:var(--font-inter)] text-xl font-semibold leading-snug text-slate-900">
                Descubre tu nivel
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Realiza nuestra prueba gratuita de 5 minutos y encuentra el nivel
                perfecto para ti. Sin presión, sin registro previo. Solo responde
                y te decimos exactamente dónde empezar.
              </p>

              {/* Datos de la prueba */}
              <p className="mb-6 mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-700">
                <span>⏱ 5 min</span>
                <span aria-hidden="true" className="text-slate-300">•</span>
                <span>📝 20 preguntas</span>
                <span aria-hidden="true" className="text-slate-300">•</span>
                <span>★ Gratis</span>
              </p>

              {/* Acción pendiente de definir (aún no existe la prueba). */}
              <button
                type="button"
                className="mt-auto w-full rounded-lg bg-[#1d6fd6] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0d3e92]"
              >
                Comenzar prueba
              </button>
            </div>
          </article>
        </div>

        <ArrowButton
          direction="next"
          disabled={atEnd}
          onClick={() => scrollByCards(1)}
          className="hidden sm:flex"
        />
      </div>

      {/* Flechas en móvil: debajo del carrusel, centradas */}
      <div className="mt-6 flex justify-center gap-16 sm:hidden">
        <ArrowButton
          direction="prev"
          disabled={atStart}
          onClick={() => scrollByCards(-1)}
          className="flex"
        />
        <ArrowButton
          direction="next"
          disabled={atEnd}
          onClick={() => scrollByCards(1)}
          className="flex"
        />
      </div>
    </section>
  );
}
