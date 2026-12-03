import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Globe,
  Headphones,
  Mic,
  Play,
  Sparkles,
  TrendingUp,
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

const stripItems = [
  // Subtítulos cortos (2 palabras) que dicen el beneficio de cada habilidad.
  // "Grammar" decía "Aprende lo básico", que contradecía la ruta de A1 a C2.
  // Mismo orden que "Los 4 Elementos" (Aire, Agua, Tierra, Fuego), para que la
  // franja se lea como un adelanto de esa sección.
  { icon: Mic, label: "Speaking", sub: "Habla con fluidez" },
  { icon: Headphones, label: "Listening", sub: "Entiende a nativos" },
  { icon: BookOpen, label: "Grammar", sub: "Escribe sin errores" },
  { icon: Globe, label: "Vocabulary", sub: "Exprésate mejor" },
];

export default function HeroV2() {
  return (
    <section className="relative w-full" style={{ zoom: 0.88 }} aria-label="English Assistant - propuesta B">
      {/* La barra de navegación ya no va aquí: se renderiza en page.tsx, fuera
          del hero, para que pueda quedarse fija arriba al hacer scroll por toda
          la página (una barra sticky solo se fija dentro de su contenedor). */}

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
            completo. El desvanecido izquierdo funde la foto con el fondo: en
            escritorio es amplio y gradual (de 0 a 38 % del ancho de la foto),
            así la habitación clara se mezcla con el fondo del texto sin un
            borde visible. La persona empieza hacia el 40 %, fuera del
            desvanecido, y queda nítida. */}
        <div className="pointer-events-none relative order-2 w-full md:absolute md:inset-y-0 md:right-0 md:w-[55%] md:overflow-hidden md:order-1">
          <Image
            src="/images/hero_student.png"
            alt="Estudiante sonriendo con audífonos y una tablet"
            width={1672}
            height={941}
            priority
            quality={90}
            sizes="(min-width: 768px) 65vw, 100vw"
            className="h-auto w-full max-w-none [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_6%,#000_16%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_6%,#000_16%)] md:h-full md:w-full md:max-w-none md:object-cover md:object-[right_top] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.25)_10%,rgba(0,0,0,0.6)_20%,rgba(0,0,0,0.88)_30%,#000_38%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.25)_10%,rgba(0,0,0,0.6)_20%,rgba(0,0,0,0.88)_30%,#000_38%)]"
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
                className={`flex px-2 sm:px-4 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
                  // Separadores verticales: en móvil y sm (2 columnas) solo los
                  // impares; en lg (4 columnas) todos menos el primero.
                  i % 2 === 1 ? "border-l-2 border-[#facc15]/70" : ""
                } ${i > 0 ? "lg:border-l-2 lg:border-[#facc15]/70" : ""} ${
                  i === 2 ? "sm:border-l-0" : ""
                }`}
              >
                {/* Cada habilidad lleva a "Los 4 Elementos", donde se explica
                    en detalle. Al pasar el mouse el subtítulo se aclara y
                    aparece una flecha. */}
                <a
                  href="#elementos"
                  aria-label={`${label}: ${sub}. Ver en el método de los 4 Elementos`}
                  className="group flex w-full items-center gap-3 rounded-lg py-1 transition-colors sm:gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]/70"
                >
                  <Icon
                    className="h-8 w-8 flex-shrink-0 text-white transition-transform duration-200 group-hover:scale-110 sm:h-10 sm:w-10 lg:h-10 lg:w-10"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="leading-tight">
                    <span className="block text-base font-extrabold text-[#facc15] sm:text-lg lg:text-xl">{label}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-300 transition-colors group-hover:text-white sm:text-sm lg:text-base">
                      {sub}
                      <ArrowRight
                        className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                        strokeWidth={2.6}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}
