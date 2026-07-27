import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

const contactSchema = z.object({
  nombre: z.string().min(2, 'Ingresa tu nombre completo'),
  telefono: z.string().min(6, 'Ingresa un teléfono válido'),
  email: z.string().email('Ingresa un correo válido'),
  mensaje: z.string().min(10, 'Cuéntanos un poco más (mínimo 10 caracteres)'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactFormProps {
  className?: string;
  compact?: boolean;
}

export function ContactForm({ className, compact = false }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    toast.success('¡Gracias por escribirnos!', {
      description: `Nos pondremos en contacto contigo, ${data.nombre}, muy pronto.`,
    });
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('grid gap-5', compact ? 'grid-cols-1' : 'sm:grid-cols-2', className)}
      noValidate
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className="text-sm font-semibold text-brand-deep">
          Nombre completo
        </label>
        <input
          id="nombre"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'nombre-error' : undefined}
          className="rounded-button border border-brand-light bg-white px-4 py-3 text-brand-deep outline-none transition-colors focus:border-brand-sky"
          {...register('nombre')}
        />
        {errors.nombre && (
          <span id="nombre-error" role="alert" className="text-xs text-red-600">
            {errors.nombre.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="telefono" className="text-sm font-semibold text-brand-deep">
          Teléfono
        </label>
        <input
          id="telefono"
          type="tel"
          autoComplete="tel"
          aria-invalid={!!errors.telefono}
          aria-describedby={errors.telefono ? 'telefono-error' : undefined}
          className="rounded-button border border-brand-light bg-white px-4 py-3 text-brand-deep outline-none transition-colors focus:border-brand-sky"
          {...register('telefono')}
        />
        {errors.telefono && (
          <span id="telefono-error" role="alert" className="text-xs text-red-600">
            {errors.telefono.message}
          </span>
        )}
      </div>

      <div className={cn('flex flex-col gap-2', compact ? '' : 'sm:col-span-2')}>
        <label htmlFor="email" className="text-sm font-semibold text-brand-deep">
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="rounded-button border border-brand-light bg-white px-4 py-3 text-brand-deep outline-none transition-colors focus:border-brand-sky"
          {...register('email')}
        />
        {errors.email && (
          <span id="email-error" role="alert" className="text-xs text-red-600">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className={cn('flex flex-col gap-2', compact ? '' : 'sm:col-span-2')}>
        <label htmlFor="mensaje" className="text-sm font-semibold text-brand-deep">
          Cuéntanos qué necesitas
        </label>
        <textarea
          id="mensaje"
          rows={4}
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
          className="rounded-button border border-brand-light bg-white px-4 py-3 text-brand-deep outline-none transition-colors focus:border-brand-sky"
          {...register('mensaje')}
        />
        {errors.mensaje && (
          <span id="mensaje-error" role="alert" className="text-xs text-red-600">
            {errors.mensaje.message}
          </span>
        )}
      </div>

      <div className={compact ? '' : 'sm:col-span-2'}>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
          <Send size={18} />
        </Button>
      </div>
    </form>
  );
}
