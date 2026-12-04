"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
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
 * Avance automático: cada 2,5 s pasa a la siguiente tarjeta. Al llegar a la
 * última regresa del mismo modo, tarjeta por tarjeta, hasta la primera, y
 * vuelve a avanzar (ida y vuelta). Se pausa con el mouse o el foco del teclado
 * encima, solo corre mientras el carrusel se ve en pantalla, y se detiene del
 * todo en cuanto el visitante usa las flechas o desliza con el dedo. No corre
 * si el sistema tiene desactivadas las animaciones.
 *
 * Client component: necesita estado para las flechas.
 */

/**
 * Estilo común de las tarjetas del carrusel (prueba de nivel y niveles).
 * `group` permite que la foto reaccione cuando el mouse pasa por la tarjeta.
 */
const cardClass =
  "group flex shrink-0 basis-full snap-start flex-col rounded-xl border border-transparent bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.08)] transition-shadow duration-200 sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)] [&:hover]:border-slate-200 [&:hover]:shadow-[0_0_2px_rgba(15,23,42,0.35),0_3px_8px_rgba(15,23,42,0.22)] active:border-slate-200 active:shadow-[0_0_2px_rgba(15,23,42,0.35),0_3px_8px_rgba(15,23,42,0.22)]";

/** Tiempo que se muestra cada tarjeta antes de pasar a la siguiente. */
const AUTOPLAY_MS = 2500;

/**
 * Zoom suave de la foto al pasar el mouse por la tarjeta (5 %, en 0,5 s). El
 * contenedor de la foto tiene `overflow-hidden` y bordes redondeados, así la
 * foto crece por dentro sin salirse ni deformar la tarjeta. Se usa
 * `group-[&:hover]:` para que también se vea en la vista móvil de F12. Quien
 * tenga desactivadas las animaciones en su sistema no verá el movimiento.
 */
const imageZoomClass =
  "object-cover transition-transform duration-500 ease-out group-[&:hover]:scale-105 motion-reduce:transition-none motion-reduce:group-[&:hover]:scale-100";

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

  // --- Avance automático -------------------------------------------------
  // Pausa mientras el mouse o el foco del teclado están sobre el carrusel.
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  // Se detiene del todo cuando el visitante usa las flechas o desliza: a
  // partir de ahí controla él el carrusel.
  const [userTookControl, setUserTookControl] = useState(false);
  // Solo avanza mientras el carrusel se ve en pantalla.
  const [visible, setVisible] = useState(false);
  // Respeta a quien tiene desactivadas las animaciones en su sistema.
  const [reducedMotion, setReducedMotion] = useState(false);

  // Con Cache Components, Next conserva la página oculta (Activity) al navegar
  // en lugar de desmontarla, así que el estado sobrevive. Al ocultarse la
  // página se reinicia la pausa: si el visitante entra a un nivel y vuelve, el
  // carrusel retoma el avance automático. (Patrón de la guía de Next:
  // node_modules/next/dist/docs/01-app/02-guides/migrating-to-cache-components.md)
  useLayoutEffect(() => {
    return () => {
      setUserTookControl(false);
      setHovering(false);
      setFocused(false);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const autoplay = visible && !hovering && !focused && !userTookControl && !reducedMotion;

  // Sentido del avance: 1 hacia la derecha, -1 de regreso. Se guarda en una
  // ref para que cambiar de sentido no reinicie el temporizador.
  const directionRef = useRef<1 | -1>(1);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const atLast = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const atFirst = track.scrollLeft <= 2;
      // Ida y vuelta: al llegar a un extremo cambia de sentido y sigue
      // tarjeta por tarjeta, con el mismo movimiento (sin saltar al inicio).
      if (atLast) directionRef.current = -1;
      else if (atFirst) directionRef.current = 1;
      track.scrollBy({ left: directionRef.current * step(), behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay, step]);

  const scrollByCards = (direction: 1 | -1) => {
    setUserTookControl(true);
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
    setUserTookControl(true);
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
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            // Solo deja de estar enfocado si el foco sale del carrusel.
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
          // Deslizar con el dedo o la rueda del mouse: el visitante toma el
          // control y el avance automático se detiene.
          onTouchStart={() => setUserTookControl(true)}
          onWheel={(event) => {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setUserTookControl(true);
          }}
          className="flex min-w-0 flex-1 snap-x snap-mandatory scroll-px-2 gap-6 overflow-x-auto scroll-smooth px-2 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Niveles de inglés"
          aria-live={autoplay ? "off" : "polite"}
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
                    className={imageZoomClass}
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
                className={imageZoomClass}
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

      {/* Controles bajo el carrusel. En móvil: flechas a los lados y el botón
          de pausa en el centro. Desde tablet: solo el botón de pausa (las
          flechas ya están a los lados del carrusel). */}
      <div className="mt-6 flex items-center justify-center gap-8">
        <ArrowButton
          direction="prev"
          disabled={atStart}
          onClick={() => scrollByCards(-1)}
          className="flex sm:hidden"
        />

        {/* Pausar / reanudar el avance automático (pauta WCAG 2.2.2: todo lo
            que se mueve solo debe poder detenerse). Se oculta si el sistema
            tiene desactivadas las animaciones, porque entonces no avanza. */}
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setUserTookControl((stopped) => !stopped)}
            aria-label={userTookControl ? "Reanudar el avance automático" : "Pausar el avance automático"}
            aria-pressed={userTookControl}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#0e1c4e] ring-1 ring-inset ring-slate-200 transition-colors hover:bg-slate-50"
          >
            {userTookControl ? (
              <Play className="h-4 w-4 text-[#1d6fd6]" fill="currentColor" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4 text-[#1d6fd6]" fill="currentColor" aria-hidden="true" />
            )}
            {userTookControl ? "Reanudar" : "Pausar"}
          </button>
        )}

        <ArrowButton
          direction="next"
          disabled={atEnd}
          onClick={() => scrollByCards(1)}
          className="flex sm:hidden"
        />
      </div>
    </section>
  );
}
