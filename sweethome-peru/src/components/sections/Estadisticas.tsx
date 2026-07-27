import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { STATS } from "@/constants/content";

export function Estadisticas() {
  return (
    <section className="bg-brand-deep py-20 text-white">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.label}
                delay={index * 0.1}
                className="text-center"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur">
                  <Icon
                    className="h-8 w-8 text-brand-light"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-xl font-semibold">
                  {item.label}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/70">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}