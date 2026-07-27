import { NavLink } from 'react-router-dom';
import { Reveal } from '@/components/animations/Reveal';
import { Button } from '@/components/ui/Button';
import { Seo } from '@/components/common/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Página no encontrada"
        description="La página que buscas no existe o fue movida."
        path="/404"
      />
      <section className="flex min-h-svh items-center justify-center bg-brand-mint px-6 pt-24 text-center">
        <Reveal>
          <p className="font-heading text-8xl font-extrabold text-brand-sky">404</p>
          <h1 className="mt-4 font-heading text-3xl font-bold text-brand-deep">
            No encontramos esta página
          </h1>
          <p className="mt-3 text-brand-gray">
            Puede que el enlace esté roto o la página haya sido movida.
          </p>
          <NavLink to="/" className="mt-8 inline-block">
            <Button variant="primary">Volver al inicio</Button>
          </NavLink>
        </Reveal>
      </section>
    </>
  );
}
