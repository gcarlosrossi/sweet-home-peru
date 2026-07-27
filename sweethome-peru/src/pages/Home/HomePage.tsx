import { Seo } from '@/components/common/Seo';
import { Hero } from '@/components/sections/Hero';
import { QuienesSomos } from '@/components/sections/QuienesSomos';
import { ServiciosPreview } from '@/components/sections/ServiciosPreview';
import { Estadisticas } from '@/components/sections/Estadisticas';
import { GaleriaDestacada } from '@/components/sections/GaleriaDestacada';
import { Diferenciales } from '@/components/sections/Diferenciales';
import { TestimoniosPreview } from '@/components/sections/TestimoniosPreview';
import { CtaFinal } from '@/components/sections/CtaFinal';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Inicio"
        description="Sweet Home Perú: centro de bienestar y vida plena para el adulto mayor. Enfermería 24 horas, terapias, alimentación balanceada y acompañamiento humano."
        path="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'MedicalBusiness',
          name: 'Sweet Home Perú',
          description: 'Centro de Bienestar y Vida Plena para el Adulto Mayor',
          slogan: 'Vivir bien, acompañado cada día.',
          areaServed: 'PE',
        }}
      />
      <Hero />
      <QuienesSomos />
      <ServiciosPreview />
      <Estadisticas />
      <GaleriaDestacada />
      <Diferenciales />
      <TestimoniosPreview />
      <CtaFinal />
    </>
  );
}
