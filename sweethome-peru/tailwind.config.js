/**
 * Tailwind CSS v4 — Sweet Home Perú
 *
 * En Tailwind v4 la configuración principal vive en `src/index.css`
 * (bloque `@theme`), ya que el motor CSS-first detecta el contenido
 * automáticamente vía el plugin `@tailwindcss/vite`.
 *
 * Este archivo se conserva como referencia de los tokens de marca
 * definidos en /Lineamientos/Guia_Identidad_Visual.md y para
 * compatibilidad con herramientas (linters, IntelliSense) que
 * esperan un `tailwind.config.js`.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#1F4E79',
          sky: '#4AA3D8',
          light: '#A9D8F3',
          sage: '#8FBFA8',
          mint: '#F2FAF7',
          ivory: '#FAFBFC',
          gray: '#6B7280',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        button: '12px',
      },
    },
  },
};
