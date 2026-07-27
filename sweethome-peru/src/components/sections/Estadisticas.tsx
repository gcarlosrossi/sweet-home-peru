import { Reveal } from '@/components/animations/Reveal';
import { AnimatedCounter } from '@/components/animations/AnimatedCounter';
import { Container } from '@/components/ui/Container';
import { STATS } from '@/constants/content';

export function Estadisticas() {
  return (
    <section className="bg-brand-deep py-20 text-white">
      <Container>
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.1} className="text-center">
              <p className="font-heading text-4xl font-extrabold text-brand-light md:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-white/75">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
