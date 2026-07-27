import { Check } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Seo } from '@/components/common/Seo';
import { SERVICES } from '@/constants/content';
import { getIcon } from '@/constants/icons';
import { images } from '@/assets/images';
import { cn } from '@/utils/cn';

const IMAGES_ROTATION = [
  images.instalaciones1,
  images.residente1,
  images.instalaciones2,
  images.residente2,
  images.instalaciones3,
  images.residente3,
  images.comunidad,
  images.historico,
  images.instalaciones1,
  images.residente2,
  images.instalaciones2,
];

function ServiceIcon({ name }: { name: string }) {
  const Icon = getIcon(name);
  return <Icon size={30} className="text-white" aria-hidden="true" />;
}

export default function ServiciosPage() {
  return (
    <>
      <Seo
        title="Servicios"
        description="Conoce los servicios de Sweet Home Perú: hogar especializado, enfermería 24 horas, terapia física, terapia ocupacional, alimentación balanceada y más."
        path="/servicios"
      />

      <section className="bg-brand-deep py-24 pt-36 text-white md:py-32 md:pt-44">
        <Container>
          <Reveal>
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-light">
              Servicios
            </span>
            <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-extrabold md:text-6xl">
              Atención integral, humana y profesional
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80">
              En Sweet Home Perú brindamos una atención integral centrada en el
              bienestar físico, emocional, social y espiritual de cada residente.
            </p>
          </Reveal>
        </Container>
      </section>

      {SERVICES.map((service, index) => {
        const isEven = index % 2 === 0;
        return (
          <section
            key={service.slug}
            id={service.slug}
            className={cn('scroll-mt-24 py-20 md:py-28', isEven ? 'bg-white' : 'bg-brand-mint')}
          >
            <Container
              className={cn(
                'grid items-center gap-12 lg:grid-cols-2',
              )}
            >
              <Reveal className={cn(isEven ? 'lg:order-1' : 'lg:order-2')}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card">
                  <img
                    src={IMAGES_ROTATION[index % IMAGES_ROTATION.length]}
                    alt={service.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-brand-sky shadow-lg">
                    <ServiceIcon name={service.icon} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} className={cn(isEven ? 'lg:order-2' : 'lg:order-1')}>
                <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
                  {service.subtitle}
                </span>
                <h2 className="mt-4 text-balance font-heading text-3xl font-bold text-brand-deep md:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-brand-gray">{service.description}</p>
                <ul className="mt-6 space-y-3">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-brand-deep">
                      <Check size={20} className="mt-0.5 shrink-0 text-brand-sage" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Container>
          </section>
        );
      })}
    </>
  );
}
