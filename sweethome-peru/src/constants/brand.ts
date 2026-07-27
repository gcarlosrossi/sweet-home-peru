import type { NavLink } from '@/types';

export const BRAND = {
  name: 'Sweet Home Perú',
  legalName: 'Sweet Home Perú',
  descriptor: 'Centro de Bienestar y Vida Plena para el Adulto Mayor',
  tagline: 'Vivir bien, acompañado cada día.',
  taglineAlt: 'Un hogar para vivir plenamente.',
  taglineInstitucional: 'Bienestar, compañía y calidad de vida en cada etapa.',
  manifesto:
    'Creemos que cada etapa de la vida merece ser vivida con alegría, respeto y compañía. Creemos que el bienestar nace de las relaciones humanas. Creemos que un hogar es mucho más que un espacio físico.',
} as const;

export const CONTACT = {
  phone: '+51 999 999 999',
  whatsapp: '51999999999',
  email: 'contacto@sweethomeperu.com',
  address: 'Lima, Perú',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.0!2d-77.0428!3d-12.0464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDAyJzQ3LjAiUyA3N8KwMDInMzQuMSJX!5e0!3m2!1ses!2spe!4v0',
  social: {
    facebook: 'https://facebook.com/sweethomeperu',
    instagram: 'https://instagram.com/sweethomeperu',
    linkedin: 'https://linkedin.com/company/sweethomeperu',
    tiktok: 'https://tiktok.com/@sweethomeperu',
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', path: '/' },
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Servicios', path: '/servicios' },
  { label: 'Instalaciones', path: '/instalaciones' },
  { label: 'Testimonios', path: '/testimonios' },
  { label: 'Contacto', path: '/contacto' },
];

export const COLORS = {
  deep: '#1F4E79',
  sky: '#4AA3D8',
  light: '#A9D8F3',
  sage: '#8FBFA8',
  mint: '#F2FAF7',
  ivory: '#FAFBFC',
  gray: '#6B7280',
} as const;
