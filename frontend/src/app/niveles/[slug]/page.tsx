import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";
import { getLevel, levels } from "@/lib/levels";

/**
 * Página de detalle de un nivel: /niveles/a1, /niveles/b2...
 *
 * Usa la misma barra de navegación de la home (SiteNavbar); el Footer viene
 * del layout global. Muestra un enlace para volver al inicio, la imagen del
 * nivel, su descripción, todos sus temas agrupados por habilidad y un botón
 * para registrarse.
 *
 * Estructura pensada para Cache Components + Partial Prefetching (ver
 * node_modules/next/dist/docs/01-app/02-guides/adopting-partial-prefetching.md):
 * la barra y el enlace "Volver" no dependen de la URL y forman el App Shell
 * compartido. Lo que depende del nivel (lee `params`) va en <LevelContent>,
 * dentro de <Suspense>. Así se evita el aviso de desarrollo "URL data outside
 * of Suspense".
 *
 * Las 6 páginas se generan al compilar con generateStaticParams. Un código que
 * no existe (p. ej. /niveles/z9) devuelve 404 mediante notFound(). No se usa
 * `dynamicParams = false` porque no es compatible con Cache Components.
 */

export function generateStaticParams() {
  return levels.map((level) => ({ slug: level.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/niveles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const level = getLevel(slug);
  if (!level) return {};
  return {
    title: `Nivel ${level.code} ${level.name} | English Assistant`,
    description: level.desc,
  };
}

export default function LevelPage({ params }: PageProps<"/niveles/[slug]">) {
  return (
    <>
      <SiteNavbar active="niveles" />

      <article className="mx-auto max-w-3xl px-6 pb-20 pt-8">
        {/* Volver a la página principal */}
        <Link
          href="/#niveles"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al inicio
        </Link>

        {/* Contenido del nivel: depende de la URL, por eso va en Suspense */}
        <Suspense fallback={<LevelSkeleton />}>
          <LevelContent params={params} />
        </Suspense>
      </article>
    </>
  );
}

/** Contenido propio de cada nivel. Lee `params` dentro del Suspense. */
async function LevelContent({ params }: Pick<PageProps<"/niveles/[slug]">, "params">) {
  const { slug } = await params;
  const level = getLevel(slug);
  if (!level) notFound();

  return (
    <>
      {/* Imagen del nivel (o cabecera de color si aún no hay foto) */}
      <div className="relative mx-auto mt-6 aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-sm">
        {level.image ? (
          <Image
            src={level.image}
            alt={`Estudiante en el nivel ${level.code} ${level.name}`}
            fill
            priority
            sizes="(min-width: 768px) 448px, 100vw"
            className="object-cover"
            style={{ objectPosition: level.imagePosition ?? "center" }}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#1d4ed8] to-[#0e1c4e]">
            <span className="font-[family-name:var(--font-jakarta)] text-7xl font-extrabold text-white">
              {level.code}
            </span>
          </div>
        )}
      </div>

      {/* Título y descripción */}
      <span className="mt-8 inline-block rounded-full bg-[#e8f0fe] px-3 py-1 text-xs font-semibold text-[#2563eb]">
        {level.block}
      </span>
      <h1 className="mt-3 font-[family-name:var(--font-inter)] text-3xl font-bold text-[#0e1c4e] sm:text-4xl">
        Nivel {level.code} · {level.name}
      </h1>
      <p className="mt-4 text-base leading-7 text-slate-600">{level.desc}</p>

      {/* Temas del nivel, agrupados por habilidad */}
      <h2 className="mt-10 font-[family-name:var(--font-inter)] text-xl font-bold text-slate-900">
        Temas del nivel
      </h2>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        {level.topics.map((group) => (
          <section key={group.title} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-[family-name:var(--font-inter)] text-base font-semibold text-[#0d3e92]">
              {group.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1d6fd6]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Llamada a la acción */}
      <div className="mt-12 flex justify-center">
        <Link
          href="/register"
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-[linear-gradient(180deg,#1d6fd6_0%,#154fb0_55%,#0b3aa0_100%)] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-700/30 ring-1 ring-inset ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
        >
          Comenzar ahora
          <ArrowRight className="h-[18px] w-[18px] text-white" strokeWidth={2.4} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

/** Esqueleto que se ve un instante mientras carga el contenido del nivel. */
function LevelSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="mx-auto mt-6 aspect-[4/3] w-full max-w-md rounded-2xl bg-slate-200" />
      <div className="mt-8 h-5 w-28 rounded-full bg-slate-200" />
      <div className="mt-4 h-9 w-2/3 rounded-lg bg-slate-200" />
      <div className="mt-4 h-4 w-full rounded bg-slate-200" />
      <div className="mt-2 h-4 w-5/6 rounded bg-slate-200" />
    </div>
  );
}
