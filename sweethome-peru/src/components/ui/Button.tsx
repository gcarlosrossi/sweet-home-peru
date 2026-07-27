import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'group relative inline-flex items-center justify-center gap-2 rounded-button font-heading font-semibold transition-all duration-300 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-sky text-white hover:bg-brand-deep active:scale-[0.97] shadow-[0_8px_30px_-10px_rgba(74,163,216,0.6)]',
        secondary:
          'bg-transparent text-brand-deep border-2 border-brand-sky hover:bg-brand-sky hover:text-white active:scale-[0.97]',
        ghost: 'bg-transparent text-brand-deep hover:bg-brand-mint',
        outlineLight:
          'bg-transparent text-white border-2 border-white/70 hover:bg-white hover:text-brand-deep',
      },
      size: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3.5 text-base',
        lg: 'px-8 py-4.5 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
