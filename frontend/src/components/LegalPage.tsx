import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";

/**
 * LegalPage: plantilla común de las páginas legales (/privacidad, /terminos).
 *
 * Usa la barra de navegación del sitio y el Footer global (del layout). Muestra
 * "Volver al inicio", el título, la fecha de última actualización y el texto.
 *
 * `LegalSection` da formato a cada apartado numerado del documento.
 */

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteNavbar />
      <article className="mx-auto max-w-3xl px-6 pb-20 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al inicio
        </Link>

        <h1 className="mt-6 font-[family-name:var(--font-inter)] text-3xl font-bold text-[#0e1c4e] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-500">Última actualización: {updated}</p>

        <div className="mt-8 space-y-8 text-[15px] leading-7 text-slate-700">{children}</div>
      </article>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-[family-name:var(--font-inter)] text-lg font-bold text-slate-900">{title}</h2>
      <div className="mt-3 space-y-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">{children}</div>
    </section>
  );
}
