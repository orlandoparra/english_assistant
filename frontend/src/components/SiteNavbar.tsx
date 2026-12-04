"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import {
  CircleHelp,
  Home,
  Layers,
  Mail,
  Menu,
  SignalHigh,
  Sparkles,
  User,
  X,
} from "lucide-react";

/**
 * SiteNavbar: barra de navegación azul marino del sitio público.
 *
 * Se usa en el hero de la home (HeroV2) y en las páginas internas, como la de
 * cada nivel. Los enlaces a secciones apuntan a `/#ancla`, así funcionan tanto
 * desde la home (hace scroll) como desde otra página (vuelve a la home y baja
 * a esa sección).
 *
 * - Escritorio (lg+): enlaces centrados y botón "Login" a la derecha.
 * - Móvil y tablet: un icono redondo de usuario (lleva a /login) en lugar del
 *   botón "Login", y un botón de menú (hamburguesa) que despliega los enlaces
 *   debajo de la barra. El menú se cierra al elegir un enlace o con Escape.
 *
 * - Fija arriba al hacer scroll (sticky) en todas las páginas, con una sombra
 *   que aparece al desplazarse. Debe renderizarse fuera de cualquier sección
 *   (p. ej. directamente en page.tsx), porque una barra sticky solo queda fija
 *   dentro de su contenedor.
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

/**
 * Estilo del botón "Login" (blanco 3D con texto azul).
 * No incluye `display` (inline-flex): si lo incluyera, anularía el `hidden`
 * que oculta el botón en celular y tablet, y el botón seguiría visible.
 */
const loginClass =
  "flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#eef2fb_100%)] px-6 py-3 text-[15px] font-semibold text-[#1d54d8] shadow-[0_4px_14px_rgba(14,28,78,0.25),inset_0_1px_0_#ffffff] ring-1 ring-inset ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(14,28,78,0.35),inset_0_1px_0_#ffffff]";

export default function SiteNavbar({
  active,
  scale,
}: {
  active?: NavKey;
  /** Zoom de la barra (p. ej. 0.88 en la home, para igualar el hero). */
  scale?: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  // Id único para el degradado del icono de usuario (evita choques de ids).
  const gradientId = `user-grad-${useId().replace(/:/g, "")}`;
  // true cuando la página ya se desplazó: la barra gana sombra para
  // distinguirse del contenido que pasa por debajo.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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

  return (
    // Fija arriba al hacer scroll (sticky). z-50 la deja por encima de las
    // secciones; la ventana de bienvenida usa z-[100] y queda por encima.
    <div
      className={`sticky top-0 z-50 w-full bg-[#0e1c4e] transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_20px_rgba(14,28,78,0.35)]" : ""
      }`}
      style={scale ? { zoom: scale } : undefined}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center gap-4 px-5 py-4 sm:gap-6 sm:px-8">
        {/* Logo: monograma "EA" + divisor + "ENGLISH ASSISTANT" */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="English Assistant - Inicio"
          className="flex flex-shrink-0 items-center"
        >
          <svg width="46" height="30" viewBox="0 0 270 160" role="img" aria-label="EA">
            {/* E blanca */}
            <polygon points="0,0 128,0 109,28 0,28" fill="#ffffff" />
            <path
              d="M0,67 L103,67 L84,95 L28,95 L28,130 L128,130 L109,160 L0,160 Z"
              fill="#ffffff"
            />
            {/* A: pierna izquierda celeste + pierna derecha blanca */}
            <polygon points="165,0 200,0 118,160 83,160" fill="#7dd3fc" />
            <polygon points="165,0 200,0 265,160 230,160" fill="#ffffff" />
          </svg>

          {/* Divisor vertical */}
          <span className="mx-3 h-8 w-px flex-shrink-0 bg-white/30" aria-hidden="true" />

          {/* Nombre en dos líneas: letter-spacing calibrado para que ambas
              palabras terminen en el mismo ancho (ENGLISH 7 letras vs
              ASSISTANT 9 letras). */}
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold tracking-[0.3em] text-white">ENGLISH</span>
            <span className="text-sm font-extrabold tracking-[0.09em] text-white">ASSISTANT</span>
          </span>
        </Link>

        {/* Links centrados (solo escritorio). Sin iconos: la franja azul del
            hero ya lleva iconos, y repetirlos aquí recargaba la vista. Los
            iconos se mantienen en el menú móvil, donde ayudan a ubicar cada
            opción en una lista vertical. */}
        <ul className="mx-auto hidden items-center gap-6 lg:flex">
          {navItems.map(({ key, label, href }) => (
            <li key={key}>
              <Link
                href={href}
                aria-current={key === active ? "page" : undefined}
                className={`relative flex items-center rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                  key === active
                    ? // Ítem activo: pastilla sutil con aro amarillo tenue
                      "bg-white/10 text-white ring-1 ring-inset ring-[#facc15]/60"
                    : "text-white/85 hover:bg-white/5 hover:text-[#facc15]"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón "Login" (solo escritorio) */}
        <Link href="/login" className={`hidden lg:inline-flex ${loginClass}`}>
          <User className="h-[18px] w-[18px] text-[#1d54d8]" strokeWidth={2.6} aria-hidden="true" />
          Login
        </Link>

        {/* Icono de usuario (móvil y tablet), en lugar del botón "Login":
            círculo con degradado de la marca, borde blanco y una sombra que
            lo hace sobresalir, con la silueta blanca de usuario dentro. Sin
            la "colita" de burbuja, para no confundirse con WhatsApp. */}
        <Link
          href="/login"
          onClick={closeMenu}
          aria-label="Iniciar sesión"
          title="Iniciar sesión"
          className="ml-auto flex h-10 w-10 flex-shrink-0 items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 lg:hidden"
        >
          <svg
            viewBox="0 0 40 40"
            className="h-9 w-9 drop-shadow-[0_4px_5px_rgba(0,0,0,0.5)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#1d6fd6" />
                <stop offset="100%" stopColor="#154fb0" />
              </linearGradient>
            </defs>
            {/* Borde blanco */}
            <circle cx="20" cy="20" r="18.5" fill="#ffffff" />
            {/* Relleno de color */}
            <circle cx="20" cy="20" r="15.8" fill={`url(#${gradientId})`} />
            {/* Silueta de usuario */}
            <circle cx="20" cy="15.6" r="4.6" fill="#ffffff" />
            <path
              d="M11.6 28c0-4.1 3.8-7 8.4-7s8.4 2.9 8.4 7v.5a.9.9 0 0 1-.9.9H12.5a.9.9 0 0 1-.9-.9z"
              fill="#ffffff"
            />
          </svg>
        </Link>

        {/* Botón de menú (móvil y tablet) */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="mr-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 sm:mr-3 lg:hidden"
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
        className="border-t border-white/10 px-5 pb-6 pt-2 sm:px-8 lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navItems.map(({ key, icon: Icon, label, href }) => (
            <li key={key}>
              <Link
                href={href}
                onClick={closeMenu}
                aria-current={key === active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  key === active
                    ? "bg-white/10 text-white ring-1 ring-inset ring-[#facc15]/60"
                    : "text-white/85 hover:bg-white/5 hover:text-[#facc15]"
                }`}
              >
                <Icon className="h-5 w-5 text-sky-300" strokeWidth={2.2} aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
