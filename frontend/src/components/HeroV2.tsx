import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CircleHelp,
  Globe,
  Headphones,
  Home,
  Layers,
  Mail,
  Mic,
  Play,
  SignalHigh,
  Sparkles,
  TrendingUp,
  User,
} from "lucide-react";

/**
 * HeroV2: versión alternativa del encabezado de la home, idéntica a la imagen
 * de referencia "Tu viaje al inglés empieza aquí". Se muestra DEBAJO del hero
 * actual para comparar ambas propuestas sin eliminar la original.
 *
 * Estructura (de arriba a abajo):
 *  1. Navbar plana azul marino a todo lo ancho: monograma "EA" + "ENGLISH
 *     ASSISTANT", links centrados (Home activo con subrayado amarillo) y
 *     botón amarillo "Get Started".
 *  2. Hero claro: a la izquierda badge con guion amarillo + "YOUR ENGLISH
 *     JOURNEY STARTS HERE", titular "Learn English. / Unlock Your World.",
 *     párrafo y dos botones ("Explore Courses" azul y "Discover More" con
 *     icono de play). A la derecha, foto de la estudiante que se funde con el
 *     fondo claro mediante una máscara de desvanecido.
 *  3. Franja azul marino con 4 habilidades (Listening, Speaking, Grammar,
 *     Vocabulary): icono amarillo, etiqueta blanca en negrita, subtítulo
 *     claro y separadores verticales.
 */

// Paleta de la referencia
const NAVY = "#0e1c4e"; // navbar, franja inferior y textos marinos
const BLUE = "#0d3e92"; // titular destacado y botón primario (azul de la referencia)

const navItems = [
  { icon: Home, label: "Inicio", href: "/", active: true },
  { icon: Sparkles, label: "¿Por qué nosotros?", href: "#nosotros" },
  { icon: SignalHigh, label: "Niveles", href: "#niveles" },
  { icon: Layers, label: "4 Elementos", href: "#elementos" },
  { icon: CircleHelp, label: "Preguntas", href: "#preguntas" },
  { icon: Mail, label: "Contacto", href: "#contacto" },
];

const stripItems = [
  { icon: Headphones, label: "Listening", sub: "Entrena tu oído" },
  { icon: Mic, label: "Speaking", sub: "Gana confianza" },
  { icon: BookOpen, label: "Grammar", sub: "Aprende lo básico" },
  { icon: Globe, label: "Vocabulary", sub: "Amplía tu mundo" },
];

export default function HeroV2() {
  return (
    <section className="relative w-full" style={{ zoom: 0.88 }} aria-label="English Assistant - propuesta B">
      {/* ============ 1. NAVBAR (plana, azul marino, a todo lo ancho) ============ */}
      <div className="w-full bg-[#0e1c4e]">
        <nav className="mx-auto flex max-w-[1600px] items-center gap-6 px-5 py-4 sm:px-8">
          {/* Logo: monograma "EA" + divisor + "ENGLISH ASSISTANT" */}
          <Link href="/" aria-label="English Assistant - Inicio" className="flex flex-shrink-0 items-center">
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

          {/* Links centrados */}
          <ul className="mx-auto hidden items-center gap-8 lg:flex">
            {navItems.map(({ icon: Icon, label, href, active }) => (
              <li key={label}>
                <a
                  href={href}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                    active
                      ? // Ítem activo: pastilla sutil con aro dorado tenue, que
                        // conecta la navbar con la franja
                        "bg-white/10 text-white ring-1 ring-inset ring-[#facc15]/60"
                      : "text-white/85 hover:bg-white/5 hover:text-[#facc15]"
                  }`}
                >
                  <Icon
                    className="h-[18px] w-[18px] text-sky-300"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Botón "Login": fondo blanco, icono y letra celestes como los
              íconos del navbar */}
          <Link
            href="/login"
            className="ml-auto inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#eef2fb_100%)] px-6 py-3 text-[15px] font-semibold text-[#1d54d8] shadow-[0_4px_14px_rgba(14,28,78,0.25),inset_0_1px_0_#ffffff] ring-1 ring-inset ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(14,28,78,0.35),inset_0_1px_0_#ffffff] lg:ml-0"
          >
            <User
              className="h-[18px] w-[18px] text-[#1d54d8]"
              strokeWidth={2.6}
              aria-hidden="true"
            />
            Login
          </Link>
        </nav>
      </div>

      {/* ============ 2. HERO CLARO ============ */}
      <div className="relative flex flex-col overflow-hidden bg-[#f1f4f9]">
        {/* Zona de foto + texto: ocupa de la navbar hasta el borde superior de
            la franja azul. La foto vive SOLO aquí dentro, así nunca queda
            tapada por la franja y se muestra completa (cabeza a brazos). */}
        <div className="relative flex flex-1 flex-col">
        {/* Fondo con degradado suave hacia blanco a la izquierda */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,#ffffff_0%,#f3f5f9_45%,#e8ecf3_100%)]"
        />

        {/* Foto de la estudiante: anclada al borde derecho de la VENTANA
            (hija directa del contenedor full-width, no del max-w centrado),
            así nunca deja hueco a la derecha en pantallas anchas ni con zoom.
            En móvil pasa a flujo normal y se muestra arriba del texto a ancho
            completo. El desvanecido izquierdo funde la foto con el fondo. */}
        <div className="pointer-events-none relative order-2 w-full md:absolute md:inset-y-0 md:right-0 md:w-[55%] md:overflow-hidden md:order-1">
          <Image
            src="/images/hero_student.png"
            alt="Estudiante sonriendo con audífonos y una tablet"
            width={1672}
            height={941}
            priority
            quality={90}
            sizes="(min-width: 768px) 65vw, 100vw"
            className="h-auto w-full max-w-none [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_6%,#000_16%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_6%,#000_16%)] md:h-full md:w-full md:max-w-none md:object-cover md:object-[right_top] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_5%,#000_14%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_5%,#000_14%)]"
          />
        </div>

        {/* Contenido con tope de ancho: el texto vive dentro de un max-w
            centrado; la foto (arriba) se ancla al borde de la ventana. */}
        <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col">

        {/* Contenido a la izquierda */}
        {/* Padding asimétrico: poco aire arriba y más abajo -> la franja azul
            queda más abajo (se ven más los brazos) manteniendo la altura total
            del hero, así la foto conserva su tamaño y no se mueve. */}
        {/* `w-full` es clave: dentro del flex-col evita que el bloque se
            encoja a su contenido y quede centrado; así el texto queda pegado
            a la izquierda con su padding lg:px-32. */}
        <div className="relative order-1 w-full px-5 pt-8 pb-8 sm:px-8 sm:pb-12 md:order-2 md:pt-10 md:pb-28 lg:pl-32 lg:pr-12 lg:pt-12 lg:pb-36">
          <div className="max-w-2xl lg:max-w-2xl">
            {/* Badge: guion amarillo + texto en mayúsculas */}
            {/* Badge estilo pastilla: fondo celeste suave, texto azul y
                destello dorado (como la referencia) */}
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
              <Sparkles
                className="h-4 w-4"
                style={{ color: "#facc15", fill: "#facc15" }}
                strokeWidth={2.4}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-[#2563eb]">
                Plataforma de Aprendizaje de Inglés
              </span>
            </p>

            {/* Titular */}
            <h1 className="mt-6 font-[family-name:var(--font-jakarta)] text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="whitespace-nowrap" style={{ color: "#0f1f3d" }}>
                Aprende inglés.
              </span>
              <br />
              <span className="whitespace-nowrap" style={{ color: BLUE }}>
                Expande tu mundo.
              </span>
            </h1>

            {/* Párrafo */}
            <p className="mt-6 max-w-md font-[family-name:var(--font-inter)] text-lg leading-8 text-slate-900 lg:max-w-lg lg:text-xl lg:leading-9">
              Aprende inglés a tu ritmo. Desarrolla tus habilidades y alcanza
              nuevas oportunidades.
            </p>

            {/* Botones */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[linear-gradient(180deg,#1d6fd6_0%,#154fb0_55%,#0b3aa0_100%)] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-700/30 ring-1 ring-inset ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Comenzar Ahora
                {/* Flecha de avance */}
                <ArrowRight
                  className="h-[18px] w-[18px] text-white"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#nosotros"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#0d3e92]/30 bg-white px-7 py-3.5 text-base font-semibold text-[#0d3e92] shadow-sm ring-1 ring-inset ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d3e92]/50 hover:shadow-md"
              >
                {/* Icono de play: círculo azul con triángulo blanco, delineado
                    igual que el botón */}
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0d3e92]"
                >
                  <Play className="h-3.5 w-3.5 text-white" fill="currentColor" aria-hidden="true" />
                </span>
                Discover More
              </a>
            </div>
          </div>
        </div>

        </div>
        </div>

        {/* Tarjeta flotante "De A1 a C2" (glassmorphism): sobre la zona
            desvanecida de la foto. En móvil queda absoluta SOBRE la foto para
            que el vidrio tenga contenido real detrás (recupera el efecto); en
            escritorio flota arriba de la franja. */}
        <div className="absolute inset-x-5 bottom-3 z-10 flex justify-center md:inset-auto md:bottom-8 md:left-[46%] md:z-10 md:block md:w-auto">
          <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/45 px-4 py-3 shadow-[0_8px_30px_rgba(14,28,78,0.18)] backdrop-blur-xl">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#1d6fd6_0%,#154fb0_100%)] text-white shadow-md">
              <TrendingUp className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold text-[#0e1c4e]">De A1 a C2</span>
              <span className="mt-0.5 block text-xs font-medium text-slate-600">
                Todos los niveles, una plataforma
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* ============ 3. FRANJA DE HABILIDADES (azul marino) ============ */}
      {/* Hermana directa de la navbar (misma estructura: div w-full con
          contenido max-w-[1600px]): su ancho es idéntico al del navbar. */}
      {/* Altura manual: ajústala a gusto (h-28 móvil/tablet, lg:h-24
          escritorio). El contenido se centra verticalmente. */}
      <div className="h-36 w-full sm:h-32 lg:h-24" style={{ background: NAVY }}>
        <ul className="mx-auto grid h-full max-w-[1600px] content-center grid-cols-2 gap-x-1 gap-y-3 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {stripItems.map(({ icon: Icon, label, sub }, i) => (
              <li
                key={label}
                className={`flex items-center gap-3 px-2 sm:gap-4 sm:px-4 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
                  // Separadores verticales: en móvil y sm (2 columnas) solo los
                  // impares; en lg (4 columnas) todos menos el primero.
                  i % 2 === 1 ? "border-l-2 border-[#facc15]/70" : ""
                } ${i > 0 ? "lg:border-l-2 lg:border-[#facc15]/70" : ""} ${
                  i === 2 ? "sm:border-l-0" : ""
                }`}
              >
                <Icon
                  className="h-8 w-8 flex-shrink-0 text-white sm:h-10 sm:w-10 lg:h-10 lg:w-10"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="leading-tight">
                  <span className="block text-base font-extrabold text-[#facc15] sm:text-lg lg:text-xl">{label}</span>
                  <span className="mt-0.5 block text-xs text-slate-300 sm:text-sm lg:text-base">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}
