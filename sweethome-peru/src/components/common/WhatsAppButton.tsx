import { MessageCircle } from 'lucide-react';
import { CONTACT } from '@/constants/brand';

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
        'Hola, quisiera más información sobre Sweet Home Perú.',
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp a Sweet Home Perú"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
