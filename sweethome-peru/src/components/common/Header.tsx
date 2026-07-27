import { useEffect, useState } from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { NAV_LINKS, BRAND, CONTACT } from '@/constants/brand';
import { images } from '@/assets/images';
import { cn } from '@/utils/cn';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'bg-brand-ivory/90 shadow-sm backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <RouterNavLink to="/" className="flex items-center gap-3" aria-label={BRAND.name}>
          <img
            src={images.logo}
            alt={`Logo ${BRAND.name}`}
            className={cn('h-11 w-auto transition-all', !scrolled && 'brightness-0 invert')}
          />
          <span
            className={cn(
              'font-heading text-lg font-bold tracking-tight transition-colors',
              scrolled ? 'text-brand-deep' : 'text-white',
            )}
          >
            {BRAND.name}
          </span>
        </RouterNavLink>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <RouterNavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'font-heading text-sm font-semibold tracking-wide transition-colors',
                  scrolled
                    ? isActive
                      ? 'text-brand-sky'
                      : 'text-brand-deep hover:text-brand-sky'
                    : isActive
                      ? 'text-brand-light'
                      : 'text-white hover:text-brand-light',
                )
              }
            >
              {link.label}
            </RouterNavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
            className={cn(
              'flex items-center gap-2 text-sm font-semibold transition-colors',
              scrolled ? 'text-brand-deep' : 'text-white',
            )}
            aria-label={`Llamar a ${CONTACT.phone}`}
          >
            <Phone size={16} aria-hidden="true" />
            {CONTACT.phone}
          </a>
          <RouterNavLink to="/contacto">
            <Button variant="primary" size="sm">
              Solicitar información
            </Button>
          </RouterNavLink>
        </div>

        <button
          type="button"
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full lg:hidden',
            scrolled ? 'text-brand-deep' : 'text-white',
          )}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-brand-ivory lg:hidden"
            aria-label="Navegación móvil"
          >
            <Container className="flex flex-col gap-4 py-6">
              {NAV_LINKS.map((link) => (
                <RouterNavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="font-heading text-lg font-semibold text-brand-deep"
                >
                  {link.label}
                </RouterNavLink>
              ))}
              <RouterNavLink to="/contacto" onClick={() => setOpen(false)}>
                <Button variant="primary" className="w-full">
                  Solicitar información
                </Button>
              </RouterNavLink>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
