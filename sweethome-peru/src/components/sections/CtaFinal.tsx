import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { ContactForm } from '@/components/forms/ContactForm';
import { BRAND } from '@/constants/brand';
import { images } from '@/assets/images';

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-brand-deep py-24 md:py-32">
      <img
        src={images.comunidad}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <Container className="relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-light">
            Hablemos
          </span>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-white md:text-5xl">
            Potenciemos juntos el bienestar de quienes más amas
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/80">{BRAND.tagline}</p>
        </Reveal>

        <Reveal delay={0.15} className="rounded-card bg-white p-8 shadow-2xl md:p-10">
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
