"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CircleHelp,
  Globe,
  Home,
  Layers,
  Mail,
  Menu,
  SignalHigh,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { primaryButton3D } from "@/lib/buttonStyles";

/**
 * SiteNavbar: barra de navegación del sitio público.
 *
 * Diseño de la referencia en dos partes:
 *  1. Franja superior azul marino con datos de contacto (solo desde tablet).
 *     No es fija: se va al hacer scroll.
 *  2. Barra blanca fija arriba (sticky): logo a la izquierda, enlaces en
 *     mayúsculas pequeñas (el activo con una línea amarilla debajo) y un botón
 *     amarillo con texto azul marino a la derecha.
 *
 * Se usa en la home y en las páginas internas (niveles, legales, login y
 * registro). Los enlaces a secciones apuntan a `/#ancla`, así funcionan tanto
 * desde la home (hace scroll) como desde otra página.
 *
 * - Escritorio (lg+): enlaces centrados y botón "Login" a la derecha.
 * - Móvil y tablet: icono redondo de usuario (lleva a /login) y botón de menú
 *   que despliega los enlaces debajo de la barra. El menú se cierra al elegir
 *   un enlace o con Escape.
 * - Debe renderizarse fuera de cualquier sección (p. ej. en page.tsx), porque
 *   una barra sticky solo queda fija dentro de su contenedor.
 *
 * `active` marca el ítem resaltado; si se omite, ninguno queda activo.
 *
 * Client component: necesita estado para el menú móvil y la sombra al scroll.
 */

export type NavKey = "inicio" | "nosotros" | "niveles" | "elementos" | "preguntas" | "contacto";

const navItems: { key: NavKey; icon: typeof Home; label: string; href: string }[] = [
  { key: "inicio", icon: Home, label: "Inicio", href: "/" },
  { key: "nosotros", icon: Sparkles, label: "¿Por qué nosotros?", href: "/#nosotros" },
  { key: "niveles", icon: SignalHigh, label: "Niveles", href: "/#niveles" },
  { key: "elementos", icon: Layers, label: "4 Elementos", href: "/#elementos" },
  { key: "preguntas", icon: CircleHelp, label: "Preguntas", href: "/#preguntas" },
  { key: "contacto", icon: Mail, label: "Contacto", href: "/#contacto" },
];

/** Mensaje de la franja superior (sin datos de contacto; esos van en el pie de página). */
const TOP_BAR_TEXT = "Plataforma educativa de inglés · Aprende desde A1 hasta C2";

/** Azul marino de la marca (franja superior, textos y logo sobre blanco). */
const NAVY = "#0e1c4e";
/**
 * Amarillo del botón y de los acentos (línea del enlace activo, iconos). El
 * texto del botón va en azul marino: contraste de sobra (más de 9:1). Sobre
 * blanco este amarillo no se usa para texto, porque no se leería.
 */
const AMBER = "#f4b528";

export default function SiteNavbar({
  active,
  scale,
}: {
  active?: NavKey;
  /** Zoom de la barra (p. ej. 0.88 en la home, para igualar el hero). */
  scale?: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  // true cuando la página ya se desplazó: la barra gana sombra para
  // distinguirse del contenido que pasa por debajo.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Histéresis: se activa pasando 16 px y se desactiva bajo 4 px. Con un
    // único umbral, un scroll que oscila en el límite (rebotes del zoom o del
    // modo móvil) cambiaba la sombra una y otra vez y la barra parpadeaba.
    const onScroll = () =>
      setScrolled((prev) => (prev ? window.scrollY > 4 : window.scrollY > 16));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar el menú móvil con la tecla Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const zoomStyle = scale ? { zoom: scale } : undefined;

  return (
    <>
      {/* ===== 1. Franja superior de contacto (todos los tamaños, no fija) ===== */}
      <div className="w-full" style={{ backgroundColor: NAVY, ...zoomStyle }}>
        <p className="mx-auto flex max-w-[1600px] items-center justify-center gap-2 px-3 py-2 text-[11px] font-medium text-white/90 sm:px-8 sm:py-2.5 sm:text-[13px]"><Globe className="h-4 w-4 shrink-0" style={{ color: AMBER }} strokeWidth={2.2} aria-hidden="true" />{TOP_BAR_TEXT}</p>
      </div>

      {/* ===== 2. Barra principal blanca, fija arriba al hacer scroll =====
          z-50 la deja por encima de las secciones; la ventana de bienvenida
          usa z-[100] y queda por encima. */}
      <div
        className={`sticky top-0 z-50 w-full transform-gpu border-b border-slate-200/80 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_20px_rgba(14,28,78,0.12)]" : ""
        }`}
        style={zoomStyle}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center gap-4 px-5 py-4 sm:gap-6 sm:px-8">
          {/* Logo: monograma "EA" + divisor + "ENGLISH ASSISTANT". Mismo logo,
              con la E y el nombre en azul marino para que se vean sobre
              blanco; la pierna izquierda de la A conserva el celeste. */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="English Assistant - Inicio"
            className="flex flex-shrink-0 items-center"
          >
            <svg width="46" height="30" viewBox="0 0 270 160" role="img" aria-label="EA">
              {/* E azul marino */}
              <polygon points="0,0 128,0 109,28 0,28" fill={NAVY} />
              <path
                d="M0,67 L103,67 L84,95 L28,95 L28,130 L128,130 L109,160 L0,160 Z"
                fill={NAVY}
              />
              {/* A: pierna izquierda celeste + pierna derecha azul marino */}
              <polygon points="165,0 200,0 118,160 83,160" fill="#38bdf8" />
              <polygon points="165,0 200,0 265,160 230,160" fill={NAVY} />
            </svg>

            {/* Divisor vertical */}
            <span className="mx-3 h-8 w-px flex-shrink-0 bg-slate-300" aria-hidden="true" />

            {/* Nombre en dos líneas: letter-spacing calibrado para que ambas
                palabras terminen en el mismo ancho (ENGLISH 7 letras vs
                ASSISTANT 9 letras). */}
            <span className="flex flex-col leading-tight" style={{ color: NAVY }}>
              <span className="text-sm font-extrabold tracking-[0.3em]">ENGLISH</span>
              <span className="text-sm font-extrabold tracking-[0.09em]">ASSISTANT</span>
            </span>
          </Link>

          {/* Links centrados (solo escritorio): mayúsculas pequeñas en azul
              marino. Al pasar el mouse el texto pasa a azul (#2563eb) y una
              línea del mismo azul se dibuja de izquierda a derecha bajo toda
              la palabra, poco a poco (0,35 s). El enlace activo queda con el
              texto azul y la línea completa. */}
          <ul className="mx-auto hidden items-center gap-8 lg:flex">
            {navItems.map(({ key, label, href }) => {
              const isActive = key === active;
              return (
                <li key={key}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative block py-2 text-[13px] font-bold uppercase tracking-[0.08em] transition-colors duration-300 hover:text-[#2563eb] ${
                      isActive ? "text-[#2563eb]" : "text-[#0e1c4e]"
                    }`}
                  >
                    {label}
                    {/* Línea azul bajo toda la palabra: crece desde la
                        izquierda (scale-x de 0 a 1). */}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-[3px] w-full origin-left rounded-full bg-[#2563eb] transition-transform duration-[350ms] ease-out motion-reduce:transition-none ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Botón "Login" (solo escritorio): mismo azul y diseño 3D que
              "Comenzar Ahora" (primaryButton3D). `max-lg:hidden` lo oculta en
              móvil y tablet sin chocar con el `inline-flex` del estilo. */}
          <Link
            href="/login"
            className={`${primaryButton3D} flex-shrink-0 gap-2 px-6 py-3 text-[13px] uppercase tracking-[0.08em] max-lg:hidden`}
          >
            <User className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
            Login
          </Link>

          {/* Icono de usuario (móvil y tablet), en lugar del botón "Login":
              círculo amarillo con la silueta azul marino, a juego con el botón
              de escritorio. */}
          <Link
            href="/login"
            onClick={closeMenu}
            aria-label="Iniciar sesión"
            title="Iniciar sesión"
            className="ml-auto flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#38bdf8_0%,#1d6fd6_55%,#154fb0_100%)] text-white shadow-[0_5px_12px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] ring-2 ring-white transition-transform duration-200 [&:hover]:scale-105 active:scale-95 lg:hidden"
          >
            <User className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
          </Link>

          {/* Botón de menú (móvil y tablet) */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="mr-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-[#0e1c4e] ring-1 ring-inset ring-[#0e1c4e]/30 transition-colors [&:hover]:bg-[#0e1c4e]/5 active:bg-[#0e1c4e]/10 sm:mr-3 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Menú móvil desplegable: empuja el contenido hacia abajo */}
        <div
          id="menu-movil"
          hidden={!menuOpen}
          className="border-t border-white/10 bg-[#0e1c4e] px-5 pb-6 pt-3 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map(({ key, icon: Icon, label, href }) => {
              const isActive = key === active;
              return (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-white/10 text-white ring-1 ring-inset ring-[#facc15]/60"
                        : "text-white/85 [&:hover]:bg-white/5 [&:hover]:text-[#facc15] active:bg-white/10"
                    }`}
                  >
                    <Icon className="h-5 w-5 text-[#38bdf8]" strokeWidth={2.2} aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}







