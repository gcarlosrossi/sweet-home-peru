export interface NavLink {
  label: string;
  path: string;
}

export interface Service {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  icon: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  label: string;
  value?: number;
  suffix?: string;
  icon?: React.ReactNode;
  description?: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  relation: string;
  quote: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: 'instalaciones' | 'residentes' | 'actividades';
}
