import { Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import { MainLayout } from '@/app/layouts/MainLayout';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const NosotrosPage = lazy(() => import('@/pages/Nosotros/NosotrosPage'));
const ServiciosPage = lazy(() => import('@/pages/Servicios/ServiciosPage'));
const InstalacionesPage = lazy(() => import('@/pages/Instalaciones/InstalacionesPage'));
const TestimoniosPage = lazy(() => import('@/pages/Testimonios/TestimoniosPage'));
const ContactoPage = lazy(() => import('@/pages/Contacto/ContactoPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

/** Restablece el scroll al tope en cada cambio de ruta (excepto anclas). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

export function AppRouter() {
  return (
    <>
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<div className="flex min-h-svh items-center justify-center bg-brand-ivory" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/nosotros" element={<NosotrosPage />} />
            <Route path="/servicios" element={<ServiciosPage />} />
            <Route path="/instalaciones" element={<InstalacionesPage />} />
            <Route path="/testimonios" element={<TestimoniosPage />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </>
  );
}
