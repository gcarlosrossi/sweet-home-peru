import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { GALLERY } from '@/constants/content';

export function GaleriaDestacada() {
  return (
    <section className="overflow-hidden bg-brand-mint py-24 md:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-sky">
            Nuestro hogar
          </span>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold text-brand-deep md:text-5xl">
            Espacios pensados para vivir plenamente
          </h2>
        </Reveal>
      </Container>

      <div className="mt-14">
        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          effect="coverflow"
          centeredSlides
          slidesPerView={1.15}
          spaceBetween={24}
          loop
          autoplay={{ delay: 3200, disableOnInteraction: false }}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 1.5, slideShadows: false }}
          breakpoints={{
            768: { slidesPerView: 2.2 },
            1280: { slidesPerView: 3.2 },
          }}
          className="!px-6"
        >
          {GALLERY.map((image) => (
            <SwiperSlide key={image.src}>
              <div className="aspect-[4/5] w-full overflow-hidden rounded-card shadow-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
