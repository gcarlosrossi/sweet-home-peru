import type {
  CoreValue,
  GalleryImage,
  Service,
  Testimonial,
  TimelineEntry,
} from '@/types';
import {
  HeartHandshake,
  Users,
  ShieldCheck,
  HandHeart,
} from 'lucide-react';

import { images } from '@/assets/images';

/**
 * Contenido oficial extraído de /Lineamientos/Servicios.md,
 * /Lineamientos/Mision_Vision.md y /Lineamientos/Guia_Identidad_Visual.md.
 * Única fuente de verdad para textos institucionales.
 */

export const MISION =
  'Brindar a las personas adultas mayores un entorno seguro, humano y acogedor donde puedan vivir con bienestar, dignidad y tranquilidad, recibiendo atención integral de excelencia que favorezca su salud, autonomía y calidad de vida, mientras ofrecemos confianza, tranquilidad y acompañamiento permanente a sus familias.';

export const VISION =
  'Ser el referente líder en Perú en bienestar y cuidado integral del adulto mayor, reconocidos por transformar la experiencia del envejecimiento en una etapa de vida activa, plena y significativa, mediante servicios innovadores, atención humana y estándares de excelencia.';

export const PROPOSITO =
  'Acompañar a cada persona adulta mayor para que disfrute una vida plena, segura y feliz, promoviendo su bienestar físico, emocional, social y espiritual en un ambiente que se siente verdaderamente como hogar.';

export const PROMESA =
  'Ofrecer una experiencia de atención integral basada en el respeto, la confianza, la cercanía humana y el compromiso constante con la calidad de vida de nuestros residentes.';

export const CORE_VALUES: CoreValue[] = [
  { title: 'Bienestar', description: 'Promovemos una vida saludable, equilibrada y activa.', icon: 'HeartPulse' },
  { title: 'Dignidad', description: 'Valoramos la historia, identidad y autonomía de cada persona.', icon: 'ShieldCheck' },
  { title: 'Respeto', description: 'Reconocemos y cuidamos a cada residente con empatía y consideración.', icon: 'HandHeart' },
  { title: 'Compañía', description: 'Fomentamos vínculos humanos genuinos y significativos.', icon: 'Users' },
  { title: 'Confianza', description: 'Generamos tranquilidad mediante una atención profesional y responsable.', icon: 'BadgeCheck' },
  { title: 'Excelencia', description: 'Nos comprometemos con altos estándares de calidad en cada servicio.', icon: 'Sparkles' },
  { title: 'Humanidad', description: 'Ponemos a las personas en el centro de todo lo que hacemos.', icon: 'Heart' },
];

export const SERVICES: Service[] = [
  {
    slug: 'hogar-especializado',
    title: 'Hogar Especializado para Adultos Mayores',
    subtitle: 'Infraestructura Adaptada y Segura',
    description:
      'Nuestras instalaciones han sido diseñadas específicamente para satisfacer las necesidades del adulto mayor, garantizando espacios accesibles, seguros y confortables.',
    items: [
      'Ambientes amplios y cómodos',
      'Áreas comunes para integración social',
      'Espacios seguros y accesibles',
      'Entorno tranquilo y familiar',
      'Infraestructura orientada al bienestar y la autonomía',
    ],
    icon: 'Home',
  },
  {
    slug: 'valoracion-geriatrica',
    title: 'Valoración Geriátrica Integral',
    subtitle: 'Seguimiento Profesional Diario',
    description:
      'Realizamos una evaluación continua del estado de salud y bienestar de cada residente mediante un monitoreo geriátrico permanente.',
    items: [
      'Seguimiento del estado general de salud',
      'Observación de cambios físicos y cognitivos',
      'Control preventivo de riesgos',
      'Coordinación con especialistas cuando sea necesario',
    ],
    icon: 'ClipboardCheck',
  },
  {
    slug: 'enfermeria-24-horas',
    title: 'Atención de Enfermería las 24 Horas',
    subtitle: 'Cuidado Permanente',
    description:
      'Contamos con personal de enfermería disponible las 24 horas del día para brindar acompañamiento y atención continua.',
    items: [
      'Supervisión constante',
      'Respuesta rápida ante cualquier eventualidad',
      'Control de tratamientos indicados',
      'Acompañamiento profesional permanente',
    ],
    icon: 'Stethoscope',
  },
  {
    slug: 'atencion-tecnica-24-horas',
    title: 'Atención Técnica de Enfermería las 24 Horas',
    subtitle: 'Asistencia Especializada Continua',
    description:
      'Nuestro equipo técnico brinda soporte diario para garantizar el cuidado y bienestar de cada residente.',
    items: [
      'Control de signos vitales',
      'Administración y seguimiento de indicaciones médicas',
      'Asistencia en actividades cotidianas',
      'Apoyo en movilidad y acompañamiento',
    ],
    icon: 'Activity',
  },
  {
    slug: 'alimentacion-balanceada',
    title: 'Alimentación Balanceada',
    subtitle: 'Nutrición Saludable y Personalizada',
    description:
      'Diseñamos planes alimenticios equilibrados orientados a mejorar la salud y calidad de vida de nuestros residentes.',
    items: [
      'Menús balanceados',
      'Control nutricional',
      'Dietas adaptadas a requerimientos médicos',
      'Alimentación saludable y variada',
      'Supervisión profesional',
    ],
    icon: 'Utensils',
  },
  {
    slug: 'terapia-fisica',
    title: 'Terapia Física y Rehabilitación',
    subtitle: 'Movimiento y Recuperación Funcional',
    description:
      'Promovemos la movilidad y la independencia a través de programas de rehabilitación y ejercicios personalizados.',
    items: [
      'Mantener la movilidad',
      'Mejorar la fuerza y el equilibrio',
      'Reducir el riesgo de caídas',
      'Favorecer la recuperación funcional',
    ],
    icon: 'Dumbbell',
  },
  {
    slug: 'terapia-ocupacional',
    title: 'Terapia Ocupacional',
    subtitle: 'Estimulación para una Vida Activa',
    description:
      'Desarrollamos actividades orientadas a mantener la independencia, la participación y el bienestar emocional de los residentes.',
    items: [
      'Estimulación cognitiva',
      'Desarrollo de habilidades personales',
      'Fomento de la autonomía',
      'Participación en actividades significativas',
    ],
    icon: 'Puzzle',
  },
  {
    slug: 'lavanderia-limpieza',
    title: 'Servicio de Lavandería y Limpieza',
    subtitle: 'Comodidad y Bienestar Diario',
    description:
      'Nos encargamos del cuidado de la ropa y la limpieza de los espacios para garantizar un ambiente confortable e higiénico.',
    items: [
      'Lavado de ropa personal',
      'Limpieza diaria de habitaciones',
      'Higienización de áreas comunes',
      'Mantenimiento constante de instalaciones',
    ],
    icon: 'Shirt',
  },
  {
    slug: 'actividades-sociales',
    title: 'Actividades Sociales, Culturales y Recreativas',
    subtitle: 'Bienestar Emocional y Convivencia',
    description:
      'Fomentamos la interacción social mediante actividades diseñadas para enriquecer la vida de nuestros residentes.',
    items: [
      'Talleres recreativos',
      'Dinámicas grupales',
      'Actividades culturales',
      'Celebraciones especiales',
      'Espacios de integración y convivencia',
    ],
    icon: 'PartyPopper',
  },
  {
    slug: 'acompanamiento-espiritual',
    title: 'Acompañamiento Espiritual',
    subtitle: 'Asistencia Religiosa Voluntaria',
    description:
      'Respetamos las creencias y valores de cada persona, facilitando espacios de acompañamiento espiritual para quienes lo deseen.',
    items: [
      'Espacios de reflexión',
      'Celebraciones religiosas',
      'Acompañamiento espiritual',
      'Apoyo emocional y humano',
    ],
    icon: 'Sunrise',
  },
  {
    slug: 'celebraciones',
    title: 'Celebraciones y Fechas Especiales',
    subtitle: 'Momentos que Merecen Ser Compartidos',
    description:
      'Creemos que cada etapa de la vida debe celebrarse. Organizamos actividades especiales para fortalecer los vínculos y generar experiencias significativas.',
    items: [
      'Celebración de cumpleaños',
      'Fiestas tradicionales',
      'Actividades temáticas',
      'Eventos familiares',
      'Fechas conmemorativas',
    ],
    icon: 'Cake',
  },
];
/*
export const STATS: Stat[] = [
  { label: 'Años de experiencia', value: 12, suffix: '+' },
  { label: 'Residentes acompañados', value: 350, suffix: '+' },
  { label: 'Profesionales especializados', value: 40, suffix: '+' },
  { label: 'Atención continua', value: 24, suffix: '/7' },
];
*/
export const STATS = [
  {
    label: 'Atención Humanizada',
    icon: HeartHandshake,
    description: 'Cuidado cercano y personalizado.',
  },
  {
    label: 'Equipo Especializado',
    icon: Users,
    description: 'Profesionales comprometidos con tu bienestar.',
  },
  {
    label: 'Seguridad y Bienestar',
    icon: ShieldCheck,
    description: 'Espacios seguros y confortables.',
  },
  {
    label: 'Acompañamiento Familiar',
    icon: HandHeart,
    description: 'Siempre cerca de quienes más importan.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: 'Origen',
    title: 'El nacimiento de un hogar',
    description:
      'Sweet Home Perú nace con la misión de redefinir la experiencia del adulto mayor en Perú, transformando el concepto tradicional de "casa de reposo" en un ecosistema de bienestar, acompañamiento y vida plena.',
  },
  {
    year: 'Crecimiento',
    title: 'Un ecosistema de bienestar',
    description:
      'Ampliamos nuestros servicios de valoración geriátrica, enfermería 24 horas y terapias, consolidando un equipo profesional comprometido con la calidad de vida de cada residente.',
  },
  {
    year: 'Hoy',
    title: 'Referente en cuidado integral',
    description:
      'Nos consolidamos como un espacio donde cada persona continúa viviendo activamente, compartiendo experiencias y disfrutando de una atención humana de excelencia.',
  },
  {
    year: 'Futuro',
    title: 'Evolución hacia el bienestar digital',
    description:
      'Avanzamos hacia una plataforma digital de bienestar, portal para familiares, servicios de teleasistencia y expansión regional en Latinoamérica.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Familia Rodríguez',
    relation: 'Hija de residente',
    quote:
      'Encontramos en Sweet Home Perú la tranquilidad que buscábamos para mamá: atención humana, profesional y un hogar donde realmente se siente acompañada.',
  },
  {
    name: 'Familia Salazar',
    relation: 'Hijo de residente',
    quote:
      'El equipo de enfermería y terapia física ha transformado la calidad de vida de mi papá. Se nota el compromiso y la calidez en cada detalle.',
  },
  {
    name: 'Familia Vega',
    relation: 'Nieta de residente',
    quote:
      'Mi abuela participa en las actividades culturales y celebra cada fecha especial rodeada de cariño. Es exactamente el hogar que imaginábamos para ella.',
  },
];

export const GALLERY: GalleryImage[] = [
  { src: images.instalaciones1, alt: 'Área común e instalaciones de Sweet Home Perú', category: 'instalaciones' },
  { src: images.instalaciones2, alt: 'Espacios seguros y accesibles del centro', category: 'instalaciones' },
  { src: images.instalaciones3, alt: 'Ambientes amplios y confortables', category: 'instalaciones' },
  { src: images.residente1, alt: 'Residente disfrutando de un momento de bienestar', category: 'residentes' },
  { src: images.residente2, alt: 'Acompañamiento humano y cercano a residentes', category: 'residentes' },
  { src: images.residente3, alt: 'Atención cálida y profesional a residentes', category: 'residentes' },
  { src: images.comunidad, alt: 'Actividades sociales y comunitarias', category: 'actividades' },
  { src: images.historico, alt: 'Celebraciones y momentos especiales en Sweet Home Perú', category: 'actividades' },
];
