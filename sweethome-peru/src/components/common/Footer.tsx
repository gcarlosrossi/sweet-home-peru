import { NavLink } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { BRAND, CONTACT, NAV_LINKS } from '@/constants/brand';
import { images } from '@/assets/images';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '@/components/common/SocialIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <img
              src={images.logo}
              alt={`Logo ${BRAND.name}`}
              className="h-10 w-auto rounded-md bg-white/90 p-1"
            />
            <span className="font-heading text-lg font-bold">{BRAND.name}</span>
          </div>
          <p className="max-w-xs text-sm text-white/70">{BRAND.descriptor}</p>
          <p className="mt-4 font-heading text-sm font-semibold text-brand-light">
            {BRAND.tagline}
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-light">
            Navegación
          </h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} className="text-sm text-white/80 hover:text-white">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-light">
            Contacto
          </h3>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <Phone size={16} aria-hidden="true" /> {CONTACT.phone}
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} aria-hidden="true" /> {CONTACT.email}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" /> {CONTACT.address}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-brand-light">
            Redes sociales
          </h3>
          <div className="flex gap-3">
            <a
              href={CONTACT.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook de Sweet Home Perú"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-sky"
            >
              <FacebookIcon size={18} />
            </a>
            <a
              href={CONTACT.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de Sweet Home Perú"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-sky"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={CONTACT.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn de Sweet Home Perú"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-sky"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/60 md:flex-row">
          <p>
            © {year} {BRAND.name}. Todos los derechos reservados.
          </p>
          <p>{BRAND.taglineInstitucional}</p>
        </Container>
      </div>
    </footer>
  );
}
