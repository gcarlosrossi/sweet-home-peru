import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Container } from '@/components/ui/Container';
import { Seo } from '@/components/common/Seo';
import { ContactForm } from '@/components/forms/ContactForm';
import { CONTACT } from '@/constants/brand';

export default function ContactoPage() {
  return (
    <>
      <Seo
        title="Contacto"
        description="Contáctanos: ubicación, teléfono, WhatsApp y formulario de contacto de Sweet Home Perú, centro de bienestar para el adulto mayor."
        path="/contacto"
      />

      <section className="bg-brand-deep py-24 pt-36 text-white md:py-32 md:pt-44">
        <Container>
          <Reveal>
            <span className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-brand-light">
              Contacto
            </span>
            <h1 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-extrabold md:text-6xl">
              Conversemos sobre el bienestar de tu familia
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-brand-deep">
              Información de contacto
            </h2>
            <ul className="mt-6 space-y-5">
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-mint">
                  <Phone size={20} className="text-brand-sky" aria-hidden="true" />
                </span>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="text-brand-deep">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-mint">
                  <MessageCircle size={20} className="text-brand-sky" aria-hidden="true" />
                </span>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-deep"
                >
                  Escríbenos por WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-mint">
                  <Mail size={20} className="text-brand-sky" aria-hidden="true" />
                </span>
                <a href={`mailto:${CONTACT.email}`} className="text-brand-deep">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-mint">
                  <MapPin size={20} className="text-brand-sky" aria-hidden="true" />
                </span>
                <span className="text-brand-deep">{CONTACT.address}</span>
              </li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-card">
              <iframe
                title="Ubicación de Sweet Home Perú"
                src={CONTACT.mapsEmbed}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="rounded-card bg-brand-mint p-8 md:p-10">
            <h2 className="font-heading text-2xl font-bold text-brand-deep">
              Envíanos un mensaje
            </h2>
            <p className="mt-2 text-brand-gray">
              Te responderemos a la brevedad para conversar sobre las necesidades de tu familia.
            </p>
            <ContactForm className="mt-8" compact />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
