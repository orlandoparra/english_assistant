import HeroV2 from "@/components/HeroV2";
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
    </>
  );
}
