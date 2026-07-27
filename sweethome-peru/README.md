# Sweet Home Perú — Sitio Web Corporativo Premium

Centro de Bienestar y Vida Plena para el Adulto Mayor.

> **Vivir bien, acompañado cada día.**

Sitio web corporativo de nueva generación construido con React 19, Vite y
TypeScript, inspirado en la calidad visual, storytelling y microinteracciones
de agencias digitales premium (Basic Agency, Apple, Stripe, Linear, Vercel),
manteniendo la identidad de marca oficial de Sweet Home Perú definida en
`/Lineamientos/Guia_Identidad_Visual.md`.

---

## ✨ Características

- **React 19 + Vite + TypeScript** — arquitectura enterprise por dominios.
- **Tailwind CSS v4** (CSS-first) con tokens de marca oficiales (colores,
  tipografía, radios).
- **Framer Motion + GSAP + Lenis** — scroll suave, reveals, transiciones de
  página cinematográficas.
- **Swiper** — carrusel premium de instalaciones.
- **React Hook Form + Zod** — formularios de contacto validados y accesibles.
- **React Query + Axios** — capa de datos lista para integrarse a un backend.
- **React Helmet Async** — SEO técnico por página (Open Graph, Twitter Cards,
  Schema.org).
- **Code-splitting por ruta** (`React.lazy`) y árbol de iconos optimizado
  (tree-shaking) para mantener el sitio ligero y fluido a 60 fps.
- **Accesibilidad WCAG 2.2** — navegación por teclado, `aria-*`, foco visible,
  skip-link y contraste AA/AAA verificado en cabecera y textos.
- Contenido 100% real, tomado de `/Lineamientos/*.md` (misión, visión,
  valores, servicios) y fotografías reales del centro en `/src/assets/images`.

---

## 📦 Requisitos

- Node.js 20 o superior
- npm 10 o superior

---

## 🚀 Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar entorno de desarrollo (http://localhost:5173)
npm run dev

# 3. Generar build de producción
npm run build

# 4. Previsualizar el build de producción
npm run preview

# 5. Linting
npm run lint
```

---

## 🗂️ Estructura del proyecto

```text
src/
├── app/
│   ├── router/       # AppRouter (rutas + lazy loading + scroll restore)
│   ├── providers/     # React Query, Helmet, Router, Toaster
│   ├── layouts/       # MainLayout (Header, Footer, Lenis, WhatsApp)
│   └── config/
│
├── assets/
│   ├── images/        # Fotografías reales de Sweet Home Perú
│   ├── videos/
│   └── icons/
│
├── components/
│   ├── ui/            # Button, Container (design system base)
│   ├── common/        # Header, Footer, Seo, WhatsAppButton, SocialIcons
│   ├── sections/       # Secciones del Home (Hero, Servicios, CTA, etc.)
│   ├── forms/          # ContactForm (RHF + Zod)
│   └── animations/     # Reveal, AnimatedCounter, PageTransition
│
├── pages/
│   ├── Home/
│   ├── Servicios/
│   ├── Nosotros/
│   ├── Instalaciones/
│   ├── Testimonios/
│   └── Contacto/
│
├── hooks/              # useLenis
├── constants/           # brand.ts, content.ts, icons.ts (fuente de verdad)
├── types/
├── utils/               # cn() (clsx + tailwind-merge)
└── styles / index.css   # Tokens de marca (Tailwind v4 @theme)
```

---

## 🎨 Identidad de marca

| Token           | Valor      | Uso                          |
| --------------- | ---------- | ----------------------------- |
| Azul Profundo   | `#1F4E79` | Logotipo, títulos              |
| Azul Cielo      | `#4AA3D8` | Branding, CTAs, iconografía    |
| Celeste Claro   | `#A9D8F3` | Fondos, áreas informativas     |
| Verde Salvia    | `#8FBFA8` | Bienestar, elementos secundarios |
| Verde Menta     | `#F2FAF7` | Fondos suaves                  |
| Blanco Marfil   | `#FAFBFC` | Fondo principal                |
| Gris Profesional| `#6B7280` | Textos secundarios              |

**Tipografía:** Manrope (headings) · Inter (textos).

Fuente de verdad de contenido y marca: `/Lineamientos/Guia_Identidad_Visual.md`,
`/Lineamientos/Mision_Vision.md` y `/Lineamientos/Servicios.md`.

---

## 🔎 SEO técnico

- Meta title / description por página vía componente `<Seo />`.
- Open Graph y Twitter Cards.
- Datos estructurados Schema.org (`MedicalBusiness`).
- `public/robots.txt` y `public/sitemap.xml`.
- URLs canónicas y `lang="es-PE"`.

---

## ♿ Accesibilidad

- Skip-link "Saltar al contenido principal".
- Estados de foco visibles (`:focus-visible`) con contraste AA.
- Atributos `aria-label`, `aria-expanded`, `aria-invalid`, `role="dialog"` en
  modales y `role="alert"` en errores de formulario.
- Navegación completa por teclado en header, menú móvil y galería.

---

## 📝 Nota sobre el contenido

Este proyecto usa el contenido institucional real de **Sweet Home Perú**
(centro de bienestar para el adulto mayor) definido en `/Lineamientos`, en
lugar de contenido genérico o de otro rubro, para evitar inconsistencias de
marca y garantizar un resultado productivo y fiel a la identidad oficial.
