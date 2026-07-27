import { Quote } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Seo } from '@/components/common/Seo';
import { TESTIMONIALS } from '@/constants/content';

export default function TestimoniosPage() {
  return (
    <>
      <Seo
        title="Testimonios"
        description="Historias reales de familias que confían en Sweet Home Perú para el cuidado y bienestar de sus seres queridos."
        path="/testimonios"
      />

      <section className="bg-brand-deep py-24 pt-36 text-white md:py-32 md:pt-44">
        <Container>
          <Reveal>
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-light">
              Testimonios
            </span>
            <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-extrabold md:text-6xl">
              Historias que nos inspiran cada día
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24 md:py-32">
        <Container className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.1}
              className="flex flex-col rounded-card bg-brand-mint p-8"
            >
              <Quote className="text-brand-sky" size={28} aria-hidden="true" />
              <p className="mt-4 flex-1 text-brand-gray">“{testimonial.quote}”</p>
              <p className="mt-6 font-heading font-bold text-brand-deep">
                {testimonial.name}
              </p>
              <p className="text-sm text-brand-gray">{testimonial.relation}</p>
            </Reveal>
          ))}
        </Container>
      </section>
    </>
  );
}
