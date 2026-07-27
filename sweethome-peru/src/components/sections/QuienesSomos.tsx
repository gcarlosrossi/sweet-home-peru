import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { MISION, PROPOSITO } from '@/constants/content';
import { images } from '@/assets/images';

export function QuienesSomos() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card">
            <img
              src={images.residente2}
              alt="Acompañamiento humano y cercano a un residente de Sweet Home Perú"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
            Quiénes somos
          </span>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
            Un hogar que transforma el envejecimiento en una etapa plena
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-brand-gray">{PROPOSITO}</p>
          <p className="mt-4 text-lg leading-relaxed text-brand-gray">{MISION}</p>

          <NavLink to="/nosotros" className="mt-8 inline-block">
            <Button variant="secondary">
              Conocer nuestra historia
              <ArrowRight size={18} />
            </Button>
          </NavLink>
        </Reveal>
      </Container>
    </section>
  );
}
