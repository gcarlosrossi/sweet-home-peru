import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { BRAND } from '@/constants/brand';
import { images } from '@/assets/images';

export function Hero() {
  return (
    <section className="relative flex h-svh min-h-[720px] w-full items-center overflow-hidden bg-brand-deep">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={images.heroBg}
          alt="Residente de Sweet Home Perú disfrutando de un momento de bienestar"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/60 to-brand-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/80 via-transparent to-transparent" />
      </motion.div>

      <Container className="relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-6 font-heading text-sm font-semibold uppercase tracking-[0.3em] text-brand-light"
        >
          {BRAND.descriptor}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-balance font-heading text-5xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-7xl"
          >
            {BRAND.tagline}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl text-balance text-lg text-white/85 md:text-xl"
        >
          Atención integral, humana y profesional para el adulto mayor: enfermería
          las 24 horas, terapias, alimentación balanceada y acompañamiento cálido
          en un hogar seguro pensado para vivir plenamente.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <NavLink to="/contacto">
            <Button variant="primary" size="lg">
              Solicitar información
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Button>
          </NavLink>
          <NavLink to="/servicios">
            <Button variant="outlineLight" size="lg">
              Nuestros servicios
            </Button>
          </NavLink>
        </motion.div>
      </Container>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70"
        aria-hidden="true"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
