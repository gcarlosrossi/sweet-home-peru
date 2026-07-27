import { HeartHandshake, ShieldCheck, Lightbulb, Award } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';

const DIFERENCIALES = [
  {
    icon: Award,
    title: 'Calidad',
    description: 'Altos estándares de atención y protocolos profesionales en cada servicio.',
  },
  {
    icon: HeartHandshake,
    title: 'Compromiso',
    description: 'Un equipo humano dedicado al bienestar y la dignidad de cada residente.',
  },
  {
    icon: Lightbulb,
    title: 'Innovación',
    description: 'Programas de terapia y bienestar en constante evolución.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad',
    description: 'Espacios diseñados para brindar tranquilidad a residentes y familias.',
  },
];

export function Diferenciales() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
            Diferenciales
          </span>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
            Por qué las familias confían en Sweet Home Perú
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DIFERENCIALES.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <item.icon size={32} className="text-brand-sage" aria-hidden="true" />
              <h3 className="mt-5 font-heading text-xl font-bold text-brand-deep">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
