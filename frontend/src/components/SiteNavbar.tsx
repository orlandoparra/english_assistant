"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
 * - Móvil y tablet: botón de menú (hamburguesa) que despliega los enlaces
 *   debajo de la barra. El menú se cierra al elegir un enlace o con Escape.
 *   En pantallas muy pequeñas "Login" pasa al menú para que la barra no se
 *   desborde.
 *
 * `active` marca el ítem resaltado; si se omite, ninguno queda activo.
 *
 * Client component: necesita estado para abrir y cerrar el menú móvil.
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

/** Estilo del botón "Login" (blanco 3D con texto azul). */
const loginClass =
  "inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#eef2fb_100%)] px-6 py-3 text-[15px] font-semibold text-[#1d54d8] shadow-[0_4px_14px_rgba(14,28,78,0.25),inset_0_1px_0_#ffffff] ring-1 ring-inset ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(14,28,78,0.35),inset_0_1px_0_#ffffff]";

export default function SiteNavbar({ active }: { active?: NavKey }) {
  const [menuOpen, setMenuOpen] = useState(false);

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
    <div className="relative w-full bg-[#0e1c4e]">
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

        {/* Links centrados (solo escritorio) */}
        <ul className="mx-auto hidden items-center gap-8 lg:flex">
          {navItems.map(({ key, icon: Icon, label, href }) => (
            <li key={key}>
              <Link
                href={href}
                aria-current={key === active ? "page" : undefined}
                className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                  key === active
                    ? // Ítem activo: pastilla sutil con aro amarillo tenue
                      "bg-white/10 text-white ring-1 ring-inset ring-[#facc15]/60"
                    : "text-white/85 hover:bg-white/5 hover:text-[#facc15]"
                }`}
              >
                <Icon className="h-[18px] w-[18px] text-sky-300" strokeWidth={2.2} aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón "Login" en la barra (oculto en pantallas muy pequeñas,
            donde va dentro del menú) */}
        <Link href="/login" className={`ml-auto hidden sm:inline-flex lg:ml-0 ${loginClass}`}>
          <User className="h-[18px] w-[18px] text-[#1d54d8]" strokeWidth={2.6} aria-hidden="true" />
          Login
        </Link>

        {/* Botón de menú (móvil y tablet) */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="ml-auto flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 sm:ml-0 lg:hidden"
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

        {/* "Login" dentro del menú en pantallas muy pequeñas */}
        <Link href="/login" onClick={closeMenu} className={`mt-4 flex w-full sm:hidden ${loginClass}`}>
          <User className="h-[18px] w-[18px] text-[#1d54d8]" strokeWidth={2.6} aria-hidden="true" />
          Login
        </Link>
      </div>
    </div>
  );
}
