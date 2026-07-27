import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Seo } from '@/components/common/Seo';
import { GALLERY } from '@/constants/content';
import { cn } from '@/utils/cn';
import type { GalleryImage } from '@/types';

const FILTERS: { label: string; value: GalleryImage['category'] | 'todos' }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Instalaciones', value: 'instalaciones' },
  { label: 'Residentes', value: 'residentes' },
  { label: 'Actividades', value: 'actividades' },
];

export default function InstalacionesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['value']>('todos');
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  const filtered = useMemo(
    () => (filter === 'todos' ? GALLERY : GALLERY.filter((img) => img.category === filter)),
    [filter],
  );

  return (
    <>
      <Seo
        title="Instalaciones"
        description="Conoce las instalaciones de Sweet Home Perú: espacios amplios, seguros y confortables diseñados para el bienestar del adulto mayor."
        path="/instalaciones"
      />

      <section className="bg-brand-deep py-24 pt-36 text-white md:py-32 md:pt-44">
        <Container>
          <Reveal>
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-light">
              Instalaciones
            </span>
            <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-extrabold md:text-6xl">
              Espacios diseñados para vivir con bienestar
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <div
            className="flex flex-wrap gap-3"
            role="tablist"
            aria-label="Filtrar galería de instalaciones"
          >
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={filter === item.value}
                onClick={() => setFilter(item.value)}
                className={cn(
                  'rounded-full border px-5 py-2 font-heading text-sm font-semibold transition-colors',
                  filter === item.value
                    ? 'border-brand-sky bg-brand-sky text-white'
                    : 'border-brand-light text-brand-deep hover:bg-brand-mint',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((image, index) => (
              <Reveal key={image.src} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => setSelected(image)}
                  className="group block aspect-square w-full overflow-hidden rounded-card"
                  aria-label={`Ampliar imagen: ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-deep/90 p-6"
            onClick={() => setSelected(null)}
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selected.src}
              alt={selected.alt}
              className="max-h-[85vh] max-w-4xl rounded-card object-contain"
            />
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Cerrar imagen"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
