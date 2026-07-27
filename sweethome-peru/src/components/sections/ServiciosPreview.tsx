import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { SERVICES } from '@/constants/content';
import { getIcon } from '@/constants/icons';

function ServiceIcon({ name }: { name: string }) {
  const IconComponent = getIcon(name);
  return <IconComponent size={28} className="text-brand-sky" aria-hidden="true" />;
}

export function ServiciosPreview() {
  return (
    <section className="bg-brand-mint py-24 md:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
            Servicios
          </span>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
            Atención integral en cada etapa del bienestar
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 6).map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.08}>
              <NavLink
                to={`/servicios#${service.slug}`}
                className="group block h-full rounded-card border border-brand-light/50 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-sky/10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-mint transition-colors duration-300 group-hover:bg-brand-sky/15">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-6 font-heading text-xl font-bold text-brand-deep">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                  {service.description}
                </p>
              </NavLink>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <NavLink
            to="/servicios"
            className="inline-flex items-center gap-2 font-heading font-semibold text-brand-deep hover:text-brand-sky"
          >
            Ver todos los servicios
            <ArrowRight size={18} />
          </NavLink>
        </Reveal>
      </Container>
    </section>
  );
}
