import ElementsSection from "@/components/ElementsSection";
import FaqSection from "@/components/FaqSection";
import HeroV2 from "@/components/HeroV2";
import LearningAreasSection from "@/components/LearningAreasSection";
import LevelsSection from "@/components/LevelsSection";
import MissionSection from "@/components/MissionSection";
import WhySection from "@/components/WhySection";

export default function Home() {
  return (
    <>
      {/* Encabezado (hero definitivo, propuesta clara con bandas navy) */}
      <HeroV2 />

      {/* Sección: Misión / Bienvenida */}
      <MissionSection />

      {/* Sección: Por qué English Assistant (beneficios) */}
      <WhySection />

      {/* Sección: Áreas de Aprendizaje (qué vas a dominar) */}
      <LearningAreasSection />

      {/* Sección: Los 4 Elementos (método central) */}
      <ElementsSection />

      {/* Sección: Niveles de Inglés (ruta A1–C2, carrusel) */}
      <LevelsSection />

      {/* Sección: Preguntas Frecuentes (acordeón) */}
      <FaqSection />
    </>
  );
}
