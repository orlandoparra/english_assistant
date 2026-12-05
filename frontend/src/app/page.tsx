import ClosingBanner from "@/components/ClosingBanner";
import ElementsSection from "@/components/ElementsSection";
import FaqSection from "@/components/FaqSection";
import HeroV2 from "@/components/HeroV2";
import HowItWorksSection from "@/components/HowItWorksSection";
import LevelsSection from "@/components/LevelsSection";
import MissionSection from "@/components/MissionSection";
import SiteNavbar from "@/components/SiteNavbar";
import WhySection from "@/components/WhySection";

export default function Home() {
  return (
    <>
      {/* Barra de navegación fija arriba al hacer scroll. `scale` mantiene el
          tamaño que tenía dentro del hero (zoom 0.88). */}
      <SiteNavbar active="inicio" scale={0.88} />

      {/* Encabezado (hero definitivo, propuesta clara con bandas navy) */}
      <HeroV2 />

      {/* Sección: Misión / Bienvenida */}
      <MissionSection />

      {/* Sección: Por qué English Assistant (beneficios) */}
      <WhySection />

      {/* Sección: Los 4 Elementos (método central) */}
      <ElementsSection />

      {/* Sección: Niveles de Inglés (ruta A1–C2, carrusel) */}
      <LevelsSection />

      {/* Sección: Cómo funciona (tres pasos para empezar). Va al final, antes
          de las preguntas: cuando el visitante ya conoce el método y los
          niveles, sirve de cierre con el botón de registro. */}
      <HowItWorksSection />

      {/* Sección: Preguntas Frecuentes (acordeón) */}
      <FaqSection />

      {/* Banner de cierre con frase motivacional, justo antes del pie */}
      <ClosingBanner />
    </>
  );
}

