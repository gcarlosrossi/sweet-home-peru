import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Seo } from '@/components/common/Seo';
import { CORE_VALUES, MISION, VISION, PROPOSITO, PROMESA, TIMELINE } from '@/constants/content';
import { BRAND } from '@/constants/brand';
import { images } from '@/assets/images';
import { getIcon } from '@/constants/icons';

function ValueIcon({ name }: { name: string }) {
  const Icon = getIcon(name);
  return <Icon size={26} className="text-brand-sage" aria-hidden="true" />;
}

export default function NosotrosPage() {
  return (
    <>
      <Seo
        title="Nosotros"
        description="Conoce la historia, misión, visión y valores de Sweet Home Perú, el centro de bienestar y vida plena para el adulto mayor."
        path="/nosotros"
      />

      <section className="relative flex h-[60svh] min-h-[420px] items-end overflow-hidden bg-brand-deep">
        <img
          src={images.historico}
          alt="Momentos y celebraciones en Sweet Home Perú"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/60 to-transparent" />
        <Container className="relative pb-16">
          <Reveal>
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-light">
              Nosotros
            </span>
            <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-extrabold text-white md:text-6xl">
              El hogar que abraza la vida
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24 md:py-32">
        <Container className="grid gap-10 md:grid-cols-3">
          <Reveal className="rounded-card bg-brand-mint p-8">
            <h2 className="font-heading text-xl font-bold text-brand-deep">Propósito</h2>
            <p className="mt-3 text-brand-gray">{PROPOSITO}</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-card bg-brand-mint p-8">
            <h2 className="font-heading text-xl font-bold text-brand-deep">Misión</h2>
            <p className="mt-3 text-brand-gray">{MISION}</p>
          </Reveal>
          <Reveal delay={0.2} className="rounded-card bg-brand-mint p-8">
            <h2 className="font-heading text-xl font-bold text-brand-deep">Visión</h2>
            <p className="mt-3 text-brand-gray">{VISION}</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-brand-mint py-24 md:py-32">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
              Nuestra historia
            </span>
            <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
              Una trayectoria dedicada al bienestar
            </h2>
          </Reveal>

          <div className="relative mt-16 space-y-12 border-l-2 border-brand-sky/30 pl-8 md:pl-12">
            {TIMELINE.map((entry, index) => (
              <Reveal key={entry.year} delay={index * 0.1} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-sky ring-4 ring-brand-mint md:-left-[57px]" />
                <p className="font-heading text-sm font-bold uppercase tracking-widest text-brand-sky">
                  {entry.year}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-brand-deep">
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-2xl text-brand-gray">{entry.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-24 md:py-32">
        <Container>
          <Reveal className="max-w-2xl">
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
              Valores
            </span>
            <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
              Lo que nos define cada día
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.06}>
                <ValueIcon name={value.icon} />
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-deep">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-brand-gray">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-deep py-24 text-center md:py-32">
        <Container>
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-balance font-heading text-2xl italic text-white md:text-3xl">
              “{BRAND.manifesto}”
            </p>
            <p className="mt-6 font-heading font-bold text-brand-light">{PROMESA}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
