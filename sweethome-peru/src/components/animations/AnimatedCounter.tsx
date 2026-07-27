import * as ReactCountUpModule from 'react-countup';
import { useInView } from 'framer-motion';
import { useRef, type ComponentType } from 'react';

// `react-countup` (v6) sólo expone `export default require_build()` en su
// build CJS. Al pre-empaquetar con esbuild (Vite deps optimizer), esto hace
// que el "default export" ESM termine siendo el objeto completo de exports
// de CJS (`{ default: CountUpComponent, useCountUp }`) en lugar del propio
// componente, y en algunos casos incluso queda doblemente anidado
// (`module.default.default`). Se desenvuelve de forma defensiva hasta
// encontrar la función/componente real.
function unwrapDefault(mod: unknown): ComponentType<Record<string, unknown>> {
  let current = mod as Record<string, unknown>;
  for (let i = 0; i < 3; i += 1) {
    if (typeof current === 'function') {
      return current as unknown as ComponentType<Record<string, unknown>>;
    }
    if (current && typeof current === 'object' && 'default' in current) {
      current = current.default as Record<string, unknown>;
      continue;
    }
    break;
  }
  return current as unknown as ComponentType<Record<string, unknown>>;
}

const CountUp = unwrapDefault(ReactCountUpModule);

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Contador animado que se dispara una sola vez al entrar en el viewport.
 * Usado en la sección de Estadísticas del Home.
 */
export function AnimatedCounter({
  value,
  suffix = '',
  duration = 2.2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <span ref={ref} className={className}>
      {isInView ? (
        <CountUp end={value} duration={duration} suffix={suffix} />
      ) : (
        `0${suffix}`
      )}
    </span>
  );
}
