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
import { primaryButton3D } from "@/lib/buttonStyles";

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

        {/* Foto de la estudiante (hero-student-2.png, 1926×816): anclada al
            borde derecho de la VENTANA (hija directa del contenedor
            full-width, no del max-w centrado), así nunca deja hueco a la
            derecha en pantallas anchas ni con zoom. En móvil pasa a flujo
            normal y se muestra arriba del texto a ancho completo.
            Esta foto tiene más escena en el lado izquierdo (plantas, lápices,
            taza y libros); la persona va del 48 % al 89 % del ancho.
            - Ocupa el 60 % del hero (antes 55 %) para que entre más escena.
            - Encuadre `65% top`: el recorte (object-cover) quita más de la
              derecha que de la izquierda, pero nunca llega a la persona.
            - Desvanecido izquierdo muy corto (0–12 % del ancho de la foto) para
              no tapar los elementos del lado izquierdo.
            Cuanto más ancha la pantalla, más escena se ve: en 1920 px se ven
            las dos plantas; en 1440 px el recorte empieza cerca de la maceta
            pequeña. */}
        <div className="pointer-events-none relative order-2 w-full md:absolute md:inset-y-0 md:right-0 md:w-[64%] md:overflow-hidden md:order-1">
          <Image
            src="/images/hero-student-2.png"
            alt="Estudiante sonriendo con audífonos y una tablet"
            width={1926}
            height={816}
            priority
            quality={90}
            sizes="(min-width: 768px) 65vw, 100vw"
            className="h-auto w-full max-w-none [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_6%,#000_16%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.6)_6%,#000_16%)] md:h-full md:w-full md:max-w-none md:object-cover md:object-[100%_top] md:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.5)_5%,rgba(0,0,0,0.85)_9%,#000_12%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.5)_5%,rgba(0,0,0,0.85)_9%,#000_12%)]"
          />
          {/* Velo blanco solo en escritorio: aclara los objetos de la foto que
              quedan detrás del texto (izquierda) y se disuelve antes de la
              persona, para que las letras se lean mejor. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden md:block bg-[linear-gradient(to_right,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.42)_30%,rgba(255,255,255,0.15)_48%,transparent_60%)]"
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
            a la izquierda con su padding lg:pl-20 (antes pl-32, se acercó al
            borde para dejar más espacio a la foto). */}
        <div className="relative order-1 w-full px-5 pt-8 pb-8 sm:px-8 sm:pb-12 md:order-2 md:pt-10 md:pb-28 lg:pl-20 lg:pr-12 lg:pt-12 lg:pb-36">
          <div className="max-w-2xl lg:max-w-3xl">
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
            {/* Titular: más grande en escritorio (80 px) y con un poco más de
                espacio entre letras, para que se acerque a la foto. */}
            <h1 className="mt-6 font-[family-name:var(--font-jakarta)] text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[80px] lg:tracking-normal">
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
                className={`${primaryButton3D} px-7 py-3.5 text-base`}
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
      {/* Diseño de la referencia: fondo azul marino, iconos de línea grandes
          en amarillo, nombre en blanco y negrita, texto corto en gris claro y
          separadores verticales cortos (no ocupan toda la altura). Cada
          habilidad va centrada en su columna. Mismo ancho que la barra de
          navegación (contenido max-w-[1600px]). */}
      <div className="w-full" style={{ background: NAVY }}>
        <ul className="mx-auto grid max-w-[1600px] grid-cols-2 gap-y-6 px-4 py-6 sm:px-8 lg:grid-cols-4 lg:py-5">
            {stripItems.map(({ icon: Icon, label, sub }, i) => (
              <li key={label} className="relative flex items-center justify-center">
                {/* Separador vertical corto a la izquierda: en móvil (2
                    columnas) solo en los impares; en escritorio (4 columnas)
                    en todos menos el primero. */}
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 h-10 w-px -translate-y-1/2 bg-white/30 ${
                      i % 2 === 1 ? "block" : "hidden lg:block"
                    }`}
                  />
                )}

                {/* Cada habilidad lleva a "Los 4 Elementos", donde se explica
                    en detalle. Al pasar el mouse el nombre se vuelve amarillo
                    y aparece una flecha. */}
                <a
                  href="#elementos"
                  aria-label={`${label}: ${sub}. Ver en el método de los 4 Elementos`}
                  className="group flex items-center gap-3 rounded-lg px-2 py-1 sm:gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b528]/70"
                >
                  <Icon
                    className="h-9 w-9 flex-shrink-0 text-[#f4b528] sm:h-11 sm:w-11"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="leading-tight">
                    <span className="block text-base font-bold text-white transition-colors group-hover:text-[#f4b528] sm:text-lg">
                      {label}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-300 sm:text-sm">
                      {sub}
                      <ArrowRight
                        className="h-3.5 w-3.5 -translate-x-1 text-[#f4b528] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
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

