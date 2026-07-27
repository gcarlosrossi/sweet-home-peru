import { Quote } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { TESTIMONIALS } from '@/constants/content';

export function TestimoniosPreview() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
            Testimonios
          </span>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
            Historias de familias que confían en nosotros
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.12}
              className="rounded-card bg-brand-mint p-8"
            >
              <Quote className="text-brand-sky" size={28} aria-hidden="true" />
              <p className="mt-4 text-brand-gray">“{testimonial.quote}”</p>
              <p className="mt-6 font-heading font-bold text-brand-deep">
                {testimonial.name}
              </p>
              <p className="text-sm text-brand-gray">{testimonial.relation}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
