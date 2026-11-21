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
const BLUE = "#1d54d8"; // titular destacado y botón primario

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
    <section className="relative w-full" aria-label="English Assistant - propuesta B">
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
                      ? // Ítem activo: pastilla sutil (fondo más claro + aro fino)
                        "bg-white/10 text-white ring-1 ring-inset ring-white/15"
                      : "text-white/85 hover:bg-white/5 hover:text-white"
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
            className="ml-auto inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-[15px] font-extrabold text-[#1d54d8] shadow-md ring-1 ring-inset ring-black/5 transition-transform hover:-translate-y-0.5 lg:ml-0"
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

        {/* Contenido con tope de ancho: como la tarjeta del hero anterior,
            TODO el bloque (texto + foto) vive dentro de un max-w centrado,
            así el conjunto escala uniforme a cualquier ancho de ventana y la
            foto nunca se despega del texto. */}
        <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col">

        {/* Foto de la estudiante: en escritorio, tamaño natural (h-full +
            w-auto) anclada a la derecha; en móvil pasa a flujo normal y se
            muestra arriba del texto a ancho completo (antes estaba oculta en
            pantallas pequeñas). El desvanecido izquierdo funde la foto con el
            fondo claro sin líneas visibles. */}
        <div className="pointer-events-none relative order-2 w-full md:absolute md:inset-y-0 md:right-0 md:w-[54%] md:overflow-hidden md:order-1">
          <Image
            src="/images/hero-student_b.png"
            alt="Estudiante sonriendo con audífonos y una tablet"
            width={1536}
            height={1024}
            priority
            quality={90}
            sizes="(min-width: 768px) 65vw, 100vw"
            className="h-auto w-[124%] max-w-none -ml-[12%] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.35)_14%,rgba(0,0,0,0.8)_34%,#000_55%),linear-gradient(to_bottom,transparent_0%,#000_8%)] [-webkit-mask-composite:source-in] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.35)_14%,rgba(0,0,0,0.8)_34%,#000_55%),linear-gradient(to_bottom,transparent_0%,#000_8%)] md:h-full md:w-full md:ml-0 md:max-w-none md:object-cover md:object-[right_top] md:[mask-composite:intersect] md:[-webkit-mask-composite:source-in] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.35)_14%,rgba(0,0,0,0.8)_34%,#000_55%),linear-gradient(to_left,transparent_0%,#000_6%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.35)_14%,rgba(0,0,0,0.8)_34%,#000_55%),linear-gradient(to_left,transparent_0%,#000_6%)]"
          />
        </div>

        {/* Contenido a la izquierda */}
        {/* Padding asimétrico: poco aire arriba y más abajo -> la franja azul
            queda más abajo (se ven más los brazos) manteniendo la altura total
            del hero, así la foto conserva su tamaño y no se mueve. */}
        {/* `w-full` es clave: dentro del flex-col evita que el bloque se
            encoja a su contenido y quede centrado; así el texto queda pegado
            a la izquierda con su padding lg:px-32. */}
        <div className="relative order-1 w-full px-5 pt-8 pb-8 sm:px-8 sm:pb-12 md:order-2 md:pt-10 md:pb-28 lg:px-32 lg:pt-12 lg:pb-36">
          <div className="max-w-2xl lg:max-w-3xl">
            {/* Badge: guion amarillo + texto en mayúsculas */}
            {/* Badge estilo pastilla: fondo celeste suave, texto azul y
                destello dorado (como la referencia) */}
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e8f0fe] px-4 py-2">
              <Sparkles
                className="h-4 w-4"
                style={{ color: "#f5b301", fill: "#f5b301" }}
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
                Aprende Inglés.
              </span>
              <br />
              <span className="whitespace-nowrap" style={{ color: BLUE }}>
                Abre Tu Mundo.
              </span>
            </h1>

            {/* Párrafo */}
            <p className="mt-6 max-w-md text-lg leading-8 text-slate-900 lg:max-w-lg lg:text-xl lg:leading-9">
              Aprende inglés a tu ritmo. Desarrolla tus habilidades y alcanza
              nuevas oportunidades.
            </p>

            {/* Botones */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[linear-gradient(180deg,#2b64e0_0%,#1d54d8_55%,#1a4cc4_100%)] px-7 py-3.5 text-base font-extrabold text-white ring-1 ring-inset ring-white/25 shadow-[0_4px_10px_-4px_rgba(29,84,216,0.28),0_1px_3px_rgba(14,28,78,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(180deg,#3b74ea_0%,#2660e0_55%,#1f54cf_100%)] hover:shadow-[0_6px_14px_-4px_rgba(29,84,216,0.32),0_1px_4px_rgba(14,28,78,0.18)] active:translate-y-0 active:shadow-[0_2px_6px_-2px_rgba(29,84,216,0.3)]"
              >
                Comenzar Ahora
                {/* Flecha gruesa en el verde de referencia (sin insignia) */}
                <ArrowRight
                  className="h-[22px] w-[22px] text-[#A7D796]"
                  strokeWidth={3.2}
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#nosotros"
                className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-slate-200 bg-white px-7 py-4 text-base font-extrabold shadow-sm transition-colors hover:border-slate-300"
                style={{ color: "#0f1f3d" }}
              >
                {/* Icono de play: círculo azul marino relleno con triángulo blanco */}
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full"
                  style={{ background: NAVY }}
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
        <div className="absolute inset-x-5 bottom-3 z-10 flex justify-center md:inset-auto md:bottom-8 md:left-[54%] md:z-10 md:block md:w-auto">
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
      <div className="h-28 w-full lg:h-24" style={{ background: NAVY }}>
        <ul className="mx-auto grid h-full max-w-[1600px] content-center grid-cols-2 gap-x-1 gap-y-3 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {stripItems.map(({ icon: Icon, label, sub }, i) => (
              <li
                key={label}
                className={`flex items-center gap-2 px-2 sm:gap-4 sm:px-4 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
                  // Separadores verticales: en móvil y sm (2 columnas) solo los
                  // impares; en lg (4 columnas) todos menos el primero.
                  i % 2 === 1 ? "border-l border-white/20" : ""
                } ${i > 0 ? "lg:border-l lg:border-white/20" : ""} ${
                  i === 2 ? "sm:border-l-0" : ""
                }`}
              >
                <Icon
                  className="h-7 w-7 flex-shrink-0 text-sky-300 sm:h-9 sm:w-9"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="leading-tight">
                  <span className="block text-base font-extrabold text-white sm:text-lg">{label}</span>
                  <span className="mt-0.5 block text-xs text-slate-300 sm:text-sm">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}
