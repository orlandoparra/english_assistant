import Hero from "@/components/Hero";
import HeroV2 from "@/components/HeroV2";
import MissionSection from "@/components/MissionSection";
import WhySection from "@/components/WhySection";

export default function Home() {
  return (
    <>
      {/* Encabezado (hero) */}
      <Hero />

      {/* Hero alternativo (propuesta B, igual a la imagen de referencia).
          Se muestra debajo del hero actual solo para comparar; al decidir
          cuál se queda, elimina este bloque o el de arriba. */}
      <HeroV2 />

      {/* Sección: Misión / Bienvenida */}
      <MissionSection />

      {/* Sección: Por qué English Assistant (beneficios) */}
      <WhySection />
    </>
  );
}
