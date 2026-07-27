import {
  Home,
  ClipboardCheck,
  Stethoscope,
  Activity,
  Utensils,
  Dumbbell,
  Puzzle,
  Shirt,
  PartyPopper,
  Sunrise,
  Cake,
  Heart,
  HeartPulse,
  ShieldCheck,
  HandHeart,
  Users,
  BadgeCheck,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

/**
 * Mapa explícito de íconos usados dinámicamente (servicios y valores).
 * Se evita `import * as Icons from 'lucide-react'` porque impide el
 * tree-shaking y añade ~600 KB al bundle final.
 */
export const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  ClipboardCheck,
  Stethoscope,
  Activity,
  Utensils,
  Dumbbell,
  Puzzle,
  Shirt,
  PartyPopper,
  Sunrise,
  Cake,
  Heart,
  HeartPulse,
  ShieldCheck,
  HandHeart,
  Users,
  BadgeCheck,
  Sparkles,
  ArrowRight,
};

export function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Heart;
}
