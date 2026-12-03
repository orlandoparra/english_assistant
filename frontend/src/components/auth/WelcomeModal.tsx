"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check } from "lucide-react";

/**
 * WelcomeModal: ventana de bienvenida tras crear una cuenta.
 *
 * Se muestra sobre la página de registro cuando la cuenta ya se creó y la
 * sesión ya está iniciada. Saluda por el nombre, confirma el nivel elegido y
 * ofrece un único botón para entrar al panel.
 *
 * Accesibilidad: usa `role="dialog"` con `aria-modal`, enfoca el botón al
 * abrirse, mantiene el foco dentro (solo hay un elemento enfocable), se cierra
 * con Escape y bloquea el scroll de la página mientras está abierta. Cerrarla,
 * de cualquier forma, lleva al panel: la cuenta ya existe y no tiene sentido
 * volver al formulario.
 */

type WelcomeModalProps = {
  firstName: string;
  level: string;
  onContinue: () => void;
};

export default function WelcomeModal({ firstName, level, onContinue }: WelcomeModalProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus();

    // Bloquear el scroll de la página de fondo mientras la ventana está abierta.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onContinue();
      // Único elemento enfocable: el Tab no debe salir de la ventana.
      if (event.key === "Tab") {
        event.preventDefault();
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onContinue]);

  // Se renderiza directamente en <body> (portal), fuera de la tarjeta del
  // formulario, para que ningún contenedor recorte o desplace la ventana.
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5">
      {/* Fondo oscuro con desenfoque */}
      <div
        aria-hidden="true"
        className="animate-modal-fade absolute inset-0 bg-[#0e1c4e]/55 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        aria-describedby="welcome-desc"
        className="animate-modal-pop relative w-full max-w-md overflow-hidden rounded-3xl bg-white text-center shadow-[0_24px_60px_rgba(14,28,78,0.35)]"
      >
        {/* Cabecera con degradado de marca y check animado */}
        <div className="relative bg-[linear-gradient(135deg,#0e1c4e_0%,#154fb0_60%,#1d6fd6_100%)] px-8 pb-14 pt-10">
          {/* Destellos decorativos */}
          <span aria-hidden="true" className="absolute left-8 top-8 h-2 w-2 rounded-full bg-[#facc15]/80" />
          <span aria-hidden="true" className="absolute right-10 top-12 h-1.5 w-1.5 rounded-full bg-sky-300/80" />
          <span aria-hidden="true" className="absolute bottom-8 left-14 h-1.5 w-1.5 rounded-full bg-sky-300/60" />
          <span aria-hidden="true" className="absolute bottom-10 right-16 h-2 w-2 rounded-full bg-[#facc15]/60" />

          <span className="animate-check-pop relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] ring-8 ring-white/15">
            <Check className="h-10 w-10 text-[#16a34a]" strokeWidth={3} aria-hidden="true" />
          </span>
        </div>

        {/* Contenido */}
        <div className="-mt-6 rounded-t-3xl bg-white px-8 pb-8 pt-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16a34a]">
            Cuenta creada con éxito
          </p>
          <h2
            id="welcome-title"
            className="mt-2 font-[family-name:var(--font-poppins)] text-2xl font-bold text-slate-900"
          >
            ¡Bienvenido, {firstName}!
          </h2>
          <p id="welcome-desc" className="mt-3 text-sm leading-6 text-slate-600">
            Tu cuenta en English Assistant está lista y ya iniciaste sesión. Empieza a aprender a tu
            ritmo desde tu panel.
          </p>

          {/* Nivel elegido */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
            <span className="text-sm text-slate-600">Tu nivel:</span>
            <span className="rounded-full bg-[#1d6fd6] px-2.5 py-0.5 text-sm font-bold text-white">
              {level}
            </span>
          </div>

          <button
            ref={buttonRef}
            type="button"
            onClick={onContinue}
            className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[linear-gradient(180deg,#1d6fd6_0%,#154fb0_55%,#0b3aa0_100%)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/30 ring-1 ring-inset ring-white/20 transition-all hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1d6fd6]/40"
          >
            Ir a mi panel
            <ArrowRight className="h-[18px] w-[18px] text-white" strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
