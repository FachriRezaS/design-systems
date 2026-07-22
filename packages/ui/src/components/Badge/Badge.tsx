import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full text-xs font-medium px-2.5 py-0.5 transition-all duration-300',
  {
    variants: {
      variant: {
        solid: 'bg-primary text-on-primary shadow-sm',
        soft: 'bg-primary-container text-on-primary-container',
        outline: 'border border-outline text-on-surface bg-transparent',
        glass: 'glass text-on-surface',
      },
      intent: {
        primary: '',
        secondary: '',
        error: '',
        success: '',
        warning: '',
        info: '',
        neutral: '',
      },
    },
    compoundVariants: [
      { variant: 'solid', intent: 'secondary', className: 'bg-secondary text-on-secondary' },
      { variant: 'soft', intent: 'secondary', className: 'bg-secondary-container text-on-secondary-container' },
      { variant: 'outline', intent: 'secondary', className: 'border-secondary text-secondary' },

      { variant: 'solid', intent: 'error', className: 'bg-error text-on-error' },
      { variant: 'soft', intent: 'error', className: 'bg-error-container text-on-error-container' },
      { variant: 'outline', intent: 'error', className: 'border-error text-error' },

      { variant: 'solid', intent: 'success', className: 'bg-green-600 text-white' },
      { variant: 'soft', intent: 'success', className: 'bg-green-100 text-green-700' },
      { variant: 'outline', intent: 'success', className: 'border-green-200 text-green-700' },
      
      { variant: 'solid', intent: 'warning', className: 'bg-amber-500 text-white' },
      { variant: 'soft', intent: 'warning', className: 'bg-amber-100 text-amber-800' },
      { variant: 'outline', intent: 'warning', className: 'border-amber-200 text-amber-700' },
      
      { variant: 'solid', intent: 'info', className: 'bg-blue-500 text-white' },
      { variant: 'soft', intent: 'info', className: 'bg-blue-100 text-blue-700' },
      { variant: 'outline', intent: 'info', className: 'border-blue-200 text-blue-700' },

      { variant: 'solid', intent: 'neutral', className: 'bg-surface-variant text-on-surface-variant' },
      { variant: 'soft', intent: 'neutral', className: 'bg-surface-container text-on-surface' },
      { variant: 'outline', intent: 'neutral', className: 'border-outline-variant text-on-surface-variant' },
    ],
    defaultVariants: {
      variant: 'soft',
      intent: 'primary',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, intent, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, intent }), className)}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';
