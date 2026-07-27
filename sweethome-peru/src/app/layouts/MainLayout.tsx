import type { ReactNode } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { PageTransition } from '@/components/animations/PageTransition';

export function MainLayout({ children }: { children: ReactNode }) {
  useLenis();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-deep focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido principal
      </a>
      <Header />
      <div id="main-content" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
